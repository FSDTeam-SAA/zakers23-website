import Link from "next/link";
import { breadcrumbItems } from "@/src/lib/structured-data";

/** Visible trail that matches the BreadcrumbList structured data. */
export function Breadcrumbs({ name, neighborhood }: { name: string; neighborhood: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-[12px] tracking-[0.08em] text-[#6e7485]">
      <ol className="m-0 flex flex-wrap items-center gap-2 p-0">
        {breadcrumbItems({ name, neighborhood }).map((item, index) => (
          <li key={item.name} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">&middot;</span>}
            {item.path ? (
              <Link href={item.path} className="hover:text-[#8d6731] hover:underline">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-[#1c1f26]">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
