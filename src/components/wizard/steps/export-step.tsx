"use client";

import Link from "next/link";
import { FileDown, Presentation, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useWizard } from "../wizard-context";

const EXPORTS = [
  { icon: FileText, title: "Dossier PDF", desc: "Le dossier complet, mis en page selon ton style. Idéal à joindre à un e-mail." },
  { icon: Presentation, title: "Deck PowerPoint", desc: "Les slides éditables (.pptx) pour présenter en rendez-vous." },
  { icon: FileDown, title: "Slides en PDF", desc: "Le deck en PDF, lisible partout, même sur mobile." },
];

export function ExportStep() {
  const { dossier } = useWizard();
  const ready = dossier.status !== "draft";
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {EXPORTS.map((e) => (
          <div key={e.title} className="bg-card flex flex-col rounded-2xl border p-5">
            <span className="bg-brand/10 text-brand flex size-11 items-center justify-center rounded-xl">
              <e.icon className="size-5" />
            </span>
            <p className="mt-4 font-semibold">{e.title}</p>
            <p className="text-muted-foreground mt-1 flex-1 text-sm">{e.desc}</p>
            <Button className="mt-4" variant="outline" disabled={!ready}>
              Télécharger
            </Button>
          </div>
        ))}
      </div>
      {!ready && (
        <p className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
          <Badge variant="secondary">Bientôt</Badge> Les exports seront disponibles une fois le dossier généré.
        </p>
      )}
      <Button asChild variant="ghost">
        <Link href="/dashboard">Retour à mes dossiers</Link>
      </Button>
    </div>
  );
}
