import type { ServiceItem } from "@/types";
import { ServiceCard } from "@/components/services/ServiceCard";
import "@/styles/pages.css";

interface ServiceGridProps {
  services: ServiceItem[];
}

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <div className="services-dir-grid">
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}
