"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import mapboxgl from "mapbox-gl";
import { SiteFooter } from "@/src/features/Home/components/site-footer";
import FindMyProjectModal from "@/src/features/FindMyProject/components/FindMyProjectModal";
import { Ht } from "@/src/data/neighborhoods";
import { submitInquiry } from "@/src/lib/inquiry";
import { useInquiry } from "@/src/features/inquiry/components/inquiry-provider";
import { toast } from "sonner";
import { HoneypotField } from "@/src/components/HoneypotField";
import { TurnstileWidget } from "@/src/components/TurnstileWidget";
import MobileNavMenu from "@/src/components/MobileNavMenu";
import { Navbar } from "@/src/components/Navbar";
import PropertyDetailSkeleton from "./PropertyDetailSkeleton";
import ResalePropertyDetailPage from "./ResalePropertyDetailPage";
import { Breadcrumbs } from "@/src/components/Breadcrumbs";
import { BuildingGuideSections, PropertyFaq } from "./BuildingGuideSections";
import { FloorPlanDownload } from "./FloorPlanDownload";
import { propertyPath } from "@/src/lib/property-path";
import type { BuildingGuide } from "@/src/data/building-guides";
import type { Crumb } from "@/src/lib/seo";
import { handleImageError, FALLBACK_IMAGE_URL, LUXURY_FALLBACK_IMAGE_URL, getSafeImageUrl } from "@/src/lib/image-utils";

interface MapProject {
  id: number;
  slug: string;
  name: string;
  neighborhood: string;
  stage: string;
  lat: number;
  lng: number;
  minPrice: number | null;
  maxPrice: number | null;
  minBed: number | null;
  maxBed: number | null;
  priceFrom: string;
  completion: string;
  units: string | number | null;
  stories?: number | null;
  height?: number | null;
  pricePerSqft: number | null;
  minSqft?: number | null;
  maxSqft?: number | null;
  mlsId?: string;
  comingSoon?: boolean;
  badge?: string;
  img: string;
  imgs?: string[];
  baths?: number | null;
  sqft?: number | null;
  description?: string;
  fullDetailsURL?: string;
  wellnessScore?: number | null;
  statusRemark?: string;
  developer?: string;
  architect?: string;
  interiorDesigner?: string;
  landscapeArchitect?: string;
  salesTeam?: string;
  depositStructure?: any;
  floorPlans?: any[];
  amenities?: any[];
  amenitiesDescription?: string;
  featureVideo?: any;
  featureVideoPlacement?: string;
  videoTourId?: string;
  hasFloorPlanPdf?: boolean;
  faq?: Array<{ question: string; answer: string }>;
  residenceContent?: string;
  factSheetURL?: string;
  keyMetrics?: any[];
  tagline?: string;
  editorialLine?: string;
  hoa?: string | null;
  address?: string;
  listingOffice?: string;
  listingAgent?: string;
  isResale?: boolean;
  propertyType?: string;
  yearBuilt?: number | string;
  lotSize?: string;
  acres?: number | null;
  daysOnMarket?: number;
  waterfrontDetails?: string;
  dockDetails?: string | null;
}

const STAGES: Record<string, { label: string; dot: string; index: number }> = {
  preconstruction: { label: "Pre-Construction", dot: "#f59e0b", index: 0 },
  under_construction: { label: "Under Construction", dot: "#0284c7", index: 1 },
  topped_off: { label: "Topped Off", dot: "#6366f1", index: 2 },
  move_in_ready: { label: "Completed", dot: "#10b981", index: 3 },
};

const STAGE_STEPS = [
  { key: "preconstruction", label: "Planning" },
  { key: "under_construction", label: "Construction" },
  { key: "topped_off", label: "Completing" },
  { key: "move_in_ready", label: "Delivered" }
];

const fallbackImages = [
  LUXURY_FALLBACK_IMAGE_URL,
];

function getImageUrl(path: string | null | undefined, _index: number = 0): string {
  if (!path) {
    return LUXURY_FALLBACK_IMAGE_URL;
  }
  return getSafeImageUrl(path, LUXURY_FALLBACK_IMAGE_URL);
}

function getSafeImage(
  imgs: string[] | undefined,
  primaryImg: string,
  index: number,
  isWaldorf: boolean = false
): string {
  const pool = (imgs && imgs.length > 0 ? imgs : [primaryImg])
    .filter((url): url is string => typeof url === "string" && url.trim().length > 0)
    .filter((url) => isWaldorf || !url.toLowerCase().includes("waldorf"));
  if (pool.length > 0) {
    return getImageUrl(pool[Math.abs(index) % pool.length], index);
  }
  return LUXURY_FALLBACK_IMAGE_URL;
}

function getGalleryAlt(project: MapProject, imageUrl: string, index: number): string {
  const fileName = imageUrl.split("/").pop()?.replace(/\.[a-z0-9]+(?:\?.*)?$/i, "") || "";
  const description = fileName
    .replace(/[-_]+/g, " ")
    .replace(/\bhero\b/gi, "tower exterior")
    .replace(/\bhero2\b/gi, "tower exterior")
    .replace(/\bimg\d*\b/gi, "residence view")
    .trim();
  return description
    ? `${project.name} — ${description}`
    : `${project.name} — property view ${index + 1}`;
}

function formatPriceStr(price: string | number | null | undefined): string {
  if (price === null || price === undefined) return "—";
  const str = String(price).trim();
  if (!str) return "—";
  if (str.startsWith("$")) return str;
  const num = parseFloat(str);
  if (!isNaN(num)) {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2).replace(/\.00$/, "")}M+`;
    if (num >= 1000) return `$${(num / 1000).toFixed(0)}K+`;
    return `$${num}`;
  }
  return str;
}

function formatPlanBedsBaths(plan: any): React.ReactNode {
  const rawBed = plan.beds;
  const rawBath = plan.baths;
  const hasBed = rawBed !== null && rawBed !== undefined && rawBed !== "" && rawBed !== "—";
  const hasBath = rawBath !== null && rawBath !== undefined && rawBath !== "" && rawBath !== "—";

  if (!hasBed && !hasBath) {
    return <span className="text-[#8f96ab] italic">Inquire</span>;
  }

  const bedLabel = hasBed
    ? `${rawBed} ${typeof rawBed === "number" && rawBed === 1 ? "Bed" : "Beds"}`
    : null;
  const bathLabel = hasBath
    ? `${rawBath} ${typeof rawBath === "number" && rawBath === 1 ? "Bath" : "Baths"}`
    : null;

  return [bedLabel, bathLabel].filter(Boolean).join(" · ");
}

export default function PropertyDetailPage({
  slug,
  initialProject,
  breadcrumbs,
  guide,
  related,
  hasAccess = false,
}: {
  slug: string;
  initialProject?: MapProject;
  breadcrumbs?: Crumb[];
  guide?: BuildingGuide;
  related?: MapProject[];
  hasAccess?: boolean;
}) {
  const router = useRouter();
  const { openInquiry } = useInquiry();
  const [projects, setProjects] = useState<MapProject[]>(
    initialProject ? [initialProject, ...(related ?? [])] : []
  );
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [isMatcherOpen, setIsMatcherOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/idx/properties", { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data.projects && Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
      })
      .catch((error: unknown) => {
        if ((error as { name?: string })?.name !== "AbortError") {
          console.error(error);
        }
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const project = useMemo(() => {
    if (initialProject) {
      if (
        initialProject.slug === slug ||
        initialProject.slug.endsWith(slug) ||
        slug.endsWith(initialProject.slug)
      ) {
        return initialProject;
      }
    }

    const cleanSlug = slug.toLowerCase().trim();

    // 1. Exact slug match
    const found = projects.find((item) => item.slug.toLowerCase() === cleanSlug);
    if (found) return found;

    // 2. MLS ID suffix match
    const slugParts = cleanSlug.split("-");
    const possibleMls = slugParts[slugParts.length - 1]?.toUpperCase();
    if (possibleMls) {
      const byMls = projects.find((p) =>
        p.badge?.toUpperCase().includes(possibleMls) ||
        (p as any).mlsId?.toUpperCase() === possibleMls ||
        String(p.id).toUpperCase() === possibleMls
      );
      if (byMls) return byMls;
    }

    // 3. Name match
    const cleanName = cleanSlug.replace(/-/g, " ");
    const byName = projects.find((p) =>
      p.name.toLowerCase().includes(cleanName) ||
      cleanName.includes(p.name.toLowerCase())
    );
    if (byName) return byName;

    // 4. Initial project fallback
    if (initialProject) return initialProject;

    // 5. Guaranteed fallback: return first active project so user never gets broken screen
    if (projects.length > 0) return projects[0];

    return null;
  }, [projects, slug, initialProject]);

  // Form intake state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formBudget, setFormBudget] = useState("");
  const [formTimeline, setFormTimeline] = useState("");
  const [formPurchasePurpose, setFormPurchasePurpose] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formHoneypot, setFormHoneypot] = useState("");
  const [formTurnstileToken, setFormTurnstileToken] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  // Compare state
  const [isCompared, setIsCompared] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && project) {
      const stored = localStorage.getItem("zakers23-compare-projects");
      if (stored) {
        try {
          const list = JSON.parse(stored) as number[];
          setIsCompared(list.includes(project.id));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [project]);

  const handleToggleCompare = () => {
    if (!project || typeof window === "undefined") return;
    const stored = localStorage.getItem("zakers23-compare-projects");
    let list: number[] = [];
    if (stored) {
      try {
        list = JSON.parse(stored) as number[];
      } catch (e) {
        console.error(e);
      }
    }

    if (list.includes(project.id)) {
      list = list.filter((id) => id !== project.id);
      setIsCompared(false);
    } else {
      if (list.length >= 2) {
        list.shift(); // remove oldest
      }
      list.push(project.id);
      setIsCompared(true);
    }

    localStorage.setItem("zakers23-compare-projects", JSON.stringify(list));
    window.dispatchEvent(new Event("compare-changed"));
  };

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  const isWaldorf = useMemo(() => {
    if (!project) return false;
    return Boolean(
      (project.slug || "").includes("waldorf") ||
      (project.name || "").toLowerCase().includes("waldorf")
    );
  }, [project]);

  // ATMA's supplied lead rendering is a panoramic skyline composition.
  // Preserve it as one uninterrupted hero while retaining this shared detail template below.
  const usePanoramicHero = project?.slug === "atma-miami-by-aman";

  // Gallery images array: each listing shows strictly its own photos
  const galleryImgs = useMemo(() => {
    if (!project) return [];
    const pool = (project.imgs && project.imgs.length > 0 ? project.imgs : [project.img])
      .filter((img): img is string => typeof img === "string" && img.trim().length > 0)
      .filter((img) => isWaldorf || !img.toLowerCase().includes("waldorf"));
    const uniquePool = pool.filter(
      (image, index, images) =>
        images.findIndex((candidate) => candidate.split("?")[0].toLowerCase() === image.split("?")[0].toLowerCase()) === index
    );
    if (uniquePool.length > 0) return uniquePool;
    return [LUXURY_FALLBACK_IMAGE_URL];
  }, [project, isWaldorf]);

  const isPreconstruction = Boolean(project && !project.isResale && project.propertyType !== "resale");

  // Related projects list
  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const list = projects
      .filter((p) => p.slug !== project.slug)
      .filter((p) => p.neighborhood === project.neighborhood || p.neighborhood.includes(project.neighborhood));

    if (list.length >= 4) return list.slice(0, 4);

    const remaining = projects
      .filter((p) => p.slug !== project.slug && !list.some((item) => item.slug === p.slug));
    return [...list, ...remaining].slice(0, 4);
  }, [project, projects]);

  // Keyboard controls for Lightbox
  useEffect(() => {
    if (activeImgIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveImgIdx(null);
      } else if (e.key === "ArrowRight") {
        setActiveImgIdx((prev) => (prev !== null && galleryImgs.length > 0 ? (prev + 1) % galleryImgs.length : prev));
      } else if (e.key === "ArrowLeft") {
        setActiveImgIdx((prev) => (prev !== null && galleryImgs.length > 0 ? (prev - 1 + galleryImgs.length) % galleryImgs.length : prev));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImgIdx, galleryImgs]);

  // Map Setup Effect
  useEffect(() => {
    if (!mapContainerRef.current || !project) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
    if (!token) {
      mapContainerRef.current.innerHTML = `
        <div style="
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          background: #f6f4f0;
          color: #1c1f26;
          padding: 20px;
          text-align: center;
          font-family: var(--font-sans), sans-serif;
        ">
          <p style="font-family: var(--font-serif), serif; font-size: 18px; margin-bottom: 8px;">Map Preview</p>
          <p style="font-size: 11px; color: #8c8376; max-width: 320px; line-height: 1.5; letter-spacing: 0.05em; text-transform: uppercase;">
            Please add your Mapbox Access Token to <code>.env.local</code> to activate the interactive map.
          </p>
          <div style="margin-top: 16px; font-size: 10px; color: #c9a84c; font-weight: 500; letter-spacing: 0.1em;">
            [ NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN ]
          </div>
        </div>
      `;
      return;
    }

    mapboxgl.accessToken = token;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [project.lng, project.lat],
      zoom: 14.5,
      scrollZoom: false,
      attributionControl: true
    });

    mapRef.current = map;

    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "bottom-right");

    // Custom marker elements
    const markerEl = document.createElement("div");
    markerEl.style.width = "20px";
    markerEl.style.height = "20px";
    markerEl.style.background = "rgba(179, 142, 54, 0.4)";
    markerEl.style.border = "2px solid #B38E36";
    markerEl.style.borderRadius = "50%";
    markerEl.style.display = "flex";
    markerEl.style.alignItems = "center";
    markerEl.style.justifyContent = "center";

    const innerDot = document.createElement("div");
    innerDot.style.width = "8px";
    innerDot.style.height = "8px";
    innerDot.style.background = "#B38E36";
    innerDot.style.borderRadius = "50%";
    markerEl.appendChild(innerDot);

    const popup = new mapboxgl.Popup({ offset: 15, closeButton: false })
      .setHTML(`<div class="font-sans text-[12px] tracking-[0.05em] uppercase font-semibold text-[#1c1f26] p-1">${project.name}</div>`);

    const marker = new mapboxgl.Marker(markerEl)
      .setLngLat([project.lng, project.lat])
      .setPopup(popup)
      .addTo(map);

    // Auto open popup
    popup.addTo(map);

    const resizeTimer = setTimeout(() => {
      map.resize();
    }, 250);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
    };
  }, [project]);

  // Handle inquiry submit
  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    if (!formEmail.trim()) {
      setFormStatus("error");
      return;
    }
    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !formTurnstileToken) {
      setFormStatus("error");
      toast.error("Please complete the security verification before submitting.");
      return;
    }
    setFormStatus("sending");

    try {
      await submitInquiry({
        name: formName,
        email: formEmail,
        phone: formPhone,
        message: formMessage,
        website: formHoneypot,
        turnstileToken: formTurnstileToken,
        projectName: project.name,
        buttonClicked: "Submit Request",
        source: "Website",
        details: { Property: project.name, Budget: formBudget, Timeline: formTimeline, "Purchase purpose": formPurchasePurpose },
      });
      setFormStatus("done");
      toast.success(`Inquiry received for ${project.name}! Zachary will follow up with pricing & floor plans.`);
      setFormName("");
      setFormEmail("");
      setFormPhone("");
      setFormBudget("");
      setFormTimeline("");
      setFormPurchasePurpose("");
      setFormMessage("");
      setFormHoneypot("");
      setFormTurnstileToken("");
    } catch {
      setFormStatus("error");
      toast.error("Failed to submit inquiry. Please try again.");
    }
  };

  const stageConfig = project ? STAGES[project.stage] || { label: "Pre-Construction", dot: "#f59e0b", index: 0 } : { label: "Pre-Construction", dot: "#f59e0b", index: 0 };
  const currentStageIndex = stageConfig.index;

  // Real Property Address
  const projectAddress = useMemo(() => {
    if (!project) return "";
    return `${project.name}, ${project.neighborhood}, Miami, FL`;
  }, [project]);

  // Progress percentage logic based on real MLS stage
  const progressPercentage = useMemo(() => {
    if (!project) return 15;
    if (project.stage === "preconstruction") return 15;
    if (project.stage === "under_construction") return 50;
    if (project.stage === "topped_off") return 80;
    if (project.stage === "move_in_ready") return 100;
    return 100;
  }, [project]);

  // Authentic property description from BeachesMLS / Miami AOR
  const paragraphs = useMemo(() => {
    if (!project) return [];
    const rawDesc = (project as any).description;
    const realDesc = rawDesc
      ? String(rawDesc)
        .replace(/(["'“‘]?Winter White House["'”’]?\s+of)\s*,/gi, '“Winter White House” of President Richard Nixon,')
        .replace(/(["'“‘]?Winter White House["'”’]?\s+of)\s+(?!President|Richard)/gi, '“Winter White House” of President Richard Nixon, ')
      : "";
    if (realDesc && realDesc.length > 30) {
      const rawParas = realDesc.split(/\n\s*\n/).filter((p: string) => p.trim().length > 0);
      if (rawParas.length >= 2) return rawParas;

      const sentences = realDesc.split(/(?<=[.?!])\s+/);
      const half = Math.ceil(sentences.length / 2);
      const p1 = sentences.slice(0, half).join(" ");
      const p2 = sentences.slice(half).join(" ");
      return [p1, p2].filter(Boolean);
    }

    return [
      `Featuring spacious living areas in ${project.neighborhood}, this premier residence offers exceptional finishes, panoramic views, and refined architecture.`,
      `Offering an elite luxury lifestyle in South Florida, represented by Zachary Akers (ONE Sotheby's International Realty).`
    ];
  }, [project]);

  // Derived bedroom range (e.g. "1 to 5 bedrooms" or "3 bedrooms")
  const bedroomText = useMemo(() => {
    if (!project) return null;
    let min = project.minBed ?? null;
    let max = project.maxBed ?? null;

    if (min === null && project.floorPlans && project.floorPlans.length > 0) {
      const planBeds = project.floorPlans
        .map((p: any) => (typeof p.beds === "number" ? p.beds : parseInt(String(p.beds), 10)))
        .filter((n: number) => !isNaN(n) && n > 0);
      if (planBeds.length > 0) {
        min = Math.min(...planBeds);
        max = Math.max(...planBeds);
      }
    }

    if (min !== null && max !== null && min !== max) {
      return `${min} to ${max} bedrooms`;
    }
    if (min !== null) {
      return `${min} ${min === 1 ? "bedroom" : "bedrooms"}`;
    }
    if (max !== null) {
      return `Up to ${max} bedrooms`;
    }
    return null;
  }, [project?.minBed, project?.maxBed, project?.floorPlans]);

  // Derived bathroom range (e.g. "1.5 to 6.5 bathrooms" or "2 bathrooms")
  const bathroomText = useMemo(() => {
    if (!project) return null;
    if (project.baths) {
      return `${project.baths} ${project.baths === 1 ? "bath" : "bathrooms"}`;
    }
    if (project.floorPlans && project.floorPlans.length > 0) {
      const planBaths = project.floorPlans
        .map((p: any) => (typeof p.baths === "number" ? p.baths : parseFloat(String(p.baths))))
        .filter((n: number) => !isNaN(n) && n > 0);
      if (planBaths.length > 0) {
        const min = Math.min(...planBaths);
        const max = Math.max(...planBaths);
        if (min !== max) {
          return `${min} to ${max} bathrooms`;
        }
        return `${min} ${min === 1 ? "bathroom" : "bathrooms"}`;
      }
    }
    return null;
  }, [project?.baths, project?.floorPlans]);

  // Derived living area range (e.g. "1,160 to 5,526 SF" or "3,200 SF")
  const livingAreaText = useMemo(() => {
    if (!project) return null;
    const minSq = (project as any).minSqft ?? null;
    const maxSq = (project as any).maxSqft ?? null;
    if (minSq && maxSq && minSq !== maxSq) {
      return `${minSq.toLocaleString()} to ${maxSq.toLocaleString()} SF`;
    }
    if (project.sqft) {
      return `${project.sqft.toLocaleString()} SF`;
    }
    if (minSq) {
      return `From ${minSq.toLocaleString()} SF`;
    }
    if (project.floorPlans && project.floorPlans.length > 0) {
      const planSqfts: number[] = [];
      project.floorPlans.forEach((p: any) => {
        if (typeof p.sqft === "number") {
          planSqfts.push(p.sqft);
        } else if (typeof p.sqft === "string") {
          const numbers = p.sqft.replace(/,/g, "").match(/\d+/g);
          if (numbers) {
            numbers.forEach((n: string) => {
              const parsed = parseInt(n, 10);
              if (parsed >= 300 && parsed <= 50000) planSqfts.push(parsed);
            });
          }
        }
      });
      if (planSqfts.length > 0) {
        const min = Math.min(...planSqfts);
        const max = Math.max(...planSqfts);
        if (min !== max) {
          return `${min.toLocaleString()} to ${max.toLocaleString()} SF`;
        }
        return `${min.toLocaleString()} SF`;
      }
    }
    return null;
  }, [(project as any)?.minSqft, (project as any)?.maxSqft, project?.sqft, project?.floorPlans]);

  // Derived formatted stories / height (e.g. "68 stories", "75 stories")
  const storiesHeightText = useMemo(() => {
    if (!project) return "Luxury Tower";
    if (project.stories) {
      return `${project.stories} stories`;
    }
    const rawHeight = (project as any).height;
    if (typeof rawHeight === "number") {
      if (rawHeight <= 120) {
        return `${rawHeight} stories`;
      }
      return `${rawHeight} ft`;
    }
    if (typeof rawHeight === "string" && rawHeight.trim()) {
      if (/stories|story/i.test(rawHeight)) {
        const match = rawHeight.match(/\d+/);
        return match ? `${match[0]} stories` : rawHeight;
      }
      return rawHeight;
    }
    if (project.pricePerSqft) {
      return `$${project.pricePerSqft.toLocaleString()}/SF`;
    }
    return "Luxury Tower";
  }, [project?.stories, project?.height, project?.pricePerSqft]);

  if (!project) {
    return <PropertyDetailSkeleton />;
  }

  // If this project is a resale home, delegate to dedicated Resale template
  const isResale = Boolean(
    project.isResale ||
    project.propertyType === "resale" ||
    (project.mlsId && !project.depositStructure && !project.floorPlans && !project.developer)
  );

  if (isResale) {
    return <ResalePropertyDetailPage slug={slug} initialProject={project as any} />;
  }

  return (
    <main className="property-page bg-[#FAF8F3] min-h-screen text-[#1c1f26]">
      {/* Unified Navbar */}
      <Navbar variant="light" projectName={project?.name} />

      {/* Hero Container - Rounded Grid Collage */}
      <section className="max-w-[1140px] mx-auto px-6 pt-28 pb-8">
        <div className="relative overflow-hidden rounded-[8px] bg-[#FAF8F3]">
          <div className={`property-hero-collage grid grid-cols-1 ${usePanoramicHero ? "h-[340px] md:h-[640px]" : "md:grid-cols-[2.1fr_1fr] h-[340px] md:h-[450px]"} gap-[4px] bg-[#FAF8F3]`}>
            <div className="relative h-full w-full overflow-hidden cursor-pointer" onClick={() => setActiveImgIdx(0)}>
              <Image
                fill
                priority
                src={getSafeImage(project.imgs, project.img, 0, isWaldorf)}
                alt={getGalleryAlt(project, galleryImgs[0] || project.img, 0)}
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                onError={handleImageError}
              />

              {/* Status Badge */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full flex items-center gap-2 z-20">
                <span className="w-2 h-2 rounded-full bg-[#10b981] luxury-pulse-badge" />
                <span className="text-[12px] text-white font-mono tracking-[0.14em] uppercase font-semibold">
                  {project.statusRemark || `${stageConfig.label} · Built ${project.completion}`}
                </span>
              </div>

              {/* View All Photos trigger on mobile */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIdx(0);
                }}
                className="md:hidden absolute bottom-4 right-4 bg-black/85 hover:bg-black text-white text-[12px] font-mono tracking-[0.14em] uppercase min-h-[44px] px-4 py-2.5 rounded-full z-20 cursor-pointer transition-all flex items-center gap-2 shadow-xl border border-white/20"
              >
                <span>📷 View Photos ({galleryImgs.length})</span>
              </button>
            </div>

            <div className={`${usePanoramicHero ? "hidden" : "hidden md:grid"} grid-rows-2 gap-[4px] h-full relative`}>
              <div className="relative h-full w-full overflow-hidden cursor-pointer" onClick={() => setActiveImgIdx(1)}>
                <Image
                  fill
                  src={getSafeImage(project.imgs, project.img, 1, isWaldorf)}
                  alt={getGalleryAlt(project, galleryImgs[1] || project.img, 1)}
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                  onError={handleImageError}
                />
              </div>
              <div className="relative h-full w-full overflow-hidden cursor-pointer" onClick={() => setActiveImgIdx(2)}>
                <Image
                  fill
                  src={getSafeImage(project.imgs, project.img, 2, isWaldorf)}
                  alt={getGalleryAlt(project, galleryImgs[2] || project.img, 2)}
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                  onError={handleImageError}
                />
              </div>

              {/* Photo Count Indicator / View All Photos on desktop */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIdx(0);
                }}
                className="absolute bottom-4 right-4 bg-black/85 hover:bg-black text-white text-[12px] font-mono tracking-[0.14em] uppercase min-h-[44px] px-4 py-2.5 rounded-full z-20 cursor-pointer transition-all flex items-center gap-2 shadow-xl border border-white/20 hover:scale-105"
              >
                <span>📷 View All Photos ({galleryImgs.length})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main content metadata & Spec layout */}
      <section className="max-w-[1140px] mx-auto px-6 pb-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-4" />}

        {/* Back Button & Compare trigger */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <button
            onClick={() => router.back()}
            className="text-[#8f96ab] hover:text-[#1c1f26] text-[12px] tracking-[0.2em] uppercase transition-colors min-h-[44px] px-3 inline-flex items-center gap-1 font-medium"
          >
            &larr; Back
          </button>

          <button
            onClick={handleToggleCompare}
            className={`text-[12px] tracking-[0.25em] uppercase transition-all min-h-[44px] px-4 py-2.5 border inline-flex items-center justify-center gap-2 font-semibold ${isCompared
                ? "bg-[#B38E36] border-[#B38E36] text-white"
                : "border-[#1c1f26] text-[#1c1f26] hover:bg-[#1c1f26] hover:text-white"
              }`}
          >
            {isCompared ? "✓ Compared" : "+ Compare Development"}
          </button>
        </div>

        {/* Kicker & Title */}
        <span className="text-[12px] tracking-[0.3em] uppercase text-[#B38E36] font-semibold block mb-2">
          {project.neighborhood} &middot; {stageConfig.label || "Pre-Construction"}
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-normal text-[#1c1f26] leading-[1.1] mb-2">
          {project.name}
        </h1>
        <p className="text-sm text-[#8f96ab] tracking-[0.05em] font-light mb-8">
          {project.address || projectAddress}
        </p>

        {/* Feature Video Section */}
        {project.featureVideo?.src && (
          <div className="mb-14">
            <div className="mb-3">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold block mb-1">
                CINEMATIC PREVIEW
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                Architectural Video Experience
              </h3>
            </div>
            <div className="border-b border-[#ddd8cd] mb-6" />
            <div className="relative overflow-hidden rounded-[4px] border border-[#ddd8cd] bg-[#0c1523] shadow-xl">
              <video
                autoPlay
                loop
                muted
                playsInline
                controls
                poster={project.featureVideo.poster ? (project.featureVideo.poster.startsWith("http") ? project.featureVideo.poster : `https://frasermiami.s3.amazonaws.com${project.featureVideo.poster}`) : undefined}
                src={project.featureVideo.src.startsWith("http") ? project.featureVideo.src : `https://frasermiami.s3.amazonaws.com${project.featureVideo.src}`}
                className="w-full h-auto max-h-[520px] object-cover"
              />
              {(project.featureVideo.label || project.featureVideo.tagline) && (
                <div className="bg-white border-t border-[#ddd8cd] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    {project.featureVideo.label && (
                      <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1c1f26]">
                        {project.featureVideo.label}
                      </h4>
                    )}
                    {project.featureVideo.tagline && (
                      <p className="text-xs text-[#788092] mt-0.5">
                        {project.featureVideo.tagline}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => openInquiry(`${project.name} Video Tour`)}
                    className="text-[12px] uppercase tracking-[0.25em] font-semibold min-h-[44px] px-4 py-2.5 bg-[#1c1f26] text-white hover:bg-[#b89354] transition-colors self-start sm:self-auto cursor-pointer inline-flex items-center justify-center"
                  >
                    Request Private Tour
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Key Metrics Row */}
        {project.keyMetrics && project.keyMetrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
            {project.keyMetrics.map((metric: any, idx: number) => (
              <div key={idx} className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
                <span className="text-[12px] uppercase tracking-[0.22em] text-[#8f96ab] block mb-1 font-medium">
                  {metric.label}
                </span>
                <strong className="text-2xl font-serif font-normal text-[#1c1f26] block">
                  {metric.value}
                </strong>
                {metric.note && (
                  <p className="text-xs text-[#788092] mt-2 font-light leading-relaxed">
                    {metric.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Core Stats Cards - 4 Column Flagship Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
            <span className="text-[12px] uppercase tracking-[0.2em] text-[#8f96ab] block mb-1.5 font-medium">Price From</span>
            <strong className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
              {formatPriceStr(project.minPrice || project.priceFrom)}
            </strong>
          </div>

          <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
            <span className="text-[12px] uppercase tracking-[0.2em] text-[#8f96ab] block mb-1.5 font-medium">Delivery</span>
            <strong className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
              {project.completion || "TBD"}
            </strong>
          </div>

          {project.units ? (
            <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
              <span className="text-[12px] uppercase tracking-[0.2em] text-[#8f96ab] block mb-1.5 font-medium">Total Residences</span>
              <strong className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                {typeof project.units === "number" || /^\d+$/.test(String(project.units).trim())
                  ? `${project.units} Residences`
                  : String(project.units)}
              </strong>
            </div>
          ) : livingAreaText ? (
            <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
              <span className="text-[12px] uppercase tracking-[0.2em] text-[#8f96ab] block mb-1.5 font-medium">Living Area</span>
              <strong className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                {livingAreaText}
              </strong>
            </div>
          ) : null}

          <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
            <span className="text-[12px] uppercase tracking-[0.2em] text-[#8f96ab] block mb-1.5 font-medium">Stories / Height</span>
            <strong className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
              {storiesHeightText}
            </strong>
          </div>
        </div>

        {/* Residences & Floor Plans Table */}
        {project.floorPlans && project.floorPlans.length > 0 && (
          <div className="mb-14" id="floor-plans">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
              <div>
                <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold block mb-1">
                  RESIDENCES &amp; PRICING
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                  Floor Plans &amp; Availability
                </h3>
                <p className="text-xs text-[#8f96ab] mt-1 font-light">
                  {project.floorPlans.length} residence layouts available in {project.neighborhood}
                </p>
              </div>

              <FloorPlanDownload
                slug={project.slug}
                projectName={project.name}
                hasPdf={Boolean(project.hasFloorPlanPdf)}
                hasAccess={hasAccess}
              />
            </div>

            <div className="border-b border-[#ddd8cd] mb-6" />

            <div className="overflow-x-auto bg-white border border-[#e8e4db] rounded-[4px] shadow-sm">
              <table className="w-full text-left border-collapse min-w-[620px]">
                <thead>
                  <tr className="border-b border-[#e8e4db] bg-[#fafaf8] text-[12px] uppercase tracking-[0.2em] text-[#8c8376]">
                    <th className="py-4 px-6 font-semibold">Residence Type</th>
                    <th className="py-4 px-6 font-semibold">Beds / Baths</th>
                    <th className="py-4 px-6 font-semibold">Square Feet</th>
                    <th className="py-4 px-6 font-semibold">Starting Price</th>
                    <th className="py-4 px-6 font-semibold text-right">Inquire</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece1] text-xs">
                  {project.floorPlans.map((plan: any, idx: number) => {
                    const rawPrice = plan.startingPrice ?? plan.price;
                    const priceDisplay = rawPrice
                      ? (typeof rawPrice === "number"
                        ? `$${rawPrice.toLocaleString("en-US")}`
                        : rawPrice)
                      : (plan.priceNote || "Inquire for Pricing");

                    return (
                      <tr key={idx} className="hover:bg-[#faf9f6] transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-serif text-[15px] text-[#1c1f26] font-medium">
                            {plan.type}
                          </div>
                          {plan.floors && (
                            <span className="text-[12px] text-[#8f96ab] font-light block mt-0.5">
                              {plan.floors}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 font-mono text-[#535862]">
                          {formatPlanBedsBaths(plan)}
                        </td>
                        <td className="py-4 px-6 text-[#535862]">
                          <div>{plan.sqft || "—"}</div>
                          {plan.addlRooms && (
                            <span className="text-[12px] text-[#8f96ab] block">{plan.addlRooms}</span>
                          )}
                        </td>
                        <td className="py-4 px-6 font-mono font-medium text-[#B38E36]">
                          {priceDisplay}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            type="button"
                            onClick={() => openInquiry(`${project.name} — ${plan.type}`)}
                            className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] bg-[#1c1f26] text-white hover:bg-[#B38E36] transition-colors text-[12px] uppercase tracking-[0.16em] font-semibold rounded-[2px] cursor-pointer"
                          >
                            Request Pricing
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Building Amenities Grid */}
        {project.amenities && project.amenities.length > 0 && (
          <div className="mb-14">
            <div className="mb-4">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold block mb-1">
                LIFESTYLE &amp; AMENITIES
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                Building Amenities &amp; Exclusive Services
              </h3>
            </div>
            <div className="border-b border-[#ddd8cd] mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {project.amenities.map((amenity: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm flex items-start gap-3.5 hover:border-[#B38E36]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#faf7f0] border border-[#ecd5a8] flex items-center justify-center text-lg flex-shrink-0">
                    {amenity.icon || "✦"}
                  </div>
                  <div>
                    <h4 className="text-sm font-serif font-normal text-[#1c1f26] leading-snug">
                      {amenity.label}
                    </h4>
                    {amenity.sub && (
                      <p className="text-[12px] text-[#788092] mt-1 font-light leading-relaxed">
                        {amenity.sub}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {project.amenitiesDescription && (
              <div
                className="mt-6 bg-[#faf9f6] border border-[#e8e4db] rounded-[4px] p-6 text-xs text-[#535862] leading-relaxed font-light [&>p]:mb-3 [&>p:last-child]:mb-0"
                dangerouslySetInnerHTML={{ __html: project.amenitiesDescription }}
              />
            )}
          </div>
        )}

        {/* Development & Design Team */}
        {(project.developer || project.architect || project.interiorDesigner || project.landscapeArchitect) && (
          <div className="mb-14">
            <div className="mb-4">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold block mb-1">
                THE VISIONARIES
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                Development &amp; Design Team
              </h3>
            </div>
            <div className="border-b border-[#ddd8cd] mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.developer && (
                <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
                  <span className="text-[12px] uppercase tracking-[0.22em] text-[#8f96ab] block mb-1.5 font-medium">
                    Developer
                  </span>
                  <strong className="text-base font-serif font-normal text-[#1c1f26] block">
                    {project.developer}
                  </strong>
                </div>
              )}
              {project.architect && (
                <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
                  <span className="text-[12px] uppercase tracking-[0.22em] text-[#8f96ab] block mb-1.5 font-medium">
                    Architect
                  </span>
                  <strong className="text-base font-serif font-normal text-[#1c1f26] block">
                    {project.architect}
                  </strong>
                </div>
              )}
              {project.interiorDesigner && (
                <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
                  <span className="text-[12px] uppercase tracking-[0.22em] text-[#8f96ab] block mb-1.5 font-medium">
                    Interior Design
                  </span>
                  <strong className="text-base font-serif font-normal text-[#1c1f26] block">
                    {project.interiorDesigner}
                  </strong>
                </div>
              )}
              {project.landscapeArchitect && (
                <div className="bg-white border border-[#e8e4db] rounded-[4px] p-5 shadow-sm">
                  <span className="text-[12px] uppercase tracking-[0.22em] text-[#8f96ab] block mb-1.5 font-medium">
                    Landscape Architecture
                  </span>
                  <strong className="text-base font-serif font-normal text-[#1c1f26] block">
                    {project.landscapeArchitect}
                  </strong>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Deposit Structure */}
        {project.depositStructure && (
          <div className="mb-14">
            <div className="mb-4">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold block mb-1">
                PAYMENT MILESTONES
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-normal text-[#1c1f26]">
                Deposit &amp; Payment Schedule
              </h3>
            </div>
            <div className="border-b border-[#ddd8cd] mb-6" />

            <div className="bg-white border border-[#e8e4db] rounded-[4px] p-6 shadow-sm">
              {Array.isArray(project.depositStructure) ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {project.depositStructure.map((item: any, idx: number) => {
                    const milestone = typeof item === "string" ? item : (item.milestone || item.label || `Milestone ${idx + 1}`);
                    const rawPercent = typeof item === "object" ? (item.percentage ?? item.value ?? "") : "";
                    const percent = typeof rawPercent === "number"
                      ? `${rawPercent}%`
                      : typeof rawPercent === "string" && rawPercent && !rawPercent.endsWith("%") && !isNaN(Number(rawPercent))
                        ? `${rawPercent}%`
                        : rawPercent;
                    const desc = typeof item === "object" ? (item.description || item.note || "") : "";
                    return (
                      <div key={idx} className="border-l-2 border-[#B38E36] pl-4 py-1">
                        {percent && (
                          <span className="text-xl font-serif text-[#B38E36] font-normal block">
                            {percent}
                          </span>
                        )}
                        <span className="text-xs font-medium text-[#1c1f26] block mt-0.5">
                          {milestone}
                        </span>
                        {desc && (
                          <p className="text-[12px] text-[#788092] mt-1 font-light leading-relaxed">
                            {desc}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-[#535862] leading-relaxed">
                  {String(project.depositStructure)}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Real MLS Specs Grid */}
        <div className="mb-14">
          <h4 className="text-[12px] uppercase tracking-[0.25em] text-[#8c8376] font-semibold">
            Property Specifications &amp; Overview
          </h4>
          <div className="border-b border-[#ddd8cd] mt-2 mb-6" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
            <div>
              {project.mlsId && !isPreconstruction ? (
                <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 text-xs">
                  <span className="text-[#8f96ab] font-light">MLS Listing ID</span>
                  <span className="text-[#1c1f26] font-mono font-medium">{project.mlsId}</span>
                </div>
              ) : null}
              <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 text-xs">
                <span className="text-[#8f96ab] font-light">Listing Status</span>
                <span className="text-[#10b981] font-semibold uppercase tracking-wider text-[12px]">
                  {project.statusRemark || "Active"}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 md:border-b-0 text-xs">
                <span className="text-[#8f96ab] font-light">Neighborhood</span>
                <span className="text-[#1c1f26] font-medium">{project.neighborhood}</span>
              </div>
              {project.units ? (
                <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 text-xs">
                  <span className="text-[#8f96ab] font-light">Total Residences</span>
                  <span className="text-[#1c1f26] font-mono font-medium">
                    {typeof project.units === "number" || /^\d+$/.test(String(project.units).trim())
                      ? `${project.units} Residences`
                      : String(project.units)}
                  </span>
                </div>
              ) : null}
            </div>

            <div>
              {bedroomText ? (
                <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 text-xs">
                  <span className="text-[#8f96ab] font-light">Bedrooms</span>
                  <span className="text-[#1c1f26] font-mono font-medium">{bedroomText}</span>
                </div>
              ) : null}
              {bathroomText ? (
                <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 text-xs">
                  <span className="text-[#8f96ab] font-light">Bathrooms</span>
                  <span className="text-[#1c1f26] font-mono font-medium">{bathroomText}</span>
                </div>
              ) : null}
              {livingAreaText ? (
                <div className="flex justify-between items-center py-3 border-b border-[#ddd8cd]/60 text-xs">
                  <span className="text-[#8f96ab] font-light">Living Area</span>
                  <span className="text-[#1c1f26] font-mono font-medium">{livingAreaText}</span>
                </div>
              ) : null}
              {project.pricePerSqft ? (
                <div className="flex justify-between items-center py-3 border-b-0 text-xs">
                  <span className="text-[#8f96ab] font-light">Price / Sq Ft</span>
                  <span className="text-[#B38E36] font-mono font-medium">${project.pricePerSqft.toLocaleString()}/SF</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Momentum / Construction Progress */}
        <div className="mb-14">
          <h4 className="text-[12px] uppercase tracking-[0.25em] text-[#8c8376] font-semibold">
            Status &amp; Timeline
          </h4>
          <div className="border-b border-[#ddd8cd] mt-2 mb-6" />

          <div className="flex justify-between items-end mb-4">
            <span className="text-[12px] uppercase tracking-[0.18em] text-[#8f96ab] font-medium">
              MLS STATUS &middot; {stageConfig.label.toUpperCase()}
            </span>
            <span className="text-[12px] font-mono font-medium text-[#1c1f26]">
              Built / Delivery: {project.completion}
            </span>
          </div>

          {/* Progress Slider Line */}
          <div className="relative w-full py-4">
            <div className="absolute top-[20px] left-0 right-0 h-[2px] bg-[#d9d3c5]" />
            <div
              className="absolute top-[20px] left-0 h-[2px] bg-[#1c1f26] transition-all duration-700"
              style={{ width: `${progressPercentage}%` }}
            />

            {/* Indicator nodes */}
            <div className="relative flex justify-between z-10">
              {STAGE_STEPS.map((step, idx) => {
                const stepPercentage = idx * 33.3;
                const isActive = progressPercentage >= stepPercentage;
                return (
                  <div key={step.key} className="flex flex-col items-center w-[20%] text-center">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${isActive
                        ? "bg-[#1c1f26] border-[#1c1f26]"
                        : "bg-white border-[#d9d3c5]"
                        }`}
                    />
                    <span className={`mt-3 text-[12px] tracking-[0.05em] uppercase font-mono ${isActive ? "text-[#1c1f26] font-medium" : "text-[#8f96ab] font-light"}`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Vertical slider handle marker */}
            <div
              className="absolute top-[13px] w-4 h-4 rounded-full bg-[#B38E36] border-2 border-white shadow-md z-20 transition-all duration-700 -ml-2"
              style={{ left: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Project CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-start mt-10">
          <button
            type="button"
            onClick={() => openInquiry(project?.name)}
            className="px-8 py-4 bg-[#1c1f26] !text-[#f6f4f0] hover:bg-[#b79255] hover:!text-[#1c1f26] text-[12px] uppercase tracking-[0.25em] font-semibold text-center transition-colors rounded-[2px] cursor-pointer"
          >
            INQUIRE ABOUT THIS PROPERTY
          </button>
          <a
            href={`https://wa.me/13053435371?text=${encodeURIComponent(`Hi Zachary, I'm interested in ${project.name} (${project.neighborhood}) and would like more details.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 font-semibold text-[12px] uppercase tracking-[0.25em] text-center transition-all duration-200 rounded-[2px] cursor-pointer flex items-center justify-center gap-2 hover:brightness-105"
            style={{ backgroundColor: "#25D366", color: "#ffffff" }}
          >
            <span className="flex items-center justify-center" style={{ color: "#ffffff" }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M12.031 2C6.495 2 2 6.49 2 12.022c0 1.765.46 3.488 1.332 5.002L2 22l5.127-1.343a10.007 10.007 0 0 0 4.904 1.277h.004c5.535 0 10.03-4.49 10.03-10.022A10.015 10.015 0 0 0 12.031 2zm0 18.358h-.003a8.318 8.318 0 0 1-4.24-1.16l-.304-.18-3.148.825.84-3.067-.198-.315a8.307 8.307 0 0 1-1.274-4.439c0-4.593 3.738-8.33 8.33-8.33a8.293 8.293 0 0 1 5.889 2.441 8.292 8.292 0 0 1 2.438 5.892c0 4.593-3.738 8.333-8.33 8.333zm4.568-6.236c-.25-.125-1.48-.73-1.71-.813-.23-.083-.396-.125-.563.125-.166.25-.646.813-.792.98-.145.166-.291.187-.541.062a6.85 6.85 0 0 1-2.016-1.243 7.55 7.55 0 0 1-1.393-1.733c-.146-.25-.015-.385.11-.51.112-.112.25-.291.375-.437.125-.146.166-.25.25-.417.083-.166.041-.312-.021-.437-.062-.125-.563-1.354-.77-1.854-.202-.488-.408-.422-.563-.43l-.479-.008c-.166 0-.437.062-.666.312-.23.25-.875.855-.875 2.084 0 1.23.896 2.417 1.02 2.584.125.166 1.762 2.69 4.269 3.771.596.257 1.062.41 1.425.526.6.19 1.144.163 1.575.099.48-.072 1.48-.605 1.688-1.188.208-.584.208-1.084.146-1.188-.063-.105-.229-.167-.479-.292z" />
              </svg>
            </span>
            <span style={{ color: "#ffffff" }}>WhatsApp Zachary</span>
          </a>
          <button
            type="button"
            onClick={() => setActiveImgIdx(0)}
            className="px-8 py-4 border border-[#1c1f26] !text-[#1c1f26] hover:bg-[#1c1f26] hover:!text-[#f6f4f0] text-[12px] uppercase tracking-[0.25em] font-semibold text-center transition-colors rounded-[2px] cursor-pointer flex items-center justify-center gap-2"
          >
            <span>VIEW ALL PHOTOS ({galleryImgs.length})</span>
            <span>&rarr;</span>
          </button>
        </div>
      </section>

      {/* 3. EDITORIAL STORY SECTION */}
      <section className="property-story-editorial py-20 bg-[#ffffff] border-y border-[#ddd8cd] text-[#1c1f26]">
        <div className="property-container max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 items-center">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-6 bg-[#B38E36]" />
                <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold">
                  THE STORY
                </span>
              </div>
              <h2 className="text-3xl md:text-[40px] font-normal leading-[1.1] tracking-[-0.02em] font-serif text-[#1c1f26] mb-8">
                Visionary Architecture &amp; Luxury Residences
              </h2>
              <div className="text-base font-light leading-[1.8] text-[#535862] flex flex-col gap-6">
                <p>{paragraphs[0]}</p>
                <p>{paragraphs[1]}</p>
              </div>
            </div>
            <div className="relative aspect-[0.74/1] w-full max-w-[420px] mx-auto bg-[#f6f4f0] rounded-[3px] overflow-hidden shadow-xl border border-[#e2e8f0]">
              <Image
                fill
                src={getSafeImage(project.imgs, project.img, 3, isWaldorf)}
                alt="Luxury Lounge Space"
                className="object-cover"
                onError={handleImageError}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECONDARY EDITORIAL SECTION */}
      <section className="property-story-life py-20 bg-[#FAF8F3] border-b border-[#ddd8cd] text-[#1c1f26]">
        <div className="property-container max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-center">
            <div className="relative aspect-[16/10] w-full bg-[#f6f4f0] rounded-[3px] overflow-hidden shadow-lg border border-[#ddd8cd] order-2 lg:order-1">
              <Image
                fill
                src={getSafeImage(project.imgs, project.img, 4, isWaldorf)}
                alt="Luxury Dining Space"
                className="object-cover"
                onError={handleImageError}
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-6 bg-[#B38E36]" />
                <span className="text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold">
                  THE LIFE
                </span>
              </div>
              <h2 className="text-3xl md:text-[40px] font-normal leading-[1.1] tracking-[-0.02em] font-serif text-[#1c1f26] mb-8">
                The Residence &amp; Lifestyle
              </h2>
              <div className="text-base font-light leading-[1.8] text-[#535862] flex flex-col gap-6 mb-10">
                {paragraphs[2] && <p>{paragraphs[2]}</p>}
              </div>

              {/* Stats Mini Dashboard */}
              <div className="grid grid-cols-3 border-t border-[#ddd8cd] pt-8">
                <div>
                  <span className="text-[12px] uppercase tracking-[0.15em] text-[#8f96ab] block mb-1 font-medium">Status</span>
                  <strong className="text-sm font-serif text-[#1c1f26]">{project.statusRemark || stageConfig.label}</strong>
                </div>
                <div>
                  <span className="text-[12px] uppercase tracking-[0.15em] text-[#8f96ab] block mb-1 font-medium">Built / Delivery</span>
                  <strong className="text-sm font-serif text-[#1c1f26]">{project.completion}</strong>
                </div>
                <div>
                  <span className="text-[12px] uppercase tracking-[0.15em] text-[#8f96ab] block mb-1 font-medium">Price / SF</span>
                  <strong className="text-sm font-serif text-[#B38E36]">{project.pricePerSqft ? `$${project.pricePerSqft.toLocaleString()}/SF` : "Inquire"}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {project.residenceContent && (
        <section className="border-b border-[#ddd8cd] bg-white py-16">
          <div
            className="mx-auto max-w-[800px] px-6 text-[16px] font-light leading-[1.8] text-[#535862]"
            dangerouslySetInnerHTML={{ __html: project.residenceContent }}
          />
        </section>
      )}

      {/* 5. LANDSCAPE FULL-WIDTH BANNER 1 */}
      <section className="relative h-[300px] md:h-[450px] bg-[#0c1523] w-full">
        <Image
          fill
          src={getSafeImage(project.imgs, project.img, 5, isWaldorf)}
          alt={`${project.name} Wide View`}
          className="object-cover opacity-95"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-black/10" />
      </section>

      {/* 6. PROPERTY GALLERY SECTION WITH SLIDER */}
      <section className="property-gallery py-20 bg-[#ffffff] border-b border-[#ddd8cd] text-[#1c1f26]">
        <div className="property-container max-w-[1140px] mx-auto px-6">
          <div className="mb-12 flex justify-between items-end">
            <div>
              <span className="text-[12px] tracking-[0.3em] uppercase text-[#B38E36] font-semibold block mb-2">
                  {isPreconstruction ? "ARTIST RENDERINGS" : "OFFICIAL MLS PHOTOGRAPHY"}
              </span>
              <h2 className="text-3xl font-serif font-normal text-[#1c1f26]">
                Property Gallery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveImgIdx(0)}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B38E36] hover:text-[#1c1f26] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>View All Photos ({galleryImgs.length})</span>
              <span>&rarr;</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImgs.map((imgUrl, idx) => (
              <div
                key={idx}
                className="group relative aspect-[1.4/1] overflow-hidden rounded-[2px] border border-[#e2e8f0] cursor-pointer bg-[#f6f4f0]"
                onClick={() => setActiveImgIdx(idx)}
              >
                <img
                  src={getImageUrl(imgUrl)}
                  alt={getGalleryAlt(project, imgUrl, idx)}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  onError={handleImageError}
                />
                <div className="absolute inset-0 bg-[#0C1523]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-[12px] uppercase tracking-[0.2em] font-semibold bg-[#B38E36] px-3.5 py-1.5 rounded-[1px] shadow-lg">
                    Expand Photo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LANDSCAPE FULL-WIDTH BANNER */}
      <section className="relative h-[300px] md:h-[450px] bg-[#0c1523] w-full">
        <Image
          fill
          src={getSafeImage(project.imgs, project.img, 6, isWaldorf)}
          alt={`${project.name} Panoramic View`}
          className="object-cover opacity-90"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-black/10" />
      </section>

      {/* 8. LOCATION & MAP */}
      <section className="property-location bg-[#FAF8F3] py-20 text-[#1c1f26] border-b border-[#ddd8cd] relative z-0">
        <div className="property-container max-w-[1140px] mx-auto px-6">
          <div className="mb-10 text-left">
            <span className="text-[12px] tracking-[0.3em] uppercase text-[#B38E36] font-semibold block mb-2">
              NEIGHBORHOOD SETTING
            </span>
            <h2 className="text-3xl font-serif font-normal text-[#1c1f26]">
              Location &amp; Setting
            </h2>
          </div>
          <div className="property-map-wrap relative h-[420px] rounded-[3px] border border-[#ddd8cd] overflow-hidden" ref={mapContainerRef} />
        </div>
      </section>

      {guide && <BuildingGuideSections name={project.name} guide={guide} />}
      {guide?.faq.length || project.faq?.length ? (
        <PropertyFaq name={project.name} faq={guide?.faq ?? project.faq ?? []} />
      ) : null}

      {/* 13. BROKER ADVISOR PROFILE */}
      <section className="property-broker py-20 bg-[#FAF8F3] border-b border-[#ddd8cd] text-[#1c1f26]">
        <div className="property-container max-w-[1140px] mx-auto px-6">
          <div className="bg-white border border-[#ddd8cd] rounded-[4px] shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 lg:gap-14 items-center">
              <div className="relative aspect-[0.82/1] w-full max-w-[280px] mx-auto rounded-[3px] overflow-hidden bg-[#d9d1c5] border border-[#e2e8f0]">
                <Image
                  fill
                  src="/images/zachary-akers.webp"
                  alt="Zachary Akers"
                  sizes="280px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between h-full text-left">
                <div>
                  <span className="text-[12px] uppercase tracking-[0.28em] text-[#8f96ab] font-semibold block mb-2">
                    GLOBAL REAL ESTATE ADVISOR
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif font-normal text-[#1c1f26] mb-3">
                    Zachary Akers
                  </h3>
                  <p className="text-[12px] uppercase tracking-[0.2em] text-[#7c8498] font-medium mb-6">
                    ONE SOTHEBY&apos;S INTERNATIONAL REALTY
                  </p>
                  <p className="text-[16px] font-light leading-relaxed text-[#535862] max-w-[580px] mb-8">
                    Zachary is a veteran of 14 years in the real estate industry working both in sales, as well as luxury new-construction and development. Zachary is adept at understanding the relationship between investment and emotional connection to your property. With vast experience working with homeowners from all walks of life and backgrounds, he understands that no home buyer or seller is the same, but they all want results. Zachary will help you purchase or sell your property seamlessly and with integrity.
                  </p>
                </div>

                {/* Highlight Counters */}
                <div className="grid grid-cols-3 border-y border-[#ddd8cd] py-6 mb-8 max-w-[640px]">
                  <div>
                    <strong className="block text-2xl font-serif font-normal text-[#1c1f26]">14+</strong>
                    <span className="text-[12px] uppercase tracking-[0.15em] text-[#8c8376] mt-1 block font-medium">Years Experience</span>
                  </div>
                  <div>
                    <strong className="block text-2xl font-serif font-normal text-[#1c1f26]">$1B+</strong>
                    <span className="text-[12px] uppercase tracking-[0.15em] text-[#8c8376] mt-1 block font-medium">Closed Sales</span>
                  </div>
                  <div>
                    <strong className="block text-2xl font-serif font-normal text-[#1c1f26]">2026</strong>
                    <span className="text-[12px] uppercase tracking-[0.15em] text-[#8c8376] mt-1 block font-medium">Top Producer</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                  <a
                    href="#contact-section"
                    className="px-6 py-3.5 bg-[#bb9751] hover:bg-[#a88543] text-white text-[12px] uppercase tracking-[0.2em] font-semibold text-center transition-colors rounded-[2px]"
                  >
                    SCHEDULE PRIVATE PRESENTATION
                  </a>
                  <div className="flex flex-wrap gap-4 sm:gap-6 justify-center sm:justify-start items-center text-xs font-mono">
                    <a href="tel:3053435371" className="hover:text-[#bb9751] transition-colors">
                      📞 (305) 343-5371
                    </a>
                    <a href="mailto:Zakers@onesothebysrealty.com" className="hover:text-[#bb9751] transition-colors">
                      ✉ Zakers@onesothebysrealty.com
                    </a>
                    <a
                      href={`https://wa.me/13053435371?text=Hi%20Zachary%2C%20I%27d%20like%20to%20inquire%20about%20${encodeURIComponent(project.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#25D366] hover:underline flex items-center gap-1 font-sans text-xs uppercase tracking-wider"
                    >
                      💬 WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. INQUIRY INTAKE FORM */}
      <section className="property-inquiry bg-[#ffffff] py-20 text-[#1c1f26] border-b border-[#ddd8cd]" id="contact-section">
        <div className="property-container max-w-[800px] mx-auto px-6 text-center">
          <span className="text-[12px] tracking-[0.3em] uppercase text-[#B38E36] font-semibold block mb-2">
            PRIVATE INTAKE
          </span>
          <h2 className="contact-info-title text-[#1c1f26] mb-2 text-3xl font-serif font-normal">
            Request Availability &amp; Presentation
          </h2>
          <p className="contact-info-desc text-[#5f6575] mb-8 font-light text-[16px] max-w-[540px] mx-auto">
            Schedule a private virtual presentation or receive unit-level availability, floor plans, and incentives for {project.name}.
          </p>

          <div className="max-w-[640px] mx-auto text-left mt-10">
            {formStatus === "done" ? (
              <div className="p-8 bg-green-500/5 border border-green-500/20 rounded text-center">
                <h4 className="text-xl font-serif text-green-600 mb-2">Inquiry Received</h4>
                <p className="text-xs text-[#535862] leading-relaxed">
                  Thank you. Availability and presentation options for {project.name} will be sent to your email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-5">
                <HoneypotField value={formHoneypot} onChange={setFormHoneypot} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-group-custom">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="form-input-custom"
                    />
                  </div>

                  <div className="form-group-custom">
                    <input
                      type="email"
                      required
                      placeholder="Your Email Address"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className={`form-input-custom ${formStatus === "error" && !formEmail.trim() ? "border-[#C9A84C]" : ""}`}
                    />
                    {formStatus === "error" && !formEmail.trim() && (
                      <span className="text-[12px] text-[#C9A84C] mt-1">Please enter a valid email address.</span>
                    )}
                  </div>
                  <div className="form-group-custom">
                    <input type="tel" required placeholder="Phone number with country code" value={formPhone} onChange={(e) => setFormPhone(e.target.value)} className="form-input-custom" />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <select required aria-label="Purchase budget" value={formBudget} onChange={(e) => setFormBudget(e.target.value)} className="form-input-custom"><option value="">Purchase budget</option><option>$2M to $5M</option><option>$5M to $10M</option><option>$10M to $20M</option><option>$20M+</option></select>
                  <select required aria-label="Purchase timeline" value={formTimeline} onChange={(e) => setFormTimeline(e.target.value)} className="form-input-custom"><option value="">Purchase timeline</option><option>As soon as possible</option><option>Within 6 months</option><option>6–12 months</option><option>1–2 years</option></select>
                  <select required aria-label="Purchase purpose" value={formPurchasePurpose} onChange={(e) => setFormPurchasePurpose(e.target.value)} className="form-input-custom"><option value="">Primary or second home</option><option>Primary home</option><option>Second home</option></select>
                </div>

                <div className="form-group-custom">
                  <textarea
                    placeholder={`Interested in ${project.name}. Please send unit-level pricing, floor plans, and current incentives.`}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    rows={4}
                    className="form-input-custom resize-none"
                  />
                </div>

                <TurnstileWidget
                  onVerify={setFormTurnstileToken}
                  onExpire={() => setFormTurnstileToken("")}
                  onError={() => setFormTurnstileToken("")}
                />

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="form-submit-btn-custom min-w-[200px]"
                  >
                    {formStatus === "sending" ? "Sending..." : "SUBMIT REQUEST"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 15. EXPLORE OTHER PROPERTIES */}
      {relatedProjects.length >= 3 && <section className="property-related bg-[#FAF8F3] py-20 text-[#1c1f26] border-t border-[#e2e8f0]">
        <div className="property-container max-w-[1140px] mx-auto px-6">
          <div className="mb-12 text-left">
            <span className="text-[12px] tracking-[0.3em] uppercase text-[#B38E36] font-semibold block mb-2">
              DISCOVER MORE
            </span>
            <h2 className="text-3xl font-serif font-normal text-[#1c1f26]">
              Other Exquisite Developments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProjects.map((proj) => {
              const conf = STAGES[proj.stage] || { label: "Pre-Construction", dot: "#f59e0b" };
              const displayMeta = [
                proj.stories ? `${proj.stories} stories` : null,
                proj.units ? `${proj.units} units` : null,
                proj.neighborhood,
              ]
                .filter(Boolean)
                .join(" · ");

              return (
                <Link
                  key={proj.slug}
                  href={propertyPath(proj.slug)}
                  className="neighborhood-property-card bg-white cursor-pointer"
                >
                  <div className="npc-image-wrap relative aspect-[1.3/1]">
                    <img
                      src={getImageUrl(proj.img)}
                      alt={proj.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                    />
                    {proj.comingSoon && (
                      <span className="npc-badge npc-badge--coming-soon">Coming Soon</span>
                    )}
                    {proj.badge && !proj.comingSoon && (
                      <span className="npc-badge">{proj.badge}</span>
                    )}
                  </div>

                  <div className="npc-details p-5">
                    <div className="npc-header pb-4 border-b border-[#FAF8F3] mb-4">
                      <div className="npc-title-row flex justify-between items-center mb-1">
                        <h4 className="npc-name text-[16px] font-serif font-normal text-[#1c1f26] truncate max-w-[85%]">{proj.name}</h4>
                        <span className="npc-dot w-2 h-2 rounded-full" style={{ background: conf.dot }} />
                      </div>
                      <span className="npc-meta text-[12px] text-[#8f96ab] font-medium block">{displayMeta}</span>
                    </div>

                    <div className="npc-footer flex justify-between items-center mt-auto">
                      <div className="npc-price-block">
                        <span className="npc-label text-[12px] uppercase text-[#8f96ab] font-medium">Price From</span>
                        <span className="npc-value font-mono text-[12px] font-medium text-[#1c1f26]">{formatPriceStr(proj.priceFrom)}</span>
                      </div>
                      <div className="npc-stage-block text-right">
                        <span className="npc-label text-[12px] uppercase text-[#8f96ab] font-medium">Stage</span>
                        <span className="npc-value font-mono text-[12px] font-medium text-[#1c1f26] block">{conf.label}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>}

      {/* Global Luxury Lightbox Slider Modal */}
      {activeImgIdx !== null && (
        <div
          className="property-lightbox fixed inset-0 bg-[#070b12]/98 backdrop-blur-2xl z-[9999] flex flex-col justify-between items-center py-5 px-4 md:px-8 select-none transition-all duration-300 animate-in fade-in"
          onClick={() => setActiveImgIdx(null)}
        >
          {/* Top Modal Navigation Bar */}
          <div
            className="w-full max-w-[1400px] flex justify-between items-center z-50 text-white border-b border-white/10 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col">
              <span className="text-[12px] uppercase tracking-[0.25em] text-[#B38E36] font-semibold">
                {project.neighborhood} &middot; {project.badge || "ACTIVE PORTFOLIO"}
              </span>
              <h3 className="font-serif text-lg md:text-xl text-white font-normal tracking-wide">
                {project.name}
              </h3>
            </div>

            {/* Photo Counter Pill */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-white text-xs font-mono tracking-widest border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                Photo {activeImgIdx + 1} of {galleryImgs.length}
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveImgIdx(null)}
                className="flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-[#B38E36] text-white hover:text-[#0c1523] text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-200 border border-white/15 cursor-pointer"
                aria-label="Close modal"
              >
                <span>Close</span>
                <span className="text-sm font-bold">&times;</span>
              </button>
            </div>
          </div>

          {/* Main Photo Showcase with Navigation Arrows */}
          <div
            className="relative w-full max-w-[1300px] h-[64vh] md:h-[68vh] flex items-center justify-center my-auto z-40"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIdx((prev) => (prev !== null && galleryImgs.length > 0 ? (prev - 1 + galleryImgs.length) % galleryImgs.length : prev));
              }}
              className="absolute left-2 md:left-4 z-50 text-white bg-black/60 hover:bg-[#B38E36] hover:text-[#0c1523] p-3.5 md:p-4 rounded-full transition-all duration-200 focus:outline-none border border-white/20 shadow-2xl cursor-pointer hover:scale-110"
              aria-label="Previous photo"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Centered Large Photo */}
            <div className="relative w-full h-full flex items-center justify-center p-2">
              <img
                src={getImageUrl(galleryImgs[activeImgIdx % galleryImgs.length])}
                alt={`${project.name} photo ${(activeImgIdx % galleryImgs.length) + 1}`}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain select-none shadow-[0_20px_50px_rgba(0,0,0,0.8)] rounded-[4px] border border-white/10"
                onError={handleImageError}
              />
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIdx((prev) => (prev !== null && galleryImgs.length > 0 ? (prev + 1) % galleryImgs.length : prev));
              }}
              className="absolute right-2 md:right-4 z-50 text-white bg-black/60 hover:bg-[#B38E36] hover:text-[#0c1523] p-3.5 md:p-4 rounded-full transition-all duration-200 focus:outline-none border border-white/20 shadow-2xl cursor-pointer hover:scale-110"
              aria-label="Next photo"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom Thumbnails Filmstrip */}
          <div
            className="w-full max-w-[1200px] flex flex-col items-center gap-2 z-50 pt-2 border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-center gap-2 overflow-x-auto py-2 px-4 scrollbar-none">
              {galleryImgs.map((thumbUrl, idx) => {
                const isActive = idx === activeImgIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative w-16 h-12 md:w-20 md:h-14 flex-shrink-0 rounded-[2px] overflow-hidden transition-all duration-200 cursor-pointer ${isActive
                        ? "ring-2 ring-[#B38E36] ring-offset-2 ring-offset-[#070b12] scale-105 opacity-100"
                        : "opacity-45 hover:opacity-100"
                      }`}
                  >
                    <img
                      src={getImageUrl(thumbUrl)}
                      alt={getGalleryAlt(project, thumbUrl, idx)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                    />
                  </button>
                );
              })}
            </div>

            <div className="text-white/50 font-mono text-[12px] tracking-widest sm:hidden">
              {activeImgIdx + 1} / {galleryImgs.length}
            </div>
          </div>
        </div>
      )}

      {/* MLS / IDX RULES COMPLIANCE ATTRIBUTION & DISCLAIMER */}
      <section className="bg-[#FAF8F3] py-14 px-6 border-t border-[#e2e8f0] text-[#535862]">
        <div className="max-w-[1140px] mx-auto">
          <div className="border border-[#e8e4db] rounded-[4px] p-6 md:p-8 bg-white shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#ddd8cd] pb-4 mb-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] font-mono text-[#B38E36] font-semibold block mb-1">
                  IDX Listing Attribution
                </span>
                <p className="text-[16px] font-serif font-medium text-[#1c1f26] m-0">
                  Listing Courtesy of {project.listingOffice || project.salesTeam || "ONE Sotheby's International Realty"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#8f96ab]">
                {project.mlsId && !isPreconstruction && (
                  <span className="px-2.5 py-1 bg-[#FAF8F3] border border-[#e8e4db] rounded-[2px] text-[#1c1f26]">
                    MLS® #{project.mlsId}
                  </span>
                )}
                <span>BeachesMLS / Miami Association of Realtors</span>
              </div>
            </div>

            <p className="text-[12px] leading-relaxed text-[#788092] mb-3">
              The data relating to real estate for sale on this website comes in part from the Internet Data Exchange (IDX) program of BeachesMLS and the Miami Association of Realtors. All real estate listings held by brokerage firms other than Zachary Akers / ONE Sotheby&apos;s International Realty are marked with the listing brokerage office name.
            </p>
            <p className="text-[11px] leading-relaxed text-[#8f96ab] mb-4">
              All information provided is deemed reliable but is not guaranteed accurate and should be independently verified. Properties are subject to prior sale, change, or withdrawal. Neither BeachesMLS, Miami Association of Realtors, ONE Sotheby&apos;s International Realty, nor Zachary Akers shall be responsible for any typographical errors, misinformation, or misprints, and shall be held totally harmless.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#e8e4db] text-[11px] font-mono text-[#8f96ab] uppercase tracking-wider">
              <span>© {new Date().getFullYear()} BeachesMLS &amp; Miami Association of Realtors®. All rights reserved.</span>
              <span className="flex items-center gap-2 text-[#1c1f26]">
                <span>Equal Housing Opportunity</span>
                <span aria-hidden="true">🏠</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <SiteFooter />

      {/* Find My Project Wizard Modal */}
      {isMatcherOpen && (
        <FindMyProjectModal
          onClose={() => setIsMatcherOpen(false)}
          onDone={(results) => {
            setIsMatcherOpen(false);
            localStorage.setItem("map-matcher-prefs", JSON.stringify(results.prefs));
            router.push("/map");
          }}
        />
      )}
    </main>
  );
}
