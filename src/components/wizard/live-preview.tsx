"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { CoverPreview } from "@/components/dossier/cover-preview";
import { completeness } from "@/lib/dossier/validation";
import { getPersonality } from "@/lib/personalities";
import { useWizard } from "./wizard-context";

export function LivePreview() {
  const { dossier } = useWizard();
  const { profile, personality, coverPhotoId } = dossier.data;
  const cover = dossier.files.find((f) => f.id === coverPhotoId);
  const { score, checks } = completeness(dossier);
  const p = getPersonality(personality);

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Aperçu en direct</span>
          {personality && (
            <span className="text-muted-foreground text-xs">
              {p.emoji} {p.label}
            </span>
          )}
        </div>
        <CoverPreview
          personality={personality}
          name={`${profile.firstName} ${profile.lastName}`}
          sport={profile.sport}
          discipline={profile.discipline}
          photoUrl={cover?.previewUrl}
          hook={dossier.generated?.hook}
          compact
        />
      </div>

      <div className="bg-card rounded-xl border p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold">Qualité du dossier</span>
          <span className="text-brand text-sm font-bold">{score} %</span>
        </div>
        <ul className="space-y-1.5">
          {checks.map((c) => (
            <li key={c.label} className="flex items-start gap-2 text-xs">
              {c.ok ? (
                <CheckCircle2 className="text-success mt-px size-3.5 shrink-0" />
              ) : (
                <Circle className="text-muted-foreground/50 mt-px size-3.5 shrink-0" />
              )}
              <span className={c.ok ? "text-muted-foreground line-through decoration-1" : ""}>{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
