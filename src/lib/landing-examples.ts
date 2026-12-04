import type { PersonalityId } from "@/lib/personalities";

/** Photo Unsplash (licence Unsplash : usage libre, crédit apprécié) */
export function unsplash(id: string, width = 1200) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export interface LandingExample {
  personality: PersonalityId;
  name: string;
  age: number;
  sport: string;
  discipline?: string;
  city: string;
  hook: string;
  bio: string;
  offer: string;
  photo: string;
  credit: string;
}

/** Athlètes fictifs utilisés comme exemples sur la page d'accueil */
export const LANDING_EXAMPLES: LandingExample[] = [
  {
    personality: "competiteur",
    name: "Arnaud Perraudin",
    age: 22,
    sport: "Ski alpin",
    discipline: "Géant",
    city: "Valais",
    hook: "Top 15 en Coupe d'Europe cet hiver. Ensuite, la Coupe du monde.",
    bio: "Deux saisons en Coupe d'Europe et 40 places gagnées au classement. Ce qui lui manque, ce sont des jours d'entraînement sur glacier, pas la motivation.",
    offer: "Logo sur le casque, soirée de présentation pour vos équipes, photos libres d'utilisation.",
    photo: "photo-1520846032611-bfafebb8be67",
    credit: "Victoire Joncheray",
  },
  {
    personality: "dynamique",
    name: "Sophie Piasenta",
    age: 27,
    sport: "Trail",
    discipline: "Ultra",
    city: "Lausanne",
    hook: "100 km, 6 000 m de dénivelé. Je ne lâche rien. Et vous ?",
    bio: "Elle s'entraîne chaque matin au-dessus du Léman et partage ses sorties avec 12 000 abonnés qui lui demandent sans arrêt quel matériel elle utilise.",
    offer: "Stories dédiées, tests produits, présence sur vos événements running.",
    photo: "photo-1696964904681-7ae16f82ceef",
    credit: "Audrey Langlois",
  },
  {
    personality: "authentique",
    name: "Mathias Hummler",
    age: 25,
    sport: "Escalade",
    discipline: "Bloc",
    city: "Fribourg",
    hook: "Grimper, c'est chercher la prise suivante. Je cherche aussi un partenaire.",
    bio: "Moniteur en salle la semaine, compétiteur le week-end. Chaque année, il fait découvrir la grimpe à plus de 200 enfants de la région.",
    offer: "Initiations à l'escalade pour vos collaborateurs, logo sur le maillot de compétition.",
    photo: "photo-1478829797160-c6f45d1447f6",
    credit: "Cindy Chen",
  },
  {
    personality: "elegant",
    name: "Marie Madeleine",
    age: 31,
    sport: "Golf",
    city: "Genève",
    hook: "La précision est une habitude. Partageons-la.",
    bio: "Sélectionnée en équipe nationale amateur, elle joue chaque semaine au milieu de dirigeants et d'entrepreneurs : exactement le public que vous visez.",
    offer: "Journées pro-am avec vos clients, visibilité sur le sac et la tenue.",
    photo: "photo-1697448524689-8dfd3d11071e",
    credit: "Benny Hassum",
  },
  {
    personality: "minimaliste",
    name: "Luca Bernasconi",
    age: 24,
    sport: "Aviron",
    discipline: "Skiff",
    city: "Lugano",
    hook: "Chaque coup de rame compte.",
    bio: "Champion de Suisse espoir en skiff, il vise une sélection pour les Mondiaux. Levé à 5 h, il est sur le lac avant tout le monde.",
    offer: "Logo sur le bateau et la combinaison, conférence sur la discipline pour vos équipes.",
    photo: "photo-1757656822117-3cdc632e7c22",
    credit: "Kevin Hy",
  },
];
