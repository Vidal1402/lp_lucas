import { home } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FeatureCard } from "./feature-card";

export function Expectations() {
  const e = home.expect;
  return (
    <Section className="bg-cream">
      <SectionHeader layout="center" eyebrow={e.eyebrow} title={e.title} accent={e.accent} intro={e.intro} />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {e.items.map((item, i) => (
          <Reveal key={item.title} delay={0.04 * i} className="h-full">
            <FeatureCard n={i + 1} title={item.title} body={item.body} className="h-full lg:min-h-[280px]" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
