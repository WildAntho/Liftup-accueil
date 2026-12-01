import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  id?: string;
  /** Couleur de l'accroche : bleu (par défaut) ou orange (partie sportifs). */
  tone?: "brand" | "peach";
};

export function SectionHeading({ eyebrow, title, intro, align = "center", as = "h2", id, tone = "brand" }: Props) {
  const Tag = as;
  const alignment = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.14em] ${tone === "peach" ? "text-peach-700" : "text-brand-600"}`}>{eyebrow}</p>
      )}
      <Tag
        id={id}
        className={`font-display font-extrabold uppercase leading-[1.05] tracking-tight text-ink ${
          as === "h1" ? "text-3xl sm:text-4xl lg:text-5xl" : "text-[1.75rem] sm:text-3xl lg:text-4xl"
        }`}
      >
        {title}
      </Tag>
      {intro && <p className="mt-5 leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </div>
  );
}
