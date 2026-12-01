import { AudienceSplit } from "@/components/sections/AudienceSplit";
import { FeaturesPreview } from "@/components/sections/FeaturesPreview";
import { Flexibility } from "@/components/sections/Flexibility";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "LiftUp — Application de coaching sportif pour coachs et sportifs",
  description:
    "LiftUp, l'application coach et sportif : programme les séances, suis tes élèves, vends tes programmes. Coaching sportif en ligne ou en autonomie. Offre gratuite.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className="relative isolate">
      {/* Quadrillage de fond, uniquement sur l'accueil */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <Hero />
      <AudienceSplit />
      <HowItWorks />
      <Flexibility />
      <FeaturesPreview />
      <PricingPreview />
    </div>
  );
}
