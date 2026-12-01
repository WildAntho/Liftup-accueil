import type { ReactNode } from "react";

/** Mot mis en avant : écriture manuscrite + soulignement dessiné à la main. */
export function Accent({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "light" }) {
  const color = tone === "brand" ? "text-brand-600" : "text-brand-200";
  return (
    <span className={`relative inline-block whitespace-nowrap px-1 font-hand font-bold normal-case tracking-normal ${color}`}>
      <span className="relative z-10 text-[1.25em] leading-none">{children}</span>
      <svg
        aria-hidden="true"
        className="underline-draw absolute -bottom-[0.12em] left-0 h-[0.32em] w-full"
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M3 14.5C40 7.5 92 4.2 140 5.6c20 .6 38 2.3 56 5.2"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength={1}
        />
      </svg>
    </span>
  );
}
