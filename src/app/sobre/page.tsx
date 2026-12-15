import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { aboutPage, home } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { MissionApproach } from "@/components/sections/mission-approach";
import { FeatureCard } from "@/components/sections/feature-card";
import { ValuesGrid } from "@/components/sections/values-grid";
import { ImpactStats } from "@/components/sections/impact-stats";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = buildPageMetadata({
  ...aboutPage.meta,
  path: "/sobre",
  image: "/images/sobre-hero.jpg",
});

export default function SobrePage() {
  const { hero, impact, cta } = aboutPage;
  const why = home.why;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ]}
      />
      <PageHero {...hero} />
      <MissionApproach />
      <Section className="bg-cream">
        <SectionHeader eyebrow="Por que a Vértice" title={why.title} accent={why.accent} intro={why.intro} />
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i} className="h-full">
              <FeatureCard n={i + 1} title={item.title} body={item.body} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Section>
      <ValuesGrid />
      <ImpactStats header={impact} className="bg-cream" />
      <CtaBanner {...cta} />
    </>
  );
}
