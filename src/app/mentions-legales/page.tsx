import { LegalPage } from "@/components/sections/LegalPage";
import { legalNotice } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description: "Mentions légales du site LiftUp : éditeur, directeur de la publication, hébergeur et propriété intellectuelle.",
  path: "/mentions-legales",
});

export default function LegalNoticePage() {
  return <LegalPage title="Mentions légales" intro="Informations légales relatives au site liftup-app.fr." sections={legalNotice} />;
}
