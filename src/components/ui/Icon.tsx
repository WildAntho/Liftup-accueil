import {
  BarChart3,
  Bell,
  CalendarDays,
  Compass,
  Dumbbell,
  Flame,
  MessageCircle,
  ShoppingBag,
  UserCheck,
  Users,
  Wallet,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/features";

const icons = {
  calendar: CalendarDays,
  chart: BarChart3,
  users: Users,
  wallet: Wallet,
  flame: Flame,
  message: MessageCircle,
  bell: Bell,
  dumbbell: Dumbbell,
  userCheck: UserCheck,
  compass: Compass,
  bag: ShoppingBag,
} satisfies Record<IconName, unknown>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}

/** Pastille d'icône aux couleurs de l'application. */
export function IconBadge({ name, tone = "brand" }: { name: IconName; tone?: "brand" | "premium" | "success" | "peach" }) {
  const tones = {
    brand: "bg-brand-50 text-brand-600",
    premium: "bg-purple-50 text-premium-600",
    success: "bg-success-50 text-success-600",
    peach: "bg-peach-50 text-peach-600",
  };
  return (
    <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ${tones[tone]}`}>
      <Icon name={name} className="size-5" strokeWidth={2.2} />
    </span>
  );
}
