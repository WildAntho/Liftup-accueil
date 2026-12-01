import { Bell, CalendarDays, Check, Clock, Globe, MessageCircle, PlayCircle, UserPlus, Users } from "lucide-react";
import type { IllustrationName } from "@/content/features";

/*
 * Illustrations en HTML, au style de l'application, pour les fonctionnalités
 * dont aucune capture n'est encore disponible. Elles ne contiennent aucune donnée réelle.
 */

function Card({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div role="img" aria-label={label} className="w-full max-w-md rounded-3xl border border-line bg-white p-5 shadow-float sm:p-6">
      {children}
    </div>
  );
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span className={`inline-flex size-9 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-white ${color}`}>
      {initials}
    </span>
  );
}

function Teams({ label }: { label: string }) {
  const teams = [
    { name: "Groupe Endurance", members: ["SL", "MA", "JD", "KT"], colors: ["bg-brand-700", "bg-peach-700", "bg-success-700", "bg-premium-600"] },
    { name: "Groupe Force", members: ["NB", "RC"], colors: ["bg-ink", "bg-brand-700"] },
  ];
  return (
    <Card label={label}>
      <div aria-hidden="true">
        <p className="mb-4 flex items-center gap-2 font-semibold"><Users className="size-5 text-brand-600" /> Mes équipes</p>
        <ul className="space-y-3">
          {teams.map((team) => (
            <li key={team.name} className="flex items-center justify-between rounded-2xl bg-surface p-4">
              <div>
                <p className="font-semibold">{team.name}</p>
                <p className="text-sm text-muted">{team.members.length} membres</p>
              </div>
              <div className="flex -space-x-2">
                {team.members.map((m, i) => <Avatar key={m} initials={m} color={team.colors[i]} />)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function Messaging({ label }: { label: string }) {
  return (
    <Card label={label}>
      <div aria-hidden="true">
        <p className="mb-4 flex items-center gap-2 font-semibold"><MessageCircle className="size-5 text-brand-600" /> Messagerie</p>
        <div className="space-y-3 text-sm">
          <p className="max-w-[80%] rounded-2xl rounded-bl-md bg-surface px-4 py-3">Séance terminée ! Les dips passent mieux qu&apos;avant.</p>
          <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-3 text-white">Top ! On augmente un peu la charge la semaine prochaine.</p>
          <p className="max-w-[80%] rounded-2xl rounded-bl-md bg-surface px-4 py-3">Ça marche, à demain 💪</p>
        </div>
      </div>
    </Card>
  );
}

function Notifications({ label }: { label: string }) {
  const items = [
    { icon: UserPlus, text: "Nouvelle demande de coaching reçue", tone: "bg-brand-50 text-brand-600" },
    { icon: MessageCircle, text: "Nouveau message de ton élève", tone: "bg-success-50 text-success-600" },
    { icon: Clock, text: "Un coaching arrive à échéance", tone: "bg-peach-50 text-peach-600" },
  ];
  return (
    <Card label={label}>
      <div aria-hidden="true">
        <p className="mb-4 flex items-center gap-2 font-semibold"><Bell className="size-5 text-brand-600" /> Notifications</p>
        <ul className="space-y-3">
          {items.map(({ icon: I, text, tone }) => (
            <li key={text} className="flex items-center gap-3 rounded-2xl border border-line p-3 text-sm font-medium">
              <span className={`inline-flex size-9 items-center justify-center rounded-xl ${tone}`}><I className="size-4" /></span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function CoachFollow({ label, peach }: { label: string; peach: boolean }) {
  const exercises = ["Tractions prise pronation", "Curl incliné altères", "Curl marteau altères"];
  return (
    <Card label={label}>
      <div aria-hidden="true">
        <p className="mb-1 flex items-center gap-2 font-semibold"><CalendarDays className={`size-5 ${peach ? "text-peach-600" : "text-brand-600"}`} /> Ta séance du jour</p>
        <p className="mb-4 text-sm text-muted">Programmée par ton coach</p>
        <ul className="space-y-2.5">
          {exercises.map((e, i) => (
            <li key={e} className="flex items-center gap-3 rounded-2xl bg-surface p-3 text-sm font-medium">
              <span className={`inline-flex size-6 items-center justify-center rounded-full ${i === 0 ? (peach ? "bg-peach-600 text-white" : "bg-success-600 text-white") : "border-2 border-line bg-white"}`}>
                {i === 0 && <Check className="size-4" strokeWidth={3} />}
              </span>
              {e}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function BuyProgram({ label, peach }: { label: string; peach: boolean }) {
  return (
    <Card label={label}>
      <div aria-hidden="true">
        <p className="font-display text-lg font-extrabold uppercase leading-tight">Streetlifting Endurance / Intermédiaire</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Un programme pour développer ton endurance musculaire sur les tractions, les dips et les muscle-ups.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success-50 px-3 py-1 font-medium text-success-700"><PlayCircle className="size-4" /> Publié</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-medium"><Clock className="size-4" /> 6 semaines</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-medium"><Globe className="size-4" /> Public</span>
        </div>
        <span className={`mt-5 flex min-h-11 items-center justify-center rounded-full text-sm font-semibold text-white ${peach ? "bg-peach-700" : "bg-ink"}`}>Acheter le programme</span>
      </div>
    </Card>
  );
}

export function Illustration({ name, label, tone = "brand" }: { name: IllustrationName; label: string; tone?: "brand" | "peach" }) {
  const peach = tone === "peach";
  switch (name) {
    case "teams":
      return <Teams label={label} />;
    case "messaging":
      return <Messaging label={label} />;
    case "notifications":
      return <Notifications label={label} />;
    case "coachFollow":
      return <CoachFollow label={label} peach={peach} />;
    case "buyProgram":
      return <BuyProgram label={label} peach={peach} />;
  }
}
