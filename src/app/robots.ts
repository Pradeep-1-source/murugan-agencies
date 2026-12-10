import type { MetadataRoute } from "next";
import { getPublicSeoSettings } from "@/lib/data-store";
import { getSiteOrigin } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await getPublicSeoSettings();
  const origin = getSiteOrigin(seo);

  if (!seo.robots_index) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: `${origin}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
  };
}
