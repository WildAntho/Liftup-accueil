"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { athleteFeatures, coachFeatures, type Feature } from "@/content/features";
import { mainNav } from "@/content/site";
import { Icon } from "../ui/Icon";
import { scrollToFeatureOnSamePage } from "./featureNav";

/** Style commun : texte neutre au repos, soulignement au survol et sur la page active. */
const linkClass = (active: boolean) =>
  `relative inline-flex items-center gap-1 py-1 text-[0.9rem] font-medium transition-colors
   after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:rounded-full after:bg-ink
   after:transition-transform after:duration-200 hover:text-ink hover:after:scale-x-100
   ${active ? "text-ink after:scale-x-100" : "text-zinc-500 after:scale-x-0"}`;

export const featureGroups = [
  { title: "Pour les coachs", anchor: "coachs", items: coachFeatures, tone: "brand" as const },
  { title: "Pour les sportifs", anchor: "sportifs", items: athleteFeatures, tone: "peach" as const },
];

/** Classes de survol : bleu pour les coachs, orange pour les sportifs. */
const itemTones = {
  brand: {
    link: "hover:border-brand-200 hover:from-brand-50 focus-visible:border-brand-200 focus-visible:bg-brand-50",
    icon: "text-brand-600 group-hover/item:bg-brand-600 group-focus-visible/item:bg-brand-600",
    title: "group-hover/item:text-brand-700 group-focus-visible/item:text-brand-700",
  },
  peach: {
    link: "hover:border-peach-200 hover:from-peach-50 focus-visible:border-peach-200 focus-visible:bg-peach-50",
    icon: "text-peach-600 group-hover/item:bg-peach-600 group-focus-visible/item:bg-peach-600",
    title: "group-hover/item:text-peach-700 group-focus-visible/item:text-peach-700",
  },
};

function FeatureLink({ feature, onNavigate, tone }: { feature: Feature; onNavigate: () => void; tone: "brand" | "peach" }) {
  const t = itemTones[tone];
  return (
    <Link
      href={`/fonctionnalites#${feature.id}`}
      onClick={(e) => {
        scrollToFeatureOnSamePage(e, feature.id);
        onNavigate();
      }}
      // Survol / focus : fond teinté très clair, bordure, icône pleine et titre colorés.
      className={`group/item flex gap-4 rounded-2xl border border-transparent p-3 transition-all duration-200 hover:bg-gradient-to-br hover:to-white ${t.link}`}
    >
      <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface transition-all duration-200 group-hover/item:text-white group-focus-visible/item:text-white ${t.icon}`}>
        <Icon name={feature.icon} className="size-5" />
      </span>
      <span>
        <span className={`block font-semibold text-ink transition-colors ${t.title}`}>
          {feature.name}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-muted">{feature.benefit}.</span>
      </span>
    </Link>
  );
}

/** Entrée « Fonctionnalités » : ouvre au survol (ou au clavier) un panneau avec chaque fonctionnalité. */
function FeaturesMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLLIElement>(null);
  const pointerType = useRef("");
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Point de départ du zoom : sous le bouton « Fonctionnalités », pour que le menu semble en sortir.
  const [origin, setOrigin] = useState("50% 0px");

  /** Calculé juste avant l'ouverture, sur le conteneur (non mis à l'échelle) du menu. */
  const updateOrigin = () => {
    const trigger = triggerRef.current?.getBoundingClientRect();
    const panel = panelRef.current?.getBoundingClientRect();
    if (trigger && panel) setOrigin(`${Math.round(trigger.left + trigger.width / 2 - panel.left)}px 0px`);
  };

  const show = () => {
    updateOrigin();
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        wrapperRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    // Le <li> n'est pas positionné : le panneau se place sous toute la barre de navigation.
    <li
      ref={wrapperRef}
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div ref={triggerRef} className="flex items-center">
        <Link href="/fonctionnalites" aria-current={active ? "page" : undefined} className={linkClass(active || open)}>
          Fonctionnalités
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Masquer la liste des fonctionnalités" : "Afficher la liste des fonctionnalités"}
          onPointerDown={(e) => (pointerType.current = e.pointerType)}
          onClick={() => {
            updateOrigin();
            // À la souris, le survol a déjà ouvert le panneau : le clic ne doit pas le refermer.
            if (pointerType.current === "mouse") setOpen(true);
            else setOpen((v) => !v);
            pointerType.current = "";
          }}
          className="ml-0.5 inline-flex size-7 items-center justify-center rounded-full text-zinc-500 hover:text-ink"
        >
          <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={panelRef}
        id={panelId}
        inert={!open}
        className={`absolute left-1/2 top-full w-[min(60rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-[visibility] duration-300 ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Zoom depuis le bouton : le menu grandit à partir de son point d'origine. */}
        <div
          style={{ transformOrigin: origin }}
          className={`rounded-[2rem] border border-line bg-white p-4 shadow-[0_30px_80px_-24px_rgb(16_24_40/0.25)] transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-6 ${
            open ? "scale-100 opacity-100" : "pointer-events-none scale-[0.85] opacity-0"
          }`}
        >
          <div className="grid gap-6 md:grid-cols-[2fr_1fr] md:divide-x md:divide-line">
            {featureGroups.map((group, gi) => (
              <div key={group.anchor} className={gi > 0 ? "md:pl-6" : ""}>
                <p className={`px-3 text-xs font-semibold uppercase tracking-[0.14em] ${group.tone === "peach" ? "text-peach-700" : "text-brand-700"}`}>{group.title}</p>
                <ul className={`mt-3 grid gap-1 ${gi === 0 ? "sm:grid-cols-2" : ""}`}>
                  {group.items.map((f) => (
                    <li key={f.id}>
                      <FeatureLink feature={f} onNavigate={() => setOpen(false)} tone={group.tone} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end border-t border-line pt-4">
            <Link
              href="/fonctionnalites"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
            >
              Voir toutes les fonctionnalités
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-12 transition-[gap] duration-500 ease-out group-data-[scrolled=true]/nav:gap-8">
      {mainNav.map((item) =>
        item.href === "/fonctionnalites" ? (
          <FeaturesMenu key={item.href} active={pathname === item.href} />
        ) : (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={linkClass(pathname === item.href)}
            >
              {item.label}
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}
