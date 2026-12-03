import { cookies } from "next/headers";
import { JsonLd } from "@/src/components/JsonLd";
import PropertyDetailWrapper from "@/src/features/Property/components/PropertyDetailWrapper";
import { buildingGuides } from "@/src/data/building-guides";
import { getNeighborhoodSlug } from "@/src/data/neighborhoods";
import { toPublicProject } from "@/src/lib/public-project";
import { propertyCrumbs, propertyJsonLd } from "@/src/lib/seo";
import { getPreconstructionProjects, type IdxProject } from "@/src/lib/server/idx-properties";
import { INQUIRY_ACCESS_COOKIE, readInquiryAccess } from "@/src/lib/server/inquiry-access";

/** Up to four other buildings, same neighborhood first, so the links are in the server HTML. */
function relatedTo(project: IdxProject) {
  const hood = getNeighborhoodSlug(project.neighborhood);
  const others = getPreconstructionProjects().filter((p) => p.slug !== project.slug);
  const nearby = others.filter((p) => getNeighborhoodSlug(p.neighborhood) === hood);
  const rest = others.filter((p) => !nearby.includes(p));
  return [...nearby, ...rest].slice(0, 4).map((p) => toPublicProject({
    id: p.id,
    slug: p.slug,
    name: p.name,
    neighborhood: p.neighborhood,
    stage: p.stage,
    img: p.img,
    priceFrom: p.priceFrom,
    units: p.units,
    stories: p.stories,
    badge: p.badge,
  }));
}

/** Shared server rendering for /property/<slug> and the dedicated building URLs. */
export async function PropertyRoute({ project }: { project: IdxProject }) {
  const cookieStore = await cookies();
  const access = readInquiryAccess(cookieStore.get(INQUIRY_ACCESS_COOKIE)?.value);

  return (
    <>
      <JsonLd data={propertyJsonLd(project)} />
      <PropertyDetailWrapper
        slug={project.slug}
        name={project.name}
        hasAccess={Boolean(access)}
        expiresAt={access?.expiresAt}
        initialProject={toPublicProject(project)}
        breadcrumbs={propertyCrumbs(project)}
        guide={buildingGuides[project.slug]}
        related={relatedTo(project)}
      />
    </>
  );
}
