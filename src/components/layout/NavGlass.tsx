/**
 * Fond « liquid glass » de la barre de navigation.
 * Tout en haut de la page, il est invisible : la navigation se fond dans le décor.
 * Dès que l'on fait défiler la page, il apparaît en fondu (bordure, ombre, flou).
 * L'état vient de HeaderShell (data-scrolled). Transition coupée si l'utilisateur réduit les animations.
 */
export function NavGlass() {
  return (
    // Calque séparé : un backdrop-filter sur un parent enfermerait le menu mobile (position fixed).
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 rounded-full border border-white/60 bg-gradient-to-b from-white/85 to-white/70 opacity-0 shadow-[0_12px_40px_-16px_rgb(16_24_40/0.18),inset_0_1px_0_0_rgb(255_255_255/0.9),inset_0_-1px_0_0_rgb(255_255_255/0.35)] ring-1 ring-white/70 backdrop-blur-[16px] backdrop-saturate-[1.8] transition-opacity duration-500 ease-out group-data-[scrolled=true]/nav:opacity-100"
    />
  );
}
