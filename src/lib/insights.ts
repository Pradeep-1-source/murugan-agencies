import type { BlogPost } from "@/types";

/**
 * Genuine blog articles migrated from:
 * https://muruganagancies.wixsite.com/murugan-agencies/blog
 */
export const MIGRATED_BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "the-importance-of-reliable-chain-links-in-building",
    title: "The Importance of Reliable Chain Links in Building",
    publishedLabel: "Nov 22",
    readTime: "3 min read",
    author: "Murugan Agencies",
    excerpt:
      "In construction, chain links play a crucial role in ensuring structural integrity and safety across fencing, suspension systems, and larger assemblies.",
    coverImage: "/images/blog/chain-links-building.webp",
    coverAlt: "Close-up view of a strong chain link used in construction",
    sourceUrl:
      "https://muruganagancies.wixsite.com/murugan-agencies/post/the-importance-of-reliable-chain-links-in-building",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "In the world of construction, the strength and reliability of materials can make or break a project. Among these materials, chain links play a crucial role in ensuring structural integrity and safety. Whether used in fencing, suspension systems, or as part of a larger assembly, the quality of chain links can significantly impact the overall performance of a building.",
        ],
      },
      {
        heading: "Understanding Chain Links & Types",
        paragraphs: [
          "Chain links are interconnected metal rings that form a flexible and strong structure. They are commonly made from materials such as steel, aluminum, or other alloys, depending on the intended use to provide support, security, and stability.",
        ],
        bullets: [
          {
            label: "Steel Chain Links",
            detail:
              "Known for their strength and durability, steel chain links are often used in heavy-duty applications such as construction sites and industrial settings.",
          },
          {
            label: "Aluminum Chain Links",
            detail:
              "Lighter and resistant to corrosion, making them suitable for outdoor applications where weight is a concern.",
          },
          {
            label: "Plastic / Coated Options",
            detail:
              "Used where lightweight barriers or corrosion protection are prioritized.",
          },
        ],
      },
      {
        heading: "Applications & Benefits in Construction",
        paragraphs: [
          "Reliable chain links are used across site fencing (offering visibility, cost-effectiveness, and multi-year durability), suspension systems for cranes and hoists, and structural load distribution assemblies.",
        ],
        bullets: [
          {
            label: "Enhanced Safety",
            detail:
              "High-quality chain links reduce failure risks on active construction sites.",
          },
          {
            label: "Increased Longevity",
            detail:
              "Durable chain links minimize replacement frequency and project downtime.",
          },
          {
            label: "Key Selection Factors",
            detail:
              "Evaluate material quality, expected load capacity, corrosion resistance for outdoor use, and appropriate size and thickness.",
          },
        ],
      },
    ],
  },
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
