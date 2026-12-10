import type { MetadataRoute } from "next";
import {
  getPublicCategories,
  getPublicProducts,
  getPublicSeoSettings,
} from "@/lib/data-store";
import { MIGRATED_BLOG_POSTS } from "@/lib/insights";
import { getSiteOrigin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [seo, products, categories] = await Promise.all([
    getPublicSeoSettings(),
    getPublicProducts(),
    getPublicCategories(),
  ]);

  const origin = getSiteOrigin(seo);
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: origin,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${origin}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${origin}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${origin}/insights`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${origin}/products/category/${cat.slug}`,
    lastModified: cat.updated_at ? new Date(cat.updated_at) : now,
    changeFrequency: "weekly",
    priority: cat.is_primary ? 0.9 : 0.75,
  }));

  const productRoutes: MetadataRoute.Sitemap = products
    .filter((p) => p.robots_index !== false)
    .map((product) => ({
      url: `${origin}/products/${product.seo_slug || product.slug}`,
      lastModified: product.updated_at
        ? new Date(product.updated_at)
        : new Date(product.created_at),
      changeFrequency: "weekly",
      priority: product.is_featured ? 0.95 : 0.8,
    }));

  const insightRoutes: MetadataRoute.Sitemap = MIGRATED_BLOG_POSTS.map(
    (post) => ({
      url: `${origin}/insights/${post.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    })
  );

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...insightRoutes,
  ];
}
