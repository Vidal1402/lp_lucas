import type { Metadata } from "next";
import { services, servicesPage } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceDetailCard } from "@/components/sections/service-detail-card";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = servicesPage.meta;

export default function ServicosPage() {
  const { hero, header, cta } = servicesPage;
  return (
    <>
      <PageHero {...hero} />
      <Section>
        <SectionHeader {...header} />
        <div className="flex flex-col gap-6">
          {services.map((service, i) => (
            <ServiceDetailCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </Section>
      <CtaBanner {...cta} />
    </>
  );
}
