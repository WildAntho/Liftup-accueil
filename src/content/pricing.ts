export type Audience = "coach" | "sportif";
export type Billing = "mensuel" | "annuel";

export type PlanFeatureGroup = {
  title: string;
  items: { label: string; included: boolean }[];
};

export type Plan = {
  id: string;
  name: string;
  description: string;
  /** null = gratuit */
  price: null | {
    monthly: number;
    /** Montant annuel payé en une fois. */
    yearly: number;
  };
  /** Mention affichée sous le prix d'une offre gratuite. */
  freeNote?: string;
  /** Façon de citer l'offre dans une phrase (« Tu démarres avec … »). */
  inSentence?: string;
  highlighted?: boolean;
  badge?: string;
  /** Contenu à confirmer : un message [À COMPLÉTER] s'affiche si vide. */
  features: PlanFeatureGroup[];
};

export const ANNUAL_DISCOUNT_PERCENT = 20;

/** Équivalent mensuel d'un abonnement annuel. */
export const monthlyEquivalent = (yearly: number) => yearly / 12;

export const formatEuro = (amount: number) =>
  `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(amount)} €`;

/** Liste de fonctionnalités toutes incluses. */
const coachIncluded = (labels: string[]) => labels.map((label) => ({ label, included: true }));

export const plans: Record<Audience, Plan[]> = {
  coach: [
    {
      id: "coach-starter",
      name: "Starter",
      inSentence: "l'offre Starter gratuite",
      description: "La solution parfaite pour démarrer.",
      price: null,
      // Repris de l'écran « Choisis ta formule » de l'application (formule Starter).
      features: [
        {
          title: "Gestion des clients",
          items: coachIncluded(["2 élèves", "Suivi des élèves", "Tableau de bord de suivi"]),
        },
        {
          title: "Fonctionnalités essentielles",
          items: coachIncluded([
            "Création d'entraînements",
            "Calendrier d'entraînements",
            "Accès aux exercices génériques",
            "Application mobile",
          ]),
        },
        {
          title: "Outils avancés",
          items: [
            { label: "Création d'exercices", included: false },
            { label: "Ajout de vidéos d'exercices", included: false },
            { label: "Création de programmes", included: false },
            { label: "Gestion d'équipes", included: false },
          ],
        },
        { title: "Communication", items: coachIncluded(["Accès à la messagerie"]) },
      ],
    },
    {
      id: "coach-maestro",
      name: "Maestro",
      description: "Pour développer ton activité de coach, sans limite d'élèves.",
      price: { monthly: 30, yearly: 288 },
      highlighted: true,
      badge: "Élèves illimités",
      // Repris de l'écran « Choisis ta formule » de l'application (formule Maestro) — à confirmer.
      features: [
        {
          title: "Gestion des clients",
          items: coachIncluded(["Élèves illimités", "Suivi des élèves", "Tableau de bord de suivi"]),
        },
        {
          title: "Fonctionnalités essentielles",
          items: coachIncluded([
            "Création d'entraînements",
            "Calendrier d'entraînements",
            "Accès aux exercices génériques",
            "Application mobile",
          ]),
        },
        {
          title: "Outils avancés",
          items: coachIncluded([
            "Création d'exercices",
            "Ajout de vidéos d'exercices",
            "Création de programmes",
            "Gestion d'équipes",
          ]),
        },
        { title: "Communication", items: coachIncluded(["Accès à la messagerie"]) },
      ],
    },
  ],
  sportif: [
    // Repris de l'écran « Choisis ta formule » de l'application, côté sportif.
    {
      id: "sportif-starter",
      name: "Starter",
      inSentence: "l'offre Starter gratuite",
      description: "La solution parfaite pour démarrer.",
      price: null,
      features: [
        {
          title: "Fonctionnalités essentielles",
          items: coachIncluded([
            "Création d'entraînements",
            "Calendrier d'entraînements",
            "Accès aux exercices génériques",
            "Tableau de bord personnel",
            "Application mobile",
          ]),
        },
        {
          title: "Outils avancés",
          items: [
            { label: "Création d'exercices", included: false },
            { label: "Création de feedbacks", included: false },
            { label: "Accès aux vidéos d'exercices", included: false },
          ],
        },
        { title: "Communication", items: [{ label: "Accès à la messagerie", included: false }] },
      ],
    },
    {
      id: "sportif-maestro",
      name: "Maestro",
      description: "Pour aller plus loin.",
      price: { monthly: 20, yearly: 192 },
      highlighted: true,
      features: [
        {
          title: "Fonctionnalités essentielles",
          items: coachIncluded([
            "Création d'entraînements",
            "Calendrier d'entraînements",
            "Accès aux exercices génériques",
            "Tableau de bord personnel",
            "Application mobile",
          ]),
        },
        {
          title: "Outils avancés",
          items: coachIncluded(["Création d'exercices", "Création de feedbacks", "Accès aux vidéos d'exercices"]),
        },
        { title: "Communication", items: coachIncluded(["Accès à la messagerie (réservé au coaching)"]) },
      ],
    },
  ],
};

export const audienceLabels: Record<Audience, string> = {
  coach: "Coach",
  sportif: "Sportif",
};

export const pricingFaq = [
  {
    question: "Le coaching est-il obligatoire pour utiliser LiftUp ?",
    answer:
      "Non. En tant que sportif, tu peux t'entraîner en autonomie ou acheter un programme directement dans l'application, sans demande de coaching.",
  },
  {
    question: "L'offre mensuelle m'engage-t-elle ?",
    answer: "Non, l'offre mensuelle est sans engagement.",
  },
  {
    question: "Comment fonctionne l'offre annuelle ?",
    answer: `Tu paies l'année en une seule fois et tu économises ${ANNUAL_DISCOUNT_PERCENT} % par rapport à l'offre mensuelle.`,
  },
  {
    question: "Y a-t-il une offre gratuite ?",
    answer:
      "Oui, pour les coachs comme pour les sportifs. L'offre Starter est gratuite : tu démarres avec les fonctionnalités essentielles, puis tu passes à Maestro quand tu en as besoin.",
  },
  {
    question: "Comment gérer ma facturation ?",
    answer:
      "Rends-toi dans la section Profil > Facturation. Tu y retrouveras toutes les factures liées à ton abonnement et tu auras accès à ton portail Stripe pour toutes modifications.",
  },
];
