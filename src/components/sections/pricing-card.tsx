import { CircleCheck } from "lucide-react";
import type { Plan } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";

const tones = {
  default: {
    card: "border-line bg-white",
    title: "text-ink",
    muted: "text-muted",
    price: "bg-cream text-ink",
    feature: "text-ink",
    check: "text-graphite",
    button: "secondary",
  },
  featured: {
    card: "border-graphite bg-graphite",
    title: "text-white",
    muted: "text-white/65",
    price: "bg-white/[0.08] text-white",
    feature: "text-white",
    check: "text-orange",
    button: "accent",
  },
} as const;

export function PricingCard({ plan, featured = false }: { plan: Plan; featured?: boolean }) {
  const t = tones[featured ? "featured" : "default"];
  return (
    <article className={`flex h-full flex-col gap-7 rounded-[28px] border p-8 ${t.card}`}>
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2.5">
          <h3 className={`text-h4 ${t.title}`}>{plan.name}</h3>
          {plan.badge && (
            <span className="shrink-0 rounded-full bg-orange px-3 py-1.5 text-sm font-medium text-graphite-deep">{plan.badge}</span>
          )}
        </div>
        <p className={`text-sm leading-[1.55] ${t.muted}`}>{plan.description}</p>
      </header>
      <div className={`flex flex-col gap-1.5 rounded-[18px] p-5 ${t.price}`}>
        <p className="font-display text-[44px] leading-[1.06] font-medium tracking-[-0.03em] md:text-[52px]">{plan.price}</p>
        <p className={`text-sm ${t.muted}`}>{plan.unit}</p>
      </div>
      <ul className="flex flex-col gap-3.5">
        {plan.features.map((feature) => (
          <li key={feature} className={`flex gap-2.5 leading-[1.6] ${t.feature}`}>
            <CircleCheck className={`mt-[3px] size-5 shrink-0 ${t.check}`} strokeWidth={1.6} aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <PillButton {...plan.cta} variant={t.button} className="mt-auto w-full justify-center" />
    </article>
  );
}
