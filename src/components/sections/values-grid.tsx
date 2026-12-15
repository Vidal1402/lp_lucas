import { aboutPage } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FeatureCard } from "./feature-card";

type Header = { eyebrow: string; title: string; accent: string; intro: string };

export function ValuesGrid({
  header = aboutPage.values,
  layout = "center",
  surface = "white",
}: {
  header?: Header;
  layout?: "center" | "split";
  surface?: "white" | "cream";
}) {
  const items = aboutPage.values.items;
  const toneFor = (i: number) => (surface === "cream" ? "white" : i === 0 ? "graphite" : "cream");
  return (
    <Section className={surface === "cream" ? "bg-cream" : ""}>
      <SectionHeader eyebrow={header.eyebrow} title={header.title} accent={header.accent} intro={header.intro} layout={layout} />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={0.05 * i} className="h-full">
            <FeatureCard n={i + 1} title={item.title} body={item.body} tone={toneFor(i)} className="h-full lg:min-h-[280px]" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
