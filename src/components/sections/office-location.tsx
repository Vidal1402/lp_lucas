import Image from "next/image";
import { MapPin } from "lucide-react";
import { contactPage } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function OfficeLocation() {
  const o = contactPage.office;
  return (
    <Section className="bg-cream">
      <div className="grid gap-10 lg:grid-cols-[440px_1fr] lg:items-center lg:gap-12">
        <Reveal className="flex flex-col items-start gap-6">
          <div className="flex flex-col gap-[18px]">
            <Eyebrow>{o.eyebrow}</Eyebrow>
            <TwoToneTitle title={o.title} accent={o.accent} />
          </div>
          <p className="text-lead text-muted">{o.intro}</p>
          <PillButton {...o.cta} />
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[22px] md:rounded-[28px] lg:aspect-auto lg:h-[440px]">
          <Image src={o.image} alt={o.imageAlt} fill sizes="(min-width: 1024px) 712px, 100vw" className="object-cover" />
          <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center gap-3.5 rounded-[18px] bg-white py-4 pr-5 pl-4 sm:right-auto md:bottom-5 md:left-5">
            <span className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-graphite text-orange">
              <MapPin className="size-5" />
            </span>
            <address className="flex flex-col gap-0.5 not-italic">
              <span className="font-display text-lg leading-[1.3] font-semibold tracking-[-0.005em] text-ink">{o.line1}</span>
              <span className="text-sm text-muted">{o.line2}</span>
            </address>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
