# Architecture

## Vue d'ensemble

```
Navigateur (Next.js, composants client)
  │  supabase-js (clé publique) ──► Supabase Auth
  │                              ──► Postgres  (RLS : user_id = auth.uid())
  │                              ──► Storage   (bucket privé, dossier = user_id)
  │
Serveur Next.js (Vercel)
  ├─ middleware.ts      rafraîchit la session, protège /dashboard et /dossiers/*
  ├─ /auth/callback     échange le code du lien magique contre une session
  └─ (à venir) /api/generate, /api/export : Claude, @react-pdf, pptxgenjs
```

La sécurité repose sur la **Row Level Security** : même avec la clé publique, un utilisateur ne peut lire ou modifier que ses propres lignes et fichiers. Aucune clé secrète n'est envoyée au navigateur.

## Parcours utilisateur

| # | Étape | Ce qui est saisi | Bloquant pour continuer |
|---|---|---|---|
| 1 | Profil | identité, sport, niveau, objectif, réseaux + abonnés, contact, **style** | prénom, nom, sport, niveau, style |
| 2 | Fichiers | photos (portrait/action/lifestyle/logo), documents, texte libre | rien (recommandé) |
| 3 | Packages | 3–5 niveaux : nom, montant, période, contreparties, mise en avant | ≥ 1 package, chacun avec nom et ≥ 1 contrepartie |
| 4 | Génération | (à venir) textes IA éditables | — |
| 5 | Export | (à venir) PDF dossier, PPTX, PDF slides | — |

Le **score de qualité** (panneau de droite) liste 10 critères non bloquants pour pousser l'athlète vers un dossier complet (3 photos, réseau avec abonnés, contact, etc.).

## Modèle de données

### `dossiers`
| Colonne | Type | Rôle |
|---|---|---|
| `id` | uuid | |
| `user_id` | uuid → auth.users | propriétaire (rempli par `auth.uid()`) |
| `title` | text | |
| `version`, `parent_id` | int, uuid | versions : v2, v3… pointent vers le dossier d'origine |
| `status` | `draft` / `generated` / `exported` | |
| `current_step` | smallint | reprise du wizard à la bonne étape |
| `data` | jsonb | toutes les saisies (`DossierData`, voir `src/lib/dossier/types.ts`) |
| `generated` | jsonb | textes IA éditables (`GeneratedContent`) |
| `created_at`, `updated_at` | timestamptz | `updated_at` mis à jour par trigger |

### `dossier_files`
| Colonne | Rôle |
|---|---|
| `dossier_id`, `user_id` | rattachement + RLS |
| `kind` | `photo` ou `document` |
| `category` | portrait, action, lifestyle, logo, bio, palmares, resultats, stats, temoignages, autre |
| `storage_path` | `{user_id}/{dossier_id}/{uuid}-{nom}` dans le bucket `athlete-files` |
| `extracted_text` | texte extrait des documents (rempli à la génération) |

**Pourquoi du JSONB pour `data` ?** L'autosave envoie un seul `update` toutes les ~800 ms, et on peut ajouter un champ au wizard sans migration. Les fichiers ont leur propre table car ils ont un cycle de vie à part (Storage, extraction de texte, suppression).

## Sauvegarde automatique

`src/hooks/use-autosave.ts` : à chaque modification, un minuteur de 800 ms est relancé ; à l'échéance, une seule requête part (jamais deux en parallèle). L'indicateur en haut à droite affiche *Modifications… → Enregistrement… → Enregistré*, ou une erreur avec nouvel essai à la prochaine modification. Fermer l'onglet avec des changements non enregistrés déclenche un avertissement.

## Templates de personnalité

`src/lib/personalities.ts` est la **source unique** pour chaque style :

| Style | Couleurs | Titres / texte | Couverture | Ton IA |
|---|---|---|---|---|
| ⚡ Dynamique & Énergique | noir, orange `#FF4D00`, jaune | Bebas Neue / Inter | diagonale | phrases courtes, verbes d'action |
| ✦ Élégant & Premium | noir, or `#C8A96A`, ivoire | Playfair Display / Inter | cadre fin | sobre, précis, prestige |
| 🤝 Authentique & Humain | crème, terracotta, vert forêt | Fraunces / Nunito | photo à droite | narratif, valeurs, communauté |
| 🏆 Compétiteur & Ambitieux | blanc, marine `#0A1F44`, rouge | Oswald / Inter | plein cadre | résultats, objectifs chiffrés, ROI |
| ▫️ Moderne & Minimaliste | blanc, noir, bleu `#2F6BFF` | Space Grotesk / Inter | beaucoup de blanc | concis, une idée par phrase |

Le même objet servira au prompt Claude (`tone`) et aux exports PDF/PPTX (`palette`, `fonts`, `layout`), ce qui garantit un rendu identique entre l'aperçu web, le PDF et les slides.

## Mode démo

Si `NEXT_PUBLIC_SUPABASE_URL` est vide, `getRepository()` renvoie un `LocalRepository` (localStorage) au lieu du `SupabaseRepository`, et le middleware laisse tout passer. Les deux implémentent la même interface `DossierRepository`, donc l'UI ne fait aucune différence.

## Prix par défaut

Base semi-pro : Bronze 1 500 €, Argent 4 000 €, Or 8 000 € (mis en avant), Platine 15 000 € par saison. Multiplicateur selon le niveau : amateur ×0,4, pro ×3. Les montants sont recalés automatiquement quand l'athlète change de niveau, **tant qu'il ne les a pas modifiés lui-même**.

## Prochaines étapes

1. `/api/generate` : extraction du texte des documents (PDF, DOCX, TXT) + photos analysées, appel Claude avec le ton du style, sortie JSON structurée → `generated`.
2. Éditeur des textes générés avec aperçu page par page.
3. `/api/export/pdf` (@react-pdf/renderer, polices du style) et `/api/export/pptx` (pptxgenjs) + PDF des slides.
