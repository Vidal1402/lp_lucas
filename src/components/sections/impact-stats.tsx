import { home } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function ImpactStats() {
  const s = home.impact;
  return (
    <Section>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} accent={s.accent} intro={s.intro} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {s.stats.map((stat, i) => (
          <Reveal key={stat.title} delay={0.05 * i} className="h-full">
            <article className="flex h-full flex-col gap-[18px] rounded-3xl border border-line bg-white p-7">
              <p className="font-display text-[56px] leading-none font-medium tracking-[-0.035em] text-ink lg:text-[64px]">
                {stat.value}
              </p>
              <div className="h-1.5 rounded-full bg-cream-strong">
                <div className="h-full rounded-full bg-forest" style={{ width: `${stat.progress * 100}%` }} />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-ink">{stat.title}</h3>
                <p className="text-[13px] leading-[1.55] text-muted">{stat.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
