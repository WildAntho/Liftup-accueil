/** Captures de l'application LiftUp (données personnelles floutées). */
export const screens = {
  dashboard: {
    src: "/screens/tableau-de-bord.webp",
    width: 2000,
    height: 1090,
    alt: "Tableau de bord coach LiftUp : liste des premières étapes et raccourci pour créer une séance d'entraînement.",
  },
  students: {
    src: "/screens/eleves.webp",
    width: 2000,
    height: 1090,
    alt: "Liste des élèves dans LiftUp avec l'offre souscrite, l'équipe et le temps restant de chaque coaching.",
  },
  calendar: {
    src: "/screens/calendrier.webp",
    width: 2000,
    height: 1090,
    alt: "Calendrier LiftUp en vue mois, avec les onglets Prévu, Réalisé et Les deux.",
  },
  programs: {
    src: "/screens/programmes.webp",
    width: 2000,
    height: 1090,
    alt: "Page Programmes de LiftUp : deux programmes de streetlifting publiés, de 8 et 6 semaines.",
  },
  offers: {
    src: "/screens/offres.webp",
    width: 2000,
    height: 1090,
    alt: "Page Offres de LiftUp : offres de coaching avec leur durée, leur discipline et leur disponibilité.",
  },
  exercises: {
    src: "/screens/exercices.webp",
    width: 2000,
    height: 1090,
    alt: "Bibliothèque d'exercices LiftUp avec recherche, favoris et exercices personnalisés.",
  },
  teams: {
    src: "/screens/equipes.webp",
    width: 2000,
    height: 1091,
    alt: "Création d'une équipe dans LiftUp : nom de l'équipe, recherche et sélection des élèves à y ajouter.",
  },
  messaging: {
    src: "/screens/messagerie.webp",
    width: 2000,
    height: 1091,
    alt: "Messagerie LiftUp : liste des conversations et échange entre un coach et son élève à propos d'une séance de tractions.",
  },
  notifications: {
    src: "/screens/notifications.webp",
    width: 1148,
    height: 1602,
    alt: "Panneau de notifications LiftUp : séances terminées par les élèves, demandes de coaching et abonnements, filtrables par type.",
  },
  coachProfile: {
    src: "/screens/profil-coach.webp",
    width: 2000,
    height: 1090,
    alt: "Profil d'un coach dans LiftUp, vu par un sportif : présentation, spécialités et formulaire de demande de coaching avec le choix de l'offre.",
  },
  sessionBuilder: {
    src: "/screens/creation-seance.webp",
    width: 2000,
    height: 1090,
    alt: "Création d'un entraînement dans LiftUp : titre, date, ajout d'exercices et notes de séance.",
  },
  programPurchase: {
    src: "/screens/achat-programme.webp",
    width: 2000,
    height: 1090,
    alt: "Fiche d'un programme de streetlifting de 8 semaines dans LiftUp : informations, description, contenu du plan et achat avec choix de la date de début.",
  },
  mobileSignup: {
    src: "/screens/mobile-inscription.webp",
    width: 1122,
    height: 1384,
    alt: "Écran d'inscription LiftUp sur mobile : prénom, nom, genre, e-mail et mot de passe.",
  },
  mobileExercises: {
    src: "/screens/mobile-exercices.webp",
    width: 444,
    height: 660,
    alt: "Exercices LiftUp affichés sur mobile : tractions prise pronation et développé couché.",
  },
  mobileSession: {
    src: "/screens/mobile-seance.webp",
    width: 520,
    height: 620,
    alt: "Raccourci LiftUp pour créer une séance d'entraînement sur mesure.",
  },
} as const;

export type Screen = (typeof screens)[keyof typeof screens];
