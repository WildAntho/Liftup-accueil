import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Bouton d'inscription : fond sombre, halo bleu et reflet qui tourne le long de la bordure.
 * Le reflet est un calque qui pivote (transform), bien plus léger pour Safari qu'un dégradé animé.
 * Réservé aux URL de la plateforme (balise <a>).
 */
export function GlowButtonLink({ href, children, className = "" }: Props) {
  return (
    <a
      href={href}
      className={`group/glow relative isolate inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-5 font-semibold text-white shadow-[0_0_18px_1px_rgb(59_130_246/0.45)] transition-shadow duration-300 hover:shadow-[0_0_26px_4px_rgb(59_130_246/0.6)] ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-full bg-brand-600">
        <span className="glow-border absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2" />
        <span className="absolute inset-[2px] rounded-full bg-ink" />
      </span>
      {children}
      <span aria-hidden="true" className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600">
        <ArrowRight className="size-3 transition-transform duration-200 group-hover/glow:translate-x-0.5" strokeWidth={3} />
      </span>
    </a>
  );
}
