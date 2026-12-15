import { aboutPage } from "@/content/site";
import { Eyebrow, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function MissionApproach() {
  const { mission, approach } = aboutPage;
  return (
    <Section>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <Reveal className="flex flex-col gap-7 rounded-[28px] bg-graphite p-7 md:rounded-[32px] md:p-11">
          <Eyebrow tone="dark">{mission.eyebrow}</Eyebrow>
          <p className="text-h3 text-white">{mission.statement}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-7 rounded-[28px] bg-cream p-5 md:rounded-[32px] md:p-11">
          <Eyebrow>{approach.eyebrow}</Eyebrow>
          <ol className="flex flex-col gap-2.5">
            {approach.steps.map((step, i) => (
              <li key={step} className="flex items-center gap-3.5 rounded-2xl bg-white px-[18px] py-3.5">
                <span className="text-sm font-medium text-mist tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-lg leading-[1.3] font-semibold tracking-[-0.005em] text-ink">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
