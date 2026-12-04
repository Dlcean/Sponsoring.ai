import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { CoverPreview } from "@/components/dossier/cover-preview";
import { Climber, Cyclist, Runner, Swimmer } from "@/components/landing/pictograms";
import { WIZARD_STEPS } from "@/components/wizard/steps-config";
import { PERSONALITIES } from "@/lib/personalities";
import { LANDING_EXAMPLES, unsplash } from "@/lib/landing-examples";

const SPORTS = ["Ski alpin", "Trail", "Hockey", "Cyclisme", "Escalade", "Lutte suisse", "VTT", "Course d'orientation", "Aviron", "Natation", "Tennis", "Voile"];

const STATS = [
  { value: "10", unit: "min", label: "pour passer de tes notes en vrac à un dossier complet" },
  { value: "5", unit: "styles", label: "pour un dossier qui te ressemble, pas un modèle de plus" },
  { value: "2", unit: "formats", label: "un PDF à envoyer, un deck à présenter en rendez-vous" },
  { value: "4", unit: "offres", label: "chiffrées en CHF, prêtes à être discutées" },
];

const AUDIENCES = [
  {
    title: "L'entreprise de ta région",
    desc: "Le garage, la fiduciaire, la menuiserie ou l'agence immobilière de ta commune. Ils te croisent déjà, ils ont envie de soutenir quelqu'un du coin : il leur manque juste une proposition claire.",
    points: ["Souvent le premier « oui » d'une carrière", "Des contreparties qu'un patron comprend tout de suite : logo, soirée, rencontres", "Un dossier qui se lit en 5 minutes, entre deux rendez-vous"],
  },
  {
    title: "Les marques",
    desc: "Équipementiers, distributeurs, marques de nutrition. Ils reçoivent des dizaines de demandes : ils retiennent celles qui leur montrent ce qu'ils y gagnent.",
    points: ["Ton audience et ton engagement, chiffres à l'appui", "Des packages en CHF faciles à comparer et à valider", "Une histoire qui donne envie de la raconter avec toi"],
  },
];

/** Titre en police condensée, façon affiche de compétition */
const display = { fontFamily: "var(--font-bebas)" } as const;

function Cta({ href, children, variant = "brand" }: { href: string; children: React.ReactNode; variant?: "brand" | "ghost" | "white" }) {
  return (
    <Link
      href={href}
      className={
        variant === "white"
          ? "group text-brand inline-flex h-14 -skew-x-12 items-center justify-center bg-white px-8 text-lg tracking-wider uppercase shadow-[6px_6px_0_0_rgba(11,11,13,0.9)] transition hover:-translate-y-0.5"
          : variant === "brand"
          ? "group bg-brand text-brand-foreground inline-flex h-14 -skew-x-12 items-center justify-center px-8 text-lg tracking-wider uppercase shadow-[6px_6px_0_0_rgba(11,11,13,0.9)] transition hover:-translate-y-0.5 hover:brightness-110"
          : "inline-flex h-14 -skew-x-12 items-center justify-center border-2 border-[#0b0b0d]/20 px-8 text-lg tracking-wider text-[#0b0b0d] uppercase transition hover:border-[#0b0b0d]"
      }
      style={display}
    >
      <span className="flex skew-x-12 items-center gap-2">{children}</span>
    </Link>
  );
}

export default function HomePage() {
  const hero = LANDING_EXAMPLES[0];
  return (
    <div className="landing min-h-dvh overflow-x-clip bg-white text-[#0b0b0d]">
      {/* ───────── Header ───────── */}
      <header className="relative z-20 mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/ressources" className="text-[#0b0b0d]/70 transition hover:text-[#0b0b0d]">
            Ressources
          </Link>
          <Link href="/login" className="text-[#0b0b0d]/70 transition hover:text-[#0b0b0d]">
            Se connecter
          </Link>
        </nav>
      </header>

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden">
        {/* Couloirs de piste en fond */}
        <div aria-hidden className="landing-lanes pointer-events-none absolute inset-0 opacity-60" />
        {/* Grand pictogramme coureur en arrière-plan */}
        <Runner className="text-brand/[0.07] pointer-events-none absolute -right-32 -bottom-40 hidden w-[640px] lg:block" />
        {/* Bandes de vitesse */}
        <div aria-hidden className="pointer-events-none absolute top-10 -left-24 hidden -skew-x-[25deg] flex-col gap-3 opacity-80 sm:flex">
          <span className="bg-brand h-2 w-64" />
          <span className="bg-brand/60 ml-10 h-2 w-40" />
          <span className="bg-brand/30 ml-20 h-2 w-24" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 pt-12 pb-24 lg:grid-cols-[1.15fr_1fr] lg:pt-20 lg:pb-32">
          <div>
            <span className="border-brand text-brand inline-flex items-center gap-2 border-l-4 bg-brand/5 px-3 py-1.5 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-brand size-2 animate-pulse rounded-full" /> Pour les athlètes de Suisse
            </span>
            <h1 className="mt-6 text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.88] tracking-wide uppercase" style={display}>
              Ta perf mérite
              <br />
              <span className="text-brand">des partenaires.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-[#0b0b0d]/70">
              Un sponsor ne finance pas seulement des résultats : il finance une histoire. Raconte la tienne dans un
              dossier pro, avec des offres en CHF, prêt à poser sur le bureau d&apos;une PME de ta région comme
              d&apos;une grande marque.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Cta href="/dossiers/new">
                Créer mon dossier <ArrowRight className="size-5 transition group-hover:translate-x-1" />
              </Cta>
              <Cta href="/dashboard" variant="ghost">
                Mes dossiers
              </Cta>
            </div>
          </div>

          {/* Carte athlète façon dossard / carte de collection */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="bg-brand absolute -inset-3 -rotate-3 rounded-sm" aria-hidden />
            <div className="relative rotate-1 border-4 border-[#0b0b0d] bg-[#0b0b0d] shadow-2xl">
              <CoverPreview
                personality={hero.personality}
                name={hero.name}
                sport={hero.sport}
                discipline={hero.discipline}
                hook={hero.hook}
                photoUrl={unsplash(hero.photo, 1400)}
              />
              <div className="flex items-center justify-between border-t-4 border-[#0b0b0d] bg-white px-4 py-2 text-[#0b0b0d]">
                <span className="text-2xl tracking-wide uppercase" style={display}>
                  Dossard N°&nbsp;042
                </span>
                <span className="text-xs font-bold tracking-widest uppercase">{hero.city} · Saison 2027</span>
              </div>
            </div>
            <div className="absolute -top-6 -left-4 hidden -rotate-6 sm:flex flex-col items-center bg-[#0b0b0d] px-4 py-2 text-white shadow-xl">
              <span className="text-4xl leading-none" style={display}>
                09:42
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase">min · dossier prêt</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Bandeau défilant des sports ───────── */}
      <div className="bg-brand relative z-10 -mt-6 -rotate-2 overflow-hidden py-3 text-white">
        <div className="landing-marquee flex w-max gap-8 text-3xl tracking-wider uppercase" style={display}>
          {[...SPORTS, ...SPORTS].map((s, i) => (
            <span key={i} className="flex items-center gap-8">
              {s} <span aria-hidden className="landing-cross" />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── Tableau d'affichage ───────── */}
      <section className="mx-auto max-w-6xl px-4 pt-24 pb-20">
        <ul className="grid grid-cols-2 gap-px overflow-hidden border border-[#0b0b0d]/10 bg-[#0b0b0d]/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <li key={s.label} className="bg-white p-6 sm:p-8">
              <p className="flex items-baseline gap-2">
                <span className="text-brand text-7xl leading-none tabular-nums" style={display}>
                  {s.value}
                </span>
                <span className="text-2xl uppercase" style={display}>
                  {s.unit}
                </span>
              </p>
              <p className="mt-2 text-sm text-[#0b0b0d]/60">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Le parcours (5 étapes) ───────── */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <SectionTitle kicker="Le parcours" title="5 étapes, une ligne d'arrivée." />
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {WIZARD_STEPS.map((step, i) => (
            <li
              key={step.id}
              className="group hover:border-brand relative overflow-hidden border border-[#0b0b0d]/10 bg-white p-5 transition"
            >
              <span
                className="group-hover:text-brand/40 absolute -top-3 -right-1 text-8xl leading-none text-[#0b0b0d]/5 transition"
                style={display}
                aria-hidden
              >
                0{i + 1}
              </span>
              <step.icon className="text-brand relative size-6" />
              <p className="relative mt-6 text-2xl tracking-wide uppercase" style={display}>
                {step.label}
              </p>
              <p className="relative mt-1 text-sm text-[#0b0b0d]/60">{step.title}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Pour qui ───────── */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <SectionTitle kicker="Tes futurs partenaires" title="Entreprises locales et grandes marques." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {AUDIENCES.map((a) => (
            <div key={a.title} className="border-brand relative border-l-4 bg-[#f6f5f3] p-7">
              <p className="text-3xl tracking-wide uppercase" style={display}>
                {a.title}
              </p>
              <p className="mt-3 text-[#0b0b0d]/70">{a.desc}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {a.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="landing-cross text-brand mt-1 shrink-0" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Exemples de dossiers ───────── */}
      <section className="relative overflow-hidden border-y border-[#0b0b0d]/10 bg-[#f6f5f3] py-24">
        <Cyclist className="pointer-events-none absolute top-10 -left-16 hidden w-80 text-[#0b0b0d]/[0.04] lg:block" />
        <div className="relative mx-auto max-w-6xl px-4">
          <SectionTitle kicker="Exemples de dossiers" title="Un dossier à ton image." />
          <p className="mt-4 max-w-xl text-[#0b0b0d]/60">
            Cinq athlètes, cinq styles. Couleurs, typographies et ton de rédaction s&apos;adaptent à ta personnalité,
            pour que ton dossier sonne comme toi.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LANDING_EXAMPLES.map((ex) => (
              <article key={ex.name} className="group flex flex-col overflow-hidden bg-white shadow-sm ring-1 ring-[#0b0b0d]/10 transition hover:-translate-y-1 hover:shadow-xl">
                <CoverPreview
                  personality={ex.personality}
                  name={ex.name}
                  sport={ex.sport}
                  discipline={ex.discipline}
                  hook={ex.hook}
                  photoUrl={unsplash(ex.photo, 800)}
                  compact
                  className="rounded-none shadow-none"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
                    {ex.sport} · {ex.city} · {ex.age} ans
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#0b0b0d]/75">{ex.bio}</p>
                  <p className="mt-4 border-t border-[#0b0b0d]/10 pt-4 text-sm">
                    <span className="font-semibold">Contreparties : </span>
                    <span className="text-[#0b0b0d]/75">{ex.offer}</span>
                  </p>
                  <p className="mt-auto pt-5 text-lg tracking-wide uppercase" style={display}>
                    <span className="text-brand">{PERSONALITIES[ex.personality].emoji}</span>{" "}
                    {PERSONALITIES[ex.personality].label}
                  </p>
                </div>
              </article>
            ))}
            <Link
              href="/dossiers/new"
              className="group bg-brand flex min-h-72 flex-col justify-between p-7 text-white transition hover:brightness-110"
            >
              <span className="landing-cross text-3xl" aria-hidden />
              <span>
                <span className="block text-5xl leading-none uppercase" style={display}>
                  Et toi ?
                </span>
                <span className="mt-3 block text-white/85">
                  Le prochain dossier, c&apos;est le tien. 10 minutes suffisent pour le lancer.
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-lg tracking-wider uppercase" style={display}>
                  Créer mon dossier <ArrowRight className="size-5 transition group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </div>
          <p className="mt-6 text-xs text-[#0b0b0d]/45">Athlètes fictifs, présentés à titre d&apos;exemple.</p>
        </div>
      </section>

      {/* ───────── Appel final ───────── */}
      <section className="bg-brand relative overflow-hidden py-28 text-white">
        <div aria-hidden className="landing-finish absolute inset-y-0 right-0 w-12 opacity-90 sm:w-40" />
        <div className="pointer-events-none absolute right-28 bottom-6 hidden gap-6 text-white/20 sm:right-48 md:flex">
          <Swimmer className="w-28" />
          <Climber className="w-24" />
          <Runner className="w-28" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4">
          <h2 className="text-[clamp(3rem,8vw,6rem)] leading-[0.9] uppercase" style={display}>
            Ta saison commence.
            <br />
            <span className="landing-outline-white">Ton partenaire t&apos;attend.</span>
          </h2>
          <p className="mt-5 max-w-md text-white/85">Les budgets de sponsoring se décident souvent des mois avant la saison. Lance ton dossier maintenant : tu peux t&apos;arrêter et reprendre quand tu veux, rien n&apos;est perdu.</p>
          <div className="mt-9">
            <Cta href="/dossiers/new" variant="white">
              C&apos;est parti <ArrowUpRight className="size-5" />
            </Cta>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0b0b0d]/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-[#0b0b0d]/50 sm:flex-row">
          <Logo />
          <div className="text-center sm:text-right">
            <p>Le dossier de sponsoring des athlètes suisses.</p>
            <p className="mt-1 text-xs">
              Photos :{" "}
              {LANDING_EXAMPLES.map((ex) => ex.credit).join(", ")} sur{" "}
              <a href="https://unsplash.com" className="underline" target="_blank" rel="noreferrer">
                Unsplash
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="text-brand flex items-center gap-3 text-xs font-bold tracking-[0.25em] uppercase">
        <span className="bg-brand h-0.5 w-8" /> {kicker}
      </p>
      <h2 className="mt-3 text-5xl leading-none uppercase sm:text-6xl" style={display}>
        {title}
      </h2>
    </div>
  );
}
