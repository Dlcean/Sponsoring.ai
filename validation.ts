import { z } from "zod";
import { PERSONALITY_IDS } from "@/lib/personalities";
import type { Dossier } from "./types";

/** Validation par étape : bloque « Suivant » seulement sur l'essentiel. */
export const profileStepSchema = z.object({
  profile: z.object({
    firstName: z.string().trim().min(1, "Ton prénom est requis"),
    lastName: z.string().trim().min(1, "Ton nom est requis"),
    sport: z.string().trim().min(1, "Indique ton sport"),
    level: z.enum(["amateur", "semi-pro", "pro"], { message: "Choisis ton niveau" }),
    age: z.number().int().min(8, "Âge invalide").max(99, "Âge invalide").nullable(),
    contactEmail: z.union([z.literal(""), z.email("E-mail invalide")]),
  }),
  personality: z.enum(PERSONALITY_IDS, { message: "Choisis un style pour ton dossier" }),
});

export const packagesStepSchema = z.object({
  packages: z
    .array(
      z.object({
        name: z.string().trim().min(1, "Nom du package requis"),
        price: z.number().min(0, "Montant invalide"),
        benefits: z.array(z.object({ label: z.string() })).min(1, "Ajoute au moins une contrepartie"),
      })
    )
    .min(1, "Ajoute au moins un package"),
});

export type StepErrors = Record<string, string>;

function flatten(error: z.ZodError): StepErrors {
  const out: StepErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Retourne les erreurs bloquantes de l'étape (objet vide = OK). */
export function validateStep(step: number, dossier: Dossier): StepErrors {
  const d = dossier.data;
  if (step === 0) {
    const r = profileStepSchema.safeParse({ profile: d.profile, personality: d.personality });
    return r.success ? {} : flatten(r.error);
  }
  if (step === 1) {
    // Les fichiers sont recommandés mais pas obligatoires (l'athlète peut coller du texte)
    return {};
  }
  if (step === 2) {
    const r = packagesStepSchema.safeParse({ packages: d.packages });
    return r.success ? {} : flatten(r.error);
  }
  return {};
}

/** Score de complétude (0–100) pour guider l'athlète */
export function completeness(dossier: Dossier) {
  const p = dossier.data.profile;
  const photos = dossier.files.filter((f) => f.kind === "photo");
  const docs = dossier.files.filter((f) => f.kind === "document");
  const checks = [
    { ok: !!p.firstName && !!p.lastName, label: "Nom et prénom" },
    { ok: !!p.sport, label: "Sport" },
    { ok: !!p.level, label: "Niveau" },
    { ok: !!dossier.data.personality, label: "Style du dossier" },
    { ok: p.socials.some((s) => s.handle && s.followers), label: "Au moins un réseau avec ses abonnés" },
    { ok: !!p.contactEmail || !!p.contactPhone, label: "Un moyen de contact" },
    { ok: photos.length > 0, label: "Au moins une photo" },
    { ok: photos.length >= 3, label: "3 photos ou plus (portrait, action, lifestyle)" },
    { ok: docs.length > 0 || dossier.data.notes.trim().length > 40, label: "Bio ou palmarès (fichier ou texte)" },
    { ok: dossier.data.packages.length >= 2, label: "Au moins 2 packages" },
  ];
  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
  return { score, checks };
}
