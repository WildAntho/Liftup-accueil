import {
  CalendarCheck,
  Layers,
  Route,
  TrendingUp,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { steps } from "@/content/home";
import { Container } from "../ui/Container";
import { SectionDecor } from "../ui/SectionDecor";
import { SectionHeading } from "../ui/SectionHeading";

/** Couleurs : bleu pour les coachs, orange pour les sportifs (comme sur la page Fonctionnalités). */
const tones = {
  brand: {
    badge: "bg-brand-50 text-brand-700",
    row: "hover:bg-brand-50",
    number: "group-hover/step:text-brand-700",
    icon: "bg-brand-50 text-brand-700 group-hover/step:bg-brand-600",
  },
  peach: {
    badge: "bg-peach-50 text-peach-700",
    row: "hover:bg-peach-50",
    number: "group-hover/step:text-peach-700",
    icon: "bg-peach-50 text-peach-700 group-hover/step:bg-peach-600",
  },
};

const columns: {
  key: string;
  title: string;
  items: { title: string; text: string }[];
  icons: LucideIcon[];
  tone: keyof typeof tones;
}[] = [
  {
    key: "coach",
    title: "Pour les coachs",
    items: steps.coach,
    icons: [UserPlus, Layers, Users],
    tone: "brand",
  },
  {
    key: "sportif",
    title: "Pour les sportifs",
    items: steps.sportif,
    icons: [UserPlus, Route, TrendingUp],
    tone: "peach",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="etapes-title"
      className="relative isolate overflow-clip bg-white py-20 sm:py-28"
    >
      <SectionDecor variant="rise" />
      <Container className="relative">
        <SectionHeading
          id="etapes-title"
          eyebrow="Comment ça marche"
          title="Trois étapes pour démarrer"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {columns.map((col) => {
            const t = tones[col.tone];
            return (
              <div
                key={col.key}
                className="reveal relative overflow-clip rounded-[2rem] border border-line bg-white p-3 shadow-card sm:p-4"
              >
                <div className="relative flex items-center justify-between px-4 pb-2 pt-4 sm:px-5">
                  <h3 className="font-display text-xl font-extrabold uppercase">
                    {col.title}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${t.badge}`}
                  >
                    3 étapes
                  </span>
                </div>

                <ol className="relative space-y-1">
                  {col.items.map((step, i) => {
                    const StepIcon = col.icons[i] ?? CalendarCheck;
                    return (
                      <li
                        key={step.title}
                        className={`group/step flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors duration-200 sm:gap-5 sm:px-5 ${t.row}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-7 shrink-0 font-mono text-sm font-bold text-zinc-500 transition-colors duration-200 ${t.number}`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 group-hover/step:text-white ${t.icon}`}
                        >
                          <StepIcon className="size-5" strokeWidth={2} />
                        </span>
                        <div>
                          <p className="text-lg font-semibold leading-snug text-ink">
                            <span className="sr-only">Étape {i + 1} : </span>
                            {step.title}
                          </p>
                          <p className="mt-1 leading-relaxed text-zinc-600">
                            {step.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
