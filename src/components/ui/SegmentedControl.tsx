"use client";

import { useLayoutEffect, useRef, useState } from "react";

export type SegmentOption<T extends string> = { value: T; label: string; hint?: string };

type Indicator = { left: number; width: number };

/**
 * Sélecteur à options (Mensuel / Annuel, Coach / Sportif…) avec un curseur qui glisse
 * vers l'option choisie. Avant la première mesure (rendu serveur), l'option active a
 * son propre fond : le sélecteur reste lisible sans JavaScript.
 * Le glissement est désactivé si l'utilisateur préfère réduire les animations (globals.css).
 */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
  embedded = false,
}: {
  label: string;
  options: SegmentOption<T>[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  /** Sans bordure ni ombre : pour regrouper plusieurs sélecteurs dans un même bloc. */
  embedded?: boolean;
}) {
  const buttons = useRef(new Map<T, HTMLButtonElement>());
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  // Pas d'animation pour le tout premier placement du curseur.
  const [animate, setAnimate] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      const el = buttons.current.get(value);
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    buttons.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [value]);

  useLayoutEffect(() => {
    if (indicator && !animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [indicator, animate]);

  return (
    <div
      role="group"
      aria-label={label}
      // Options de même largeur : le curseur noir occupe toute la moitié choisie, sur toute la hauteur.
      // Le conteneur arrondi le découpe : bords arrondis à l'extérieur, bord droit au milieu.
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      className={`relative grid overflow-hidden rounded-full bg-white ${
        embedded ? "" : "border border-line shadow-card"
      } ${className}`}
    >
      {indicator && (
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 bg-ink ${
            animate ? "transition-[left,width] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]" : ""
          }`}
          style={{ left: indicator.left, width: indicator.width }}
        />
      )}
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              if (el) buttons.current.set(o.value, el);
              else buttons.current.delete(o.value);
            }}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`relative z-10 inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap px-6 text-sm font-semibold transition-colors duration-300 sm:min-h-14 sm:px-8 sm:text-base ${
              active ? "text-white" : "text-muted hover:text-ink"
            } ${active && !indicator ? "bg-ink" : ""}`}
          >
            {o.label}
            {o.hint && (
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold transition-colors duration-300 ${
                  active ? "bg-success-600 text-white" : "bg-success-50 text-success-700"
                }`}
              >
                {o.hint}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
