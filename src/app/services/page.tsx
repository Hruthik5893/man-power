import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ContactCtaBand } from "@/components/sections/ContactCtaBand";
import { ALL_SERVICES } from "@/config/services";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Manpower & Facility Services Hyderabad | KBM Manpower Supply",
  description:
    "Explore all 13 manpower supply and facility management services from KBM Manpower Supply in Hyderabad: housekeeping, industrial, skilled, unskilled, security, electrical, plumbing, gardening, loading, office support, and boiler erection.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Services"
        description="Specialized manpower and facility management categories tailored for industrial, corporate, hospitality, residential, and institutional environments."
        breadcrumbs={[{ label: "Services" }]}
        image="/images/service-industrial.jpg"
      />

      <section className="surface-mist section-py">
        <div className="container-fluid">
          <ServiceGrid services={ALL_SERVICES} />
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
}
