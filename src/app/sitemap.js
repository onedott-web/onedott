import { PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/about",
    "/contact",
    "/privacy-policy",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_CONFIG.url}/work/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
