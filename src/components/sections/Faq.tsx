"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

type Item = { question: string; answer: string };

/**
 * FAQ en accordéon : la réponse s'ouvre et se referme en douceur.
 * Les réponses restent dans le HTML (référencement) ; fermées, elles sont « inert » pour le clavier
 * et les lecteurs d'écran. L'animation est coupée si l'utilisateur réduit les animations (globals.css).
 */
export function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const panelId = `${baseId}-${i}`;
        return (
          <div key={item.question} className="px-1 sm:px-2">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-[0.95rem] font-semibold sm:py-6 sm:text-lg"
              >
                {item.question}
                <ChevronDown
                  className={`size-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed text-muted sm:pb-6 sm:text-base">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
