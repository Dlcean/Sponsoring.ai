"use client";

import { AlertTriangle, CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CoverPreview } from "@/components/dossier/cover-preview";
import { completeness } from "@/lib/dossier/validation";
import { getPersonality } from "@/lib/personalities";
import { Section } from "../field";
import { useWizard } from "../wizard-context";

/** Sections du dossier généré (ordre des pages PDF / slides) */
export const DOSSIER_SECTIONS = [
  { title: "Couverture", desc: "Grande photo, nom, sport et accroche" },
  { title: "Présentation", desc: "Bio, valeurs et personnalité" },
  { title: "Palmarès & résultats", desc: "Tes meilleures performances mises en valeur" },
  { title: "Audience & visibilité", desc: "Réseaux, engagement, communauté" },
  { title: "Offres de sponsoring", desc: "Tableau clair des packages" },
  { title: "Pourquoi me sponsoriser", desc: "Arguments personnalisés pour chaque partenaire" },
  { title: "Contact", desc: "Coordonnées et appel à l'action" },
];

export function GenerateStep() {
  const { dossier } = useWizard();
  const { profile, personality, coverPhotoId } = dossier.data;
  const cover = dossier.files.find((f) => f.id === coverPhotoId);
  const { score, checks } = completeness(dossier);
  const missing = checks.filter((c) => !c.ok);
  const p = getPersonality(personality);

  return (
    <div className="space-y-6">
      <CoverPreview
        personality={personality}
        name={`${profile.firstName} ${profile.lastName}`}
        sport={profile.sport}
        discipline={profile.discipline}
        photoUrl={cover?.previewUrl}
        hook={dossier.generated?.hook}
      />

      <Section title="Prêt à générer ?" description={`Style ${p.emoji} ${p.label} · ton : ${p.tone.voice.split(".")[0].toLowerCase()}.`}>
        {missing.length === 0 ? (
          <p className="text-success flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 className="size-4" /> Tout est prêt, ton dossier sera complet.
          </p>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="flex items-center gap-2 font-medium">
              <AlertTriangle className="size-4" /> Dossier complet à {score} %. Tu peux générer maintenant, mais il manque :
            </p>
            <ul className="mt-2 list-disc space-y-0.5 pl-6 text-xs">
              {missing.map((m) => (
                <li key={m.label}>{m.label}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button variant="brand" size="lg" disabled>
            <Sparkles /> Générer mon dossier
          </Button>
          <Badge variant="secondary">Génération IA : prochaine étape du développement</Badge>
        </div>
      </Section>

      <Section title="Ce que contiendra ton dossier">
        <ol className="grid gap-3 sm:grid-cols-2">
          {DOSSIER_SECTIONS.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-xl border p-3">
              <span className="bg-secondary flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="text-muted-foreground text-xs">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
