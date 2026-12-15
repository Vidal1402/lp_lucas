import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { teamPage } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { PageHero } from "@/components/sections/page-hero";
import { TeamGrid } from "@/components/sections/team-grid";
import { ValuesGrid } from "@/components/sections/values-grid";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = buildPageMetadata({
  ...teamPage.meta,
  path: "/equipe",
  image: "/images/team-hero.jpg",
});

export default function EquipePage() {
  const { hero, profiles, values, cta } = teamPage;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", path: "/" },
          { name: "Equipe", path: "/equipe" },
        ]}
      />
      <PageHero {...hero} />
      <Section>
        <SectionHeader {...profiles} />
        <TeamGrid showBio />
      </Section>
      <ValuesGrid header={values} layout="split" surface="cream" />
      <CtaBanner {...cta} />
    </>
  );
}
