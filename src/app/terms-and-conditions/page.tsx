import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions | KBM Manpower Supply",
  description: "KBM Manpower Supply Terms & Conditions — page coming soon.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return <ComingSoon title="Terms & Conditions" />;
}
