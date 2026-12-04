"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WizardProvider } from "@/components/wizard/wizard-context";
import { WizardShell } from "@/components/wizard/wizard-shell";
import { getRepository } from "@/lib/dossier/repository";
import type { Dossier } from "@/lib/dossier/types";

export default function DossierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [dossier, setDossier] = useState<Dossier | null | undefined>(undefined);

  useEffect(() => {
    getRepository()
      .get(id)
      .then(setDossier)
      .catch(() => setDossier(null));
  }, [id]);

  if (dossier === undefined) {
    return (
      <div className="text-muted-foreground flex min-h-dvh items-center justify-center gap-2 text-sm">
        <Loader2 className="size-4 animate-spin" /> Chargement du dossier…
      </div>
    );
  }

  if (dossier === null) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-semibold">Dossier introuvable</p>
        <Button asChild>
          <Link href="/dashboard">Retour à mes dossiers</Link>
        </Button>
      </div>
    );
  }

  return (
    <WizardProvider initial={dossier}>
      <WizardShell />
    </WizardProvider>
  );
}
