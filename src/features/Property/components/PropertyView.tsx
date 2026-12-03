import PropertyDetailWrapper from "@/src/features/Property/components/PropertyDetailWrapper";
import { JsonLd } from "@/src/components/JsonLd";
import { propertyGraph } from "@/src/lib/structured-data";
import type { IdxProject } from "@/src/lib/server/idx-properties";

/** Server shell shared by every building route: structured data plus the interactive page. */
export function PropertyView({
  slug,
  project,
  hasAccess,
  expiresAt,
}: {
  slug: string;
  project: IdxProject;
  hasAccess: boolean;
  expiresAt?: number | null;
}) {
  return (
    <>
      <JsonLd data={propertyGraph(project)} />
      <PropertyDetailWrapper
        slug={slug}
        name={project.name}
        hasAccess={hasAccess}
        expiresAt={expiresAt}
        initialProject={project}
      />
    </>
  );
}
