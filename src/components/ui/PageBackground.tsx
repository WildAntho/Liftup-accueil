/** Dégradé doux en haut de page. */
export function PageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[52rem] overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-200/60 blur-[120px]" />
      <div className="absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-purple-200/50 blur-[120px]" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-surface" />
    </div>
  );
}
