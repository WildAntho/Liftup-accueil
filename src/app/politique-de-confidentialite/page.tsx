import { LegalPage } from "@/components/sections/LegalPage";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du site LiftUp : données collectées, cookies, tes droits et comment les exercer.",
  path: "/politique-de-confidentialite",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      intro="Comment ce site traite tes données personnelles, et quels sont tes droits."
      sections={privacyPolicy}
    />
  );
}
