import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Our Clients | KBM Manpower Supply",
  description: "KBM Manpower Supply Clients — page coming soon.",
  path: "/clients",
});

export default function ClientsPage() {
  return <ComingSoon title="Our Clients" />;
}
