import { CloudUpload, Download, Sparkles, Trophy, UserRound } from "lucide-react";

export const WIZARD_STEPS = [
  {
    id: "profil",
    label: "Profil",
    title: "Parle-nous de toi",
    subtitle: "Les infos de base et le style de ton dossier. 2 minutes, promis.",
    icon: UserRound,
  },
  {
    id: "fichiers",
    label: "Fichiers",
    title: "Tes photos et documents",
    subtitle: "Glisse tout ce que tu as : l'IA trie et en extrait le meilleur.",
    icon: CloudUpload,
  },
  {
    id: "packages",
    label: "Packages",
    title: "Tes offres de sponsoring",
    subtitle: "On a pré-rempli 4 niveaux. Ajuste les montants et les contreparties.",
    icon: Trophy,
  },
  {
    id: "generation",
    label: "Génération",
    title: "Génère ton dossier",
    subtitle: "L'IA rédige tous les textes dans le ton de ton style. Tu pourras tout retoucher.",
    icon: Sparkles,
  },
  {
    id: "export",
    label: "Export",
    title: "Exporte et envoie",
    subtitle: "PDF du dossier et deck de slides, prêts à partir chez les sponsors.",
    icon: Download,
  },
] as const;

export type WizardStepId = (typeof WIZARD_STEPS)[number]["id"];
