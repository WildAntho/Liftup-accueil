import Link from "next/link";
import { Faq } from "@/components/sections/Faq";
import { PricingTable } from "@/components/sections/PricingTable";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accent } from "@/components/ui/Accent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { underlineClass } from "@/components/ui/underline";
import { ANNUAL_DISCOUNT_PERCENT, pricingFaq } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";
import { softwareApplicationJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Tarifs — Prix de l'application de coaching sportif",
  description:
    "Tarif du logiciel coach sportif LiftUp : offre gratuite, puis 30 €/mois ou 288 €/an. Sportif : offre gratuite, puis 20 €/mois ou 192 €/an. Sans engagement.",
  path: "/tarifs",
});

export default function PricingPage() {
  return (
    <div className="relative isolate">
      {/* Quadrillage de fond, comme sur l'accueil */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <JsonLd data={softwareApplicationJsonLd} />
      <Container className="pb-20 pt-14 sm:pt-20">
        <SectionHeading
          as="h1"
          eyebrow="Tarifs"
          title={
            <>
              Des tarifs <span className="whitespace-nowrap"><Accent>simples</Accent>,</span> sans engagement
            </>
          }
          intro={`Le prix de l'application de coaching sportif LiftUp, pour les coachs et les sportifs. En annuel, tu paies en une fois et tu économises ${ANNUAL_DISCOUNT_PERCENT} %.`}
        />
        <div className="mt-12">
          <PricingTable />
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">
          Besoin de voir ce que chaque offre permet ?{" "}
          {/* Lien dans une phrase : un trait gris reste visible au repos, pour le repérer sans survol. */}
          <Link
            href="/fonctionnalites"
            className={`${underlineClass} font-semibold text-ink before:absolute before:inset-x-0 before:bottom-0 before:h-0.5 before:rounded-full before:bg-zinc-300 after:scale-x-0`}
          >
            Découvre les fonctionnalités de LiftUp
          </Link>
          .
        </p>
      </Container>

      <section aria-labelledby="faq-title" className="relative pb-20 pt-10 sm:pb-28">
        {/* Masque le quadrillage derrière la FAQ, avec un fondu en haut et en bas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-surface [mask-image:linear-gradient(to_bottom,transparent,#000_7rem,#000_calc(100%-4rem),transparent)]"
        />
        <Container>
          <h2 id="faq-title" className="mb-10 text-center font-display text-3xl font-extrabold uppercase sm:text-4xl">
            Questions fréquentes
          </h2>
          <Faq items={pricingFaq} />
        </Container>
      </section>
    </div>
  );
}
