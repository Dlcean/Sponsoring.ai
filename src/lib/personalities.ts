/**
 * Templates de personnalité.
 *
 * Une seule source de vérité partagée par :
 *  - le wizard (sélection + aperçu),
 *  - la génération IA (ton de rédaction → `tone`),
 *  - les exports PDF / PPTX (couleurs, polices, mise en page → `palette`, `fonts`, `layout`).
 */

export const PERSONALITY_IDS = ["dynamique", "elegant", "authentique", "competiteur", "minimaliste"] as const;
export type PersonalityId = (typeof PERSONALITY_IDS)[number];

export interface Personality {
  id: PersonalityId;
  label: string;
  emoji: string;
  /** Une phrase pour aider l'athlète à se reconnaître */
  description: string;
  /** Exemple d'accroche de couverture (remplacée par l'IA) */
  sampleHook: string;
  palette: {
    background: string;
    surface: string;
    primary: string;
    accent: string;
    text: string;
    muted: string;
    /** Texte posé sur la couleur primaire */
    onPrimary: string;
  };
  fonts: {
    /** Variable CSS next/font utilisée pour les aperçus web */
    headingVar: string;
    bodyVar: string;
    /** Nom Google Fonts, pour l'enregistrement dans @react-pdf et pptxgenjs */
    heading: string;
    body: string;
    headingUppercase: boolean;
  };
  layout: {
    /** Style de couverture */
    cover: "fullbleed" | "split" | "framed" | "diagonal" | "whitespace";
    radius: number;
    /** Densité visuelle : influence marges et tailles de photo */
    density: "airy" | "balanced" | "bold";
  };
  /** Consignes de rédaction données à l'IA */
  tone: {
    voice: string;
    guidelines: string[];
    avoid: string[];
  };
}

export const PERSONALITIES: Record<PersonalityId, Personality> = {
  dynamique: {
    id: "dynamique",
    label: "Dynamique & Énergique",
    emoji: "⚡",
    description: "Tu vis à 200 %, tu aimes l'action, l'adrénaline et partager ton énergie.",
    sampleHook: "Chaque course est une décharge d'énergie. Branchez-vous.",
    palette: {
      background: "#0B0B0F",
      surface: "#17171F",
      primary: "#FF4D00",
      accent: "#FFD400",
      text: "#FFFFFF",
      muted: "#A1A1AA",
      onPrimary: "#0B0B0F",
    },
    fonts: {
      headingVar: "var(--font-bebas)",
      bodyVar: "var(--font-inter)",
      heading: "Bebas Neue",
      body: "Inter",
      headingUppercase: true,
    },
    layout: { cover: "diagonal", radius: 4, density: "bold" },
    tone: {
      voice: "Énergique, rythmé, phrases courtes et verbes d'action. Tutoiement de l'univers sportif, vouvoiement du sponsor.",
      guidelines: ["Phrases courtes et percutantes", "Vocabulaire du mouvement et de la vitesse", "Chiffres mis en avant"],
      avoid: ["Longues phrases", "Ton administratif"],
    },
  },
  elegant: {
    id: "elegant",
    label: "Élégant & Premium",
    emoji: "✦",
    description: "Tu soignes chaque détail, tu incarnes l'excellence et l'exigence.",
    sampleHook: "L'excellence n'est pas un acte, c'est une habitude.",
    palette: {
      background: "#0E0E10",
      surface: "#1A1A1D",
      primary: "#C8A96A",
      accent: "#F5F1EA",
      text: "#F5F1EA",
      muted: "#9C968C",
      onPrimary: "#0E0E10",
    },
    fonts: {
      headingVar: "var(--font-playfair)",
      bodyVar: "var(--font-inter)",
      heading: "Playfair Display",
      body: "Inter",
      headingUppercase: false,
    },
    layout: { cover: "framed", radius: 0, density: "airy" },
    tone: {
      voice: "Raffiné, posé, précis. Vocabulaire de l'exigence et du savoir-faire. Vouvoiement.",
      guidelines: ["Sobriété et précision", "Valoriser le prestige et l'exclusivité", "Peu d'adjectifs mais bien choisis"],
      avoid: ["Emojis", "Superlatifs à répétition", "Familiarité"],
    },
  },
  authentique: {
    id: "authentique",
    label: "Authentique & Humain",
    emoji: "🤝",
    description: "Ton histoire, tes valeurs et ta communauté comptent autant que tes résultats.",
    sampleHook: "Derrière chaque ligne d'arrivée, une histoire à partager.",
    palette: {
      background: "#FBF6EF",
      surface: "#F3E9DC",
      primary: "#C0643B",
      accent: "#2F4A3A",
      text: "#2B2420",
      muted: "#7A6B5F",
      onPrimary: "#FFFFFF",
    },
    fonts: {
      headingVar: "var(--font-fraunces)",
      bodyVar: "var(--font-nunito)",
      heading: "Fraunces",
      body: "Nunito",
      headingUppercase: false,
    },
    layout: { cover: "split", radius: 16, density: "balanced" },
    tone: {
      voice: "Chaleureux, sincère, narratif. Raconte le parcours, les valeurs et l'impact local. Vouvoiement bienveillant.",
      guidelines: ["Storytelling à la première personne", "Mettre en avant valeurs et communauté", "Anecdotes concrètes"],
      avoid: ["Jargon marketing", "Ton froid ou corporate"],
    },
  },
  competiteur: {
    id: "competiteur",
    label: "Compétiteur & Ambitieux",
    emoji: "🏆",
    description: "Tu vises le podium, tu chasses la performance et les objectifs chiffrés.",
    sampleHook: "Objectif : le sommet. Partenaire recherché pour y arriver.",
    palette: {
      background: "#FFFFFF",
      surface: "#F1F4F9",
      primary: "#0A1F44",
      accent: "#E1252B",
      text: "#0A1F44",
      muted: "#5B6B85",
      onPrimary: "#FFFFFF",
    },
    fonts: {
      headingVar: "var(--font-oswald)",
      bodyVar: "var(--font-inter)",
      heading: "Oswald",
      body: "Inter",
      headingUppercase: true,
    },
    layout: { cover: "fullbleed", radius: 6, density: "bold" },
    tone: {
      voice: "Ambitieux, déterminé, orienté résultats et objectifs. Parle retour sur investissement. Vouvoiement.",
      guidelines: ["Résultats et classements en avant", "Objectifs chiffrés et calendrier", "Vocabulaire de la conquête"],
      avoid: ["Fausse modestie", "Imprécision sur les résultats"],
    },
  },
  minimaliste: {
    id: "minimaliste",
    label: "Moderne & Minimaliste",
    emoji: "▫️",
    description: "Tu préfères l'essentiel : un message clair, un design épuré, zéro superflu.",
    sampleHook: "Performance. Clarté. Impact.",
    palette: {
      background: "#FFFFFF",
      surface: "#F5F5F4",
      primary: "#111111",
      accent: "#2F6BFF",
      text: "#111111",
      muted: "#71717A",
      onPrimary: "#FFFFFF",
    },
    fonts: {
      headingVar: "var(--font-space-grotesk)",
      bodyVar: "var(--font-inter)",
      heading: "Space Grotesk",
      body: "Inter",
      headingUppercase: false,
    },
    layout: { cover: "whitespace", radius: 2, density: "airy" },
    tone: {
      voice: "Clair, concis, factuel. Une idée par phrase. Vouvoiement.",
      guidelines: ["Aller à l'essentiel", "Listes courtes", "Beaucoup de blanc, peu de mots"],
      avoid: ["Adjectifs superflus", "Paragraphes longs"],
    },
  },
};

export const PERSONALITY_LIST = PERSONALITY_IDS.map((id) => PERSONALITIES[id]);

export function getPersonality(id: PersonalityId | null | undefined): Personality {
  return PERSONALITIES[id ?? "minimaliste"] ?? PERSONALITIES.minimaliste;
}
