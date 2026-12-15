import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { termsOfUse } from "@/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = buildPageMetadata({
  ...termsOfUse.meta,
  path: "/termos",
});

export default function TermosPage() {
  return <LegalPage doc={termsOfUse} />;
}
