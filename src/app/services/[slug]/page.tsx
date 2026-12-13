import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { ALL_SERVICES, getServiceBySlug } from "@/config/services";
import { createPageMetadata } from "@/lib/seo/metadata";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({
      title: "Service Not Found | KBM Manpower Supply",
      description: "Service page not found.",
      path: `/services/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${service.title} | KBM Manpower Supply`,
    description: `${service.title} — page coming soon.`,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ComingSoon title={service.title} />;
}
