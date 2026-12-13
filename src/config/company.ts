import type { ClientItem, CoreValueItem, IndustryItem } from "@/types";

export const COMPANY = {
  name: "KBM Manpower Supply",
  shortName: "KBM",
  tagline: "Reliable Manpower. Stronger Industries.",
  foundedYear: "2018",
  locationShort: "Ravirala, Maheshwaram, Rangareddy, Telangana",
  address:
    "H. No. 1-14, Ravirala, Maheshwaram, Rangareddy - 501501, Telangana, India",
  city: "Hyderabad",
  state: "Telangana",
  postalCode: "501501",
  country: "India",
  phones: ["+91-9640750684", "+91-9885945829"],
  phoneHref: "tel:+919640750684",
  email: "nomulathirupathiah@gmail.com",
  emailHref: "mailto:nomulathirupathiah@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://kbmmanpowersupply.com",
  motto: "To provide dependable, well-organized manpower and facility services across industries, corporate offices, and commercial establishments.",
  vision:
    "To be regarded as a trusted facility and manpower partner responsive to the specific needs of our clients, providing disciplined personnel and supporting sustainable workplace standards.",
  mission:
    "To develop reliable, well-organized and practical facility solutions that add genuine value to our clients' daily operations and foster long-term business partnerships.",
  statutory: [
    { label: "Registration No.", value: "AL000RRDSE8431/28/085" },
    { label: "GSTIN", value: "36AILPNO276G1Z5" },
    { label: "PAN", value: "AILPNO276G" },
    { label: "ESI No.", value: "52000487750001099" },
    { label: "EPF No.", value: "APHYD13241197" },
    { label: "TDS Code", value: "194C" },
  ],
} as const;

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "service-excellence",
    title: "Service Excellence",
    description:
      "We strive to deliver organized, responsive manpower and facility services aligned with each client's operational standards.",
    iconName: "Award",
  },
  {
    id: "high-integrity",
    title: "High Integrity",
    description:
      "Transparent business dealings and principled practices guide every client relationship and workforce deployment.",
    iconName: "Shield",
  },
  {
    id: "full-accountability",
    title: "Full Accountability",
    description:
      "We take ownership of staffing coordination, supervision, and day-to-day service continuity across every assigned site.",
    iconName: "CheckCircle2",
  },
  {
    id: "reliable-delivery",
    title: "Reliable Service Delivery",
    description:
      "Timely deployment, adaptable staffing plans, and consistent execution keep industrial and commercial facilities running smoothly.",
    iconName: "Clock",
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Production helpers, skilled technicians, loading crews, and housekeeping support tailored for manufacturing floors.",
    image: "/images/service-industrial.jpg",
    imageAlt: "Industrial workers inside a modern manufacturing plant",
  },
  {
    id: "industrial-facilities",
    title: "Industrial Facilities",
    description:
      "Structured workforce deployment covering maintenance utilities, boiler erection support, and plant sanitation.",
    image: "/images/service-boiler.jpg",
    imageAlt: "Heavy industrial facility and boiler steel erection site",
  },
  {
    id: "corporate-offices",
    title: "Corporate Offices",
    description:
      "Professional housekeeping, pantry staff, office support personnel, electricians, and plumbers for commercial offices.",
    image: "/images/service-office.jpg",
    imageAlt: "Corporate office support staff in a modern executive lobby",
  },
  {
    id: "hotels",
    title: "Hotels & Hospitality",
    description:
      "Organized housekeeping, deep cleaning, sanitation, and facility maintenance crews for hospitality spaces.",
    image: "/images/service-housekeeping.jpg",
    imageAlt: "Housekeeping specialist cleaning a modern marble corridor",
  },
  {
    id: "residential",
    title: "Residential Facilities",
    description:
      "Caretakers, cleaning teams, gardening support, security guards, and technical repair personnel for residential premises.",
    image: "/images/service-gardening.jpg",
    imageAlt: "Well-maintained landscaped grounds at twilight",
  },
  {
    id: "educational",
    title: "Educational Institutions",
    description:
      "Campus sanitation, grounds maintenance, security staffing, and day-to-day facility support for schools and colleges.",
    image: "/images/service-facility.jpg",
    imageAlt: "Modern institutional building atrium managed by facility teams",
  },
  {
    id: "commercial",
    title: "Commercial Establishments",
    description:
      "End-to-end manpower and maintenance assistance for warehouses, retail hubs, and business complexes.",
    image: "/images/service-logistics.jpg",
    imageAlt: "Commercial logistics hub with warehouse support staff",
  },
];

export const CLIENTS: ClientItem[] = [
  { id: "hasita-aromatics", name: "Hasita Aromatics Pvt. Ltd." },
  {
    id: "srinath-rotopack",
    name: "Srinath Rotopack Ltd.",
    displayNote: "Listed as Shrinath Rotopack Private Limited on client logo",
  },
  { id: "katoon-srinath", name: "Katoon Srinath Pvt. Ltd." },
  { id: "sri-balaji-oil", name: "Sri Balaji Oil Products" },
];
