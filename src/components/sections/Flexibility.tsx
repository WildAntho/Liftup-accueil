import { flexibility } from "@/content/home";
import { Accent } from "../ui/Accent";
import { Chip } from "../ui/Chip";
import { Container } from "../ui/Container";
import { IconBadge } from "../ui/Icon";
import { SectionHeading } from "../ui/SectionHeading";

const tones = ["brand", "peach", "success", "premium"] as const;

export function Flexibility() {
  return (
    <section aria-labelledby="flexibilite-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="flexibilite-title"
          eyebrow="La flexibilité LiftUp"
          title={
            <>
              Ton coaching, ta <Accent>méthode</Accent>
            </>
          }
          intro={flexibility.intro}
        />
        <p className="mx-auto mt-4 max-w-2xl text-center font-semibold text-ink">{flexibility.title}. Quelques exemples :</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {flexibility.examples.map((ex, i) => (
            <article key={ex.title} className="reveal rounded-[2rem] border border-line bg-white p-7 shadow-card">
              <IconBadge name={ex.icon} tone={tones[i % tones.length]} />
              <h3 className="mt-5 text-xl font-bold">{ex.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{ex.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Fonctionnalités utilisées">
                {ex.tools.map((t) => (
                  <li key={t}>
                    <Chip>{t}</Chip>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
