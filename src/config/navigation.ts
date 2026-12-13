import type { NavLinkItem } from "@/types";

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Home 2", href: "/home-2" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/#industries" },
  { label: "Clients", href: "/clients" },
  // { label: "Contact", href: "/contact" },
];

export const ABOUT_SUB_LINKS: NavLinkItem[] = [
  { label: "About KBM", href: "/about" },
  { label: "Vision", href: "/vision" },
  { label: "Mission", href: "/mission" },
  { label: "Core Values", href: "/values" },
];

export const LEGAL_LINKS: NavLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
