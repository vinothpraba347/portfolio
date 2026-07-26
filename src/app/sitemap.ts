import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/chat",
    "/projects",
    "/skills",
    "/experience",
    "/ai-engineering",
    "/micro-frontend",
    "/shared-library",
    "/github",
    "/resume",
    "/contact",
  ];

  const projectSlugs = [
    "identity-admin-portals",
    "member-service-ux",
    "referral-ux-service",
    "timesheet-ux-service",
  ];

  return [
    ...routes.map((route) => ({
      url: `https://vinoth-ai.vercel.app${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...projectSlugs.map((slug) => ({
      url: `https://vinoth-ai.vercel.app/projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
