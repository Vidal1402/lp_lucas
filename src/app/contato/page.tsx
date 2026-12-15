import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { contactPage } from "@/content/site";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { ContactChannels } from "@/components/sections/contact-channels";
import { ContactForm } from "@/components/forms/contact-form";
import { OfficeLocation } from "@/components/sections/office-location";

export const metadata: Metadata = buildPageMetadata({
  ...contactPage.meta,
  path: "/contato",
  image: "/images/contact-hero.jpg",
});

export default function ContatoPage() {
  const { hero, details } = contactPage;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ]}
      />
      <PageHero {...hero} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[420px_1fr] lg:gap-14">
          <Reveal className="flex flex-col gap-7">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[18px]">
                <Eyebrow>{details.eyebrow}</Eyebrow>
                <TwoToneTitle title={details.title} accent={details.accent} />
              </div>
              <p className="text-lead text-muted">{details.intro}</p>
            </div>
            <ContactChannels withHours />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
      <OfficeLocation />
    </>
  );
}
