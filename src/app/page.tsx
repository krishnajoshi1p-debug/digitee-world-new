import type { Metadata } from "next";
import { HomeSections } from "@/components/home/HomeSections";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.positioning}`,
  description:
    "Your Business. Our Strategy. Digital Growth. DIGITEE WORLD is Kota's AI-First Digital Marketing Company providing websites, Google Business Profile optimization, social media, Meta Ads, Google Ads, Shopping Ads, and branding.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeSections />;
}
