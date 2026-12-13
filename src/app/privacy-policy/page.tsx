import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | KBM Manpower Supply",
  description: "KBM Manpower Supply Privacy Policy — page coming soon.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <ComingSoon title="Privacy Policy" />;
}
