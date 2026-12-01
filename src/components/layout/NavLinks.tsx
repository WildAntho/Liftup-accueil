"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/content/site";

/** Liens principaux, avec l'état actif (aria-current). */
export function NavLinks({ variant = "desktop", onNavigate }: { variant?: "desktop" | "mobile"; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className={variant === "desktop" ? "flex items-center gap-1" : "flex flex-col gap-1"}>
      {mainNav.map((item) => {
        const active = pathname === item.href;
        const base =
          variant === "desktop"
            ? "rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors"
            : "block rounded-2xl px-4 py-3 text-lg font-semibold";
        const state = active ? "bg-ink text-white" : "text-ink hover:bg-ink/5";
        return (
          <li key={item.href}>
            <Link href={item.href} aria-current={active ? "page" : undefined} className={`${base} ${state}`} onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
