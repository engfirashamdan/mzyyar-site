import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  email: z.string().trim().email().max(320),
  password: z.string().min(6).max(72),
  fullName: z.string().trim().min(1).max(120).optional(),
});

const Auth = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) navigate("/admin", { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ email, password, fullName: mode === "signup" ? fullName : undefined });
    if (!parsed.success) {
      toast({ title: "Invalid input", description: parsed.error.errors[0]?.message ?? "Please review fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/admin`,
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        toast({ title: "Account created", description: "You're signed in." });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      navigate("/admin", { replace: true });
    } catch (err: any) {
      toast({ title: "Authentication failed", description: err.message ?? "Please try again", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container-tight py-20 md:py-28">
      <div className="mx-auto max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-navy">
              {mode === "signin" ? "Sign in" : "Create account"}
            </CardTitle>
            <p className="text-sm text-foreground-muted">
              Admin dashboard access for managing content.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
              </div>
              <Button type="submit" variant="teal" className="w-full" disabled={submitting}>
                {submitting ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm text-foreground-muted">
              {mode === "signin" ? (
                <>
                  No account?{" "}
                  <button className="text-teal hover:underline" onClick={() => setMode("signup")}>Create one</button>
                </>
              ) : (
                <>
                  Already registered?{" "}
                  <button className="text-teal hover:underline" onClick={() => setMode("signin")}>Sign in</button>
                </>
              )}
            </div>
            <p className="mt-6 text-xs text-foreground-muted text-center">
              <Link to="/" className="hover:text-teal">← Back to website</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Auth;