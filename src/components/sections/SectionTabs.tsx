"use client";

import { useEffect, useState } from "react";

type Tab = { id: string; label: string; count: number; tone: "brand" | "peach" };

const activeTone = {
  brand: "border-brand-600 bg-brand-600 text-white",
  peach: "border-peach-700 bg-peach-700 text-white",
};
const idleCount = {
  brand: "bg-brand-50 text-brand-700",
  peach: "bg-peach-50 text-peach-700",
};

/**
 * Onglets collants de la page Fonctionnalités : chaque onglet affiche son nombre de fonctionnalités
 * et passe en surbrillance selon la section visible à l'écran.
 */
export function SectionTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);

  useEffect(() => {
    // L'onglet actif est la dernière section dont le haut a dépassé le tiers supérieur de l'écran.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = tabs[0]?.id;
      for (const t of tabs) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= line) current = t.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [tabs]);

  return (
    <nav aria-label="Sections de la page" className="sticky top-[5.5rem] z-30 pt-2 pb-32">
      <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-5 py-3 sm:gap-3">
        {tabs.map((t) => {
          const isActive = t.id === active;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium shadow-card transition-colors duration-200 sm:px-5 ${
                  isActive
                    ? activeTone[t.tone]
                    : "border-line bg-white/95 text-zinc-600 hover:border-zinc-300 hover:text-ink"
                }`}
              >
                {t.label}
                <span
                  className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold transition-colors duration-200 ${
                    isActive ? "bg-white/20 text-white" : idleCount[t.tone]
                  }`}
                >
                  {t.count}
                  <span className="sr-only"> fonctionnalités</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
