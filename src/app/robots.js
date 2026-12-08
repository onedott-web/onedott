import { SITE_CONFIG } from "@/data/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/common"],
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
