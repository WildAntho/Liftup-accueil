# LiftUp — site vitrine

Site vitrine de LiftUp, l'application de coaching sportif. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.
Toutes les pages sont générées statiquement (`ensureStatic = "navigation"` sur le layout racine).

## Démarrer

```bash
npm install
cp .env.example .env.local
npm run dev
```

- `npm run lint` : ESLint
- `npm run build` puis `npm run start` : build et serveur de production

> Si un changement de style n'apparaît pas après `npm run build`, supprime le dossier `.next` (cache Turbopack) et relance le build.

## Variables d'environnement

| Variable | Rôle | Valeur actuelle |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Plateforme : `/login` et `/signup` | `https://staging.liftup-app.fr` **(à passer en production)** |
| `NEXT_PUBLIC_SITE_URL` | Domaine canonique (canonical, sitemap, Open Graph, JSON-LD) | `https://liftup-app.fr` |
| `NEXT_PUBLIC_SITE_ENV` | `production` = indexable. Toute autre valeur = `noindex` + `robots.txt` en `Disallow: /` | `staging` |

Ce sont des variables `NEXT_PUBLIC_*` : elles sont intégrées **au moment du build**. Il faut donc reconstruire après chaque modification.

## Où modifier quoi

| Contenu | Fichier |
| --- | --- |
| Navigation, nom, description | `src/content/site.ts` |
| Textes de l'accueil | `src/content/home.ts` |
| Fonctionnalités (coachs / sportifs) | `src/content/features.ts` |
| Tarifs, offres, FAQ | `src/content/pricing.ts` |
| Mentions légales, confidentialité | `src/content/legal.ts` |
| Captures et textes alternatifs | `src/content/screens.ts` + `public/screens/` |
| Couleurs, polices, animations | `src/app/globals.css` |

Les captures sont produites par `scripts/prepare-screens.mjs`. Ce script floute les données personnelles (noms, e-mails, photos) et exporte en WebP :
`node scripts/prepare-screens.mjs <dossier-des-captures-sources>`

## Reste à compléter

- **Logo** : `public/logo-liftup.png` est extrait d'une capture d'écran. Remplace-le par le fichier officiel, en SVG de préférence.
- **Captures mobiles** : le cadre téléphone affiche des recadrages de captures ordinateur. Remplace-les par de vraies captures mobiles et par des captures côté sportif.
- **Captures de démonstration** : les données des élèves sont floutées. Des comptes de démonstration seraient plus propres.
- **Tarifs** (`src/content/pricing.ts`) :
  - contenu des offres coach : repris de l'écran « Choisis ta formule » de l'application (Starter / Maestro), **à confirmer** ;
  - offres sportif (Starter / Maestro) : reprises de l'écran « Choisis ta formule » côté sportif ;
  - mention « Prix TTC / HT » (`src/app/tarifs/page.tsx`).
- **Mentions légales** : éditeur, forme juridique, SIREN, TVA, contact, directeur de la publication, hébergeur, lien vers les CGU/CGV.
- **Politique de confidentialité** : responsable du traitement, e-mail de contact, durée de conservation des journaux, lien vers la politique de la plateforme, date de mise à jour.

## Mise en ligne

1. Compléter tous les `[À COMPLÉTER]` (`grep -rn "À COMPLÉTER" src`).
2. Confirmer l'adresse de production de la plateforme et définir `NEXT_PUBLIC_APP_URL`.
3. Sur l'hébergeur (par exemple Vercel), définir les variables de production : `NEXT_PUBLIC_SITE_ENV=production` et `NEXT_PUBLIC_SITE_URL=https://liftup-app.fr`. Laisser `staging` sur les environnements de prévisualisation.
4. Brancher le domaine `liftup-app.fr` et rediriger `www` vers le domaine nu, ou l'inverse, mais rester cohérent avec `NEXT_PUBLIC_SITE_URL`.
5. Vérifier en ligne : `/robots.txt` (Allow + Sitemap), l'absence de `noindex` dans le code source, `/sitemap.xml` et l'aperçu de partage `/opengraph-image`.
6. Déclarer le site et le sitemap dans Google Search Console, puis tester les données structurées avec l'outil « Résultats enrichis ».
7. Avant d'ajouter un outil de mesure d'audience, mettre en place une gestion du consentement et mettre à jour la politique de confidentialité.
8. Node.js : utiliser une version LTS ≥ 22 (la machine de développement est en 21.7.1).
