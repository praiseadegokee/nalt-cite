import { ReactNode, useState } from "react";
import { Link } from "wouter";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Lock, ShieldAlert, Loader2, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export interface AdminAuthStatus {
  adminEnabled: boolean;
  loginRequired: boolean;
  authenticated: boolean;
}

export function useAdminStatus() {
  return useQuery<AdminAuthStatus>({
    queryKey: ["/api/admin/status"],
    queryFn: async () => {
      const res = await fetch("/api/admin/status", { credentials: "include" });
      if (!res.ok) {
        return { adminEnabled: false, loginRequired: true, authenticated: false };
      }
      return res.json();
    },
    staleTime: 30_000,
    retry: false,
  });
}

export default function AdminGuard({ children }: { children: ReactNode }) {
  const { data: status, isLoading } = useAdminStatus();
  const queryClient = useQueryClient();
  const [passkey, setPasskey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Loader2 className="h-4 w-4 animate-spin text-[#1c3877]" />
          <span>Verifying access...</span>
        </div>
      </div>
    );
  }

  if (!status?.adminEnabled) {
    return (
      <div className="min-h-[70vh] bg-[#F8FAFC] flex items-center justify-center px-4">
        <Card className="max-w-md w-full border-slate-200 shadow-sm">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-[#1c3877]">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <CardTitle className="font-serif text-xl text-slate-900">Access Restricted</CardTitle>
            <CardDescription className="text-slate-600">
              Administrative management is disabled in production.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pt-2">
            <Button asChild className="bg-[#1c3877] hover:bg-[#0f2047]">
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Return to Home
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!status.authenticated) {
    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSubmitting(true);
      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ passkey }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.message || "Authentication failed.");
          return;
        }
        setPasskey("");
        await queryClient.invalidateQueries({ queryKey: ["/api/admin/status"] });
      } catch {
        setError("Network error while verifying passkey.");
      } finally {
        setSubmitting(false);
      }
    };

    return (
      <div className="min-h-[70vh] bg-[#F8FAFC] flex items-center justify-center px-4">
        <Card className="max-w-md w-full border-slate-200 shadow-sm">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#1c3877]/10 flex items-center justify-center text-[#1c3877]">
              <Lock className="h-5 w-5" />
            </div>
            <CardTitle className="font-serif text-xl text-slate-900">Admin Authentication</CardTitle>
            <CardDescription className="text-slate-600">
              Enter the NALT Cite administrator passkey to access management tools.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Input
                  type="password"
                  placeholder="Enter admin passkey"
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  autoFocus
                  required
                />
                {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
              </div>
              <Button
                type="submit"
                disabled={submitting || !passkey.trim()}
                className="w-full bg-[#1c3877] hover:bg-[#0f2047]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Sign In to Admin"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
