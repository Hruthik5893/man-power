import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/pages.css";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={`/services/${service.slug}`} className="svc-card">
      <div className="svc-card-img">
        <Image
          src={assetPath(service.image)}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
        />
      </div>
      <div className="svc-card-body">
        <h2 className="svc-card-title">{service.title}</h2>
        <p className="svc-card-desc">{service.summary}</p>
        <span className="svc-card-foot">
          <span>Explore service</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
