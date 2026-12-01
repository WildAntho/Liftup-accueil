import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "brand" | "outline" | "ghost" | "subtle" | "light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-black shadow-[0_8px_20px_-8px_rgb(0_0_0/0.45)]",
  brand: "bg-brand-600 text-white hover:bg-brand-700 shadow-[0_8px_20px_-8px_rgb(37_99_235/0.6)]",
  outline: "border border-line bg-white text-ink hover:border-ink/30 hover:bg-zinc-50",
  ghost: "text-ink hover:bg-ink/5",
  subtle: "text-zinc-500 hover:bg-ink/5 hover:text-ink",
  light: "bg-white text-ink hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm sm:text-base",
  lg: "min-h-12 px-6 text-base sm:min-h-14 sm:px-8 sm:text-lg",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Lien en forme de bouton arrondi. Les URL absolues (plateforme) utilisent une balise <a>. */
export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`;

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
