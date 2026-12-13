import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Core Values | KBM Manpower Supply",
  description: "KBM Manpower Supply Core Values — page coming soon.",
  path: "/values",
});

export default function ValuesPage() {
  return <ComingSoon title="Core Values" />;
}
