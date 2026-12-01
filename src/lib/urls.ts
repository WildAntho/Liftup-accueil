const trimSlash = (url: string) => url.replace(/\/+$/, "");

/** Adresse de la plateforme (connexion / inscription). À passer en production avant la mise en ligne. */
export const APP_URL = trimSlash(
  process.env.NEXT_PUBLIC_APP_URL ?? "https://staging.liftup-app.fr",
);

export const LOGIN_URL = `${APP_URL}/login`;
export const SIGNUP_URL = `${APP_URL}/signup`;

/** Domaine canonique du site vitrine. */
export const SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://liftup-app.fr",
);

/** Seule la production est indexable : tout autre environnement reçoit noindex. */
export const IS_PRODUCTION = process.env.NEXT_PUBLIC_SITE_ENV === "production";
