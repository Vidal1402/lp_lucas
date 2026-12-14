import { home } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";
import { Section, SectionHeader } from "@/components/ui/section";
import { HomeHero } from "@/components/sections/home-hero";
import { IndustriesMarquee } from "@/components/sections/industries-marquee";
import { WhyUs } from "@/components/sections/why-us";
import { ServicesOverview } from "@/components/sections/services-overview";
import { Testimonials } from "@/components/sections/testimonials";
import { Expectations } from "@/components/sections/expectations";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ImpactStats } from "@/components/sections/impact-stats";
import { TeamGrid } from "@/components/sections/team-grid";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  const { team } = home;
  return (
    <>
      <HomeHero />
      <IndustriesMarquee />
      <WhyUs />
      <ServicesOverview />
      <Testimonials />
      <Expectations />
      <ProcessSteps {...home.process} />
      <ImpactStats />
      <Section className="bg-cream">
        <SectionHeader eyebrow={team.eyebrow} title={team.title} accent={team.accent} intro={team.intro} />
        <TeamGrid />
        <div className="flex justify-center">
          <PillButton {...team.cta} />
        </div>
      </Section>
      <FaqSection />
      <CtaBanner {...home.cta} />
      <ContactSection />
    </>
  );
}
