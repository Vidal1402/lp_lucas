import type { Metadata } from "next";
import { pricingPage } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = pricingPage.meta;

export default function PrecosPage() {
  const { hero, faq, cta } = pricingPage;
  return (
    <>
      <PageHero {...hero} />
      <PricingPlans />
      <FaqSection content={faq} buttonVariant="primary" onCream />
      <CtaBanner {...cta} />
    </>
  );
}
