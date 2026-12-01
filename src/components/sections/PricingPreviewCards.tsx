"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { ANNUAL_DISCOUNT_PERCENT, formatEuro, monthlyEquivalent, plans, type Audience, type Billing } from "@/content/pricing";
import { SIGNUP_URL } from "@/lib/urls";
import { SegmentedControl } from "../ui/SegmentedControl";

const cards: {
  audience: Audience;
  title: string;
  tagline: string;
  featured: boolean;
}[] = [
  { audience: "coach", title: "Coach", tagline: "Pour gérer tes élèves et développer ton activité.", featured: true },
  { audience: "sportif", title: "Sportif", tagline: "Pour t'entraîner, avec ou sans coach.", featured: false },
];

/** Aperçu des tarifs : les deux périodicités sont toujours présentes dans le HTML. */
export function PricingPreviewCards() {
  const [billing, setBilling] = useState<Billing>("mensuel");

  return (
    <>
      <div className="mt-10 flex justify-center">
        <SegmentedControl
          label="Choisis la périodicité"
          value={billing}
          onChange={setBilling}
          options={[
            { value: "mensuel", label: "Mensuel" },
            { value: "annuel", label: "Annuel", hint: `-${ANNUAL_DISCOUNT_PERCENT} %` },
          ]}
        />
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-8 md:grid-cols-2 md:gap-6">
        {cards.map(({ audience, title, tagline, featured }) => {
          const free = plans[audience].find((p) => !p.price)!;
          const paid = plans[audience].find((p) => p.price)!;
          const { monthly, yearly } = paid.price!;
          return (
            <article
              key={audience}
              className={`reveal relative flex flex-col rounded-[2rem] p-7 sm:p-9 ${
                featured
                  ? "border-2 border-brand-600 bg-gradient-to-b from-brand-50 via-white to-white shadow-[0_30px_70px_-30px_rgb(37_99_235/0.55)]"
                  : "border border-line bg-white shadow-card"
              }`}
            >
              {featured && paid.badge && (
                <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_-6px_rgb(37_99_235/0.7)]">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {paid.badge} avec {paid.name}
                </span>
              )}

              <h3 className="font-display text-3xl font-extrabold uppercase">{title}</h3>
              <p className="mt-2 text-muted">{tagline}</p>

              <div className="mt-6 min-h-[7.5rem]">
                <div hidden={billing !== "mensuel"}>
                  <p className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-extrabold tracking-tight">{formatEuro(monthly)}</span>
                    <span className="text-muted">/ mois</span>
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                    Mensuel · sans engagement
                  </p>
                </div>
                <div hidden={billing !== "annuel"}>
                  <p className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-extrabold tracking-tight">{formatEuro(monthlyEquivalent(yearly))}</span>
                    <span className="text-muted">/ mois</span>
                  </p>
                  <p className="mt-3 text-sm text-muted">
                    <strong className="font-semibold text-ink">{formatEuro(yearly)} / an</strong> payés en une fois ·{" "}
                    <span className="font-semibold text-success-700">{ANNUAL_DISCOUNT_PERCENT} % d&apos;économie</span>
                  </p>
                </div>
              </div>

              <a
                href={SIGNUP_URL}
                className={`group mt-6 flex min-h-13 items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold transition-colors ${
                  featured
                    ? "bg-brand-600 text-white shadow-[0_12px_28px_-10px_rgb(37_99_235/0.8)] hover:bg-brand-700"
                    : "bg-ink text-white hover:bg-black"
                }`}
              >
                Commencer gratuitement
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only"> en tant que {title.toLowerCase()}</span>
              </a>

              <div className="mt-8 flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Comment ça se passe</span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-3 text-[0.95rem]">
                <li className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>
                    Tu démarres avec <strong className="font-semibold">{free.inSentence ?? free.name}</strong>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>
                    Tu passes à <strong className="font-semibold">{paid.name}</strong> quand tu en as besoin
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>Au mois sans engagement, ou à l&apos;année pour payer moins</span>
                </li>
              </ul>
            </article>
          );
        })}
      </div>
    </>
  );
}
