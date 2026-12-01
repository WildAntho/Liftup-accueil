import type { Metadata } from "next";

type PageSeo = {
  title: string;
  description: string;
  path: `/${string}`;
  /** true : titre utilisé tel quel, sans le suffixe « | LiftUp ». */
  absoluteTitle?: boolean;
};

/** Image de partage générée par app/opengraph-image.tsx. */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "LiftUp, l'application de coaching sportif pour les coachs et les sportifs",
};

/** Métadonnées propres à chaque page : titre, description, canonique et Open Graph. */
export function pageMetadata({ title, description, path, absoluteTitle = false }: PageSeo): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
