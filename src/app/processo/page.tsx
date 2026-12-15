import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { processPage } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Expectations } from "@/components/sections/expectations";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = buildPageMetadata({
  ...processPage.meta,
  path: "/processo",
  image: "/images/process-hero.jpg",
});

export default function ProcessoPage() {
  const { hero, phases, expect, cta } = processPage;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", path: "/" },
          { name: "Processo", path: "/processo" },
        ]}
      />
      <PageHero {...hero} />
      <ProcessSteps {...phases} />
      <Expectations content={expect} layout="split" surface="white" />
      <CtaBanner {...cta} />
    </>
  );
}
