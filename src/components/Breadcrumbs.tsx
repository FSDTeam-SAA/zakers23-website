import Link from "next/link";
import type { Crumb } from "@/src/lib/seo";

/** The visible trail. It must list the same items as the page's BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[12px] tracking-[0.08em] text-[#7c8498] ${className}`}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {items.map((item, index) => (
          <li key={`${item.name}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">·</span>}
            {item.path ? (
              <Link href={item.path} className="hover:text-[#B38E36] transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-[#1c1f26]">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
