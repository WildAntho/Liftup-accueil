// Prépare la capture de la messagerie :
// floute noms et photos, puis remplace les messages par un échange de coaching (texte redessiné).
// Usage : node scripts/prepare-messaging.mjs <dossier-source>
import sharp from "sharp";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Indique le dossier des captures sources.");
const input = path.join(src, "26.webp");
const output = "public/screens/messagerie.webp";

const COLORS = {
  grey: "#f3f5f7",
  blue: "#3a83f5",
  text: "#1f1f1f",
  preview: "#9aa1ab",
  rowActive: "#ecf3fe",
  white: "#ffffff",
};

// Conversation affichée : alternance élève (gris, à gauche) / coach (bleu, à droite).
const messages = [
  { from: "eleve", y: 720, text: "Séance terminée ! Les tractions passent mieux." },
  { from: "coach", y: 774, text: "Bravo ! On ajoute une série la semaine prochaine." },
  { from: "eleve", y: 829, text: "Ok ! Je garde le même temps de repos ?" },
  { from: "coach", y: 884, text: "Oui, 2 minutes entre chaque série de tractions." },
  { from: "eleve", y: 938, text: "Parfait, merci coach !" },
];

// Aperçus de la liste des conversations (une ligne par conversation).
const previews = ["Parfait, merci coach !", "Vous: Pense à ton échauffement", "Programme reçu, je commence lundi", "Vous: Bravo pour ton record !", "Je peux décaler ma séance ?"];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function textImage(str, size, color, weight = "") {
  const { data, info } = await sharp({
    text: { text: `<span foreground="${color}">${escape(str)}</span>`, font: `Helvetica Neue ${weight} ${size}`.replace(/\s+/g, " "), dpi: 72, rgba: true },
  })
    .png()
    .toBuffer({ resolveWithObject: true });
  return { input: data, width: info.width, height: info.height };
}

const rect = (x, y, w, h, fill, r = 0) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/></svg>`);

async function blurRegion(buffer, r) {
  let img = sharp(buffer).extract(r).blur(16);
  if (r.round) {
    // Photo ronde : on ne garde le flou que dans le cercle, pour ne pas dessiner de carré.
    const mask = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}"><circle cx="${r.width / 2}" cy="${r.height / 2}" r="${Math.min(r.width, r.height) / 2}"/></svg>`,
    );
    img = sharp(await img.toBuffer()).composite([{ input: mask, blend: "dest-in" }]);
  }
  const { left, top, width, height } = r;
  return { input: await img.png().toBuffer(), left, top, width, height };
}

const base = await sharp(input).toBuffer();

// 1. Floutage : photo du coach, photos et noms de la liste, en-tête de la conversation.
const blurs = [
  { left: 1843, top: 23, width: 62, height: 62, round: true }, // photo du coach
  { left: 604, top: 149, width: 62, height: 62, round: true }, // photo de l'élève (en-tête)
  { left: 670, top: 164, width: 140, height: 34 }, // nom de l'élève (en-tête)
];
for (let i = 0; i < 5; i++) {
  blurs.push({ left: 40, top: 244 + i * 90, width: 72, height: 72, round: true }); // photo
  blurs.push({ left: 116, top: 252 + i * 90, width: 200, height: 30 }); // nom
}
const step1 = await sharp(base).composite((await Promise.all(blurs.map((r) => blurRegion(base, r)))).map(({ input, left, top }) => ({ input, left, top }))).toBuffer();

// 2. Effacement des anciens messages et aperçus.
const layers = [{ input: rect(0, 0, 1362, 285, COLORS.white), left: 600, top: 712 }];
for (let i = 0; i < 5; i++) {
  layers.push({ input: rect(0, 0, 330, 24, i === 0 ? COLORS.rowActive : COLORS.white), left: 118, top: 284 + i * 90 });
}

// 3. Nouveaux aperçus.
for (let i = 0; i < 5; i++) {
  const t = await textImage(previews[i], 16, COLORS.preview);
  layers.push({ input: t.input, left: 121, top: 286 + i * 90 });
}

// 4. Nouvelles bulles de messages.
for (const m of messages) {
  const coach = m.from === "coach";
  const t = await textImage(m.text, 18, coach ? COLORS.white : COLORS.text);
  const w = t.width + 44;
  const h = 50;
  const left = coach ? 1957 - w : 608;
  layers.push({ input: rect(0, 0, w, h, coach ? COLORS.blue : COLORS.grey, 25), left, top: m.y });
  layers.push({ input: t.input, left: left + 22, top: m.y + Math.round((h - t.height) / 2) });
}

await sharp(step1).composite(layers).webp({ quality: 82 }).toFile(output);
console.log("ok", output);
