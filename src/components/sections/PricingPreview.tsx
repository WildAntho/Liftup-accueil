import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Accent } from "../ui/Accent";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { underlineClass } from "../ui/underline";
import { PricingPreviewCards } from "./PricingPreviewCards";

export function PricingPreview() {
  return (
    <section aria-labelledby="tarifs-apercu-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="tarifs-apercu-title"
          eyebrow="Tarifs"
          title={
            <>
              Un prix <span className="whitespace-nowrap"><Accent>clair</Accent>,</span> sans engagement
            </>
          }
          intro="Commence gratuitement, coach comme sportif. Passe à l'offre payante quand tu en as besoin."
        />
        <PricingPreviewCards />
        <div className="mt-12 text-center">
          <Link href="/tarifs" className={`${underlineClass} gap-2 font-semibold text-ink after:scale-x-0`}>
            Voir le détail des tarifs coach et sportif
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
