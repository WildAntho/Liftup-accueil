"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { ctaLabels } from "@/content/site";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/urls";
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
        className="fixed inset-x-3 top-[5.25rem] z-40 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[2rem] border border-line bg-white px-4 pb-4 pt-4 shadow-[0_30px_80px_-24px_rgb(16_24_40/0.3)] sm:inset-x-5"
      >
        <nav aria-label="Navigation mobile">
          <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
        </nav>
        <div className="mt-6 grid gap-3">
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
