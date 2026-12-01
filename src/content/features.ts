import { screens, type Screen } from "./screens";

export type IconName =
  | "calendar"
  | "chart"
  | "users"
  | "wallet"
  | "flame"
  | "message"
  | "bell"
  | "dumbbell"
  | "userCheck"
  | "compass"
  | "bag";

export type IllustrationName =
  | "teams"
  | "messaging"
  | "notifications"
  | "coachFollow"
  | "buyProgram";

export type FeatureVisual =
  | { kind: "screen"; screen: Screen; frame: "laptop" | "phone" | "panel" }
  | { kind: "illustration"; name: IllustrationName; label: string };

export type Feature = {
  id: string;
  icon: IconName;
  /** Nom court, utilisé dans les aperçus. */
  name: string;
  /** Bénéfice, utilisé comme titre H3. */
  benefit: string;
  description: string;
  points: string[];
  visual: FeatureVisual;
  /** Capture très dézoomée : on lui donne plus de place. */
  wideVisual?: boolean;
};

export const coachFeatures: Feature[] = [
  {
    id: "programmation",
    icon: "calendar",
    name: "Programmation des séances",
    benefit: "Programme les séances de tes élèves en quelques clics",
    description:
      "Crée des séances sur mesure et place-les dans le calendrier de chaque élève. Tu vois d'un coup d'œil ce qui est prévu et ce qui est réalisé.",
    points: [
      "Calendrier en vue mois ou semaine",
      "Séances prévues, réalisées, ou les deux",
      "Bibliothèque d'exercices, avec tes propres exercices",
    ],
    visual: { kind: "screen", screen: screens.calendar, frame: "laptop" },
  },
  {
    id: "suivi",
    icon: "chart",
    name: "Suivi des élèves",
    benefit: "Suis l'avancée de chaque élève sans rien oublier",
    description:
      "Tous tes élèves au même endroit, avec leur offre, leur équipe et le temps restant de leur coaching. Les filtres te montrent tout de suite qui demande ton attention.",
    points: [
      "Statuts : actifs, en attente, fin proche, expirés",
      "Recherche et filtres par offre ou par équipe",
      "Renouvellement d'un coaching en un clic",
    ],
    visual: { kind: "screen", screen: screens.students, frame: "laptop" },
  },
  {
    id: "equipes",
    icon: "users",
    name: "Gestion d'équipes",
    benefit: "Coache un groupe comme un seul athlète",
    description:
      "Rassemble tes élèves en équipes. Idéal pour un groupe qui suit le même objectif : tu gères l'ensemble sans perdre le suivi de chacun.",
    points: [
      "Équipes par objectif ou par niveau",
      "Filtre tes élèves par équipe",
    ],
    visual: { kind: "screen", screen: screens.teams, frame: "laptop" },
  },
  {
    id: "facturation",
    icon: "wallet",
    name: "Offres et facturation",
    benefit: "Garde un œil sur ta facturation",
    description:
      "Crée tes offres de coaching avec leur durée et leur description, puis suis ta facturation, que tu vendes du coaching ou des programmes.",
    points: [
      "Offres disponibles ou complètes",
      "Durée et discipline pour chaque offre",
      "Suivi des coachings et des programmes vendus",
    ],
    visual: { kind: "screen", screen: screens.offers, frame: "laptop" },
  },
  {
    id: "programmes",
    icon: "flame",
    name: "Programmes uniques",
    benefit: "Crée un programme une fois, propose-le à tous",
    description:
      "Construis un programme complet sur plusieurs semaines et publie-le. Les sportifs peuvent l'acheter directement dans l'application, sans demande de coaching.",
    points: [
      "Programmes en brouillon, terminés ou archivés",
      "Durée en semaines et description détaillée",
      "Publication publique en un clic",
    ],
    visual: { kind: "screen", screen: screens.programs, frame: "laptop" },
  },
  {
    id: "messagerie",
    icon: "message",
    name: "Messagerie instantanée",
    benefit: "Échange avec tes élèves en direct",
    description:
      "Une question sur un exercice, un retour après une séance ? La messagerie intégrée garde toutes tes conversations au même endroit.",
    points: ["Messages en temps réel", "Pas besoin d'une autre application"],
    visual: { kind: "screen", screen: screens.messaging, frame: "laptop" },
  },
  {
    id: "notifications",
    icon: "bell",
    name: "Notifications",
    benefit: "Ne manque aucune information",
    description:
      "Nouvelle demande de coaching, nouveau message, coaching qui arrive à échéance : LiftUp te prévient au bon moment.",
    points: ["Demandes, messages et échéances", "Alertes directement dans l'application"],
    visual: { kind: "screen", screen: screens.notifications, frame: "panel" },
  },
];

export const athleteFeatures: Feature[] = [
  {
    id: "coach",
    icon: "userCheck",
    name: "Suivi par un coach",
    benefit: "Fais-toi accompagner par un coach",
    description:
      "Choisis une offre de coaching. Ton coach programme tes séances, suit ta progression et répond à tes questions par la messagerie.",
    points: [
      "Tes séances arrivent dans ton calendrier",
      "Échange direct avec ton coach",
      "Possibilité de rejoindre une équipe",
    ],
    visual: { kind: "screen", screen: screens.coachProfile, frame: "laptop" },
  },
  {
    id: "autonomie",
    icon: "compass",
    name: "Entraînement en autonomie",
    benefit: "Programme tes séances toi-même",
    description:
      "Pas de coach ? Pas de problème. Crée tes propres séances, place-les dans ton calendrier et garde une trace de ce que tu as réalisé.",
    points: [
      "Bibliothèque d'exercices",
      "Calendrier prévu / réalisé",
      "Tes exercices favoris à portée de main",
    ],
    visual: { kind: "screen", screen: screens.sessionBuilder, frame: "laptop" },
  },
  {
    id: "achat-programme",
    icon: "bag",
    name: "Achat de programmes",
    benefit: "Achète un programme, sans engagement de coaching",
    description:
      "Un programme te plaît ? Achète-le directement dans l'application et lance-toi. Aucune demande de coaching n'est nécessaire.",
    points: ["Programmes publiés par les coachs", "Aucune demande de coaching à faire"],
    visual: { kind: "screen", screen: screens.programPurchase, frame: "laptop" },
    wideVisual: true,
  },
];
