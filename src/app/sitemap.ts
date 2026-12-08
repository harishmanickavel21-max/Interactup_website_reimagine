import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.interactup.in";
  const routes = [
    "",
    "/programs",
    "/events",
    "/opportunities",
    "/colleges",
    "/partners",
    "/community",
    "/get-involved",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
