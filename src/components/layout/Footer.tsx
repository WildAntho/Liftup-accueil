import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { athleteFeatures, coachFeatures } from "@/content/features";
import { footerCta } from "@/content/home";
import { ctaLabels, legalNav, mainNav } from "@/content/site";
import { SIGNUP_URL } from "@/lib/urls";
import { Accent } from "../ui/Accent";
import { Container } from "../ui/Container";
import { FeatureLink } from "./FeatureLink";

const linkClass = "text-sm text-zinc-400 transition-colors hover:text-white";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white">{title}</p>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

/** Bas de page sombre : appel à l'action, puis le pied de page dans une carte noire. */
export function Footer() {
  return (
    <footer className="relative isolate mt-auto overflow-clip bg-[#0c0f16] text-white">
      {/* Lueur bleue en haut du bas de page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-brand-700/35 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-3xl" />

      <Container className="pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
        <h2 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl lg:text-5xl">
          {footerCta.title}{" "}
          <span className="whitespace-nowrap">
            <Accent tone="light">{footerCta.accent}</Accent> {footerCta.suffix}
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-zinc-300 sm:text-lg">{footerCta.text}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={SIGNUP_URL}
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 font-semibold text-white shadow-[0_12px_30px_-10px_rgb(37_99_235/0.9)] transition-colors hover:bg-brand-500 sm:w-auto"
          >
            {ctaLabels.tryFree}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <Link
            href="/tarifs"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            Voir les tarifs
          </Link>
        </div>
        <p className="mt-5 text-xs tracking-[0.12em] text-zinc-400">{footerCta.reassurance.join("  ·  ")}</p>
      </Container>

      <div className="px-3 sm:px-5">
        <div className="mx-auto max-w-6xl rounded-t-[2.5rem] border border-b-0 border-white/10 bg-black/60 px-6 pb-8 pt-10 sm:px-12 sm:pt-12">
          <nav aria-label="Plan du site" className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <Column title="LiftUp">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>{item.label}</Link>
                </li>
              ))}
            </Column>
            <Column title="Pour les coachs">
              {coachFeatures.map((f) => (
                <li key={f.id}>
                  <FeatureLink id={f.id} className={linkClass}>{f.name}</FeatureLink>
                </li>
              ))}
            </Column>
            <Column title="Pour les sportifs">
              {athleteFeatures.map((f) => (
                <li key={f.id}>
                  <FeatureLink id={f.id} className={linkClass}>{f.name}</FeatureLink>
                </li>
              ))}
            </Column>
            <Column title="Informations">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>{item.label}</Link>
                </li>
              ))}
            </Column>
          </nav>

          <div className="border-t border-white/10 pt-6 text-sm text-zinc-500">© LiftUp. Tous droits réservés.</div>
        </div>
      </div>
    </footer>
  );
}
