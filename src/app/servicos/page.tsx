import type { Metadata } from "next";
import { services, servicesPage } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceDetailCard } from "@/components/sections/service-detail-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  ...servicesPage.meta,
  path: "/servicos",
  image: "/images/services-hero.jpg",
});

export default function ServicosPage() {
  const { hero, header, cta } = servicesPage;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", path: "/" },
          { name: "Serviços", path: "/servicos" },
        ]}
      />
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
