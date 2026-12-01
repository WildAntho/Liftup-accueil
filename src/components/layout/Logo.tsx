import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="LiftUp, retour à l'accueil">
      {/* Logo provisoire extrait des captures : à remplacer par le fichier SVG officiel. */}
      <Image src={site.logo.src} width={site.logo.width} height={site.logo.height} alt="" className="h-9 w-auto" />
    </Link>
  );
}
