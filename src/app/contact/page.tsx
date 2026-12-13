import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact | KBM Manpower Supply",
  description: "Contact KBM Manpower Supply — page coming soon.",
  path: "/contact",
});

export default function ContactPage() {
  return <ComingSoon title="Contact KBM Manpower" />;
}
