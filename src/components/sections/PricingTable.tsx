"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import {
  ANNUAL_DISCOUNT_PERCENT,
  audienceLabels,
  formatEuro,
  monthlyEquivalent,
  plans,
  type Audience,
  type Billing,
  type Plan,
} from "@/content/pricing";
import { ctaLabels } from "@/content/site";
import { SIGNUP_URL } from "@/lib/urls";
import { SegmentedControl } from "../ui/SegmentedControl";

/** Prix d'une offre. Les deux périodicités sont toujours présentes dans le HTML. */
function PlanPrice({ plan, billing }: { plan: Plan; billing: Billing }) {
  if (!plan.price) {
    return (
      <div className="mt-6 min-h-[6.5rem]">
        <p className="flex items-baseline gap-1">
          <span className="font-display text-4xl font-extrabold">0 €</span>
        </p>
        <p className="mt-2 text-sm text-muted">Gratuit{plan.freeNote ? ` · ${plan.freeNote}` : ""}</p>
      </div>
    );
  }
  const { monthly, yearly } = plan.price;
  return (
    <div className="mt-6 min-h-[6.5rem]">
      <div hidden={billing !== "mensuel"}>
        <p className="flex items-baseline gap-1">
          <span className="font-display text-4xl font-extrabold">{formatEuro(monthly)}</span>
          <span className="text-muted">/mois</span>
        </p>
        <p className="mt-2 text-sm text-muted">Mensuel, sans engagement</p>
      </div>
      <div hidden={billing !== "annuel"}>
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-display text-4xl font-extrabold">{formatEuro(yearly)}</span>
          <span className="text-muted">/an</span>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
            soit {formatEuro(monthlyEquivalent(yearly))}/mois
          </span>
        </p>
        <p className="mt-2 text-sm text-muted">
          Payé en une fois : {formatEuro(yearly)} par an au lieu de {formatEuro(monthly * 12)}
        </p>
      </div>
    </div>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const highlighted = plan.highlighted;
  return (
    <article
      className={`relative flex flex-col rounded-[2rem] border bg-white p-7 sm:p-9 ${
        highlighted ? "border-ink shadow-[8px_8px_0_0_var(--color-ink)]" : "border-line shadow-card"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 right-7 rounded-full bg-gradient-to-r from-premium-400 to-premium-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          {plan.badge}
        </span>
      )}
      <h3 className="font-display text-2xl font-extrabold uppercase">{plan.name}</h3>
      <p className="mt-2 text-muted">{plan.description}</p>
      <PlanPrice plan={plan} billing={billing} />
      <a
        href={SIGNUP_URL}
        className={`mt-6 flex min-h-12 items-center justify-center rounded-full font-semibold transition-colors ${
          highlighted ? "bg-ink text-white hover:bg-black" : "border border-line hover:border-ink/30"
        }`}
      >
        {plan.price ? ctaLabels.signup : ctaLabels.tryFree}
        <span className="sr-only"> — {plan.name}</span>
      </a>
      <div className="mt-8 border-t border-line pt-6">
        {plan.features.length === 0 ? (
          <p className="text-sm text-muted">Contenu et limites de l&apos;offre : [À COMPLÉTER]</p>
        ) : (
          <div className="space-y-5">
            {plan.features.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold">{group.title}</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {group.items.map((item) => (
                    <li key={item.label} className={`flex gap-2.5 ${item.included ? "" : "text-zinc-500"}`}>
                      {item.included ? (
                        <Check className="size-4 shrink-0 text-success-600" aria-hidden="true" />
                      ) : (
                        <X className="size-4 shrink-0 text-zinc-400" aria-hidden="true" />
                      )}
                      <span>
                        <span className="sr-only">{item.included ? "Inclus : " : "Non inclus : "}</span>
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function PricingTable() {
  const [audience, setAudience] = useState<Audience>("coach");
  const [billing, setBilling] = useState<Billing>("mensuel");

  return (
    <div>
      {/* Les deux sélecteurs réunis dans un même bloc */}
      <div className="flex justify-center">
        <div className="inline-flex w-full max-w-sm flex-col gap-1.5 rounded-[1.75rem] border border-line bg-white p-1.5 shadow-card sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:rounded-full">
        <SegmentedControl
          embedded
          label="Choisis ton profil"
          value={audience}
          onChange={setAudience}
          options={[
            { value: "coach", label: "Je suis coach" },
            { value: "sportif", label: "Je suis sportif" },
          ]}
        />
        {/* Jonction entre les deux sélecteurs : chacun garde ses deux bouts arrondis */}
        <span aria-hidden="true" className="mx-6 h-px shrink-0 bg-line sm:mx-1 sm:h-7 sm:w-px" />
        <SegmentedControl
          embedded
          label="Choisis la périodicité"
          value={billing}
          onChange={setBilling}
          options={[
            { value: "mensuel", label: "Mensuel" },
            { value: "annuel", label: "Annuel", hint: `-${ANNUAL_DISCOUNT_PERCENT} %` },
          ]}
        />
        </div>
      </div>

      {(Object.keys(plans) as Audience[]).map((aud) => (
        <section key={aud} hidden={aud !== audience} aria-label={`Offres ${audienceLabels[aud]}`} className="mx-auto mt-12 max-w-4xl">
          <h2 className="sr-only">Tarifs {audienceLabels[aud].toLowerCase()}</h2>
          <div className="grid gap-8 md:grid-cols-2 md:gap-6">
            {plans[aud].map((plan) => (
              <PlanCard key={plan.id} plan={plan} billing={billing} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
