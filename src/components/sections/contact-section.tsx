import { home } from "@/content/site";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ContactChannels } from "./contact-channels";
import { LeadForm } from "./lead-form";

export function ContactSection() {
  const c = home.contact;
  return (
    <Section id="contato" className="bg-cream">
      <div className="grid gap-12 lg:grid-cols-[440px_1fr] lg:gap-14">
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>{c.eyebrow}</Eyebrow>
              <TwoToneTitle title={c.title} accent={c.accent} />
            </div>
            <p className="text-lead text-muted">{c.intro}</p>
          </div>
          <ContactChannels />
        </Reveal>
        <Reveal delay={0.1}>
          <LeadForm />
        </Reveal>
      </div>
    </Section>
  );
}
