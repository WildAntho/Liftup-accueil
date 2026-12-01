// Prépare les captures : floute les données personnelles et exporte en WebP.
// Usage : node scripts/prepare-screens.mjs <dossier-source>
import sharp from "sharp";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Indique le dossier des captures sources.");

const AVATAR_TOP = { left: 1830, top: 15, width: 120, height: 80 };
const AVATAR_SIDE = { left: 25, top: 990, width: 85, height: 80 };

const jobs = [
  { in: "1.webp", out: "tableau-de-bord.webp", blur: [AVATAR_TOP, AVATAR_SIDE] },
  { in: "2.webp", out: "eleves.webp", blur: [AVATAR_TOP, { left: 262, top: 575, width: 360, height: 515 }] },
  { in: "4.webp", out: "calendrier.webp", blur: [AVATAR_TOP, AVATAR_SIDE] },
  { in: "5.webp", out: "programmes.webp", blur: [AVATAR_TOP, AVATAR_SIDE] },
  { in: "6.webp", out: "offres.webp", blur: [AVATAR_TOP, AVATAR_SIDE] },
  { in: "7.webp", out: "exercices.webp", blur: [AVATAR_TOP, AVATAR_SIDE] },
  {
    in: "25.webp",
    out: "equipes.webp",
    blur: [
      AVATAR_TOP,
      { left: 292, top: 332, width: 200, height: 72 }, // avatars de l'équipe en arrière-plan
      { left: 585, top: 378, width: 790, height: 145 }, // photos et prénoms des élèves sélectionnés
      { left: 640, top: 628, width: 330, height: 280 }, // photos, noms et e-mails de la liste
    ],
  },
  {
    in: "27.png",
    out: "notifications.webp",
    blur: [
      // Photos (rondes) de chaque notification
      ...[385, 545, 705, 865, 1025, 1185, 1345, 1505].map((cy) => ({ left: 50, top: cy - 42, width: 84, height: 84, round: true })),
      // Prénoms et noms des élèves
      { left: 160, top: 366, width: 132, height: 40 },
      { left: 160, top: 526, width: 68, height: 40 },
      { left: 160, top: 686, width: 68, height: 40 },
      { left: 160, top: 846, width: 68, height: 40 },
      { left: 778, top: 1006, width: 172, height: 40 },
      { left: 778, top: 1166, width: 178, height: 40 },
      { left: 160, top: 1310, width: 178, height: 40 },
      { left: 778, top: 1486, width: 178, height: 40 },
    ],
  },
  {
    in: "28.webp",
    out: "profil-coach.webp",
    blur: [
      { left: 84, top: 132, width: 172, height: 172 }, // photo du coach
      { left: 266, top: 148, width: 410, height: 62 }, // nom du coach
      { left: 104, top: 538, width: 360, height: 44 }, // « À propos de … »
      { left: 1416, top: 626, width: 496, height: 56 }, // numéro de téléphone
    ],
  },
  // Création d'un entraînement (vue sportif) : aucune donnée personnelle, simple conversion.
  { in: "29.webp", out: "creation-seance.webp", blur: [] },
  {
    in: "30.webp",
    out: "achat-programme.webp",
    blur: [
      { left: 64, top: 174, width: 142, height: 142 }, // photo du coach
      { left: 212, top: 240, width: 162, height: 32 }, // nom du coach
    ],
  },
  {
    in: "34.png",
    out: "mobile-inscription.webp",
    blur: [{ left: 140, top: 776, width: 340, height: 44 }], // adresse e-mail saisie
  },
];

/** Floute une zone ; pour une photo ronde, le flou est découpé en cercle. */
async function blurOverlay(file, r) {
  let img = sharp(file).extract(r).blur(18);
  if (r.round) {
    const mask = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}"><circle cx="${r.width / 2}" cy="${r.height / 2}" r="${Math.min(r.width, r.height) / 2}"/></svg>`,
    );
    img = sharp(await img.toBuffer()).composite([{ input: mask, blend: "dest-in" }]);
  }
  return { input: await img.png().toBuffer(), left: r.left, top: r.top };
}

for (const job of jobs) {
  const base = sharp(path.join(src, job.in));
  const overlays = await Promise.all(job.blur.map((r) => blurOverlay(path.join(src, job.in), r)));
  const full = await base.composite(overlays).toBuffer();
  await sharp(full).webp({ quality: 82 }).toFile(path.join("public/screens", job.out));
  console.log("ok", job.out);
}

// Recadrages verticaux pour le cadre téléphone.
const crops = [
  { from: "exercices.webp", out: "mobile-exercices.webp", r: { left: 172, top: 400, width: 444, height: 660 } },
  { from: "tableau-de-bord.webp", out: "mobile-seance.webp", r: { left: 1250, top: 200, width: 520, height: 620 } },
];
for (const c of crops) {
  await sharp(path.join("public/screens", c.from)).extract(c.r).webp({ quality: 85 }).toFile(path.join("public/screens", c.out));
  console.log("ok", c.out);
}
