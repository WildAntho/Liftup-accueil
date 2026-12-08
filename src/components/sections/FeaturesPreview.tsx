import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { athleteFeatures, coachFeatures } from "@/content/features";
import { Container } from "../ui/Container";
import { SectionDecor } from "../ui/SectionDecor";
import { Icon } from "../ui/Icon";
import { SectionHeading } from "../ui/SectionHeading";
import { underlineClass } from "../ui/underline";

const preview = [
  ...coachFeatures.filter((f) => ["programmation", "suivi", "equipes", "programmes", "messagerie"].includes(f.id)),
  ...athleteFeatures.filter((f) => f.id === "autonomie"),
];

/** Une couleur par fonctionnalité (l'orange reste réservé au côté sportif). */
const palette: Record<string, { card: string; icon: string; ring: string; text: string }> = {
  programmation: { card: "bg-blue-50/80", icon: "bg-blue-600", ring: "ring-blue-600/15", text: "text-blue-900/80" },
  suivi: { card: "bg-violet-50/80", icon: "bg-violet-600", ring: "ring-violet-600/15", text: "text-violet-900/80" },
  equipes: { card: "bg-emerald-50/80", icon: "bg-emerald-600", ring: "ring-emerald-600/15", text: "text-emerald-900/80" },
  programmes: { card: "bg-rose-50/80", icon: "bg-rose-600", ring: "ring-rose-600/15", text: "text-rose-900/80" },
  messagerie: { card: "bg-sky-50/80", icon: "bg-sky-600", ring: "ring-sky-600/15", text: "text-sky-900/80" },
  autonomie: { card: "bg-peach-50/80", icon: "bg-peach-600", ring: "ring-peach-600/15", text: "text-peach-700" },
};

export function FeaturesPreview() {
  return (
    <section aria-labelledby="fonctionnalites-title" className="relative isolate overflow-clip bg-white py-20 sm:py-28">
      <SectionDecor variant="orbit" />
      <Container className="relative">
        <SectionHeading
          id="fonctionnalites-title"
          eyebrow="Fonctionnalités"
          title="Tout ce qu'il faut pour coacher et progresser"
        />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2 md:gap-5">
          {preview.map((f) => {
            const c = palette[f.id] ?? palette.programmation;
            return (
              <li
                key={f.id}
                className={`reveal flex items-center gap-5 rounded-[2.75rem] border border-line p-4 pr-7 shadow-card sm:gap-6 sm:p-5 sm:pr-8 ${c.card}`}
              >
                {/* Grande pastille ronde pleine, entourée d'un halo de la même couleur */}
                <span
                  aria-hidden="true"
                  className={`inline-flex size-16 shrink-0 items-center justify-center rounded-full text-white ring-8 sm:size-20 ${c.icon} ${c.ring}`}
                >
                  <Icon name={f.icon} className="size-7 sm:size-8" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug text-ink sm:text-xl">{f.name}</h3>
                  <p className={`mt-1 leading-snug ${c.text}`}>{f.benefit}.</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 text-center">
          <Link
            href="/fonctionnalites"
            className={`${underlineClass} gap-1.5 text-[0.9rem] font-semibold text-ink after:scale-x-0 sm:gap-2 sm:text-base`}
          >
            Découvrir toutes les fonctionnalités de LiftUp
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
