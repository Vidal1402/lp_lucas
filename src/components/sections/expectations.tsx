import { home } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FeatureCard } from "./feature-card";

type ExpectContent = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  items: { title: string; body: string }[];
};

export function Expectations({
  content = home.expect,
  layout = "center",
  surface = "cream",
}: {
  content?: ExpectContent;
  layout?: "center" | "split";
  surface?: "cream" | "white";
}) {
  const e = content;
  return (
    <Section className={surface === "cream" ? "bg-cream" : ""}>
      <SectionHeader layout={layout} eyebrow={e.eyebrow} title={e.title} accent={e.accent} intro={e.intro} />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {e.items.map((item, i) => (
          <Reveal key={item.title} delay={0.04 * i} className="h-full">
            <FeatureCard
              n={i + 1}
              title={item.title}
              body={item.body}
              tone={surface === "cream" ? "white" : "cream"}
              className="h-full lg:min-h-[280px]"
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
