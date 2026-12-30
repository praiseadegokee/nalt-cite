import dns from "dns/promises";
import net from "net";

export interface AutoCiteAuthor {
  firstName: string;
  middleName?: string;
  lastName: string;
  isOrganization: boolean;
}

export interface NigerianStatuteEntry {
  id: string;
  statuteTitle: string;
  shortAliases: string[];
  year: string;
  cap?: string;
  jurisdiction: string;
  note?: string;
}

export interface AutoCiteResult {
  detectedType: "doi" | "isbn" | "url" | "statute";
  sourceType: "journalArticle" | "book" | "onlineSource" | "statute";
  provider: string;
  summary: string;
  fields: Record<string, any>;
  missingFields: string[];
}

export const NIGERIAN_STATUTES: NigerianStatuteEntry[] = [
  {
    id: "cfrn-1999",
    statuteTitle: "Constitution of the Federal Republic of Nigeria (as amended)",
    shortAliases: ["cfrn", "cfrn 1999", "1999 constitution", "constitution", "constitution 1999"],
    year: "1999",
    cap: "C23",
    jurisdiction: "Nigeria",
    note: "Laws of the Federation of Nigeria 2004",
  },
  {
    id: "cama-2020",
    statuteTitle: "Companies and Allied Matters Act",
    shortAliases: ["cama", "cama 2020", "companies act"],
    year: "2020",
    jurisdiction: "Nigeria",
  },
  {
    id: "evidence-act-2011",
    statuteTitle: "Evidence Act",
    shortAliases: ["evidence", "evidence act", "evidence act 2011"],
    year: "2011",
    jurisdiction: "Nigeria",
  },
  {
    id: "acja-2015",
    statuteTitle: "Administration of Criminal Justice Act",
    shortAliases: ["acja", "acja 2015", "criminal justice act"],
    year: "2015",
    jurisdiction: "Nigeria",
  },
  {
    id: "criminal-code",
    statuteTitle: "Criminal Code Act",
    shortAliases: ["criminal code", "criminal code act", "cca"],
    year: "2004",
    cap: "C38",
    jurisdiction: "Nigeria",
  },
  {
    id: "penal-code",
    statuteTitle: "Penal Code (Northern States) Federal Provisions Act",
    shortAliases: ["penal code", "penal code act", "pc"],
    year: "2004",
    cap: "P3",
    jurisdiction: "Nigeria",
  },
  {
    id: "child-rights-2003",
    statuteTitle: "Child's Rights Act",
    shortAliases: ["cra", "child rights act", "childs rights act", "child's rights act 2003"],
    year: "2003",
    cap: "C50",
    jurisdiction: "Nigeria",
  },
  {
    id: "electoral-act-2022",
    statuteTitle: "Electoral Act",
    shortAliases: ["electoral act", "electoral act 2022"],
    year: "2022",
    jurisdiction: "Nigeria",
  },
  {
    id: "land-use-act",
    statuteTitle: "Land Use Act",
    shortAliases: ["lua", "land use act"],
    year: "2004",
    cap: "L5",
    jurisdiction: "Nigeria",
  },
  {
    id: "interpretation-act",
    statuteTitle: "Interpretation Act",
    shortAliases: ["interpretation act"],
    year: "2004",
    cap: "I23",
    jurisdiction: "Nigeria",
  },
  {
    id: "pia-2021",
    statuteTitle: "Petroleum Industry Act",
    shortAliases: ["pia", "pia 2021", "petroleum industry act"],
    year: "2021",
    jurisdiction: "Nigeria",
  },
  {
    id: "police-act-2020",
    statuteTitle: "Nigeria Police Act",
    shortAliases: ["police act", "nigeria police act 2020", "npa 2020"],
    year: "2020",
    jurisdiction: "Nigeria",
  },
  {
    id: "ama-2023",
    statuteTitle: "Arbitration and Mediation Act",
    shortAliases: ["ama", "ama 2023", "arbitration act", "arbitration and mediation act"],
    year: "2023",
    jurisdiction: "Nigeria",
  },
  {
    id: "ndpa-2023",
    statuteTitle: "Nigeria Data Protection Act",
    shortAliases: ["ndpa", "ndpa 2023", "data protection act"],
    year: "2023",
    jurisdiction: "Nigeria",
  },
  {
    id: "cybercrimes-2015",
    statuteTitle: "Cybercrimes (Prohibition, Prevention, etc.) Act",
    shortAliases: ["cybercrimes", "cybercrimes act", "cybercrime act 2015"],
    year: "2015",
    jurisdiction: "Nigeria",
  },
  {
    id: "matrimonial-causes",
    statuteTitle: "Matrimonial Causes Act",
    shortAliases: ["mca", "matrimonial causes act"],
    year: "2004",
    cap: "M7",
    jurisdiction: "Nigeria",
  },
  {
    id: "labour-act",
    statuteTitle: "Labour Act",
    shortAliases: ["labour act", "labor act"],
    year: "2004",
    cap: "L1",
    jurisdiction: "Nigeria",
  },
  {
    id: "fhc-act",
    statuteTitle: "Federal High Court Act",
    shortAliases: ["fhc act", "federal high court act"],
    year: "2004",
    cap: "F12",
    jurisdiction: "Nigeria",
  },
  {
    id: "court-of-appeal-act",
    statuteTitle: "Court of Appeal Act",
    shortAliases: ["court of appeal act", "coa act"],
    year: "2004",
    cap: "C36",
    jurisdiction: "Nigeria",
  },
  {
    id: "frep-2009",
    statuteTitle: "Fundamental Rights (Enforcement Procedure) Rules",
    shortAliases: ["frep", "frepr", "fundamental rights rules", "frep rules 2009"],
    year: "2009",
    jurisdiction: "Nigeria",
  },
  {
    id: "lpa",
    statuteTitle: "Legal Practitioners Act",
    shortAliases: ["lpa", "legal practitioners act"],
    year: "2004",
    cap: "L11",
    jurisdiction: "Nigeria",
  },
  {
    id: "vapp-2015",
    statuteTitle: "Violence Against Persons (Prohibition) Act",
    shortAliases: ["vapp", "vapp act", "vapp 2015"],
    year: "2015",
    jurisdiction: "Nigeria",
  },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function formatTodayAccessDate(): string {
  const now = new Date();
  return `${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
}

function normalizeWhitespace(val: string | undefined | null): string {
  return (val || "").replace(/\s+/g, " ").trim();
}

function stripHtmlTags(val: string): string {
  return normalizeWhitespace(
    val
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&nbsp;/gi, " ")
  );
}

function decodeHtmlEntities(val: string): string {
  return val
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitPersonName(fullName: string): AutoCiteAuthor {
  const cleaned = normalizeWhitespace(fullName).replace(/,$/, "");
  if (!cleaned) {
    return { firstName: "", lastName: "", isOrganization: false };
  }
  // Handle "Last, First Middle"
  if (cleaned.includes(",")) {
    const [last, rest] = cleaned.split(",").map((s) => s.trim());
    const parts = (rest || "").split(/\s+/).filter(Boolean);
    return {
      firstName: parts[0] || "",
      middleName: parts.slice(1).join(" "),
      lastName: last || "",
      isOrganization: false,
    };
  }
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return { firstName: "", lastName: parts[0], isOrganization: true };
  }
  return {
    firstName: parts[0],
    middleName: parts.slice(1, -1).join(" "),
    lastName: parts[parts.length - 1],
    isOrganization: false,
  };
}

function extractDoi(input: string): string | null {
  const trimmed = input.trim();
  const doiMatch = trimmed.match(/(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)?(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)/i);
  return doiMatch ? doiMatch[1].replace(/[.,;)\]]+$/, "") : null;
}

function extractIsbn(input: string): string | null {
  const cleaned = input.trim().replace(/^isbn[:\s-]*/i, "");
  if (!/^[0-9Xx\s-]{10,20}$/.test(cleaned)) return null;
  const compact = cleaned.replace(/[\s-]/g, "").toUpperCase();
  if (/^\d{9}[\dX]$/.test(compact) || /^97[89]\d{10}$/.test(compact)) {
    return compact;
  }
  return null;
}

function extractUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!/^https?:\/\//i.test(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function matchNigerianStatute(query: string): NigerianStatuteEntry | null {
  const q = normalizeWhitespace(query).toLowerCase();
  if (!q) return null;
  const exact = NIGERIAN_STATUTES.find(
    (s) =>
      s.statuteTitle.toLowerCase() === q ||
      s.shortAliases.some((a) => a === q)
  );
  if (exact) return exact;
  return (
    NIGERIAN_STATUTES.find(
      (s) =>
        s.statuteTitle.toLowerCase().includes(q) ||
        s.shortAliases.some((a) => a.includes(q) || q.includes(a))
    ) || null
  );
}

function isPrivateIpAddress(ip: string): boolean {
  const family = net.isIP(ip);
  if (family === 4) {
    const [a, b] = ip.split(".").map(Number);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (family === 6) {
    const lower = ip.toLowerCase();
    if (lower === "::1" || lower === "::" || lower.startsWith("fc") || lower.startsWith("fd") || lower.startsWith("fe80")) {
      return true;
    }
    // IPv4-mapped IPv6
    if (lower.startsWith("::ffff:")) {
      const mapped = lower.slice(7);
      if (net.isIP(mapped) === 4) return isPrivateIpAddress(mapped);
    }
    return false;
  }
  return false;
}

async function assertPublicHttpUrl(urlStr: string): Promise<URL> {
  const parsed = new URL(urlStr);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http:// and https:// URLs are supported.");
  }
  const hostname = parsed.hostname.toLowerCase();
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  ) {
    throw new Error("Private or local URLs cannot be fetched.");
  }
  if (net.isIP(hostname)) {
    if (isPrivateIpAddress(hostname)) {
      throw new Error("Private IP addresses cannot be fetched.");
    }
    return parsed;
  }
  try {
    const records = await dns.lookup(hostname, { all: true });
    if (!records.length) {
      throw new Error("Could not resolve website hostname.");
    }
    for (const rec of records) {
      if (isPrivateIpAddress(rec.address)) {
        throw new Error("URL resolves to a restricted network address.");
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes("restricted")) throw err;
    throw new Error("Could not reach the specified website address.");
  }
  return parsed;
}

async function fetchWithTimeout(url: string, init: RequestInit = {}, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function lookupDoi(doi: string): Promise<AutoCiteResult> {
  const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}?mailto=contact@naltcite.com`;
  const res = await fetchWithTimeout(url, {
    headers: { "User-Agent": "NALT-Cite/1.0 (https://www.naltcite.com; mailto:contact@naltcite.com)" },
  });
  if (!res.ok) {
    throw new Error(res.status === 404 ? `DOI "${doi}" was not found in Crossref.` : "Crossref lookup failed. Please try again.");
  }
  const data = await res.json();
  const work = data?.message;
  if (!work) {
    throw new Error("Crossref returned no metadata for this DOI.");
  }

  const authors: AutoCiteAuthor[] = Array.isArray(work.author)
    ? work.author
        .map((a: any) => {
          if (a.name && !a.family) {
            return { firstName: "", lastName: normalizeWhitespace(a.name), isOrganization: true };
          }
          const givenParts = normalizeWhitespace(a.given).split(/\s+/).filter(Boolean);
          return {
            firstName: givenParts[0] || "",
            middleName: givenParts.slice(1).join(" "),
            lastName: normalizeWhitespace(a.family),
            isOrganization: false,
          };
        })
        .filter((a: AutoCiteAuthor) => a.lastName)
    : [];

  const title = stripHtmlTags(Array.isArray(work.title) ? work.title[0] || "" : work.title || "");
  const journalTitle = stripHtmlTags(
    Array.isArray(work["container-title"]) ? work["container-title"][0] || "" : work["container-title"] || ""
  );
  const year = String(
    work.published?.["date-parts"]?.[0]?.[0] ||
      work["published-print"]?.["date-parts"]?.[0]?.[0] ||
      work["published-online"]?.["date-parts"]?.[0]?.[0] ||
      work.created?.["date-parts"]?.[0]?.[0] ||
      ""
  );
  const volume = normalizeWhitespace(work.volume);
  const issue = normalizeWhitespace(work.issue);
  const pageRaw = normalizeWhitespace(work.page);
  const [startPage = "", endPage = ""] = pageRaw.split(/[-–—]/).map((s) => s.trim());

  const missingFields: string[] = [];
  if (!authors.length) missingFields.push("Author(s)");
  if (!volume) missingFields.push("Volume");
  if (!startPage) missingFields.push("Start Page");

  return {
    detectedType: "doi",
    sourceType: "journalArticle",
    provider: "Crossref",
    summary: title || doi,
    fields: {
      sourceType: "journalArticle",
      authors,
      title,
      journalTitle,
      year,
      volume,
      issue,
      startPage,
      endPage,
      doi: work.DOI || doi,
      isOnlineSource: true,
      webAddress: work.URL || `https://doi.org/${doi}`,
      accessDate: formatTodayAccessDate(),
    },
    missingFields,
  };
}

async function lookupIsbn(isbn: string): Promise<AutoCiteResult> {
  // Primary: Open Library API
  try {
    const olRes = await fetchWithTimeout(
      `https://openlibrary.org/api/books?bibkeys=ISBN:${encodeURIComponent(isbn)}&format=json&jscmd=data`,
      { headers: { "User-Agent": "NALT-Cite/1.0 (https://www.naltcite.com)" } }
    );
    if (olRes.ok) {
      const olData = await olRes.json();
      const book = olData[`ISBN:${isbn}`];
      if (book && book.title) {
        const title = book.subtitle
          ? `${normalizeWhitespace(book.title)}: ${normalizeWhitespace(book.subtitle)}`
          : normalizeWhitespace(book.title);
        const authors: AutoCiteAuthor[] = Array.isArray(book.authors)
          ? book.authors.map((a: any) => splitPersonName(a.name || "")).filter((a: AutoCiteAuthor) => a.lastName)
          : [];
        const publisherName = normalizeWhitespace(book.publishers?.[0]?.name);
        const publishPlace = normalizeWhitespace(book.publish_places?.[0]?.name);
        const publisher = publishPlace && publisherName ? `${publisherName}` : publisherName;
        const yearMatch = String(book.publish_date || "").match(/\b(18|19|20)\d{2}\b/);
        const year = yearMatch ? yearMatch[0] : "";

        const missingFields: string[] = [];
        if (!authors.length) missingFields.push("Author(s)");
        if (!publisher) missingFields.push("Publisher");
        if (!year) missingFields.push("Year");
        missingFields.push("Edition / Pinpoint Page (if applicable)");

        return {
          detectedType: "isbn",
          sourceType: "book",
          provider: "Open Library",
          summary: title,
          fields: {
            sourceType: "book",
            authors,
            title,
            publisher,
            year,
            edition: "",
            page: "",
            isOnlineSource: false,
          },
          missingFields,
        };
      }
    }
  } catch (err) {
    console.debug("Open Library lookup failed, falling back to Google Books:", err);
  }

  // Fallback: Google Books API
  const gbRes = await fetchWithTimeout(
    `https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(isbn)}`
  );
  if (!gbRes.ok) {
    throw new Error("Could not look up ISBN right now. Please try again.");
  }
  const gbData = await gbRes.json();
  const info = gbData?.items?.[0]?.volumeInfo;
  if (!info) {
    throw new Error(`ISBN "${isbn}" was not found in Open Library or Google Books.`);
  }

  const title = info.subtitle
    ? `${normalizeWhitespace(info.title)}: ${normalizeWhitespace(info.subtitle)}`
    : normalizeWhitespace(info.title);
  const authors: AutoCiteAuthor[] = Array.isArray(info.authors)
    ? info.authors.map((name: string) => splitPersonName(name)).filter((a: AutoCiteAuthor) => a.lastName)
    : [];
  const publisher = normalizeWhitespace(info.publisher);
  const yearMatch = String(info.publishedDate || "").match(/\b(18|19|20)\d{2}\b/);
  const year = yearMatch ? yearMatch[0] : "";

  const missingFields: string[] = [];
  if (!authors.length) missingFields.push("Author(s)");
  if (!publisher) missingFields.push("Publisher");
  if (!year) missingFields.push("Year");
  missingFields.push("Edition / Pinpoint Page (if applicable)");

  return {
    detectedType: "isbn",
    sourceType: "book",
    provider: "Google Books",
    summary: title,
    fields: {
      sourceType: "book",
      authors,
      title,
      publisher,
      year,
      edition: "",
      page: "",
      isOnlineSource: false,
    },
    missingFields,
  };
}

function parseMetaTags(html: string): Record<string, string[]> {
  const tags: Record<string, string[]> = {};
  const metaRegex = /<meta\s+[^>]*>/gi;
  let match: RegExpExecArray | null;
  while ((match = metaRegex.exec(html)) !== null) {
    const tag = match[0];
    const keyMatch = tag.match(/(?:name|property|itemprop)\s*=\s*["']([^"']+)["']/i);
    const valMatch = tag.match(/content\s*=\s*["']([^"']*)["']/i);
    if (keyMatch && valMatch) {
      const key = keyMatch[1].toLowerCase().trim();
      const val = decodeHtmlEntities(valMatch[1]);
      if (val) {
        if (!tags[key]) tags[key] = [];
        tags[key].push(val);
      }
    }
  }
  return tags;
}

function parseJsonLd(html: string): Array<Record<string, any>> {
  const blocks: Array<Record<string, any>> = [];
  const scriptRegex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = scriptRegex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim());
      if (Array.isArray(parsed)) {
        blocks.push(...parsed.filter((item) => item && typeof item === "object"));
      } else if (parsed && typeof parsed === "object") {
        if (Array.isArray(parsed["@graph"])) {
          blocks.push(...parsed["@graph"].filter((item: any) => item && typeof item === "object"));
        } else {
          blocks.push(parsed);
        }
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return blocks;
}

function extractLdAuthors(ldBlocks: Array<Record<string, any>>): AutoCiteAuthor[] {
  for (const block of ldBlocks) {
    const rawAuthor = block.author;
    if (!rawAuthor) continue;
    const list = Array.isArray(rawAuthor) ? rawAuthor : [rawAuthor];
    const parsed: AutoCiteAuthor[] = [];
    for (const item of list) {
      if (typeof item === "string") {
        const a = splitPersonName(item);
        if (a.lastName) parsed.push(a);
      } else if (item && typeof item === "object" && item.name) {
        const isOrg = String(item["@type"] || "").toLowerCase().includes("organization");
        parsed.push(
          isOrg
            ? { firstName: "", lastName: normalizeWhitespace(item.name), isOrganization: true }
            : splitPersonName(item.name)
        );
      }
    }
    if (parsed.length) return parsed;
  }
  return [];
}

async function lookupUrl(rawUrl: string): Promise<AutoCiteResult> {
  const parsedUrl = await assertPublicHttpUrl(rawUrl);

  const res = await fetchWithTimeout(parsedUrl.toString(), {
    redirect: "follow",
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; NALT-Cite/1.0; +https://www.naltcite.com)",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    },
  });

  if (!res.ok) {
    throw new Error(`Website returned HTTP ${res.status}. You can still paste the details manually.`);
  }

  // Re-validate final redirected URL against SSRF
  if (res.url && res.url !== parsedUrl.toString()) {
    await assertPublicHttpUrl(res.url);
  }

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("text/html") && !contentType.includes("application/xhtml+xml")) {
    const fallbackTitle = decodeURIComponent(parsedUrl.pathname.split("/").pop() || parsedUrl.hostname);
    return {
      detectedType: "url",
      sourceType: "onlineSource",
      provider: "URL Fallback",
      summary: fallbackTitle,
      fields: {
        sourceType: "onlineSource",
        authors: [],
        title: fallbackTitle,
        websiteTitle: parsedUrl.hostname.replace(/^www\./, ""),
        publisher: "",
        year: String(new Date().getFullYear()),
        url: parsedUrl.toString(),
        accessDate: formatTodayAccessDate(),
      },
      missingFields: ["Author(s)", "Publication Year", "Verify Title"],
    };
  }

  // Read up to ~1.5MB safely
  const rawHtml = (await res.text()).slice(0, 1_500_000);
  const meta = parseMetaTags(rawHtml);
  const ldBlocks = parseJsonLd(rawHtml);

  const firstMeta = (...keys: string[]): string => {
    for (const k of keys) {
      if (meta[k]?.[0]) return meta[k][0];
    }
    return "";
  };

  // Academic journal pages often include citation_doi — auto-upgrade to Crossref if present!
  const embeddedDoi = extractDoi(firstMeta("citation_doi", "dc.identifier", "prism.doi"));
  if (embeddedDoi) {
    try {
      return await lookupDoi(embeddedDoi);
    } catch {
      // Fall back to webpage metadata if Crossref fails
    }
  }

  const htmlTitleMatch = rawHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const htmlTitle = htmlTitleMatch ? decodeHtmlEntities(htmlTitleMatch[1]) : "";
  const ldHeadline = ldBlocks.map((b) => b.headline || b.name).find((v) => typeof v === "string" && v.trim()) || "";

  const title = firstMeta("citation_title", "og:title", "twitter:title", "dc.title") || normalizeWhitespace(ldHeadline) || htmlTitle;
  const hostname = parsedUrl.hostname.replace(/^www\./, "");
  const ldPublisher = ldBlocks
    .map((b) => (typeof b.publisher === "object" ? b.publisher?.name : b.publisher))
    .find((v) => typeof v === "string" && v.trim()) || "";

  const websiteTitle =
    firstMeta("citation_journal_title", "og:site_name", "application-name", "dc.publisher") ||
    normalizeWhitespace(ldPublisher) ||
    hostname;

  const dateCandidate =
    firstMeta(
      "citation_publication_date",
      "citation_date",
      "article:published_time",
      "og:updated_time",
      "publishdate",
      "date",
      "dc.date"
    ) ||
    String(ldBlocks.find((b) => b.datePublished)?.datePublished || "");

  const yearMatch = dateCandidate.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? yearMatch[0] : "";

  let authors: AutoCiteAuthor[] = [];
  const citationAuthors = meta["citation_author"] || [];
  if (citationAuthors.length > 0) {
    authors = citationAuthors.map((n) => splitPersonName(n)).filter((a) => a.lastName);
  } else {
    authors = extractLdAuthors(ldBlocks);
  }
  if (authors.length === 0) {
    const metaAuthor = firstMeta("author", "article:author", "dc.creator");
    if (metaAuthor && !/^https?:\/\//i.test(metaAuthor)) {
      authors = metaAuthor
        .split(/,|;|\band\b/i)
        .map((n) => splitPersonName(n))
        .filter((a) => a.lastName);
    }
  }

  // Detect academic citation meta tags on journal webpages
  const isAcademicArticle = Boolean(firstMeta("citation_journal_title"));
  if (isAcademicArticle) {
    const journalTitle = firstMeta("citation_journal_title");
    const volume = firstMeta("citation_volume");
    const issue = firstMeta("citation_issue");
    const startPage = firstMeta("citation_firstpage");
    const endPage = firstMeta("citation_lastpage");

    const missingFields: string[] = [];
    if (!authors.length) missingFields.push("Author(s)");
    if (!volume) missingFields.push("Volume");
    if (!startPage) missingFields.push("Start Page");

    return {
      detectedType: "url",
      sourceType: "journalArticle",
      provider: "Academic Page Metadata",
      summary: title || hostname,
      fields: {
        sourceType: "journalArticle",
        authors,
        title,
        journalTitle,
        year,
        volume,
        issue,
        startPage,
        endPage,
        doi: embeddedDoi || "",
        isOnlineSource: true,
        webAddress: parsedUrl.toString(),
        accessDate: formatTodayAccessDate(),
      },
      missingFields,
    };
  }

  const missingFields: string[] = [];
  if (!authors.length) missingFields.push("Author(s)");
  if (!year) missingFields.push("Publication Year");

  return {
    detectedType: "url",
    sourceType: "onlineSource",
    provider: "Webpage Metadata",
    summary: title || hostname,
    fields: {
      sourceType: "onlineSource",
      authors,
      title,
      websiteTitle,
      publisher: normalizeWhitespace(ldPublisher),
      year,
      url: parsedUrl.toString(),
      accessDate: formatTodayAccessDate(),
    },
    missingFields,
  };
}

export async function resolveAutoCite(rawInput: string): Promise<AutoCiteResult> {
  const input = normalizeWhitespace(rawInput);
  if (!input) {
    throw new Error("Please paste a DOI, ISBN, web link, or Nigerian statute name.");
  }

  // 1. DOI lookup (Crossref)
  const doi = extractDoi(input);
  if (doi) {
    return await lookupDoi(doi);
  }

  // 2. ISBN lookup (Open Library -> Google Books)
  const isbn = extractIsbn(input);
  if (isbn) {
    return await lookupIsbn(isbn);
  }

  // 3. URL lookup (HTML Open Graph / JSON-LD / Academic meta scraper)
  const url = extractUrl(input);
  if (url) {
    return await lookupUrl(url);
  }

  // 4. Nigerian Statute quick-match
  const statute = matchNigerianStatute(input);
  if (statute) {
    return {
      detectedType: "statute",
      sourceType: "statute",
      provider: "NALT Nigerian Statutes Index",
      summary: `${statute.statuteTitle} ${statute.year}`,
      fields: {
        sourceType: "statute",
        statuteTitle: statute.statuteTitle,
        year: statute.year,
        cap: statute.cap || "",
        jurisdiction: statute.jurisdiction,
        section: "",
      },
      missingFields: ["Section (if citing a specific provision)"],
    };
  }

  throw new Error(
    "Could not recognize that input. Paste a DOI (10.xxxx/...), ISBN (978...), URL (https://...), or a Nigerian statute name (e.g. CAMA 2020)."
  );
}
