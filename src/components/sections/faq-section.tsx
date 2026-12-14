import Image from "next/image";
import { home } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FaqAccordion } from "./faq-accordion";

export function FaqSection() {
  const f = home.faq;
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[440px_1fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>{f.eyebrow}</Eyebrow>
              <TwoToneTitle title={f.title} accent={f.accent} />
            </div>
            <p className="text-lead text-muted">{f.intro}</p>
          </div>
          <div className="relative hidden aspect-[440/260] w-full overflow-hidden rounded-3xl lg:block">
            <Image src={f.image} alt={f.imageAlt} fill sizes="440px" className="object-cover" />
          </div>
          <PillButton {...f.cta} variant="secondary" />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={f.items} />
        </Reveal>
      </div>
    </Section>
  );
}
