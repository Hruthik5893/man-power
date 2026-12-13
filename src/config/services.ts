import type { ServiceItem } from "@/types";
import { CORE_SERVICES } from "./services-core";
import { SPECIALIZED_SERVICES } from "./services-specialized";

export const ALL_SERVICES: ServiceItem[] = [
  ...CORE_SERVICES,
  ...SPECIALIZED_SERVICES,
];

export const FEATURED_SERVICES: ServiceItem[] = ALL_SERVICES.filter(
  (service) => service.featured
);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(slug: string, limit = 3): ServiceItem[] {
  const current = getServiceBySlug(slug);
  if (!current) return ALL_SERVICES.slice(0, limit);
  const sameCategory = ALL_SERVICES.filter(
    (s) => s.slug !== slug && s.category === current.category
  );
  const others = ALL_SERVICES.filter(
    (s) => s.slug !== slug && s.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
