import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Our Mission | KBM Manpower Supply",
  description: "KBM Manpower Supply Mission — page coming soon.",
  path: "/mission",
});

export default function MissionPage() {
  return <ComingSoon title="Our Mission" />;
}
