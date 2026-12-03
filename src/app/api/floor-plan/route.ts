import { NextResponse, type NextRequest } from "next/server";
import { INQUIRY_ACCESS_COOKIE, readInquiryAccess } from "@/src/lib/server/inquiry-access";
import { getIdxPropertyBySlug } from "@/src/lib/server/idx-properties";
import { propertyPath } from "@/src/lib/property-path";

export const dynamic = "force-dynamic";

/** Releases a floor-plan PDF only to visitors who have submitted an inquiry. */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") ?? "";
  const checkOnly = request.nextUrl.searchParams.get("check") === "1";
  const noStore = { "Cache-Control": "private, no-store" };

  const project = slug ? await getIdxPropertyBySlug(slug) : null;
  if (!project || project.slug !== slug || !project.floorPlanPdf) {
    return NextResponse.json({ error: "Floor plan not found." }, { status: 404, headers: noStore });
  }

  const access = readInquiryAccess(request.cookies.get(INQUIRY_ACCESS_COOKIE)?.value);
  if (!access) {
    if (checkOnly) {
      return NextResponse.json({ error: "Please submit an inquiry first." }, { status: 401, headers: noStore });
    }
    // A relative Location keeps the visitor on the public host when running behind a proxy.
    return new NextResponse(null, { status: 303, headers: { ...noStore, Location: `${propertyPath(slug)}#floor-plans` } });
  }

  if (checkOnly) return NextResponse.json({ access: true }, { headers: noStore });
  return new NextResponse(null, { status: 302, headers: { ...noStore, Location: project.floorPlanPdf } });
}
