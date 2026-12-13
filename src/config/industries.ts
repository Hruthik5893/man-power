import type { IndustryItem } from "@/types";

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Production helpers, line support crews, skilled maintenance technicians, and floor housekeeping structured around shift schedules.",
    image: "/images/service-industrial.jpg",
    imageAlt: "Industrial technicians working on a manufacturing floor",
  },
  {
    id: "industrial-facilities",
    title: "Industrial Facilities",
    description:
      "Organized manpower supporting heavy utilities, boiler erection assistance, material movement, and disciplined plant upkeep.",
    image: "/images/service-boiler.jpg",
    imageAlt: "Heavy industrial boiler vessel and crane setup at twilight",
  },
  {
    id: "corporate-offices",
    title: "Corporate Offices",
    description:
      "Housekeeping staff, pantry attendants, office boys, data entry operators, electricians, and plumbers for commercial workspaces.",
    image: "/images/service-office.jpg",
    imageAlt: "Corporate office support and pantry hospitality team",
  },
  {
    id: "hospitality",
    title: "Hospitality",
    description:
      "Detail-oriented housekeeping, deep cleaning, sanitation, and routine technical personnel for hotels and guest properties.",
    image: "/images/service-housekeeping.jpg",
    imageAlt: "Housekeeping specialist cleaning a modern marble corridor",
  },
  {
    id: "residential",
    title: "Residential Facilities",
    description:
      "Caretakers, cleaning teams, groundskeepers, security guards, and repair technicians serving residential layouts and societies.",
    image: "/images/service-gardening.jpg",
    imageAlt: "Manicured landscaped campus grounds at dusk",
  },
  {
    id: "educational",
    title: "Educational Institutions",
    description:
      "Campus sanitation, gardening, manned guarding, and everyday maintenance crews supporting schools and colleges.",
    image: "/images/service-facility.jpg",
    imageAlt: "Modern institutional building atrium managed by facility teams",
  },
  {
    id: "commercial",
    title: "Commercial Environments",
    description:
      "Loading and unloading crews, warehouse helpers, security guarding, and upkeep teams for depots and commercial hubs.",
    image: "/images/service-logistics.jpg",
    imageAlt: "Warehouse logistics personnel handling industrial pallets",
  },
];
