# Guide de déploiement pas à pas

Ce guide part de l'archive `sponsor-app-v0.1.zip` et arrive à une app en ligne sur Vercel, avec Supabase pour les comptes, la base et les fichiers. Compte environ 30 minutes la première fois.

**Prérequis** : Node.js 20 ou plus (`node -v`), Git, un compte GitHub, un compte Supabase, un compte Vercel (les offres gratuites suffisent pour démarrer).

---

## Étape 0 · Tester en local (mode démo, 2 minutes)

```bash
unzip sponsor-app-v0.1.zip
cd sponsor-app
npm install
npm run dev
```

Ouvre http://localhost:3000 et clique sur « Créer mon dossier ». Sans clés Supabase, l'app est en **mode démo** (badge jaune en haut à droite) :
- pas de compte, les brouillons sont enregistrés dans ton navigateur ;
- les photos restent en mémoire et disparaissent au rechargement de la page.

Si tout s'affiche, le code est sain : passe à la suite.

---

## Étape 1 · Mettre le code sur GitHub

L'archive contient un dossier `sponsor-app/`. C'est **le contenu de ce dossier** qui doit être à la racine du dépôt (là où se trouve `package.json`).

1. Sur GitHub : **New repository** → nom `sponsoring-ai`, **Private**, sans README ni .gitignore (le projet en a déjà).
2. Dans le terminal, depuis le dossier `sponsor-app/` :

```bash
git init
git add -A
git commit -m "sponsoring.ai v0.1"
git branch -M main
git remote add origin https://github.com/<ton-compte>/sponsoring-ai.git
git push -u origin main
```

3. Vérifie sur GitHub que `package.json` est bien à la racine et que `.env.local` **n'apparaît pas** (il est ignoré par `.gitignore` ; seul `.env.example` est versionné).

---

## Étape 2 · Créer et configurer Supabase

### 2.1 Créer le projet
1. https://supabase.com/dashboard → **New project**.
2. Nom : `sponsoring-ai`. Région : **Europe (Paris `eu-west-3` ou Francfort `eu-central-1`)**, au plus près de tes utilisateurs et pour le RGPD.
3. Choisis un mot de passe de base de données fort et garde-le (il sert à la CLI).
4. Attends ~2 minutes que le projet soit prêt.

### 2.2 Récupérer les clés
**Project Settings → API** (ou **API Keys**) :

| Ce que tu vois dans Supabase | Variable à remplir |
|---|---|
| Project URL (`https://xxxx.supabase.co`) | `NEXT_PUBLIC_SUPABASE_URL` |
| Clé `anon` / **publishable** (`eyJ…` ou `sb_publishable_…`) | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Clé `service_role` / **secret** | `SUPABASE_SERVICE_ROLE_KEY` (pas encore utilisée, **jamais** côté navigateur) |

Les deux formats de clé publique (ancienne `anon` ou nouvelle `publishable`) fonctionnent.

### 2.3 Créer les tables, la sécurité et le stockage
1. **SQL Editor** → **New query**.
2. Colle **tout** le contenu de `supabase/migrations/0001_init.sql` → **Run**.
3. Vérifie :
   - **Table Editor** : tables `dossiers` et `dossier_files`, avec le badge « RLS enabled ».
   - **Storage** : bucket `athlete-files`, marqué **Private**.

Le script est ré-exécutable sans risque (il utilise `if not exists` / `on conflict`).

*Alternative en ligne de commande :*
```bash
npx supabase login
npx supabase link --project-ref <ref-du-projet>   # le ref est dans l'URL du dashboard
npx supabase db push
```

### 2.4 Configurer l'authentification
**Authentication → URL Configuration** :
- **Site URL** : `http://localhost:3000` pour l'instant (tu la remplaceras par l'URL de prod à l'étape 4).
- **Redirect URLs** : ajoute
  - `http://localhost:3000/auth/callback`
  - `https://*.vercel.app/auth/callback` (prévisualisations Vercel)
  - plus tard : `https://sponsoring.ai/auth/callback` (ou ton domaine)

**Authentication → Sign In / Providers → Email** :
- Laisse **Email** activé.
- « Confirm email » : activé recommandé (l'athlète confirme son adresse avant d'accéder à son espace).

**Envoi des e-mails (important avant d'ouvrir au public)** : le service d'e-mail intégré de Supabase est fortement limité (quelques e-mails par heure) et réservé aux tests. Pour la production, branche un SMTP dans **Authentication → Emails → SMTP Settings** (par ex. Resend, Brevo, Postmark), avec une adresse d'expédition sur ton domaine (`no-reply@sponsoring.ai`).

**Modèles d'e-mail (facultatif)** : **Authentication → Emails → Templates**, traduis en français « Magic Link » et « Confirm signup ». Garde la variable `{{ .ConfirmationURL }}` dans le lien.

### 2.5 Brancher Supabase en local
```bash
cp .env.example .env.local
```
Remplis `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`, puis relance `npm run dev`.

**Test** : va sur `/dashboard` → tu es redirigé vers `/login` → reçois le lien magique → tu arrives sur « Mes dossiers » → crée un dossier, ajoute une photo → elle apparaît dans **Storage → athlete-files → {ton id}/{id du dossier}/**.

---

## Étape 3 · Déployer sur Vercel

1. https://vercel.com/new → **Import Git Repository** → choisis `sponsoring-ai` (autorise l'accès GitHub si demandé).
2. **Framework Preset** : Next.js (détecté). **Root Directory** : `./` si `package.json` est à la racine du dépôt.
3. **Environment Variables** — ajoute pour *Production*, *Preview* et *Development* :

| Nom | Valeur |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | clé anon / publishable |
| `NEXT_PUBLIC_APP_NAME` | `sponsoring.ai` |

   (`ANTHROPIC_API_KEY` et `SUPABASE_SERVICE_ROLE_KEY` seront ajoutées avec la génération IA.)
4. **Deploy**. Le build prend ~1 minute. Tu obtiens une URL du type `https://sponsoring-ai-xxx.vercel.app`.

> Les variables `NEXT_PUBLIC_*` sont intégrées **au moment du build** : si tu les modifies, relance un déploiement (**Deployments → … → Redeploy**).

---

## Étape 4 · Finaliser (domaine + URLs)

1. **Domaine** : Vercel → **Settings → Domains** → ajoute `sponsoring.ai` (et `www.sponsoring.ai` en redirection). Suis les instructions DNS (enregistrement `A` ou `CNAME`) chez ton registrar. Le HTTPS est automatique.
2. **Supabase → Authentication → URL Configuration** :
   - **Site URL** → `https://sponsoring.ai`
   - **Redirect URLs** → ajoute `https://sponsoring.ai/auth/callback`
3. Refais le test de connexion par lien magique **en production**.

---

## Checklist de recette

- [ ] La landing s'affiche, sans badge « Mode démo ».
- [ ] `/dashboard` sans être connecté redirige vers `/login`.
- [ ] Le lien magique arrive et connecte (vérifier les spams).
- [ ] Inscription par mot de passe → e-mail de confirmation → connexion.
- [ ] Créer un dossier, remplir le profil, choisir un style → « Enregistré » s'affiche en haut à droite.
- [ ] Recharger la page : on revient à la même étape avec les mêmes données.
- [ ] Upload de 3 photos + 1 PDF ; changer la photo de couverture ; supprimer un fichier.
- [ ] Modifier un montant et une contrepartie, ajouter / supprimer un package.
- [ ] « Nouvelle version » depuis le dashboard → v2 créée avec les mêmes fichiers.
- [ ] Avec un 2ᵉ compte : impossible de voir les dossiers du 1ᵉʳ (RLS).
- [ ] Sur mobile : le wizard est utilisable d'une main, boutons en bas.

---

## Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Badge « Mode démo » en production | Variables `NEXT_PUBLIC_*` absentes au build | Les ajouter dans Vercel puis **Redeploy** |
| Lien magique → retour sur `/login?error=auth` | URL de callback non autorisée, ou lien ouvert dans un autre navigateur | Ajouter l'URL dans **Redirect URLs** ; ouvrir le lien dans le même navigateur |
| Le lien magique redirige vers `localhost` en prod | **Site URL** encore sur localhost | Mettre l'URL de prod dans **Site URL** |
| « Email rate limit exceeded » | SMTP intégré de Supabase limité | Configurer un SMTP (étape 2.4) |
| Upload refusé « new row violates row-level security » | Migration SQL non exécutée ou partielle | Ré-exécuter `0001_init.sql` en entier |
| Upload refusé « mime type not supported » | Format hors liste (ex. `.pages`, `.heif`) | Exporter en JPG/PNG/PDF, ou ajouter le type dans `allowed_mime_types` |
| Fichier > 15 Mo refusé | Limite du bucket | Compresser, ou augmenter `file_size_limit` (et `MAX_SIZE` dans `files-step.tsx`) |
| Les photos ne s'affichent plus après 1 h | URL signée expirée | Recharger la page (nouvelles URLs générées) |
