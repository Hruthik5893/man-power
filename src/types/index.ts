export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Facility" | "Manpower" | "Technical" | "Industrial";
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName:
    | "Building2"
    | "Sparkles"
    | "Factory"
    | "Wrench"
    | "Users"
    | "ShieldCheck"
    | "Droplets"
    | "Zap"
    | "Hammer"
    | "Trees"
    | "Truck"
    | "Coffee"
    | "Flame";
  highlights: string[];
  sectors: string[];
  seoTitle: string;
  seoDescription: string;
  featured?: boolean;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ClientItem {
  id: string;
  name: string;
  displayNote?: string;
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconName: "Award" | "Shield" | "CheckCircle2" | "Clock";
}

export interface NavLinkItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}
