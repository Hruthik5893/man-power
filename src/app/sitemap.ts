import type { MetadataRoute } from "next";
import { COMPANY } from "@/config/company";
import { ALL_SERVICES } from "@/config/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "",
    "/about",
    "/vision",
    "/mission",
    "/values",
    "/services",
    "/clients",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${COMPANY.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" || path === "/contact" ? 0.9 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = ALL_SERVICES.map((service) => ({
    url: `${COMPANY.siteUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticEntries, ...serviceEntries];
}
