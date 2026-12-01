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


