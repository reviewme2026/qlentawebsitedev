import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/solutions",
    "/industries",
    "/pricing",
    "/how-it-works",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl.replace(/\/$/, "")}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
