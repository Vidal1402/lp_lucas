import { CircleCheck } from "lucide-react";
import { pricingPage } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PricingCard } from "./pricing-card";

export function PricingPlans() {
  const p = pricingPage.plans;
  return (
    <Section>
      <SectionHeader eyebrow={p.eyebrow} title={p.title} accent={p.accent} layout="center" />
      <div className="grid gap-4 lg:grid-cols-3">
        {p.items.map((plan, i) => (
          <Reveal key={plan.name} delay={0.05 * i} className="h-full">
            <PricingCard plan={plan} featured={i === p.featured} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mx-auto flex max-w-[820px] gap-3.5 rounded-[20px] bg-cream px-6 py-5">
        <CircleCheck className="mt-0.5 size-[22px] shrink-0 text-graphite" strokeWidth={1.6} aria-hidden="true" />
        <p className="leading-[1.6] text-ink">{p.note}</p>
      </Reveal>
    </Section>
  );
}
