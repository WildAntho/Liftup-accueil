export type LegalSection = { title: string; paragraphs: string[] };

export const legalNotice: LegalSection[] = [
  {
    title: "Éditeur du site",
    paragraphs: [
      "Raison sociale : [À COMPLÉTER]",
      "Forme juridique et capital social : [À COMPLÉTER]",
      "Adresse du siège : [À COMPLÉTER]",
      "Numéro SIREN / RCS : [À COMPLÉTER]",
      "Numéro de TVA intracommunautaire : [À COMPLÉTER]",
      "Adresse e-mail de contact : [À COMPLÉTER]",
      "Téléphone : [À COMPLÉTER]",
    ],
  },
  {
    title: "Directeur de la publication",
    paragraphs: ["Nom et qualité : [À COMPLÉTER]"],
  },
  {
    title: "Hébergeur",
    paragraphs: [
      "Nom : [À COMPLÉTER]",
      "Adresse : [À COMPLÉTER]",
      "Téléphone ou site web : [À COMPLÉTER]",
    ],
  },
  {
    title: "Propriété intellectuelle",
    paragraphs: [
      "L'ensemble des contenus de ce site (textes, logo, captures de l'application, éléments graphiques) est la propriété de l'éditeur, sauf mention contraire. Toute reproduction sans autorisation préalable est interdite.",
    ],
  },
  {
    title: "Plateforme LiftUp",
    paragraphs: [
      "Ce site présente l'application LiftUp. La connexion et l'inscription se font sur la plateforme LiftUp, soumise à ses propres conditions d'utilisation : [À COMPLÉTER : lien vers les CGU / CGV].",
    ],
  },
];

export const privacyPolicy: LegalSection[] = [
  {
    title: "Responsable du traitement",
    paragraphs: [
      "Identité et coordonnées : [À COMPLÉTER]",
      "Contact pour toute question sur tes données : [À COMPLÉTER : adresse e-mail]",
    ],
  },
  {
    title: "Données collectées par ce site",
    paragraphs: [
      "Ce site vitrine ne contient aucun formulaire et ne te demande aucune donnée personnelle.",
      "Comme tout site web, l'hébergeur peut enregistrer des données techniques de connexion (adresse IP, date et heure, pages consultées) à des fins de sécurité et de bon fonctionnement. Durée de conservation : [À COMPLÉTER].",
    ],
  },
  {
    title: "Cookies et traceurs",
    paragraphs: [
      "Ce site ne dépose aucun cookie de mesure d'audience, publicitaire ou de réseau social. Les polices de caractères sont hébergées avec le site : aucune requête n'est envoyée à un service tiers pour les charger.",
      "Si un outil de mesure d'audience est ajouté plus tard, il ne sera activé qu'après ton consentement, et cette politique sera mise à jour.",
    ],
  },
  {
    title: "Plateforme LiftUp",
    paragraphs: [
      "Lorsque tu cliques sur Connexion ou Inscription, tu rejoins la plateforme LiftUp. Les données que tu y fournis sont traitées selon sa propre politique de confidentialité : [À COMPLÉTER : lien].",
    ],
  },
  {
    title: "Tes droits",
    paragraphs: [
      "Conformément au RGPD et à la loi Informatique et Libertés, tu disposes d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de tes données. Pour l'exercer, écris à : [À COMPLÉTER].",
      "Tu peux aussi introduire une réclamation auprès de la CNIL (www.cnil.fr).",
    ],
  },
  {
    title: "Mise à jour",
    paragraphs: ["Dernière mise à jour : [À COMPLÉTER]"],
  },
];
