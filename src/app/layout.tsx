import type { Metadata } from "next";
import { CompareFloatingBar } from "@/src/components/CompareFloatingBar";
import { ImageFallbackProvider } from "@/src/components/ImageFallbackProvider";
import LenisProvider from "@/src/components/LenisProvider";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { PostUnlockBudgetBar } from "@/src/components/PostUnlockBudgetBar";
import { ContactClickTracker } from "@/src/components/ContactClickTracker";
import { GoogleTag } from "@/src/components/GoogleTag";
import { InquiryProvider } from "@/src/features/inquiry/components/inquiry-provider";
import { Toaster } from "sonner";
import { isPreviewDeployment, SITE_URL } from "@/src/lib/site-url";
import { JsonLd } from "@/src/components/JsonLd";
import { siteGraph } from "@/src/lib/structured-data";
import "mapbox-gl/dist/mapbox-gl.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  referrer: "strict-origin-when-cross-origin",
  title: {
    default: "Miami Pre-Construction Condos & New Developments | The Miami Condo Source",
    template: "%s | Zachary Akers",
  },
  description:
    "Curated Miami pre-construction and branded residences, from Brickell to Bal Harbour. Pricing, deposit schedules and floor plans from Zachary Akers, ONE Sotheby's.",
  // Search Console / Bing ownership tags: set these in the hosting environment.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    title: "Miami Pre-Construction Condos & New Developments | The Miami Condo Source",
    description: "Curated Miami pre-construction and branded residences, from Brickell to Bal Harbour. Pricing, deposit schedules and floor plans from Zachary Akers, ONE Sotheby's.",
    siteName: "The Miami Condo Source",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/anantara/anantara-miami-resort-residences-aerial.webp",
        width: 1200,
        height: 630,
        alt: "Miami Luxury Real Estate & New Developments",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miami Pre-Construction Condos & New Developments | The Miami Condo Source",
    description: "Curated Miami pre-construction and branded residences, from Brickell to Bal Harbour. Pricing, deposit schedules and floor plans from Zachary Akers, ONE Sotheby's.",
    images: ["/images/anantara/anantara-miami-resort-residences-aerial.webp"],
  },
  robots: isPreviewDeployment ? { index: false, follow: false } : undefined,
  icons: {
    icon: [
      { url: "/images/Favicon/favicon.ico" },
      { url: "/images/Favicon/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/Favicon/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/Favicon/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/images/Favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/images/Favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "icon",
        url: "/images/Favicon/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <GoogleTag />
      </head>
      <body>
        <ImageFallbackProvider />
        <LenisProvider>
          <InquiryProvider>
            {children}
          </InquiryProvider>
        </LenisProvider>
        <CompareFloatingBar />
        <WhatsAppButton />
        <PostUnlockBudgetBar />
        <ContactClickTracker />
        <Toaster
          position="top-right"
          richColors
          closeButton
          theme="light"
        />
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
