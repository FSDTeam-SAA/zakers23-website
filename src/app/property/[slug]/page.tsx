import { notFound, permanentRedirect } from "next/navigation";
import { PropertyRoute } from "@/src/features/Property/server/PropertyRoute";
import { propertyMetadata } from "@/src/features/Property/server/property-metadata";
import { propertyPath } from "@/src/lib/property-path";
import { getIdxPropertyBySlug } from "@/src/lib/server/idx-properties";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getIdxPropertyBySlug(slug);
  // Unknown slugs return a real 404 instead of showing some other property.
  if (!project) notFound();
  return propertyMetadata(project);
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = await getIdxPropertyBySlug(slug);
  if (!project) notFound();
  // Old or MLS-ID-only URLs move to the one canonical address.
  if (project.slug !== slug) permanentRedirect(propertyPath(project.slug));

  return <PropertyRoute project={project} />;
}
