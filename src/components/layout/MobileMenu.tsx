"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ctaLabels } from "@/content/site";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/urls";
import { featureGroups } from "./DesktopNav";
import { scrollToFeatureOnSamePage } from "./featureNav";
import { NavLinks } from "./NavLinks";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-12 items-center justify-center rounded-full bg-white/70 text-ink"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-3 top-[5.25rem] bottom-3 z-40 overflow-y-auto rounded-[2rem] border border-line bg-white px-4 pb-8 pt-4 shadow-[0_30px_80px_-24px_rgb(16_24_40/0.3)] sm:inset-x-5"
      >
        <nav aria-label="Navigation mobile">
          <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
          <div className="mt-4 space-y-4 rounded-2xl bg-surface p-4">
            {featureGroups.map((group) => (
              <div key={group.anchor}>
                <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${group.tone === "peach" ? "text-peach-700" : "text-brand-700"}`}>{group.title}</p>
                <ul className="mt-2 grid grid-cols-1 gap-0.5 min-[420px]:grid-cols-2">
                  {group.items.map((f) => (
                    <li key={f.id}>
                      <Link
                        href={`/fonctionnalites#${f.id}`}
                        onClick={(e) => {
                          setOpen(false);
                          scrollToFeatureOnSamePage(e, f.id);
                        }}
                        className="block rounded-xl px-2 py-2 text-[0.95rem] font-medium text-ink hover:bg-white"
                      >
                        {f.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
        <div className="mt-8 grid gap-3">
          <a href={LOGIN_URL} className="flex min-h-12 items-center justify-center rounded-full border border-line font-semibold">
            {ctaLabels.login}
          </a>
          <a href={SIGNUP_URL} className="flex min-h-12 items-center justify-center rounded-full bg-ink font-semibold text-white">
            {ctaLabels.signup}
          </a>
        </div>
      </div>
    </div>
  );
}
