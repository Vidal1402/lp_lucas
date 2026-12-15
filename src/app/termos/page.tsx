import type { Metadata } from "next";
import { termsOfUse } from "@/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = termsOfUse.meta;

export default function TermosPage() {
  return <LegalPage doc={termsOfUse} />;
}
