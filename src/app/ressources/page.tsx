import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Check, Mail, Store, X } from "lucide-react";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Ressources · Trouver un sponsor",
  description:
    "Pourquoi un dossier de sponsoring change tout, et les bonnes pratiques pour convaincre une entreprise de ta région ou une grande marque.",
};

/* ───────── Contenu ───────── */

const WHY = [
  {
    title: "On te prend au sérieux",
    text: "Un patron reçoit des dizaines de demandes. Un dossier propre montre que tu traites le sponsoring comme un vrai partenariat, pas comme un don.",
  },
  {
    title: "Tout est dit en deux minutes",
    text: "Qui tu es, tes résultats, ton public, ce que tu proposes et à quel prix. La personne en face n'a pas à te relancer pour comprendre.",
  },
  {
    title: "Ça circule sans toi",
    text: "Ton contact transmet le PDF à son associé ou à la direction marketing. Le dossier plaide ta cause dans les réunions où tu n'es pas.",
  },
  {
    title: "Tu parles chiffres sereinement",
    text: "Avec des packages clairs (Bronze, Argent, Or), la discussion porte sur le bon niveau, plus sur « combien tu veux ? ».",
  },
];

const AUDIENCES = [
  {
    icon: Store,
    kicker: "Entreprises de ta région",
    title: "Le garage, la fiduciaire, la boulangerie du quartier",
    intro:
      "Le patron te connaît parfois déjà, ou connaît tes parents. Il soutient d'abord une personne et une région. C'est souvent là que se trouvent tes premiers sponsors.",
    wants: [
      "De la visibilité locale : logo sur le maillot, la voiture, les réseaux",
      "Un lien humain : tu passes au magasin, tu donnes des nouvelles",
      "Une fierté à partager avec ses clients et ses employés",
      "Des contreparties concrètes : une sortie vélo avec l'équipe, une conférence",
    ],
    budget: "Souvent entre 300 et 5 000 CHF par saison, parfois en matériel ou en services.",
    tip: "Va les voir en personne avec le dossier imprimé. Un rendez-vous de 15 minutes vaut mieux que dix e-mails.",
  },
  {
    icon: Building2,
    kicker: "Marques",
    title: "Équipementiers, marques nationales et internationales",
    intro:
      "Une marque achète une audience et une image. Elle compare ton profil à d'autres et regarde les chiffres avant de lire ton histoire.",
    wants: [
      "Des chiffres : abonnés, taux d'engagement, audience par pays ou par canton",
      "Du contenu : photos et vidéos qu'elle peut réutiliser",
      "Une cohérence entre tes valeurs et les siennes",
      "Des résultats ou une progression qui racontent quelque chose",
    ],
    budget: "Du matériel gratuit au début, puis du cash quand ton audience et tes résultats le justifient.",
    tip: "Trouve le nom de la personne responsable (marketing, athlètes, communication) plutôt que d'écrire à info@.",
  },
];

const CHECKLIST = [
  "Une belle photo de toi en action dès la première page",
  "Ton histoire en quelques lignes : d'où tu viens, ce qui te fait avancer",
  "Tes meilleurs résultats, et tes objectifs pour la saison à venir",
  "Ton audience : réseaux sociaux, médias locaux, événements où tu es vu",
  "Deux ou trois packages avec un prix et des contreparties précises",
  "Ton calendrier de compétitions",
  "Tes coordonnées, bien visibles, sur la dernière page",
];

const STEPS = [
  {
    when: "Avant",
    title: "Prépare le terrain",
    items: [
      "Liste 20 à 30 entreprises et marques qui ont un lien avec toi, ton sport ou ta région.",
      "Regarde qui elles soutiennent déjà : un club, un festival, un autre athlète ?",
      "Contacte-les en automne : beaucoup d'entreprises fixent leur budget de l'année suivante entre septembre et novembre.",
    ],
  },
  {
    when: "Le premier contact",
    title: "Court, personnel, concret",
    items: [
      "Un message adapté à chaque entreprise. Ça se voit tout de suite quand c'est un copier-coller.",
      "Dis pourquoi c'est elle que tu contactes, et ce qu'elle y gagne.",
      "Joins le dossier en PDF et propose un appel ou un café.",
      "Pas de réponse après 10 jours ? Une relance polie, une seule.",
    ],
  },
  {
    when: "Après le oui",
    title: "Fais-en un partenariat qui dure",
    items: [
      "Mets l'accord par écrit : montant, durée, contreparties, utilisation du logo et des photos.",
      "Remercie publiquement ton sponsor dès l'annonce.",
      "Envoie un petit bilan après chaque compétition importante, et un récapitulatif en fin de saison.",
      "C'est ce bilan qui fera renouveler le contrat l'année suivante.",
    ],
  },
];

const MISTAKES = [
  ["Envoyer le même e-mail à 100 entreprises", "Écrire à 15 entreprises bien choisies, avec un message pour chacune"],
  ["Parler seulement de toi et de ce dont tu as besoin", "Expliquer ce que le sponsor y gagne"],
  ["« Combien pouvez-vous me donner ? »", "Proposer des packages avec un prix clair"],
  ["Disparaître une fois le chèque encaissé", "Donner des nouvelles régulièrement, résultats bons ou mauvais"],
] as const;

const FAQ = [
  {
    q: "Je ne suis pas pro, est-ce que ça vaut la peine ?",
    a: "Oui. Les entreprises locales soutiennent volontiers des amateurs motivés et bien entourés. Ce qui compte, c'est ton sérieux et ce que tu offres en retour, pas ton classement mondial.",
  },
  {
    q: "Combien demander ?",
    a: "Pars de ton budget de saison réel (inscriptions, déplacements, matériel) et découpe-le en plusieurs packages. Un petit package accessible permet à une PME de dire oui sans réfléchir trop longtemps.",
  },
  {
    q: "Et si je n'ai pas beaucoup d'abonnés ?",
    a: "Mets en avant ce que tu as : les articles dans le journal régional, ton club, les événements où tu es présent, les écoles où tu interviens. La visibilité ne se limite pas à Instagram.",
  },
  {
    q: "Le sponsoring est-il imposable ?",
    a: "En règle générale, l'argent reçu d'un sponsor est un revenu à déclarer. Les règles varient selon ta situation et ton canton : demande conseil à une fiduciaire.",
  },
];

/* ───────── Page ───────── */

export default function RessourcesPage() {
  return (
    <div className="min-h-dvh bg-white text-neutral-900">
      {/* En-tête */}
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Logo />
          <nav className="flex items-center gap-5 text-sm font-medium">
            <Link href="/" className="hidden text-neutral-600 transition hover:text-neutral-900 sm:inline">
              Accueil
            </Link>
            <Link
              href="/dossiers/new"
              className="bg-brand text-brand-foreground rounded-md px-3.5 py-2 transition hover:brightness-110"
            >
              Créer mon dossier
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Intro */}
        <section className="bg-brand text-brand-foreground relative overflow-hidden">
          <SwissCross className="pointer-events-none absolute -top-16 -right-24 size-64 opacity-10 sm:-top-10 sm:-right-10 sm:size-96" />
          <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
            <p className="text-sm font-semibold tracking-widest uppercase opacity-80">Ressources</p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
              Trouver un sponsor, ça se prépare.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-90">
              Que tu frappes à la porte du garage de ton village ou d&apos;une grande marque, les règles sont presque
              les mêmes. Voici l&apos;essentiel, avec des exemples concrets
              pour la Suisse.
            </p>
            <nav aria-label="Sommaire" className="mt-10 flex flex-wrap gap-2 text-sm font-medium">
              {[
                ["#pourquoi", "Pourquoi un dossier"],
                ["#a-qui", "Entreprises ou marques"],
                ["#contenu", "Ce qu'il contient"],
                ["#etapes", "Les bonnes pratiques"],
                ["#exemple", "Un exemple d'e-mail"],
                ["#questions", "Questions fréquentes"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full border border-white/40 px-3.5 py-1.5 transition hover:bg-white hover:text-neutral-900"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Pourquoi */}
        <Section id="pourquoi" kicker="01" title="Pourquoi un dossier de sponsoring change tout">
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">
            Prenons Sophie Piasenta (exemple), traileuse à Lausanne. Si elle écrit « je cherche des sponsors, pouvez-vous
            m&apos;aider ? », elle obtient au mieux une réponse polie. Si elle arrive avec un dossier qui montre
            ses résultats, son public et trois offres claires, elle donne à l&apos;entreprise une vraie raison de
            dire oui. Ses résultats sont les mêmes. Sa façon de se présenter, non.
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2">
            {WHY.map((w) => (
              <div key={w.title} className="bg-white p-6">
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-2 text-neutral-600">{w.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Entreprises vs marques */}
        <Section id="a-qui" kicker="02" title="Entreprises de ta région ou grandes marques ?" tinted>
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">
            Les deux peuvent te soutenir, mais elles n&apos;attendent pas la même chose. Adapte ton dossier et ton
            message à celle que tu contactes.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {AUDIENCES.map((a) => (
              <article key={a.kicker} className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="bg-brand/10 text-brand flex size-10 items-center justify-center rounded-lg">
                    <a.icon className="size-5" />
                  </span>
                  <p className="text-brand text-sm font-semibold tracking-wide uppercase">{a.kicker}</p>
                </div>
                <h3 className="mt-4 text-xl font-bold">{a.title}</h3>
                <p className="mt-3 text-neutral-600">{a.intro}</p>
                <p className="mt-6 text-sm font-semibold">Ce qu&apos;elles recherchent</p>
                <ul className="mt-3 space-y-2">
                  {a.wants.map((w) => (
                    <li key={w} className="flex gap-2.5 text-neutral-700">
                      <Check className="text-brand mt-0.5 size-4 shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-neutral-600">
                  <span className="font-semibold text-neutral-900">Budget habituel : </span>
                  {a.budget}
                </p>
                <p className="mt-auto pt-6">
                  <span className="block rounded-lg bg-neutral-50 p-4 text-sm text-neutral-700">
                    <span className="font-semibold text-neutral-900">Le conseil : </span>
                    {a.tip}
                  </span>
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* Contenu du dossier */}
        <Section id="contenu" kicker="03" title="Ce qu'un bon dossier contient">
          <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-start">
            <p className="text-lg leading-relaxed text-neutral-600">
              Pas besoin de 30 pages. Huit à douze pages bien construites suffisent. L&apos;important est que chaque
              page réponde à une question que se pose le sponsor.
            </p>
            <ol className="space-y-3">
              {CHECKLIST.map((item, i) => (
                <li key={item} className="flex items-start gap-4 rounded-lg border border-neutral-200 p-4">
                  <span className="bg-brand text-brand-foreground flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* Bonnes pratiques */}
        <Section id="etapes" kicker="04" title="Les bonnes pratiques, étape par étape" tinted>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <article key={s.when} className="rounded-xl border border-neutral-200 bg-white p-6">
                <p className="text-brand text-sm font-semibold">
                  {i + 1}. {s.when}
                </p>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <ul className="mt-4 space-y-3 text-neutral-700">
                  {s.items.map((it) => (
                    <li key={it} className="border-brand/30 border-l-2 pl-3">
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h3 className="mt-16 text-xl font-bold">Les erreurs qu&apos;on voit le plus souvent</h3>
          <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white">
            {MISTAKES.map(([bad, good]) => (
              <div key={bad} className="grid border-b border-neutral-200 last:border-0 sm:grid-cols-2">
                <p className="flex gap-2.5 p-4 text-neutral-500">
                  <X className="text-brand mt-0.5 size-4 shrink-0" />
                  <span className="line-through decoration-neutral-300">{bad}</span>
                </p>
                <p className="flex gap-2.5 border-t border-neutral-100 p-4 font-medium sm:border-t-0 sm:border-l">
                  <Check className="text-brand mt-0.5 size-4 shrink-0" />
                  {good}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Exemple d'e-mail */}
        <Section id="exemple" kicker="05" title="Un exemple de premier message">
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">
            Arnaud Perraudin (exemple), skieur alpin, écrit à une menuiserie de sa commune. Court, personnel, et avec une
            proposition claire. Inspire-toi de la structure, pas des mots exacts.
          </p>
          <figure className="mt-10 max-w-3xl overflow-hidden rounded-xl border border-neutral-200 shadow-sm">
            <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-5 py-3 text-sm text-neutral-600">
              <Mail className="size-4 shrink-0" />
              <span>
                <span className="font-medium text-neutral-900">Objet :</span> Skieur de la commune, une saison à
                partager avec la Menuiserie Hummler ?
              </span>
              <span className="text-brand ml-auto shrink-0 text-xs font-semibold">(exemple)</span>
            </div>
            <div className="space-y-4 p-5 leading-relaxed text-neutral-800 sm:p-8">
              <p>Bonjour Monsieur Hummler,</p>
              <p>
                Je m&apos;appelle Arnaud Perraudin, j&apos;ai 22 ans et je skie en Coupe d&apos;Europe depuis deux
                saisons. Je passe devant votre atelier chaque matin en allant m&apos;entraîner, et j&apos;ai vu que
                vous souteniez déjà le ski-club : c&apos;est pour ça que je pense à vous en premier.
              </p>
              <p>
                Cet hiver, je vise une place dans le top 15 et ma première sélection en Coupe du monde. Je cherche
                trois partenaires de la région pour m&apos;accompagner. Le package Argent (2 500 CHF) comprend votre
                logo sur mon casque, une soirée de présentation pour votre équipe et des photos que vous pourrez
                utiliser librement.
              </p>
              <p>
                Mon dossier est en pièce jointe. Est-ce que je pourrais passer vous le présenter 15 minutes la semaine
                prochaine ?
              </p>
              <p>
                Belle journée,
                <br />
                Arnaud Perraudin · 079 123 45 67
              </p>
            </div>
          </figure>
          <ul className="mt-6 grid max-w-3xl gap-3 text-sm text-neutral-600 sm:grid-cols-3">
            <li className="flex gap-2">
              <Check className="text-brand size-4 shrink-0" /> Il dit pourquoi il choisit cette entreprise
            </li>
            <li className="flex gap-2">
              <Check className="text-brand size-4 shrink-0" /> Une offre précise, avec un prix
            </li>
            <li className="flex gap-2">
              <Check className="text-brand size-4 shrink-0" /> Une demande simple : 15 minutes
            </li>
          </ul>
        </Section>

        {/* FAQ */}
        <Section id="questions" kicker="06" title="Questions fréquentes" tinted>
          <div className="max-w-3xl divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
            {FAQ.map((f) => (
              <details key={f.q} className="group p-5 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="text-brand text-xl transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* Appel final */}
        <section className="mx-auto max-w-5xl px-4 py-20">
          <div className="bg-brand text-brand-foreground relative overflow-hidden rounded-2xl p-8 sm:p-12">
            <SwissCross className="pointer-events-none absolute -right-8 -bottom-8 size-48 opacity-10" />
            <h2 className="relative max-w-xl text-3xl font-bold sm:text-4xl">Prêt à préparer ton dossier ?</h2>
            <p className="relative mt-4 max-w-xl text-lg opacity-90">
              On te guide pas à pas : photos, palmarès, packages. Tu repars avec un PDF et une présentation prêts à
              envoyer.
            </p>
            <Link
              href="/dossiers/new"
              className="text-brand relative mt-8 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold transition hover:bg-neutral-100"
            >
              Créer mon dossier <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-neutral-500 sm:flex-row">
          <Logo />
          <p>Le dossier de sponsoring des athlètes suisses.</p>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  kicker,
  title,
  tinted,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  tinted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-4 ${tinted ? "bg-neutral-50" : ""}`}>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <p className="text-brand text-sm font-bold tabular-nums">{kicker}</p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/** Croix suisse décorative */
function SwissCross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden className={className}>
      <path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" />
    </svg>
  );
}
