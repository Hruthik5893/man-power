import type { Metadata } from "next";
import { Poppins, Noto_Sans_Telugu } from "next/font/google";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { GlobalTextReveal } from "@/components/animations/GlobalTextReveal";
import { SplashScreen } from "@/components/layout/SplashScreen";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { COMPANY } from "@/config/company";
import "./globals.css";
import "@/styles/header.css";
import "@/styles/footer.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-telugu",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: "KBM Manpower Supply | Manpower & Facility Management Hyderabad",
    template: "%s",
  },
  description:
    "KBM Manpower Supply (Est. 2018) delivers reliable industrial manpower, facility management, housekeeping, security, electrical, plumbing, and support services in Hyderabad and Telangana.",
  keywords: [
    "manpower supply in Hyderabad",
    "manpower services in Hyderabad",
    "industrial manpower supplier Hyderabad",
    "facility management Hyderabad",
    "housekeeping services Hyderabad",
    "skilled manpower Hyderabad",
    "unskilled manpower Hyderabad",
  ],
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: COMPANY.siteUrl,
  foundingDate: COMPANY.foundedYear,
  email: COMPANY.email,
  telephone: COMPANY.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "H. No. 1-14, Ravirala, Maheshwaram",
    addressLocality: "Rangareddy",
    addressRegion: "Telangana",
    postalCode: COMPANY.postalCode,
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${notoTelugu.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={organizationSchema} />
        <SmoothScrollProvider>
          <SplashScreen />
          <GlobalTextReveal />
          <Header />
          <main id="main-content" className="site-main">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
