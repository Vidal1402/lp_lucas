import type { Metadata } from "next";
import { teamPage } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/section";
import { PageHero } from "@/components/sections/page-hero";
import { TeamGrid } from "@/components/sections/team-grid";
import { ValuesGrid } from "@/components/sections/values-grid";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = teamPage.meta;

export default function EquipePage() {
  const { hero, profiles, values, cta } = teamPage;
  return (
    <>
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
