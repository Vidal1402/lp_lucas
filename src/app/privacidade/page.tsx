import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { privacyPolicy } from "@/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = buildPageMetadata({
  ...privacyPolicy.meta,
  path: "/privacidade",
});

export default function PrivacidadePage() {
  return <LegalPage doc={privacyPolicy} />;
}
