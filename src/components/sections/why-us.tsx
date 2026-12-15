import Image from "next/image";
import { home } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FeatureCard } from "./feature-card";

export function WhyUs({ eyebrow = home.why.eyebrow }: { eyebrow?: string }) {
  const { why } = home;
  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} title={why.title} accent={why.accent} intro={why.intro} />
      <div className="grid gap-6 lg:grid-cols-[598px_1fr]">
        <Reveal className="rounded-[32px] bg-orange p-2.5">
          <div className="relative aspect-[578/560] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <Image src={why.image} alt={why.imageAlt} fill sizes="(min-width: 1024px) 578px, 100vw" className="object-cover" />
            <div className="absolute right-[18px] bottom-[18px] flex flex-col gap-0.5 rounded-[20px] bg-white px-[22px] py-[18px]">
              <p className="text-h2 text-graphite">{why.badge.value}</p>
              <p className="max-w-[150px] text-sm leading-[1.55] text-muted">{why.badge.label}</p>
            </div>
          </div>
        </Reveal>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {why.items.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i} className="h-full">
              <FeatureCard n={i + 1} title={item.title} body={item.body} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
