import type { Metadata } from "next";
import { privacyPolicy } from "@/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = privacyPolicy.meta;

export default function PrivacidadePage() {
  return <LegalPage doc={privacyPolicy} />;
}
