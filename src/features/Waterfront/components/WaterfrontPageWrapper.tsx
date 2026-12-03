"use client";

import WaterfrontPage from "./waterfront-page";

export default function WaterfrontPageWrapper({ initialListings }: { initialListings?: any[] }) {
  return <WaterfrontPage initialListings={initialListings} />;
}
