import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About KBM Manpower Supply | Coming Soon",
  description: "About KBM Manpower Supply — page coming soon.",
  path: "/about",
});

export default function AboutPage() {
  return <ComingSoon title="About KBM Manpower" />;
}
