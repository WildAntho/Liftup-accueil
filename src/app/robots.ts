import type { MetadataRoute } from "next";
import { IS_PRODUCTION, SITE_URL } from "@/lib/urls";

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) {
    // Environnements de test : aucune indexation.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
