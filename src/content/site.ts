export const site = {
  name: "LiftUp",
  tagline: "L'application de coaching sportif pour les coachs et les sportifs.",
  description:
    "LiftUp est l'application de coaching sportif qui réunit coachs et sportifs : programmation des séances, suivi des élèves, équipes, programmes, messagerie et facturation.",
  logo: { src: "/logo-liftup.png", width: 124, height: 70, alt: "LiftUp" },
};

export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/fonctionnalites", label: "Fonctionnalités" },
  { href: "/tarifs", label: "Tarifs" },
] as const;

export const legalNav = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
] as const;

export const ctaLabels = {
  login: "Connexion",
  signup: "Inscription",
  tryFree: "Essayer gratuitement",
};
