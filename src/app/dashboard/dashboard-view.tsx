"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Copy, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { WIZARD_STEPS } from "@/components/wizard/steps-config";
import { getRepository } from "@/lib/dossier/repository";
import type { DossierSummary } from "@/lib/dossier/types";
import { getPersonality } from "@/lib/personalities";

const STATUS: Record<DossierSummary["status"], { label: string; variant: "secondary" | "brand" | "default" }> = {
  draft: { label: "Brouillon", variant: "secondary" },
  generated: { label: "Généré", variant: "brand" },
  exported: { label: "Exporté", variant: "default" },
};

export function DashboardView() {
  const repo = getRepository();
  const router = useRouter();
  const [items, setItems] = useState<DossierSummary[] | null>(null);

  const load = () =>
    repo
      .list()
      .then(setItems)
      .catch((e) => {
        toast.error("Impossible de charger tes dossiers", { description: e.message });
        setItems([]);
      });

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function duplicate(id: string) {
    const d = await repo.duplicate(id);
    toast.success(`Version ${d.version} créée`);
    router.push(`/dossiers/${d.id}`);
  }

  async function remove(d: DossierSummary) {
    // Suppression en deux temps via toast : pas de boîte de dialogue bloquante
    toast(`Supprimer « ${d.athleteName || d.title} » v${d.version} ?`, {
      action: {
        label: "Supprimer",
        onClick: async () => {
          await repo.remove(d.id);
          setItems((list) => list?.filter((x) => x.id !== d.id) ?? null);
          toast.success("Dossier supprimé");
        },
      },
    });
  }

  return (
    <div className="min-h-dvh">
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Logo href="/dashboard" />
          {repo.mode === "supabase" ? (
            <form action="/auth/signout" method="post">
              <Button variant="ghost" size="sm" type="submit">
                <LogOut /> Déconnexion
              </Button>
            </form>
          ) : (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800">Mode démo</span>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Mes dossiers</h1>
            <p className="text-muted-foreground mt-1">Crée plusieurs versions pour adapter ton dossier à chaque entreprise ou marque.</p>
          </div>
          <Button asChild variant="brand" size="lg">
            <Link href="/dossiers/new">
              <Plus /> Nouveau dossier
            </Link>
          </Button>
        </div>

        <div className="mt-8">
          {items === null ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1].map((i) => (
                <div key={i} className="bg-secondary h-36 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed px-6 py-16 text-center">
              <p className="text-lg font-semibold">Aucun dossier pour l&apos;instant</p>
              <p className="text-muted-foreground mt-1 text-sm">Lance-toi : ton premier dossier est prêt en moins de 10 minutes.</p>
              <Button asChild variant="brand" className="mt-6">
                <Link href="/dossiers/new">
                  <Plus /> Créer mon premier dossier
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {items.map((d) => {
                const p = getPersonality(d.personality);
                const status = STATUS[d.status];
                return (
                  <li key={d.id} className="bg-card overflow-hidden rounded-2xl border shadow-xs">
                    <div className="h-2" style={{ background: `linear-gradient(90deg, ${p.palette.primary}, ${p.palette.accent})` }} />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-lg font-semibold">{d.athleteName || "Athlète sans nom"}</p>
                          <p className="text-muted-foreground truncate text-sm">
                            {[d.sport, d.personality && `${p.emoji} ${p.label}`].filter(Boolean).join(" · ") || "Profil à compléter"}
                          </p>
                        </div>
                        <div className="flex shrink-0 gap-1.5">
                          <Badge variant="outline">v{d.version}</Badge>
                          <Badge variant={status.variant}>{status.label}</Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground mt-3 text-xs">
                        Étape {d.currentStep + 1}/{WIZARD_STEPS.length} · {WIZARD_STEPS[d.currentStep]?.label} · modifié le{" "}
                        {new Date(d.updatedAt).toLocaleDateString("fr-CH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                      </p>
                      <div className="mt-4 flex gap-2">
                        <Button asChild size="sm">
                          <Link href={`/dossiers/${d.id}`}>
                            <Pencil /> Continuer
                          </Link>
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => duplicate(d.id)}>
                          <Copy /> Nouvelle version
                        </Button>
                        <Button size="icon" variant="ghost" className="ml-auto size-8" aria-label="Supprimer" onClick={() => remove(d)}>
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
