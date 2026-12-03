import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { readInquiryAccess, INQUIRY_ACCESS_COOKIE } from "@/src/lib/server/inquiry-access";
import { PropertyView } from "@/src/features/Property/components/PropertyView";
import { getIdxPropertyBySlug } from "@/src/lib/server/idx-properties";
import { propertyPath } from "@/src/lib/property-path";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

/** The building's own summary, cut at a word boundary so search results show it whole. */
function metaDescription(text: string | undefined, fallback: string) {
  const clean = (text || "").replace(/<[^>]+>/g, " ").replace(/s+/g, " ").trim();
  if (clean.length < 70) return fallback;
  if (clean.length <= 155) return clean;
  return `${clean.slice(0, 154).replace(/s+S*$/, "")}…`;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getIdxPropertyBySlug(slug);
  if (!project) notFound();
  const isResale = Boolean(project.isResale || project.propertyType === "resale");
  const title = isResale
    ? `${project.name} | Pricing, Photos & Waterfront Details`
    : `${project.name} | Pricing, Floor Plans & Availability`;
  const description = isResale
    ? `Explore pricing, photos, waterfront specifications, and details for ${project.name} in ${project.neighborhood}.`
    : metaDescription(
        project.description,
        `Explore pricing, floor plans, and availability for ${project.name} in ${project.neighborhood}.`,
      );
  const shareImage = project.img || project.imgs?.[0] || "/images/anantara/anantara-miami-resort-residences-aerial.webp";

  return {
    title,
    description,
    alternates: {
      canonical: propertyPath(slug),
    },
    openGraph: {
      title,
      description,
      url: propertyPath(slug),
      siteName: "The Miami Condo Source",
      images: [
        {
          url: shareImage,
          alt: project.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = await getIdxPropertyBySlug(slug);
  if (!project) notFound();

  const cookieStore = await cookies();
  const access = readInquiryAccess(cookieStore.get(INQUIRY_ACCESS_COOKIE)?.value);

  return <PropertyView slug={slug} project={project} hasAccess={Boolean(access)} expiresAt={access?.expiresAt} />;
}
