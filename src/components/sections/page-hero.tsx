import Image from "next/image";
import { Sparkle } from "@/components/ui/icons";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function PageHero({
  eyebrow,
  title,
  accent,
  body,
  cta,
  chip,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  cta?: { label: string; href: string };
  chip: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div className="mx-auto grid max-w-[1440px] gap-6 rounded-[28px] bg-cream p-[18px] pt-8 md:rounded-[36px] md:p-5 lg:grid-cols-[94fr_100fr] lg:items-center lg:gap-14 lg:pl-16">
        <Reveal className="flex flex-col items-start gap-7 lg:py-12">
          <span className="max-w-full rounded-[18px] bg-white px-3.5 py-2 sm:rounded-full sm:whitespace-nowrap">
            <Eyebrow>{eyebrow}</Eyebrow>
          </span>
          <TwoToneTitle as="h1" className="text-page-title" title={title} accent={accent} />
          <p className="text-lead max-w-[500px] text-muted">{body}</p>
          {cta && <PillButton {...cta} />}
        </Reveal>

        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[22px] md:rounded-[28px] lg:aspect-auto lg:h-[500px]">
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 646px, 100vw" className="object-cover" />
          <div className="absolute bottom-3.5 left-3.5 flex items-center gap-3 rounded-full bg-white/95 py-3 pr-[18px] pl-3 shadow-[0_10px_30px_-10px_rgb(56_73_89/0.3)] md:bottom-5 md:left-5">
            <span className="flex size-8 items-center justify-center rounded-full bg-graphite text-orange">
              <Sparkle className="size-3.5" />
            </span>
            <span className="text-sm font-medium text-ink">{chip}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
