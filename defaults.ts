import { uid } from "@/lib/utils";
import type { AthleteLevel, DossierData, FileCategory, PackageBenefit, SocialPlatform, SponsorPackage } from "./types";

export const LEVEL_OPTIONS: { value: AthleteLevel; label: string; hint: string }[] = [
  { value: "amateur", label: "Amateur", hint: "Compétitions régionales / nationales, activité à côté" },
  { value: "semi-pro", label: "Semi-pro", hint: "Niveau national / international, revenus partiels du sport" },
  { value: "pro", label: "Pro", hint: "Le sport est ton métier" },
];

export const SOCIAL_PLATFORMS: { value: SocialPlatform; label: string; placeholder: string }[] = [
  { value: "instagram", label: "Instagram", placeholder: "@tonpseudo" },
  { value: "tiktok", label: "TikTok", placeholder: "@tonpseudo" },
  { value: "youtube", label: "YouTube", placeholder: "@tachaine" },
  { value: "linkedin", label: "LinkedIn", placeholder: "linkedin.com/in/…" },
  { value: "strava", label: "Strava", placeholder: "strava.com/athletes/…" },
  { value: "facebook", label: "Facebook", placeholder: "facebook.com/…" },
  { value: "x", label: "X (Twitter)", placeholder: "@tonpseudo" },
  { value: "website", label: "Site web", placeholder: "https://…" },
];

export const FILE_CATEGORIES: Record<FileCategory, { label: string; kind: "photo" | "document" }> = {
  portrait: { label: "Portrait", kind: "photo" },
  action: { label: "Action", kind: "photo" },
  lifestyle: { label: "Lifestyle", kind: "photo" },
  logo: { label: "Logo perso", kind: "photo" },
  bio: { label: "Bio", kind: "document" },
  palmares: { label: "Palmarès", kind: "document" },
  resultats: { label: "Résultats", kind: "document" },
  stats: { label: "Stats / audience", kind: "document" },
  temoignages: { label: "Témoignages", kind: "document" },
  autre: { label: "Autre", kind: "document" },
};

/** Contreparties proposées en un clic */
export const BENEFIT_SUGGESTIONS: string[] = [
  "Logo sur la tenue de compétition",
  "Logo sur le matériel / véhicule",
  "Mention du partenaire sur les réseaux",
  "1 post dédié par mois",
  "2 stories par mois",
  "Tag dans les publications de compétition",
  "Logo sur le site web",
  "Invitations VIP aux compétitions",
  "Contenu photo/vidéo exclusif",
  "Intervention / conférence en entreprise",
  "Journée sport avec vos équipes",
  "Droit d'utilisation de l'image",
  "Naming du projet sportif",
  "Rapport de visibilité trimestriel",
];

const b = (label: string): PackageBenefit => ({ id: uid(), label });

/** Multiplicateur de prix selon le niveau (hypothèse, à ajuster) */
const LEVEL_MULTIPLIER: Record<AthleteLevel, number> = { amateur: 0.4, "semi-pro": 1, pro: 3 };

function roundPrice(n: number) {
  if (n < 1000) return Math.round(n / 50) * 50;
  return Math.round(n / 250) * 250;
}

export function defaultPackages(level: AthleteLevel | null = "semi-pro"): SponsorPackage[] {
  const m = LEVEL_MULTIPLIER[level ?? "semi-pro"];
  return [
    {
      id: uid(),
      name: "Bronze",
      price: roundPrice(1500 * m),
      period: "saison",
      highlighted: false,
      benefits: [b("Mention du partenaire sur les réseaux"), b("Logo sur le site web"), b("Rapport de visibilité en fin de saison")],
    },
    {
      id: uid(),
      name: "Argent",
      price: roundPrice(4000 * m),
      period: "saison",
      highlighted: false,
      benefits: [
        b("Logo sur la tenue (manche)"),
        b("1 post dédié par mois"),
        b("Tag dans les publications de compétition"),
        b("Logo sur le site web"),
      ],
    },
    {
      id: uid(),
      name: "Or",
      price: roundPrice(8000 * m),
      period: "saison",
      highlighted: true,
      benefits: [
        b("Logo principal sur la tenue de compétition"),
        b("2 posts + 4 stories par mois"),
        b("Contenu photo/vidéo exclusif"),
        b("2 invitations VIP aux compétitions"),
        b("Rapport de visibilité trimestriel"),
      ],
    },
    {
      id: uid(),
      name: "Platine",
      price: roundPrice(15000 * m),
      period: "saison",
      highlighted: false,
      benefits: [
        b("Naming du projet sportif"),
        b("Logo principal tenue + matériel"),
        b("Intervention / conférence en entreprise"),
        b("Droit d'utilisation de l'image"),
        b("Visibilité prioritaire sur tous les contenus"),
      ],
    },
  ];
}

export function emptyDossierData(): DossierData {
  return {
    profile: {
      firstName: "",
      lastName: "",
      sport: "",
      discipline: "",
      level: null,
      city: "",
      age: null,
      seasonGoal: "",
      contactEmail: "",
      contactPhone: "",
      socials: [{ id: uid(), platform: "instagram", handle: "", followers: null, estimated: false }],
    },
    personality: null,
    coverPhotoId: null,
    notes: "",
    packages: defaultPackages("semi-pro"),
    currency: "EUR",
  };
}

export const SPORT_SUGGESTIONS = [
  "Athlétisme", "Trail", "Triathlon", "Cyclisme", "VTT", "Natation", "Tennis", "Golf", "Ski alpin",
  "Escalade", "Surf", "Voile", "Équitation", "Boxe", "Judo", "Football", "Basketball", "Handball",
  "Rugby", "Padel", "Esport", "Skateboard", "Kitesurf", "Aviron",
];
