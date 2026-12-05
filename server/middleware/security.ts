import crypto from "crypto";
import path from "path";
import type { Request, Response, NextFunction } from "express";

const ADMIN_COOKIE_NAME = "nalt_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// Ephemeral fallback secret per process so production never uses a hardcoded string
const EPHEMERAL_SECRET = crypto.randomBytes(32).toString("hex");

function getSigningSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    (process.env.ADMIN_API_KEY
      ? crypto.createHash("sha256").update(`nalt-session:${process.env.ADMIN_API_KEY}`).digest("hex")
      : EPHEMERAL_SECRET)
  );
}

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

export function isAdminKeyConfigured(): boolean {
  return Boolean(process.env.ADMIN_API_KEY && process.env.ADMIN_API_KEY.trim().length > 0);
}

/**
 * Constant-time string comparison using SHA-256 digests so lengths never leak or throw.
 */
export function constantTimeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}

export function createAdminSessionToken(): string {
  const payload = JSON.stringify({
    role: "admin",
    exp: Date.now() + SESSION_TTL_MS,
    nonce: crypto.randomBytes(8).toString("hex"),
  });
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token || !isAdminKeyConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  if (!constantTimeEqual(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    return parsed?.role === "admin" && typeof parsed?.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function isRequestAdminAuthenticated(req: Request): boolean {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();

  // In development without an explicit ADMIN_API_KEY, allow local authoring seamlessly.
  if (!configuredKey) {
    return !isProduction();
  }

  // 1. Check Authorization: Bearer <key> or x-admin-key header
  const authHeader = req.headers.authorization;
  const bearerToken =
    typeof authHeader === "string" && authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : undefined;
  const headerKey =
    typeof req.headers["x-admin-key"] === "string"
      ? req.headers["x-admin-key"].trim()
      : bearerToken;

  if (headerKey && constantTimeEqual(headerKey, configuredKey)) {
    return true;
  }

  // 2. Check signed HttpOnly cookie
  const cookies = parseCookies(req.headers.cookie);
  return verifyAdminSessionToken(cookies[ADMIN_COOKIE_NAME]);
}

export function getAdminAuthStatus(req: Request) {
  const configured = isAdminKeyConfigured();
  const prod = isProduction();

  return {
    adminEnabled: prod ? configured : true,
    loginRequired: configured,
    authenticated: isRequestAdminAuthenticated(req),
  };
}

export function setAdminSessionCookie(res: Response) {
  const token = createAdminSessionToken();
  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction(),
    maxAge: SESSION_TTL_MS,
    path: "/",
  });
}

export function clearAdminSessionCookie(res: Response) {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction(),
    path: "/",
  });
}

/**
 * Protects admin and CMS mutation endpoints.
 * Fail-closed in production unless ADMIN_API_KEY is configured and presented.
 */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (isProduction() && !isAdminKeyConfigured()) {
    return res.status(403).json({
      message: "Admin access is disabled in production.",
    });
  }

  if (!isRequestAdminAuthenticated(req)) {
    return res.status(401).json({
      message: "Admin authentication required.",
    });
  }

  next();
}

/**
 * Resolves a filename inside an allowed directory and rejects any path traversal attempts.
 */
export function resolveSafeFilePath(baseDir: string, requestedFile: string): string | null {
  if (!requestedFile || requestedFile.includes("\0")) {
    return null;
  }
  const normalizedBase = path.resolve(baseDir);
  const safeName = path.basename(requestedFile);
  if (!safeName || safeName === "." || safeName === ".." || safeName !== requestedFile) {
    // Reject paths containing directory separators or traversal segments
    return null;
  }
  const resolved = path.resolve(normalizedBase, safeName);
  if (!resolved.startsWith(normalizedBase + path.sep)) {
    return null;
  }
  return resolved;
}

/**
 * Sanitizes an uploaded filename to a flat basename with safe characters.
 */
export function sanitizeUploadFilename(originalname: string): string {
  const base = path.basename(originalname || "upload");
  const cleaned = base.replace(/[^a-zA-Z0-9._()\-\s]/g, "_").trim();
  return cleaned || `upload-${Date.now()}`;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

/**
 * Lightweight in-memory rate limiter keyed by client IP.
 */
export function createRateLimiter(options: { windowMs: number; max: number; message: string }) {
  const store = new Map<string, RateLimitEntry>();

  // Periodically prune expired buckets
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store.entries()) {
      if (entry.resetAt <= now) {
        store.delete(key);
      }
    }
  }, options.windowMs);
  timer.unref?.();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const existing = store.get(ip);

    if (!existing || existing.resetAt <= now) {
      store.set(ip, { count: 1, resetAt: now + options.windowMs });
      return next();
    }

    if (existing.count >= options.max) {
      const retryAfterSec = Math.ceil((existing.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(Math.max(1, retryAfterSec)));
      return res.status(429).json({ message: options.message });
    }

    existing.count += 1;
    next();
  };
}
