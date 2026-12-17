import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/projects/autonomous-arecanut-harvesting-robot",
    "/projects/government-scheme-recommender",
    "/projects/ecommerce-shop-platform",
    "/projects/fingerprint-blood-group-cnn",
    "/projects/online-voting-system",
    "/contact",
  ] as const;

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
