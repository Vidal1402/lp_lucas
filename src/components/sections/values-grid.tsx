import { aboutPage } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FeatureCard } from "./feature-card";

export function ValuesGrid() {
  const v = aboutPage.values;
  return (
    <Section>
      <SectionHeader eyebrow={v.eyebrow} title={v.title} accent={v.accent} intro={v.intro} layout="center" />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {v.items.map((item, i) => (
          <Reveal key={item.title} delay={0.05 * i} className="h-full">
            <FeatureCard n={i + 1} title={item.title} body={item.body} tone={i === 0 ? "forest" : "cream"} className="h-full lg:min-h-[280px]" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
