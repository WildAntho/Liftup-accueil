/**
 * Soulignement animé des liens : il part du milieu du texte et s'étend des deux côtés au survol.
 * Le trait prend la couleur du texte : text-ink sur fond clair, text-white sur fond sombre.
 * À compléter par after:scale-x-0 (au repos) ou after:scale-x-100 (toujours visible).
 */
export const underlineClass = `relative inline-flex items-center py-1 transition-colors
   after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:rounded-full after:bg-current
   after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100`;
