import type { PersonalityId } from "@/lib/personalities";

export type AthleteLevel = "amateur" | "semi-pro" | "pro";

export type SocialPlatform = "instagram" | "tiktok" | "youtube" | "linkedin" | "x" | "facebook" | "strava" | "website";

export interface SocialAccount {
  id: string;
  platform: SocialPlatform;
  /** @pseudo ou URL */
  handle: string;
  followers: number | null;
  /** true = estimation (affichée « ~ » dans le dossier) */
  estimated: boolean;
}

export interface AthleteProfile {
  firstName: string;
  lastName: string;
  sport: string;
  discipline: string;
  level: AthleteLevel | null;
  city: string;
  age: number | null;
  /** Objectif principal de la saison : aide l'IA à construire le pitch */
  seasonGoal: string;
  contactEmail: string;
  contactPhone: string;
  socials: SocialAccount[];
}

export type FileKind = "photo" | "document";

export type PhotoCategory = "portrait" | "action" | "lifestyle" | "logo";
export type DocumentCategory = "bio" | "palmares" | "resultats" | "stats" | "temoignages" | "autre";
export type FileCategory = PhotoCategory | DocumentCategory;

export interface DossierFile {
  id: string;
  dossierId: string;
  kind: FileKind;
  category: FileCategory;
  name: string;
  mimeType: string;
  size: number;
  /** Chemin dans le bucket Supabase Storage (ou blob: URL en mode démo) */
  storagePath: string;
  /** URL d'affichage (signée, temporaire) — non persistée */
  previewUrl?: string;
  /** Texte extrait (rempli lors de la génération IA) */
  extractedText?: string | null;
  createdAt: string;
}

export interface PackageBenefit {
  id: string;
  label: string;
}

export interface SponsorPackage {
  id: string;
  name: string;
  price: number;
  period: "saison" | "an" | "événement" | "mois";
  /** Mis en avant comme « recommandé » */
  highlighted: boolean;
  benefits: PackageBenefit[];
}

/** Textes générés par l'IA (éditables) — remplis à l'étape 4 */
export interface GeneratedContent {
  hook: string;
  bio: string;
  values: string[];
  achievements: string[];
  audience: string;
  whySponsor: string[];
  packageDescriptions: Record<string, string>;
  callToAction: string;
  generatedAt: string;
  model: string;
}

/** Contenu saisi dans le wizard (colonne `data` en base) */
export interface DossierData {
  profile: AthleteProfile;
  personality: PersonalityId | null;
  coverPhotoId: string | null;
  /** Texte libre collé par l'athlète (palmarès, bio…) en complément des fichiers */
  notes: string;
  packages: SponsorPackage[];
  currency: "EUR" | "CHF" | "USD" | "CAD";
}

export type DossierStatus = "draft" | "generated" | "exported";

export interface Dossier {
  id: string;
  userId: string | null;
  title: string;
  version: number;
  parentId: string | null;
  status: DossierStatus;
  currentStep: number;
  data: DossierData;
  generated: GeneratedContent | null;
  files: DossierFile[];
  createdAt: string;
  updatedAt: string;
}

export type DossierSummary = Pick<
  Dossier,
  "id" | "title" | "version" | "status" | "currentStep" | "updatedAt" | "createdAt" | "parentId"
> & { personality: PersonalityId | null; athleteName: string; sport: string };
