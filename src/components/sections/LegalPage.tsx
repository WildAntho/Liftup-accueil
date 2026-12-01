import type { LegalSection } from "@/content/legal";
import { Container } from "../ui/Container";

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      <h1 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl">{title}</h1>
      <p className="mt-5 text-lg text-muted">{intro}</p>
      <div className="mt-12 space-y-10">
        {sections.map((s) => (
          <section key={s.title} >
            <h2 className="text-xl font-bold">
              {s.title}
            </h2>
            <div className="mt-3 space-y-2 leading-relaxed text-muted">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
