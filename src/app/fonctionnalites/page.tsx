import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { Accent } from "@/components/ui/Accent";
import { Container } from "@/components/ui/Container";
import { SectionDecor } from "@/components/ui/SectionDecor";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { athleteFeatures, coachFeatures } from "@/content/features";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Fonctionnalités — Logiciel pour coach sportif et application sportif",
  description:
    "Logiciel pour coach sportif : suivi des élèves, programmation des séances, création de programmes d'entraînement, équipes et facturation. Pour coachs et sportifs.",
  path: "/fonctionnalites",
});

const tabs = [
  { id: "coachs", label: "Pour les coachs", count: coachFeatures.length, tone: "brand" as const },
  { id: "sportifs", label: "Pour les sportifs", count: athleteFeatures.length, tone: "peach" as const },
];

export default function FeaturesPage() {
  return (
    <div className="relative isolate">
      {/* Quadrillage de l'accueil sur le haut de page ; les bandes et la partie sportifs, opaques, le recouvrent ensuite. */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <Container className="pb-12 pt-14 sm:pt-20">
        <SectionHeading
          as="h1"
          eyebrow="Fonctionnalités"
          title={
            <>
              Le logiciel pour coach sportif, <Accent>et</Accent> pour les sportifs
            </>
          }
          intro="Suivi des élèves, programmation des séances, programmes d'entraînement, équipes, messagerie : découvre tout ce que LiftUp te permet de faire."
        />
      </Container>

      <SectionTabs tabs={tabs} />

      {/* Début de partie : même bandeau que la partie sportifs */}
      <section
        id="coachs"
        aria-labelledby="coachs-title"
        className="relative mt-10 scroll-mt-40 border-t-2 border-brand-600 bg-gradient-to-b from-brand-50 via-white to-white pt-24 sm:pt-28"
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_24px_-10px_rgb(37_99_235/0.8)]"
        >
          Côté coachs
        </span>
        <Container>
          <SectionHeading
            id="coachs-title"
            eyebrow="01 · Pour les coachs"
            title="Tout pour coacher à ta façon"
            intro="Utilise les fonctionnalités qui collent à ta méthode, et seulement celles-là."
          />
        </Container>
        {/* Bandes pleine largeur, alternées blanc / gris plus foncé, pour marquer chaque fonctionnalité */}
        <div className="mt-14 border-y border-line">
          {coachFeatures.map((f, i) => (
            <div
              key={f.id}
              className={`relative isolate overflow-clip border-line [&+&]:border-t ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}
            >
              {/* Mêmes décors que l'accueil : lignes bleues sur fond blanc, quadrillage sur fond grisé */}
              {i % 2 === 0 ? (
                <SectionDecor variant={i % 4 === 0 ? "rise" : "orbit"} className="opacity-45" />
              ) : (
                <div aria-hidden="true" className="bg-grid-full pointer-events-none absolute inset-0 -z-10" />
              )}
              <Container className="relative">
                <FeatureBlock feature={f} reverse={i % 2 === 1} />
              </Container>
            </div>
          ))}
        </div>
      </section>

      {/* Changement de partie : bandeau bleu marqué entre coachs et sportifs */}
      <section
        id="sportifs"
        aria-labelledby="sportifs-title"
        className="relative scroll-mt-40 border-t-2 border-peach-600 bg-gradient-to-b from-peach-50 via-white to-white pt-24 sm:pt-28"
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-peach-700 px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_24px_-10px_rgb(234_88_12/0.8)]"
        >
          Côté sportifs
        </span>
        <Container>
          <SectionHeading
            id="sportifs-title"
            eyebrow="02 · Pour les sportifs"
            tone="peach"
            title="Avec ou sans coach, tu avances"
            intro="Le coaching n'est pas obligatoire pour utiliser LiftUp ni pour acheter un programme."
          />
        </Container>
        {/* Bandes pleine largeur, alternées blanc / gris plus foncé, pour marquer chaque fonctionnalité */}
        <div className="mt-14 border-y border-line">
          {athleteFeatures.map((f, i) => (
            <div
              key={f.id}
              className={`relative isolate overflow-clip border-line [&+&]:border-t ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}
            >
              {/* Côté sportifs : lignes orange sur fond blanc, fond à points sur fond grisé */}
              {i % 2 === 0 ? (
                <SectionDecor variant={i % 4 === 0 ? "rise" : "orbit"} tone="peach" className="opacity-45" />
              ) : (
                <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 -z-10" />
              )}
              <Container className="relative">
                <FeatureBlock feature={f} reverse={i % 2 === 1} tone="peach" />
              </Container>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
