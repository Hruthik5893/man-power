import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactInformation } from "@/components/forms/ContactInformation";
import { createPageMetadata } from "@/lib/seo/metadata";
import "@/styles/contact.css";

export const metadata: Metadata = createPageMetadata({
  title: "Contact KBM Manpower Supply | Request a Quote in Hyderabad",
  description:
    "Contact KBM Manpower Supply in Ravirala, Maheshwaram, Rangareddy, Hyderabad for manpower supply, housekeeping, facility management, and industrial staffing quotes.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        highlight="KBM Manpower"
        description="Reach our Ravirala, Hyderabad team for industrial manpower, facility management, housekeeping, security, and technical staffing enquiries."
        breadcrumbs={[{ label: "Contact" }]}
        image="/images/service-office.jpg"
      />

      <section className="surface-mist section-py">
        <div className="container-fluid">
          <div className="contact-grid">
            <ContactInformation />
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
