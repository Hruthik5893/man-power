import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/seo/Breadcrumbs";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/internal.css";

interface PageHeroProps {
  title: string;
  highlight?: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  title,
  highlight,
  description,
  breadcrumbs,
  image = "/images/hero-industrial.jpg",
  imageAlt = "KBM Manpower Supply industrial operations",
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <Image
        src={assetPath(image)}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="page-hero-bg"
      />
      <div className="page-hero-scrim" />
      <div className="page-hero-inner">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="page-hero-title">
          {title} {highlight ? <em>{highlight}</em> : null}
        </h1>
        <p className="page-hero-desc">{description}</p>
      </div>
    </section>
  );
}
