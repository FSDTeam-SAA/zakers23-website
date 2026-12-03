import { notFound, permanentRedirect } from "next/navigation";
import { propertyPath } from "@/src/lib/property-path";
import { getIdxPropertyBySlug } from "@/src/lib/server/idx-properties";

/**
 * Runs before the loading skeleton starts streaming, so unknown URLs can still send a
 * real 404 status and old URLs a real permanent redirect.
 */
export default async function PropertyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getIdxPropertyBySlug(slug);
  if (!project) notFound();
  if (project.slug !== slug) permanentRedirect(propertyPath(project.slug));
  return children;
}
