import { MetadataRoute } from "next";

const baseUrl = "https://karthikverse.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/projects/autonomous-arecanut-harvesting-robot",
    "/projects/government-scheme-recommender",
    "/projects/fingerprint-blood-group-cnn",
    "/projects/online-voting-system",
    "/contact",
  ] as const;

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
