import type { MouseEvent } from "react";

/**
 * Lien vers une fonctionnalité : si on est déjà sur /fonctionnalites, on fait défiler
 * jusqu'à la section (le routeur ne le fait pas pour un simple changement d'ancre).
 * Le défilement suit scroll-behavior (désactivé si l'utilisateur réduit les animations).
 */
export function scrollToFeatureOnSamePage(e: MouseEvent<HTMLAnchorElement>, id: string) {
  if (window.location.pathname !== "/fonctionnalites") return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  window.history.pushState(null, "", `#${id}`);
  target.scrollIntoView();
}
