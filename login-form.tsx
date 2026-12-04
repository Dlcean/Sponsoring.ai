"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";

type Mode = "magic" | "password";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard";
  const [mode, setMode] = useState<Mode>("magic");
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  if (!isSupabaseConfigured) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Mode démo</CardTitle>
          <CardDescription>
            Supabase n&apos;est pas configuré : l&apos;app fonctionne sans compte et enregistre les brouillons dans ce
            navigateur. Renseigne les variables d&apos;environnement pour activer l&apos;authentification (voir README).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="brand" className="w-full">
            <Link href="/dashboard">Continuer en mode démo</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const supabase = createClient();
  const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
        if (error) throw error;
        setSent(true);
      } else if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
        if (error) throw error;
        if (data.session) router.replace(next);
        else setSent(true);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next);
        router.refresh();
      }
    } catch (err) {
      toast.error("Connexion impossible", { description: err instanceof Error ? err.message : undefined });
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="bg-brand/10 text-brand mx-auto mb-2 flex size-12 items-center justify-center rounded-full">
            <Mail className="size-6" />
          </div>
          <CardTitle>Vérifie ta boîte mail</CardTitle>
          <CardDescription>
            On a envoyé un lien à <strong>{email}</strong>. Clique dessus pour accéder à ton espace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="ghost" onClick={() => setSent(false)}>
            Utiliser une autre adresse
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl">{isSignUp ? "Crée ton espace athlète" : "Bon retour !"}</CardTitle>
        <CardDescription>Tes dossiers sont sauvegardés automatiquement dans ton espace.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="bg-secondary mb-5 grid grid-cols-2 rounded-lg p-1 text-sm">
          {(["magic", "password"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn("rounded-md py-1.5 font-medium transition", mode === m ? "bg-background shadow-sm" : "text-muted-foreground")}
            >
              {m === "magic" ? "Lien magique" : "Mot de passe"}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="toi@email.com" />
          </div>
          {mode === "password" && (
            <div className="grid gap-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={8}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          )}
          <Button type="submit" variant="brand" size="lg" disabled={loading}>
            {loading && <Loader2 className="animate-spin" />}
            {mode === "magic" ? "Recevoir mon lien" : isSignUp ? "Créer mon compte" : "Se connecter"}
          </Button>
        </form>
        {mode === "password" && (
          <p className="text-muted-foreground mt-4 text-center text-sm">
            {isSignUp ? "Déjà un compte ?" : "Pas encore de compte ?"}{" "}
            <button type="button" className="text-foreground font-medium underline-offset-4 hover:underline" onClick={() => setIsSignUp((v) => !v)}>
              {isSignUp ? "Se connecter" : "S'inscrire"}
            </button>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
