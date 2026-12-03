import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { PropertyView } from "@/src/features/Property/components/PropertyView";
import { getIdxPropertyBySlug } from "@/src/lib/server/idx-properties";
import { readInquiryAccess, INQUIRY_ACCESS_COOKIE } from "@/src/lib/server/inquiry-access";

export default async function AtmaPage() {
  const project = await getIdxPropertyBySlug("atma-miami-by-aman");
  if (!project) notFound();
  const cookieStore = await cookies();
  const access = readInquiryAccess(cookieStore.get(INQUIRY_ACCESS_COOKIE)?.value);
  return <PropertyView slug="atma-miami-by-aman" project={project} hasAccess={Boolean(access)} expiresAt={access?.expiresAt} />;
}
