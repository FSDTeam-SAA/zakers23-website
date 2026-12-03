"use client";

import { useEffect, useState } from "react";
import { useInquiry } from "@/src/features/inquiry/components/inquiry-provider";

const BUTTON_CLASS =
  "inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#B38E36] text-[#B38E36] hover:bg-[#B38E36] hover:text-white transition-colors text-[12px] uppercase tracking-[0.2em] font-semibold self-start sm:self-auto rounded-[2px] cursor-pointer";

/**
 * Floor-plan button. The PDF address is never sent to the browser: visitors with
 * inquiry access are redirected to it by /api/floor-plan, others see the form first.
 */
export function FloorPlanDownload({
  slug,
  projectName,
  hasPdf,
  hasAccess,
}: {
  slug: string;
  projectName: string;
  hasPdf: boolean;
  hasAccess: boolean;
}) {
  const { openInquiry, isSubmitted } = useInquiry();
  const [canDownload, setCanDownload] = useState(hasAccess);
  const href = `/api/floor-plan?slug=${encodeURIComponent(slug)}`;

  // After the form is submitted the server sets the access cookie; confirm it before showing the link.
  useEffect(() => {
    if (!hasPdf || canDownload || !isSubmitted) return;
    const controller = new AbortController();
    fetch(`${href}&check=1`, { signal: controller.signal, cache: "no-store" })
      .then((response) => {
        if (response.ok) setCanDownload(true);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [hasPdf, canDownload, isSubmitted, href]);

  if (hasPdf && canDownload) {
    return (
      <a href={href} target="_blank" rel="nofollow noopener" className={BUTTON_CLASS}>
        <span>📄 Download Complete Floor Plans (PDF)</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      className={BUTTON_CLASS}
      onClick={() =>
        openInquiry({
          context: `${projectName} floor plans`,
          projectName,
          buttonClicked: "Floor Plan Download",
          requireForDetails: true,
        })
      }
    >
      <span>📄 {hasPdf ? "Get the Floor Plans (PDF)" : "Request Floor Plans"}</span>
    </button>
  );
}
