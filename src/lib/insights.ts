import type { BlogPost } from "@/types";

/**
 * Genuine blog articles migrated from:
 * https://muruganagancies.wixsite.com/murugan-agencies/blog
 */
export const MIGRATED_BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "top-benefits-of-using-steel-rods-in-construction",
    title: "Top Benefits of Using Steel Rods in Construction",
    publishedLabel: "Nov 22",
    readTime: "4 min read",
    author: "Murugan Agencies",
    excerpt:
      "Steel rods serve as a fundamental component across modern structures—delivering tensile strength, load-bearing capacity, design versatility, and longevity.",
    coverImage: "/images/blog/steel-rods-construction.webp",
    coverAlt: "Close-up view of steel rods stacked for construction use",
    sourceUrl:
      "https://muruganagancies.wixsite.com/murugan-agencies/post/top-benefits-of-using-steel-rods-in-construction",
    sections: [
      {
        heading: "Strength, Durability & Load-Bearing Capacity",
        paragraphs: [
          "Steel rods have become a staple in the construction industry, serving as a fundamental component in various structures. Steel has high tensile strength, enabling structures to support heavy loads and resist substantial stresses.",
        ],
        bullets: [
          {
            label: "Reinforcement in Concrete",
            detail:
              "Embedded in concrete to enhance tensile strength and withstand both compression and tension.",
          },
          {
            label: "Structural Frameworks",
            detail:
              "Forms frameworks supporting walls, roofs, and floors while remaining stable and secure.",
          },
          {
            label: "Environmental Resistance",
            detail:
              "Withstands demanding conditions and reduces long-term maintenance and replacement costs.",
          },
        ],
      },
      {
        heading: "Versatility, Safety & Sustainability",
        paragraphs: [
          "Steel rods are supplied in various sizes and shapes for customized architectural designs and combine cleanly with concrete, wood, and glass. They also contribute to structural fire and seismic resilience and are highly recyclable.",
        ],
      },
    ],
  },
  {
    slug: "choosing-quality-ms-wire-for-your-projects",
    title: "Choosing Quality MS Wire for Your Projects",
    publishedLabel: "Nov 22",
    readTime: "3 min read",
    author: "Murugan Agencies",
    excerpt:
      "Mild steel (MS) wire is essential across construction, fencing, and manufacturing. Learn how gauge, coating, and ductility affect project durability.",
    coverImage: "/images/blog/choosing-quality-ms-wire.webp",
    coverAlt: "Close-up view of a coil of mild steel wire",
    sourceUrl:
      "https://muruganagancies.wixsite.com/murugan-agencies/post/choosing-quality-ms-wire-for-your-projects",
    sections: [
      {
        heading: "Understanding MS Wire",
        paragraphs: [
          "Mild steel (MS) wire is made from low-carbon steel, making it ductile and malleable across construction, manufacturing, and fencing projects.",
        ],
        bullets: [
          {
            label: "Reinforcement",
            detail: "Used in concrete structures to provide additional strength.",
          },
          {
            label: "Fencing",
            detail:
              "Ideal for creating secure, durable barriers around commercial, farm, and industrial properties.",
          },
          {
            label: "Fabrication & General Use",
            detail:
              "Malleable enough for bending and shaping while maintaining reliable tensile strength.",
          },
        ],
      },
      {
        heading: "Factors to Consider When Selecting MS Wire",
        paragraphs: [
          "Always match wire gauge (thickness), surface coating (such as galvanized or PVC-coated finishes for outdoor corrosion protection), and supplier consistency to your application requirements.",
        ],
      },
    ],
  },
] as const;

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return MIGRATED_BLOG_POSTS.find((post) => post.slug === slug);
}
