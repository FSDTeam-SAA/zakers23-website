import { notFound } from "next/navigation";
import { PropertyRoute } from "@/src/features/Property/server/PropertyRoute";
import { propertyMetadata } from "@/src/features/Property/server/property-metadata";
import { getIdxPropertyBySlug } from "@/src/lib/server/idx-properties";

const slug = "619-brickell-nobu-residences";

export async function generateMetadata() {
  const project = await getIdxPropertyBySlug(slug);
  if (!project) notFound();
  return propertyMetadata(project);
}

export default async function Brickell619Page() {
  const project = await getIdxPropertyBySlug(slug);
  if (!project) notFound();
  return <PropertyRoute project={project} />;
}
