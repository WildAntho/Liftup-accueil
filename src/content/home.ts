import type { IconName } from "./features";

export const hero = {
  eyebrow: "Coachs et sportifs, une seule application",
  titleStart: "L'application de coaching sportif qui suit",
  titleAccent: "ta",
  titleEnd: "méthode",
  subtitle:
    "Programme, suis, échange. Coach ou sportif, avec ou sans coaching : c'est toi qui choisis comment t'entraîner.",
  secondaryCta: { href: "/fonctionnalites", label: "Voir les fonctionnalités" },
  reassurance: "Inscription gratuite",
};

export const audiences = [
  {
    id: "coach",
    kicker: "Je suis coach",
    title: "Gère tout ton coaching au même endroit",
    text: "Tes élèves, leurs séances, tes équipes, tes programmes et ta facturation. Tout est réuni, tu gagnes du temps.",
    points: [
      "Programme les séances de tes élèves",
      "Suis leur avancée et tes coachings en cours",
      "Vends des coachings ou des programmes",
    ],
    link: { href: "/fonctionnalites#coachs", label: "Les fonctionnalités pour les coachs" },
  },
  {
    id: "sportif",
    kicker: "Je suis sportif",
    title: "Entraîne-toi comme tu l'entends",
    text: "Suivi par un coach ou en autonomie, c'est toi qui décides. Le coaching n'est jamais obligatoire.",
    points: [
      "Fais-toi suivre par un coach",
      "Programme tes séances toi-même",
      "Achète un programme, sans demande de coaching",
    ],
    link: { href: "/fonctionnalites#sportifs", label: "Les fonctionnalités pour les sportifs" },
  },
] as const;

export const steps = {
  coach: [
    { title: "Crée ton compte", text: "Inscris-toi et complète ton profil de coach." },
    {
      title: "Crée tes offres et tes programmes",
      text: "Définis ta façon de coacher : suivi individuel, équipes ou programmes uniques.",
    },
    {
      title: "Programme et suis tes élèves",
      text: "Planifie leurs séances, suis leur avancée et échange avec eux.",
    },
  ],
  sportif: [
    { title: "Crée ton compte", text: "Inscris-toi gratuitement en quelques instants." },
    {
      title: "Choisis ta formule",
      text: "Un coach, un programme, ou ni l'un ni l'autre : à toi de voir.",
    },
    {
      title: "Entraîne-toi et progresse",
      text: "Retrouve tes séances dans ton calendrier et garde une trace de ce que tu as fait.",
    },
  ],
};

export const flexibility = {
  title: "Tous les coachings ne se ressemblent pas",
  intro:
    "LiftUp ne t'impose pas de méthode. Chaque coach utilise les fonctionnalités dont il a besoin. Chaque sportif choisit comment il s'entraîne.",
  examples: [
    {
      icon: "users" as IconName,
      title: "Le coaching de groupe",
      text: "Tu crées une équipe, tu programmes les séances du groupe et vous échangez sur la messagerie.",
      tools: ["Équipes", "Calendrier", "Messagerie"],
    },
    {
      icon: "flame" as IconName,
      title: "Le programme clé en main",
      text: "Tu crées un programme de plusieurs semaines et tu le publies. Les sportifs l'achètent directement, sans suivi à gérer.",
      tools: ["Programmes", "Facturation"],
    },
    {
      icon: "chart" as IconName,
      title: "Le suivi individuel",
      text: "Tu proposes une offre sur mesure, tu adaptes chaque séance et tu suis ton élève jusqu'au renouvellement.",
      tools: ["Offres", "Suivi", "Notifications"],
    },
    {
      icon: "compass" as IconName,
      title: "Le sportif en autonomie",
      text: "Pas de coach ? Tu programmes toi-même tes séances avec la bibliothèque d'exercices.",
      tools: ["Calendrier", "Exercices"],
    },
  ],
};

export const footerCta = {
  title: "Prêt à lever",
  accent: "la barre",
  suffix: "?",
  text: "Crée ton compte, coach ou sportif. Tu passes à l'offre payante quand, et seulement si, tu en as besoin.",
  reassurance: ["Inscription gratuite", "Sans engagement en mensuel", "-20 % en annuel"],
};
