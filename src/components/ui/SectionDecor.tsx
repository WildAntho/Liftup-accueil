/*
 * Décor discret pour les sections blanches.
 * « rise » : des courbes de progression qui montent (l'idée de LiftUp : faire progresser),
 *            avec quelques points de mesure, comme une charge qui augmente séance après séance.
 * « orbit » : de grands arcs sur les bords, comme une trajectoire de mouvement.
 * Deux teintes : bleu (coachs, accueil) et orange (sportifs).
 * Purement décoratif (aria-hidden), en SVG : aucun impact sur le chargement.
 */

const tones = {
  brand: {
    line: "stroke-brand-400/45",
    arc: "stroke-brand-400/40",
    dash: "stroke-brand-300/60",
    tick: "stroke-brand-300/50",
    plus: "text-brand-400/60",
    halo: "fill-brand-500/10",
    dot: "fill-brand-500",
    ring: "fill-white stroke-brand-400",
  },
  peach: {
    line: "stroke-peach-400/50",
    arc: "stroke-peach-400/45",
    dash: "stroke-peach-300/70",
    tick: "stroke-peach-300/60",
    plus: "text-peach-400/70",
    halo: "fill-peach-500/10",
    dot: "fill-peach-500",
    ring: "fill-white stroke-peach-400",
  },
} as const;

type Tone = keyof typeof tones;

function Plus({ x, y, tone }: { x: number; y: number; tone: Tone }) {
  return (
    <path
      d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={tones[tone].plus}
    />
  );
}

function Point({ x, y, strong = false, tone }: { x: number; y: number; strong?: boolean; tone: Tone }) {
  const c = tones[tone];
  return (
    <g>
      <circle cx={x} cy={y} r={strong ? 14 : 10} className={c.halo} />
      <circle cx={x} cy={y} r={4} className={strong ? c.dot : c.ring} strokeWidth="2" />
    </g>
  );
}

export function SectionDecor({
  variant,
  tone = "brand",
  className = "",
}: {
  variant: "rise" | "orbit";
  tone?: Tone;
  className?: string;
}) {
  const c = tones[tone];
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {variant === "rise" ? (
        <>
          {/* Courbe principale de progression */}
          <path d="M-40 690C260 680 470 600 700 470S1130 170 1480 110" className={c.line} strokeWidth="1.5" />
          {/* Courbe secondaire en pointillés : l'objectif */}
          <path
            d="M-40 750C330 735 600 650 860 530S1250 300 1480 250"
            className={c.dash}
            strokeWidth="1.5"
            strokeDasharray="4 10"
            strokeLinecap="round"
          />
          {/* Graduations légères, comme un axe */}
          <path d="M60 760V735M180 760V743M300 760V735M420 760V743M540 760V735" className={c.tick} strokeWidth="1.5" strokeLinecap="round" />
          <Point x={330} y={662} tone={tone} />
          <Point x={700} y={470} tone={tone} />
          <Point x={1210} y={188} strong tone={tone} />
          <Plus x={1330} y={600} tone={tone} />
          <Plus x={110} y={120} tone={tone} />
          <Plus x={1010} y={70} tone={tone} />
        </>
      ) : (
        <>
          {/* Arcs à gauche */}
          <path d="M-260 60A560 560 0 0 1 250 900" className={c.arc} strokeWidth="1.5" />
          <path d="M-330 140A520 520 0 0 1 120 900" className={c.dash} strokeWidth="1.5" strokeDasharray="4 10" strokeLinecap="round" />
          {/* Arcs à droite */}
          <path d="M1700 -60A620 620 0 0 0 1170 860" className={c.arc} strokeWidth="1.5" />
          <path d="M1780 40A560 560 0 0 0 1320 860" className={c.dash} strokeWidth="1.5" strokeDasharray="4 10" strokeLinecap="round" />
          <Point x={197} y={420} tone={tone} />
          <Point x={1218} y={520} strong tone={tone} />
          <Plus x={360} y={90} tone={tone} />
          <Plus x={1090} y={730} tone={tone} />
          <Plus x={1380} y={150} tone={tone} />
        </>
      )}
    </svg>
  );
}
