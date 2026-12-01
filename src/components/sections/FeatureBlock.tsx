import { Check } from "lucide-react";
import type { Feature } from "@/content/features";
import { Illustration } from "../illustrations/Illustrations";
import { PanelFrame, PhoneFrame } from "../mockups/DeviceFrame";
import { IconBadge } from "../ui/Icon";

/** Une fonctionnalité : bénéfice (H3), explication, points clés et visuel. Séparée des autres par un trait. */
export function FeatureBlock({
  feature,
  reverse = false,
  tone = "brand",
}: {
  feature: Feature;
  reverse?: boolean;
  /** Bleu pour les coachs, orange pour les sportifs. */
  tone?: "brand" | "peach";
}) {
  const { visual } = feature;
  const peach = tone === "peach";
  return (
    <article
      id={feature.id}
      className={`reveal grid scroll-mt-40 items-center gap-12 py-24 sm:py-52 lg:gap-16 ${
        feature.wideVisual
          ? reverse
            ? "lg:grid-cols-[2fr_1fr]"
            : "lg:grid-cols-[1fr_2fr]"
          : reverse
            ? "lg:grid-cols-[3fr_2fr]"
            : "lg:grid-cols-[2fr_3fr]"
      }`}
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <div className="flex items-center gap-3">
          <IconBadge name={feature.icon} tone={tone} />
          <p className={`text-sm font-semibold uppercase tracking-[0.12em] ${peach ? "text-peach-700" : "text-brand-700"}`}>{feature.name}</p>
        </div>
        <h3 className="mt-5 font-display text-xl font-extrabold uppercase leading-tight sm:text-2xl">{feature.benefit}</h3>
        <p className="mt-4 leading-relaxed text-muted sm:text-lg">{feature.description}</p>
        <ul className="mt-6 space-y-3">
          {feature.points.map((p) => (
            <li key={p} className="flex gap-3">
              <Check className={`mt-0.5 size-5 shrink-0 ${peach ? "text-peach-600" : "text-success-600"}`} aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`flex justify-center ${reverse ? "lg:order-1" : ""}`}>
        {visual.kind === "screen" && visual.frame === "laptop" && (
          // Page Fonctionnalités : capture présentée comme une fenêtre simple, sans cadre d'ordinateur.
          <PanelFrame screen={visual.screen} sizes={feature.wideVisual ? "(min-width: 1024px) 760px, 92vw" : "(min-width: 1024px) 680px, 92vw"} className="max-w-none" />
        )}
        {visual.kind === "screen" && visual.frame === "phone" && <PhoneFrame screen={visual.screen} sizes="320px" className="max-w-[320px]" />}
        {visual.kind === "screen" && visual.frame === "panel" && (
          <PanelFrame screen={visual.screen} sizes="(min-width: 1024px) 360px, 80vw" className="max-w-[360px]" />
        )}
        {visual.kind === "illustration" && <Illustration name={visual.name} label={visual.label} tone={tone} />}
      </div>
    </article>
  );
}
