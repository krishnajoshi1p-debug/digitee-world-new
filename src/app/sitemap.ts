import type { MetadataRoute } from "next";
import { PORTFOLIO_PROJECTS } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/google-business-profile",
    "/services/website-development",
    "/services/social-media-marketing",
    "/services/meta-ads",
    "/services/google-ads",
    "/services/google-shopping-ads",
    "/services/branding",
    "/packages",
    "/ai-automation",
    "/portfolio",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.85 : 0.7,
  }));

  const portfolioEntries: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map(
    (project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.65,
    })
  );

  return [...staticEntries, ...portfolioEntries];
}
