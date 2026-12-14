import type { Metadata } from "next";
import { processPage } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Expectations } from "@/components/sections/expectations";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = processPage.meta;

export default function ProcessoPage() {
  const { hero, phases, expect, cta } = processPage;
  return (
    <>
      <PageHero {...hero} />
      <ProcessSteps {...phases} />
      <Expectations content={expect} layout="split" surface="white" />
      <CtaBanner {...cta} />
    </>
  );
}
