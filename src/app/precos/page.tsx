import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pricingPage } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = buildPageMetadata({
  ...pricingPage.meta,
  path: "/precos",
  image: "/images/pricing-hero.jpg",
});

export default function PrecosPage() {
  const { hero, faq, cta } = pricingPage;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", path: "/" },
          { name: "Preços", path: "/precos" },
        ]}
      />
      <PageHero {...hero} />
      <PricingPlans />
      <FaqSection content={faq} buttonVariant="primary" onCream />
      <CtaBanner {...cta} />
    </>
  );
}
