"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * En-tête collant qui sait si la page a défilé.
 * Il expose l'état via data-scrolled : les éléments de la navigation s'y adaptent avec
 * les variantes Tailwind group-data-[scrolled=…]/nav (fond, largeur, écarts).
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header data-scrolled={scrolled ? "true" : "false"} className="group/nav sticky top-0 z-50 px-3 pt-3 sm:px-5">
      {children}
    </header>
  );
}
