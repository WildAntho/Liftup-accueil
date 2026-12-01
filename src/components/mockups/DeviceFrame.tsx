import Image from "next/image";
import type { Screen } from "@/content/screens";

type FrameProps = {
  screen: Screen;
  /** À activer pour l'image principale de la page (LCP). */
  preload?: boolean;
  sizes?: string;
  className?: string;
};

/** Capture de l'application dans un cadre d'ordinateur portable. */
export function LaptopFrame({ screen, preload = false, sizes = "(min-width: 1152px) 1000px, 92vw", className = "" }: FrameProps) {
  return (
    <figure className={`relative ${className}`}>
      <div className="rounded-[1.25rem] bg-ink p-[1.2%] pb-[2.4%] shadow-float ring-1 ring-black/10">
        <div className="mx-auto mb-[0.8%] size-1.5 rounded-full bg-zinc-600" aria-hidden="true" />
        <div className="overflow-hidden rounded-md bg-white">
          <Image
            src={screen.src}
            width={screen.width}
            height={screen.height}
            alt={screen.alt}
            sizes={sizes}
            preload={preload}
            className="h-auto w-full"
          />
        </div>
      </div>
      <div aria-hidden="true" className="relative mx-auto h-3 w-[112%] -translate-x-[5.4%] rounded-b-2xl bg-gradient-to-b from-zinc-300 to-zinc-400 sm:h-4">
        <div className="absolute left-1/2 top-0 h-1.5 w-1/6 -translate-x-1/2 rounded-b-lg bg-zinc-400/80" />
      </div>
    </figure>
  );
}

/** Capture d'un panneau de l'application (notifications…), présentée comme une fenêtre flottante. */
export function PanelFrame({ screen, sizes = "(min-width: 1024px) 420px, 88vw", className = "" }: FrameProps) {
  return (
    <figure className={`w-full ${className || "max-w-[420px]"}`}>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float">
        <Image src={screen.src} width={screen.width} height={screen.height} alt={screen.alt} sizes={sizes} className="h-auto w-full" />
      </div>
    </figure>
  );
}

/** Capture de l'application dans un cadre de téléphone. */
export function PhoneFrame({
  screen,
  preload = false,
  sizes = "260px",
  className = "",
  fit = "cover",
}: FrameProps & { /** « contain » : capture entière, sans recadrage sur les côtés. */ fit?: "cover" | "contain" }) {
  return (
    <figure className={`w-full ${className || "max-w-[260px]"}`}>
      <div className="rounded-[15%/8%] bg-ink p-[4%] shadow-float ring-1 ring-black/10">
        <div className="relative aspect-[9/17] overflow-hidden rounded-[12%/6.5%] bg-white">
          <div aria-hidden="true" className="absolute left-1/2 top-[2.5%] z-10 h-[3.5%] w-[32%] -translate-x-1/2 rounded-full bg-ink" />
          <Image
            src={screen.src}
            width={screen.width}
            height={screen.height}
            alt={screen.alt}
            sizes={sizes}
            preload={preload}
            className={`h-full w-full pt-[13%] ${fit === "contain" ? "object-contain object-center px-[3%]" : "object-cover object-top"}`}
          />
        </div>
      </div>
    </figure>
  );
}
