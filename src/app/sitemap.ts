import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/urls";

const routes = [
  { path: "", priority: 1 },
  { path: "/fonctionnalites", priority: 0.9 },
  { path: "/tarifs", priority: 0.9 },
  { path: "/mentions-legales", priority: 0.2 },
  { path: "/politique-de-confidentialite", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, priority }));
}
