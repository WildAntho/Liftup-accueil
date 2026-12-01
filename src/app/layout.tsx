import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBackground } from "@/components/ui/PageBackground";
import { site } from "@/content/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { IS_PRODUCTION, SITE_URL } from "@/lib/urls";
import "./globals.css";

/** Tout le site est généré statiquement au build. */
export const ensureStatic = "navigation";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["700"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LiftUp — Application de coaching sportif pour coachs et sportifs",
    template: "%s | LiftUp",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Environnements de test : noindex. Production : indexation autorisée.
  robots: IS_PRODUCTION ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${archivo.variable} ${caveat.variable}`}>
      <body className="relative isolate flex min-h-dvh flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Aller au contenu
        </a>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        {/* Dégradé placé dès le haut de la page, derrière la barre de navigation. */}
        <PageBackground />
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
