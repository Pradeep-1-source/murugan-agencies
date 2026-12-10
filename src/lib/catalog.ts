import type { CategoryRecord, SupabaseProduct } from "@/types";

export const INITIAL_CATEGORIES: readonly CategoryRecord[] = [
  {
    id: "cat-steel-nails",
    name: "Steel Nails",
    slug: "steel-nails",
    description:
      "Primary product line: MS Wire Nails manufactured and supplied for carpentry, construction, packaging, and general hardware applications.",
    image_url: "/images/categories/ms-wire-nails.webp",
    image_alt: "Murugan Agencies MS Wire Nails packaged for builders and hardware shops",
    seo_title: "Steel Nails & MS Wire Nails | Murugan Agencies Madurai",
    meta_description:
      "Steel nails manufacturer and wholesale supplier of MS wire nails for construction, carpentry, packaging, and hardware dealers in Madurai.",
    canonical_url: "",
    is_primary: true,
    display_order: 1,
  },
  {
    id: "cat-structural-steel",
    name: "Structural Steel",
    slug: "structural-steel",
    description:
      "High-grade steel rods for large-scale construction, fabrication, and infrastructure reinforcement projects.",
    image_url: "/images/categories/steel-rods.webp",
    image_alt: "Bundled steel rods supplied by Murugan Agencies for construction",
    seo_title: "Steel Rods Supply | Structural Steel — Murugan Agencies",
    meta_description:
      "Quality steel rods for construction, fabrication, and infrastructure projects with bulk quotation support from Murugan Agencies.",
    canonical_url: "",
    is_primary: false,
    display_order: 2,
  },
  {
    id: "cat-fencing-security",
    name: "Fencing & Security",
    slug: "fencing-security",
    description:
      "Durable chain link fencing materials for property boundaries, construction sites, farms, and industrial facilities.",
    image_url: "/images/categories/chain-links.webp",
    image_alt: "Galvanized chain link fencing rolls by Murugan Agencies",
    seo_title: "Chain Link Fencing Materials | Murugan Agencies Madurai",
    meta_description:
      "Durable chain link fencing rolls for property boundaries, farms, construction sites, and industrial facilities.",
    canonical_url: "",
    is_primary: false,
    display_order: 3,
  },
  {
    id: "cat-industrial-wire",
    name: "Industrial Wire",
    slug: "industrial-wire",
    description:
      "High-tensile mild steel (MS) wire for fencing and structural reinforcement requirements.",
    image_url: "/images/categories/ms-wire.webp",
    image_alt: "High-tensile mild steel MS wire coil",
    seo_title: "MS Wire Supplier | Mild Steel Wire — Murugan Agencies",
    meta_description:
      "High-tensile mild steel (MS) wire supplied for fencing, structural reinforcement, and general hardware projects.",
    canonical_url: "",
    is_primary: false,
    display_order: 4,
  },
  {
    id: "cat-industrial-fasteners",
    name: "Industrial Fasteners",
    slug: "industrial-fasteners",
    description:
      "Industrial J-bolts for heavy-duty mechanical assemblies and structural anchoring.",
    image_url: "/images/categories/j-bolts.webp",
    image_alt: "Threaded industrial J-bolts for heavy-duty assemblies",
    seo_title: "Industrial J-Bolts | Heavy-Duty Fasteners — Murugan Agencies",
    meta_description:
      "Threaded industrial J-bolts for structural anchoring and heavy-duty mechanical assemblies supplied by Murugan Agencies.",
    canonical_url: "",
    is_primary: false,
    display_order: 5,
  },
];

/**
 * Genuine Murugan Agencies product catalog migrated from:
 * https://muruganagancies.wixsite.com/murugan-agencies
 *
 * Prepared in Supabase-compatible structure; sizes and prices remain empty/null
 * because exact SKUs and prices are not listed on the source website.
 */
export const SUPABASE_READY_PRODUCTS: readonly SupabaseProduct[] = [
  {
    id: "prod-ms-wire-nails",
    name: "MS Wire Nails",
    slug: "ms-wire-nails",
    description:
      "Reliable fastening solutions for builders and hardware shops. MS wire nails are manufactured and supplied for carpentry, construction, packaging, and general hardware applications. Buyers can submit required nail sizes, quantities, and delivery location for a tailored bulk quotation.",
    category_id: "cat-steel-nails",
    category: "Steel Nails",
    image_url: "/images/products/ms-wire-nails.webp",
    image_alt:
      "Murugan Agencies MS Wire Nails packaged in industrial boxes for builders and hardware shops",
    gallery: [
      "/frames/steel-nail/ezgif-frame-205.jpg",
      "/images/products/ms-wire-nails.webp",
      "/images/products/wire-nail-supply.webp",
      "/frames/steel-nail/ezgif-frame-300.jpg",
    ],
    gallery_items: [
      {
        url: "/frames/steel-nail/ezgif-frame-205.jpg",
        alt: "Single polished silver steel nail on dark graphite studio surface",
      },
      {
        url: "/images/products/ms-wire-nails.webp",
        alt: "Murugan Agencies MS Wire Nails packaged in branded supply boxes",
      },
      {
        url: "/images/products/wire-nail-supply.webp",
        alt: "Bulk MS wire nails in storage bins ready for wholesale dispatch",
      },
      {
        url: "/frames/steel-nail/ezgif-frame-300.jpg",
        alt: "Finished mild steel wire nails alongside industrial steel range",
      },
    ],
    sizes: [],
    specifications: [],
    price: null,
    is_featured: true,
    display_order: 1,
    status: "published",
    seo_title: "Steel Nails & MS Wire Nails | Murugan Agencies Wholesale Supply",
    meta_description:
      "MS wire nails and industrial steel nails supplied for carpentry, construction, packaging, and hardware stores. Request a tailored bulk quote from Murugan Agencies.",
    seo_slug: "ms-wire-nails",
    focus_keyword: "MS Wire Nails",
    secondary_keywords: [
      "Steel Nails Manufacturer",
      "Industrial Steel Nails",
      "Wire Nails Supplier",
      "Steel Nails Wholesale",
    ],
    canonical_url: "",
    og_title: "MS Wire Nails & Steel Nails | Murugan Agencies",
    og_description:
      "Precision-engineered MS wire nails for builders, contractors, carpentry, and hardware shops in Madurai.",
    social_image: "/images/products/ms-wire-nails.webp",
    social_image_alt: "Murugan Agencies MS Wire Nails primary product display",
    robots_index: true,
    created_at: "2026-11-22T00:00:00.000Z",
    source_url: "https://muruganagancies.wixsite.com/murugan-agencies",
  },
  {
    id: "prod-steel-rods",
    name: "Steel Rods",
    slug: "steel-rods",
    description:
      "High-grade structural reinforcement for large-scale construction, fabrication, and infrastructure projects. Customers can request product specifications, available sizes, quantities, and bulk pricing through a quote inquiry.",
    category_id: "cat-structural-steel",
    category: "Structural Steel",
    image_url: "/images/products/steel-rods.webp",
    image_alt: "Bundled high-grade steel rods for construction and structural reinforcement",
    gallery: [
      "/images/products/steel-rods.webp",
      "/images/products/steel-rod-supply.webp",
    ],
    gallery_items: [
      {
        url: "/images/products/steel-rods.webp",
        alt: "Bundled steel rods at Murugan Agencies yard",
      },
      {
        url: "/images/products/steel-rod-supply.webp",
        alt: "Stacked steel rods ready for wholesale dispatch",
      },
    ],
    sizes: [],
    specifications: [],
    price: null,
    is_featured: false,
    display_order: 2,
    status: "published",
    seo_title: "Steel Rods for Construction & Fabrication | Murugan Agencies",
    meta_description:
      "Quality steel rods supplied for construction, fabrication, and infrastructure projects. Request specifications and bulk quotation from Murugan Agencies.",
    seo_slug: "steel-rods",
    focus_keyword: "Steel Rods",
    secondary_keywords: [
      "Construction Steel Rods",
      "Structural Reinforcement Rods",
      "Steel Rod Supply Madurai",
    ],
    canonical_url: "",
    og_title: "Steel Rods | Murugan Agencies",
    og_description:
      "High-grade steel rods supporting builders, fabrication workshops, and hardware dealers.",
    social_image: "/images/products/steel-rods.webp",
    social_image_alt: "Bundled steel rods supplied by Murugan Agencies",
    robots_index: true,
    created_at: "2026-11-22T00:00:00.000Z",
    source_url: "https://muruganagancies.wixsite.com/murugan-agencies",
  },
  {
    id: "prod-chain-links",
    name: "Chain Links",
    slug: "chain-links",
    description:
      "Durable security and fencing components for property boundaries, construction sites, farms, industrial facilities, and security applications. Customers can request mesh dimensions, wire specifications, roll quantities, and bulk delivery pricing.",
    category_id: "cat-fencing-security",
    category: "Fencing & Security",
    image_url: "/images/products/chain-links.webp",
    image_alt: "Galvanized chain link fencing mesh rolls supplied by Murugan Agencies",
    gallery: [
      "/images/products/chain-links.webp",
      "/images/products/chain-link-fencing.webp",
    ],
    gallery_items: [
      {
        url: "/images/products/chain-links.webp",
        alt: "Galvanized chain link mesh roll closeup",
      },
      {
        url: "/images/products/chain-link-fencing.webp",
        alt: "Rows of chain link fencing rolls in stock",
      },
    ],
    sizes: [],
    specifications: [],
    price: null,
    is_featured: false,
    display_order: 3,
    status: "published",
    seo_title: "Chain Links & Fencing Mesh Rolls | Murugan Agencies",
    meta_description:
      "Durable chain link fencing materials for property boundaries, construction sites, farms, and industrial facilities from Murugan Agencies.",
    seo_slug: "chain-links",
    focus_keyword: "Chain Links",
    secondary_keywords: [
      "Chain Link Fencing",
      "Boundary Fencing Mesh",
      "Industrial Fencing Supply",
    ],
    canonical_url: "",
    og_title: "Chain Links | Murugan Agencies",
    og_description:
      "Durable chain link fencing rolls for industrial, agricultural, and construction boundaries.",
    social_image: "/images/products/chain-links.webp",
    social_image_alt: "Chain link fencing rolls by Murugan Agencies",
    robots_index: true,
    created_at: "2026-11-22T00:00:00.000Z",
    source_url: "https://muruganagancies.wixsite.com/murugan-agencies",
  },
  {
    id: "prod-ms-wire",
    name: "MS Wire",
    slug: "ms-wire",
    description:
      "High-tensile wire for fencing and structural reinforcement across construction, manufacturing, and general hardware requirements.",
    category_id: "cat-industrial-wire",
    category: "Industrial Wire",
    image_url: "/images/products/ms-wire.webp",
    image_alt: "Coiled mild steel (MS) wire supplied for construction and fencing",
    gallery: ["/images/products/ms-wire.webp"],
    gallery_items: [
      {
        url: "/images/products/ms-wire.webp",
        alt: "High-tensile mild steel MS wire coil",
      },
    ],
    sizes: [],
    specifications: [],
    price: null,
    is_featured: false,
    display_order: 4,
    status: "published",
    seo_title: "MS Wire (Mild Steel Wire) Supplier | Murugan Agencies",
    meta_description:
      "High-tensile mild steel (MS) wire for fencing, structural reinforcement, construction, and general hardware applications.",
    seo_slug: "ms-wire",
    focus_keyword: "MS Wire",
    secondary_keywords: ["Mild Steel Wire", "MS Binding Wire", "Industrial MS Wire"],
    canonical_url: "",
    og_title: "MS Wire | Murugan Agencies",
    og_description:
      "High-tensile MS wire supplied for construction, fencing, and industrial applications.",
    social_image: "/images/products/ms-wire.webp",
    social_image_alt: "Mild steel MS wire coil",
    robots_index: true,
    created_at: "2026-11-22T00:00:00.000Z",
    source_url: "https://muruganagancies.wixsite.com/murugan-agencies",
  },
  {
    id: "prod-j-bolts",
    name: "J-Bolts",
    slug: "j-bolts",
    description:
      "Industrial fasteners for heavy-duty mechanical assemblies and structural anchoring requirements.",
    category_id: "cat-industrial-fasteners",
    category: "Industrial Fasteners",
    image_url: "/images/products/j-bolts.webp",
    image_alt:
      "Threaded steel J-bolts for structural anchoring and heavy-duty mechanical assemblies",
    gallery: ["/images/products/j-bolts.webp"],
    gallery_items: [
      {
        url: "/images/products/j-bolts.webp",
        alt: "Threaded industrial J-bolts",
      },
    ],
    sizes: [],
    specifications: [],
    price: null,
    is_featured: false,
    display_order: 5,
    status: "published",
    seo_title: "Industrial J-Bolts & Anchoring Fasteners | Murugan Agencies",
    meta_description:
      "Industrial J-bolts for structural anchoring and heavy-duty mechanical assemblies supplied by Murugan Agencies.",
    seo_slug: "j-bolts",
    focus_keyword: "J-Bolts",
    secondary_keywords: ["Industrial J-Bolts", "Anchor J-Bolts", "Hardware Fasteners"],
    canonical_url: "",
    og_title: "J-Bolts | Murugan Agencies",
    og_description:
      "Heavy-duty threaded J-bolts for structural anchoring and industrial hardware.",
    social_image: "/images/products/j-bolts.webp",
    social_image_alt: "Threaded industrial J-bolts",
    robots_index: true,
    created_at: "2026-11-22T00:00:00.000Z",
    source_url: "https://muruganagancies.wixsite.com/murugan-agencies",
  },
] as const;

export function getProductBySlug(slug: string): SupabaseProduct | undefined {
  return SUPABASE_READY_PRODUCTS.find(
    (p) => p.slug === slug || p.seo_slug === slug
  );
}

/**
 * Unrelated Wix template demo items found on the source site and
 * deliberately EXCLUDED from migration. Listed for manual client confirmation.
 */
export const EXCLUDED_WIX_DEMO_ITEMS = {
  demoStoreProductsUrl:
    "https://muruganagancies.wixsite.com/murugan-agencies/category/all-products",
  demoStoreProducts: [
    "Ceramic Flower Vase (₹270.00)",
    "Minimalist Tote Bag (₹20.00)",
    "Hydrating Eye Serum - Pre Order (₹56.00)",
    "Knitted Golf Sweater (₹275.00)",
    "Round Eyeglasses (₹80.00)",
    "Solid Wood Chair (₹690.00)",
    "Foaming Facial Cleanser (₹85.00)",
    "Baseball Cap (₹129.00 / Sale ₹68.00)",
    "Stainless Steel Water Bottle (₹199.00)",
    "Essential Oil Diffuser (₹119.00)",
    "Textured Loop Earrings (₹269.00)",
    "Crew T-Shirt (₹120.00)",
  ],
  demoPortfolioUrl:
    "https://muruganagancies.wixsite.com/murugan-agencies/portfolio",
  demoPortfolioProjects: [
    "01 Modern Interiors",
    "02 Seasonal Lookbook",
    "03 Branding Campaign",
    "04 Editorial Portraits",
    "05 Design Objects",
    "06 Contemporary Homes",
  ],
  suspectTestimonials: [
    "David Miller, Structural Engineer",
    "Sarah Jenkins, Hardware Shop Owner",
    "Robert Chen, Industrial Fabricator",
  ],
} as const;
