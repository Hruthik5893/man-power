import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/HeroSection";
import { ExpandingAboutSection } from "@/components/sections/ExpandingAboutSection";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { ServicesHorizontalSection } from "@/components/services/ServicesHorizontalSection";
import { IndustriesSection } from "@/components/industries/IndustriesSection";
import { WorkforceCalculator } from "@/components/calculator/WorkforceCalculator";
import { WhyKbmSection } from "@/components/sections/WhyKbmSection";
import { VisionMissionBand } from "@/components/sections/VisionMissionBand";
import { ClientsMarqueeSection } from "@/components/sections/ClientsMarqueeSection";
import { ContactCtaBand } from "@/components/sections/ContactCtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = createPageMetadata({
  title: "KBM Manpower Supply | Manpower & Facility Management Hyderabad",
  description:
    "KBM Manpower Supply (Est. 2018) delivers reliable manpower outsourcing, industrial workforce, housekeeping, facility management, and technical staffing across Hyderabad and Telangana.",
  path: "/",
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  url: COMPANY.siteUrl,
  telephone: COMPANY.phones[0],
  email: COMPANY.email,
  foundingDate: COMPANY.foundedYear,
  image: `${COMPANY.siteUrl}/images/hero-industrial.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "H. No. 1-14, Ravirala, Maheshwaram",
    addressLocality: "Rangareddy",
    addressRegion: "Telangana",
    postalCode: COMPANY.postalCode,
    addressCountry: "IN",
  },
  areaServed: "Hyderabad, Telangana, India",
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <HeroSection />
      <ExpandingAboutSection />
      <CompanyIntroSection />
      <ServicesHorizontalSection />
      <IndustriesSection />
      <WorkforceCalculator />
      <WhyKbmSection />
      <VisionMissionBand />
      <ClientsMarqueeSection />
      <ContactCtaBand />
    </>
  );
}
