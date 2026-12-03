import type { Metadata } from "next";
import { buildingGuides } from "@/src/data/building-guides";
import { propertyPath } from "@/src/lib/property-path";
import { pageDescription, pageTitle } from "@/src/lib/seo";
import { SITE_NAME } from "@/src/lib/site-config";
import type { IdxProject } from "@/src/lib/server/idx-properties";

export function propertyMetadata(project: IdxProject): Metadata {
  const isResale = Boolean(project.isResale || project.propertyType === "resale");
  const guide = buildingGuides[project.slug];

  const title = pageTitle(
    guide?.metaTitle ||
      (isResale ? `${project.name} | Price & Photos` : `${project.name} | Pricing & Floor Plans`),
  );
  const description = pageDescription(
    guide?.metaDescription ||
      project.seo?.description ||
      (isResale
        ? `Pricing, photos and waterfront details for ${project.name} in ${project.neighborhood}.`
        : project.description ||
          `Pricing, floor plans and availability for ${project.name} in ${project.neighborhood}.`),
  );
  const url = propertyPath(project.slug);
  const image = project.img || project.imgs?.[0] || "/images/anantara/aerial-helipad-day.webp";

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, alt: project.name }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
