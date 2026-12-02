"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ctaLabels, mainNav } from "@/content/site";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/urls";
import { GlowButtonLink } from "../ui/GlowButtonLink";

/** Menu mobile : une carte qui recouvre la barre de navigation, sur la page floutée et assombrie. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    // Passage en version ordinateur (rotation, redimensionnement) : le menu disparaît, on libère la page.
    desktop.addEventListener("change", close);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  /** Garde le focus clavier dans le menu tant qu'il est ouvert. */
  const trapFocus = (e: ReactKeyboardEvent) => {
    if (e.key !== "Tab") return;
    const items = panelRef.current?.querySelectorAll<HTMLElement>("a, button");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // Ouverture : les lignes apparaissent l'une après l'autre. Fermeture : elles partent avec la carte,
  // puis reprennent leur position de départ une fois la carte invisible.
  const item = `motion-reduce:delay-0! ${
    open ? "translate-y-0 opacity-100 transition-[opacity,translate] duration-300 ease-out" : "translate-y-2 opacity-0 transition-[opacity,translate] delay-200 duration-0"
  }`;
  const stagger = (index: number) => (open ? { transitionDelay: `${80 + index * 60}ms` } : undefined);

  // La visibilité ne change qu'à la fin du fondu de fermeture, mais immédiatement à l'ouverture.
  const fade = open
    ? "visible opacity-100 transition-[opacity,scale,translate] duration-300"
    : "pointer-events-none invisible opacity-0 transition-[opacity,scale,translate,visibility] duration-200";

  return (
    <div className="lg:hidden">
      <button
        ref={openerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        aria-label="Ouvrir le menu"
        onClick={() => setOpen(true)}
        className="inline-flex size-12 items-center justify-center rounded-full bg-white/70 text-ink"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      {/* Voile : seule l'opacité est animée, jamais le rayon du flou (trop coûteux sur Safari). */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[8px] ease-out ${fade}`}
      />

      <div
        ref={panelRef}
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        onKeyDown={trapFocus}
        className={`fixed inset-x-3 top-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-white p-5 shadow-[0_30px_80px_-24px_rgb(16_24_40/0.45)] ease-[cubic-bezier(0.16,1,0.3,1)] sm:inset-x-5 ${fade} ${
          open ? "translate-y-0 scale-100" : "-translate-y-2 scale-[0.98]"
        }`}
      >
        <div className="flex items-center justify-between pb-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Menu</p>
          <button
            ref={closeRef}
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setOpen(false)}
            className={`inline-flex size-12 items-center justify-center rounded-2xl bg-ink text-white transition-[rotate] duration-300 ease-out focus-visible:rounded-2xl ${
              open ? "rotate-0" : "-rotate-90"
            }`}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navigation mobile">
          <ul className="divide-y divide-line border-y border-line">
            {mainNav.map(({ href, label }, i) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    style={stagger(i)}
                    className={`flex min-h-16 items-center justify-between px-1 font-display text-lg font-extrabold uppercase tracking-tight ${
                      active ? "text-brand-600" : "text-ink"
                    } ${item}`}
                  >
                    {label}
                    <ArrowRight className="size-5" strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-5 grid gap-3">
          <a
            href={LOGIN_URL}
            style={stagger(mainNav.length)}
            className={`flex min-h-13 items-center justify-center rounded-full border border-line font-semibold ${item}`}
          >
            {ctaLabels.login}
          </a>
          <div style={stagger(mainNav.length + 1)} className={item}>
            <GlowButtonLink href={SIGNUP_URL} className="min-h-13 w-full">
              {ctaLabels.signup}
            </GlowButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
