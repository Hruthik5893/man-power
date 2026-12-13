import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Our Vision | KBM Manpower Supply",
  description: "KBM Manpower Supply Vision — page coming soon.",
  path: "/vision",
});

export default function VisionPage() {
  return <ComingSoon title="Our Vision" />;
}
