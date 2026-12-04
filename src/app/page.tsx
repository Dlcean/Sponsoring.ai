import Link from "next/link";
import { ArrowRight, Clock, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { CoverPreview } from "@/components/dossier/cover-preview";

const FEATURES = [
  { icon: Clock, title: "Moins de 10 minutes", desc: "Un parcours guidé en 5 étapes, sans page blanche." },
  { icon: Sparkles, title: "Rédigé par l'IA", desc: "Bio, pitch et arguments écrits à partir de tes fichiers." },
  { icon: Palette, title: "5 styles", desc: "Couleurs, typos et ton adaptés à ta personnalité." },
];

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <Button asChild variant="ghost">
          <Link href="/login">Se connecter</Link>
        </Button>
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-20 lg:grid-cols-2 lg:pt-20">
        <div>
          <span className="bg-brand/10 text-brand inline-flex rounded-full px-3 py-1 text-xs font-semibold">
            Pour les athlètes, par des passionnés
          </span>
          <h1 className="mt-5 text-4xl leading-[1.05] font-bold sm:text-6xl">
            Le dossier de sponsoring qui te ressemble.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-lg text-lg">
            Upload tes photos et ton palmarès, choisis ton style, fixe tes tarifs. Tu repars avec un PDF et un deck
            prêts à envoyer aux marques.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="lg">
              <Link href="/dossiers/new">
                Créer mon dossier <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/dashboard">Mes dossiers</Link>
            </Button>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title}>
                <f.icon className="text-brand size-5" />
                <p className="mt-2 text-sm font-semibold">{f.title}</p>
                <p className="text-muted-foreground mt-1 text-sm">{f.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <CoverPreview personality="dynamique" name="Léa Martin" sport="Trail" discipline="Ultra" compact className="rotate-[-2deg]" />
            <CoverPreview personality="elegant" name="Hugo Laurent" sport="Golf" compact className="mt-10 rotate-[2deg]" />
            <CoverPreview personality="authentique" name="Inès Robert" sport="Escalade" compact className="-mt-6 rotate-[1deg]" />
            <CoverPreview personality="competiteur" name="Noah Petit" sport="Cyclisme" compact className="mt-4 rotate-[-1deg]" />
          </div>
        </div>
      </main>
    </div>
  );
}
