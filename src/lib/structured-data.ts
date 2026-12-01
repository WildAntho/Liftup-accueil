import { plans, type Audience } from "@/content/pricing";
import { site } from "@/content/site";
import { SITE_URL } from "./urls";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}${site.logo.src}`,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: site.name,
  url: SITE_URL,
  inLanguage: "fr-FR",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const audienceName: Record<Audience, string> = { coach: "coach", sportif: "sportif" };

/** Offres réellement affichées sur la page Tarifs. */
function offers() {
  return (Object.keys(plans) as Audience[]).flatMap((aud) =>
    plans[aud].flatMap((plan) => {
      const base = { "@type": "Offer", priceCurrency: "EUR", url: `${SITE_URL}/tarifs` };
      if (!plan.price) return [{ ...base, name: `${plan.name} (${audienceName[aud]})`, price: 0 }];
      return [
        {
          ...base,
          name: `${plan.name} (${audienceName[aud]}) — mensuel`,
          price: plan.price.monthly,
          priceSpecification: { "@type": "UnitPriceSpecification", price: plan.price.monthly, priceCurrency: "EUR", unitCode: "MON" },
        },
        {
          ...base,
          name: `${plan.name} (${audienceName[aud]}) — annuel`,
          price: plan.price.yearly,
          priceSpecification: { "@type": "UnitPriceSpecification", price: plan.price.yearly, priceCurrency: "EUR", unitCode: "ANN" },
        },
      ];
    }),
  );
}

export const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "HealthApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: site.description,
  inLanguage: "fr-FR",
  publisher: { "@id": `${SITE_URL}/#organization` },
  offers: offers(),
};
