# sponsoring.ai · Dossiers de sponsoring pour athlètes

Application web qui guide un athlète de A à Z pour générer un dossier de sponsoring professionnel (PDF + deck de slides) : profil, upload de photos/documents, packages, génération des textes par IA, export.

> **État actuel (v0.1)** : structure du projet, configuration Supabase, authentification, espace « Mes dossiers » avec versions, wizard complet en 5 étapes avec sauvegarde automatique, upload sécurisé vers Supabase Storage, 5 templates de personnalité avec aperçu en direct.
> **À venir** : génération des textes par Claude, exports PDF (@react-pdf/renderer) et PPTX (pptxgenjs), éditeur de textes générés.

> 📘 **Guide pas à pas (GitHub → Supabase → Vercel)** : [`docs/DEPLOIEMENT.md`](docs/DEPLOIEMENT.md)
> 🧱 **Architecture et modèle de données** : [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui (composants dans `src/components/ui`, style new-york)
- Supabase : Auth (lien magique ou mot de passe), Postgres (RLS), Storage (bucket privé)
- Zod (validation par étape), react-dropzone, sonner, lucide-react

## Démarrage rapide (mode démo, 1 minute)

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000. Sans variables Supabase, l'app tourne en **mode démo** : pas de compte, brouillons dans le `localStorage`, photos gardées en mémoire (perdues au rechargement). Idéal pour tester l'UI.

## Configuration Supabase

1. Crée un projet sur [supabase.com](https://supabase.com).
2. Copie `.env.example` en `.env.local` et renseigne :

| Variable | Où la trouver | Exposée au navigateur |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API → Project URL | oui |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings → API → anon / publishable key | oui (protégée par RLS) |
| `NEXT_PUBLIC_APP_NAME` | Nom affiché (facultatif, défaut `sponsoring.ai`) | oui |
| `ANTHROPIC_API_KEY` | console.anthropic.com (prochaine étape) | **non** |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API (prochaine étape) | **non** |

3. Applique le schéma : copie le contenu de `supabase/migrations/0001_init.sql` dans **SQL Editor** et exécute-le, ou avec la CLI :

```bash
npx supabase link --project-ref <ref>
npx supabase db push
```

Le script crée les tables `dossiers` et `dossier_files`, les politiques RLS (chaque athlète ne voit que ses données), le bucket privé `athlete-files` (15 Mo max, images + documents) et ses politiques Storage (chaque fichier est rangé sous `{user_id}/{dossier_id}/…`, servi par URL signée).

4. Dans **Authentication → URL Configuration** :
   - Site URL : `http://localhost:3000` (puis ton domaine Vercel)
   - Redirect URLs : `http://localhost:3000/auth/callback` et `https://<ton-domaine>/auth/callback`

5. Relance `npm run dev` : `/dashboard` et `/dossiers/*` sont maintenant protégés par le middleware.

## Structure

```
src/
├── app/
│   ├── page.tsx                  Landing
│   ├── login/                    Connexion (lien magique / mot de passe)
│   ├── auth/callback/route.ts    Retour du lien magique (PKCE)
│   ├── auth/signout/route.ts     Déconnexion
│   ├── dashboard/                Mes dossiers (versions, duplication, suppression)
│   └── dossiers/
│       ├── new/                  Crée un brouillon puis redirige
│       └── [id]/                 Wizard
├── components/
│   ├── ui/                       Composants shadcn/ui
│   ├── dossier/cover-preview.tsx Aperçu de couverture par personnalité
│   └── wizard/
│       ├── wizard-context.tsx    État, navigation, validation, autosave, upload
│       ├── wizard-shell.tsx      Layout (stepper, aperçu en direct, nav mobile)
│       ├── steps-config.ts       Définition des 5 étapes
│       └── steps/                Profil · Fichiers · Packages · Génération · Export
├── hooks/use-autosave.ts         Sauvegarde auto avec debounce
├── lib/
│   ├── personalities.ts          5 templates : palette, polices, mise en page, ton IA
│   ├── fonts.ts                  Polices Google (next/font)
│   ├── dossier/
│   │   ├── types.ts              Modèle de données
│   │   ├── defaults.ts           Packages pré-remplis, contreparties, catégories
│   │   ├── validation.ts         Validation par étape + score de complétude
│   │   └── repository.ts         Accès données : Supabase ou mode démo
│   └── supabase/                 Clients navigateur/serveur, middleware, types
└── middleware.ts                 Rafraîchit la session, protège les routes
supabase/migrations/0001_init.sql
```

## Choix de conception

- **Un seul objet `data` (JSONB)** par dossier pour les saisies du wizard : l'autosave envoie un seul `update`, et le schéma évolue sans migration. Les fichiers ont leur propre table (pour l'extraction de texte et le nettoyage du Storage).
- **Versions** : « Nouvelle version » duplique le dossier (données, textes, fichiers copiés dans le Storage) avec `parent_id` vers le dossier d'origine et `version` incrémentée.
- **Personnalités** : `src/lib/personalities.ts` est la source unique utilisée par l'aperçu web, et le sera par le prompt IA (`tone`) et les exports PDF/PPTX (`palette`, `fonts`, `layout`).
- **Prix par défaut** recalés selon le niveau (amateur ×0,4, semi-pro ×1, pro ×3) tant que l'athlète n'a pas modifié les montants.

## Déploiement Vercel

Résumé (détails dans [`docs/DEPLOIEMENT.md`](docs/DEPLOIEMENT.md)) :

1. Importe le dépôt sur Vercel (framework détecté automatiquement).
2. Ajoute les variables d'environnement ci-dessus.
3. Ajoute l'URL de production dans les Redirect URLs Supabase.

## Scripts

```bash
npm run dev     # développement (Turbopack)
npm run build   # build de production
npm run start   # serveur de production
npm run lint    # ESLint
```
