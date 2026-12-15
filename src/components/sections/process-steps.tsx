import { PillButton } from "@/components/ui/pill-button";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

type Step = { title: string; body: string };

export function ProcessSteps({
  eyebrow,
  title,
  accent,
  intro,
  steps,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  steps: Step[];
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <Section className="bg-graphite">
      <SectionHeader layout="left" tone="dark" eyebrow={eyebrow} title={title} accent={accent} intro={intro} />
      <div className="grid gap-4 lg:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={0.05 * i} className="h-full">
            <article className="flex h-full flex-col gap-7 rounded-3xl bg-white p-8">
              <div className="flex items-center gap-3.5">
                <span className="text-h2 text-graphite">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-cream-strong" />
                <span className="size-2.5 rounded-full bg-orange ring-2 ring-graphite/60" />
              </div>
              <div className="flex flex-col gap-2.5">
                <h3 className="text-h4 text-ink">{step.title}</h3>
                <p className="text-[15px] leading-[1.7] text-muted">{step.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {(primary || secondary) && (
        <div className="flex flex-wrap gap-3">
          {primary && <PillButton {...primary} variant="accent" />}
          {secondary && <PillButton {...secondary} variant="dark" />}
        </div>
      )}
    </Section>
  );
}
