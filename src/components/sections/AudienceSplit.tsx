import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { audiences } from "@/content/home";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { underlineClass } from "../ui/underline";

export function AudienceSplit() {
  return (
    <section aria-labelledby="parcours-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="parcours-title"
          eyebrow="Deux parcours"
          title="Coach ou sportif, LiftUp est fait pour toi"
          intro="Une application de coaching sportif en ligne pensée pour les deux côtés de l'entraînement."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {audiences.map((a) => {
            const isCoach = a.id === "coach";
            return (
              <article
                key={a.id}
                className={`reveal flex flex-col rounded-[2rem] p-7 sm:p-10 ${
                  isCoach ? "bg-ink text-white" : "border border-line bg-white text-ink shadow-card"
                }`}
              >
                <p
                  className={`inline-flex w-fit rounded-full px-4 py-1.5 text-sm font-semibold ${
                    isCoach ? "bg-white/10 text-brand-200" : "bg-brand-50 text-brand-700"
                  }`}
                >
                  {a.kicker}
                </p>
                <h3 className="mt-6 font-display text-xl font-extrabold uppercase leading-tight sm:text-2xl">{a.title}</h3>
                <p className={`mt-4 leading-relaxed ${isCoach ? "text-zinc-300" : "text-muted"}`}>{a.text}</p>
                <ul className="mt-6 space-y-3">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check className={`mt-0.5 size-5 shrink-0 ${isCoach ? "text-brand-400" : "text-brand-600"}`} aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={a.link.href}
                  className={`${underlineClass} mt-8 w-fit gap-2 font-semibold after:scale-x-0 ${
                    isCoach ? "text-white" : "text-ink"
                  }`}
                >
                  {a.link.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
