import Image from "next/image";
import { home } from "@/content/site";
import { PillButton, type PillVariant } from "@/components/ui/pill-button";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FaqAccordion } from "./faq-accordion";

type FaqContent = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  cta: { label: string; href: string };
  items: { q: string; a: string }[];
  image?: string;
  imageAlt?: string;
};

export function FaqSection({
  content = home.faq,
  buttonVariant = "secondary",
  onCream = false,
}: {
  content?: FaqContent;
  buttonVariant?: PillVariant;
  onCream?: boolean;
}) {
  const f = content;
  return (
    <Section className={onCream ? "bg-cream" : ""}>
      <div className="grid gap-12 lg:grid-cols-[440px_1fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>{f.eyebrow}</Eyebrow>
              <TwoToneTitle title={f.title} accent={f.accent} />
            </div>
            <p className="text-lead text-muted">{f.intro}</p>
          </div>
          {f.image && (
            <div className="relative hidden aspect-[440/260] w-full overflow-hidden rounded-3xl lg:block">
              <Image src={f.image} alt={f.imageAlt ?? ""} fill sizes="440px" className="object-cover" />
            </div>
          )}
          <PillButton {...f.cta} variant={buttonVariant} />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={f.items} onCream={onCream} />
        </Reveal>
      </div>
    </Section>
  );
}
