import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/content/home";
import { screens } from "@/content/screens";
import { ctaLabels } from "@/content/site";
import { SIGNUP_URL } from "@/lib/urls";
import { LaptopFrame, PhoneFrame } from "../mockups/DeviceFrame";
import { Accent } from "../ui/Accent";
import { ButtonLink } from "../ui/ButtonLink";
import { Container } from "../ui/Container";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-12 sm:pt-20">
      <Container className="text-center">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-1.5 text-sm font-medium text-muted">
          <span className="size-2 rounded-full bg-brand-500" aria-hidden="true" />
          {hero.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="mx-auto mt-6 max-w-5xl font-display text-[2.1rem] font-extrabold uppercase leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          {hero.titleStart} <Accent>{hero.titleAccent}</Accent> {hero.titleEnd}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{hero.subtitle}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={SIGNUP_URL} size="lg" className="w-full sm:w-auto">
            {ctaLabels.tryFree}
            <ArrowRight className="size-5" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="outline" size="lg" className="w-full sm:w-auto">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
        <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
          <Check className="size-4 text-success-600" aria-hidden="true" />
          {hero.reassurance}
        </p>
      </Container>

      <Container className="relative mt-14 pb-6 sm:mt-20">
        <div className="relative mx-auto max-w-5xl">
          <LaptopFrame screen={screens.dashboard} preload />
          <PhoneFrame
            screen={screens.mobileSignup}
            fit="contain"
            sizes="(min-width: 640px) 220px, 140px"
            className="absolute -bottom-4 -right-1 !max-w-[34%] sm:-right-6 sm:!max-w-[220px] lg:-right-12"
          />
        </div>
      </Container>
    </section>
  );
}
