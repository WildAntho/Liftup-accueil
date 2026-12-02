/** Dégradé doux en haut de page (halos définis dans globals.css, sans filtre de flou). */
export function PageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[52rem] overflow-hidden">
      <div className="bg-page-halos absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-surface" />
    </div>
  );
}
