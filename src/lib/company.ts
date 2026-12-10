import type {
  ApplicationItem,
  CompanyInfo,
  NavItem,
  ProductCategorySummary,
  ServiceItem,
  StrengthItem,
} from "@/types";

/**
 * Single source of truth for Murugan Agencies business details and copy
 * migrated from: https://muruganagancies.wixsite.com/murugan-agencies
 */
export const COMPANY_INFO: CompanyInfo = {
  name: "Murugan Agencies",
  heroSubheadline:
    "Leading the way in high-grade steel manufacturing. We provide builders and hardware shops with precision-engineered rods, nails, and chain links designed for maximum durability and industrial reliability.",
  tagline:
    "Industrial-grade steel rods, MS wire nails, and hardware components for builders and wholesale dealers.",
  footerTagline: "From Steel to Strength.",
  gstNumber: "33DQVPM8777A1Z9",
  address:
    "Sri Vipul Nagar, Therkutheru, Melur, Madurai, Tamil Nadu - 625122, India",
  addressLines: [
    "Sri Vipul Nagar, Therkutheru,",
    "Melur, Madurai,",
    "Tamil Nadu, 625-122, India",
  ],
  phone: "+91 9944731974",
  email: "muruganagencies@gmail.com",
  instagramHandle: "Muru.ganagencies",
  businessHours: "Mon - Fri: 09:00 - 18:00",
  sourceUrl: "https://muruganagancies.wixsite.com/murugan-agencies",
};

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/#contact" },
];

export const STEEL_NAIL_GALLERY = [
  {
    id: "solo-nail",
    label: "Polished Steel Nail",
    caption: "Finished silver steel nail profile",
    src: "/frames/steel-nail/ezgif-frame-205.jpg",
    alt: "Single polished silver steel nail on dark studio background",
  },
  {
    id: "wix-ms-wire-nails",
    label: "Murugan Wire Nails",
    caption: "MS wire nails packaging & workbench display",
    src: "/images/products/ms-wire-nails.webp",
    alt: "Murugan Agencies MS wire nails packaged for builders and hardware shops",
  },
  {
    id: "wix-wire-nail-supply",
    label: "Bulk Nail Bins",
    caption: "Wholesale wire nail supply inventory",
    src: "/images/products/wire-nail-supply.webp",
    alt: "Bulk MS wire nails in storage bins for hardware dealers",
  },
  {
    id: "nail-batch",
    label: "Nail Finish Batch",
    caption: "High-grade industrial steel nails",
    src: "/frames/steel-nail/ezgif-frame-300.jpg",
    alt: "Collection of finished steel nails",
  },
] as const;

export const PRIMARY_PRODUCT: ProductCategorySummary = {
  id: "ms-wire-nails",
  code: "01",
  name: "MS Wire Nails",
  isPrimary: true,
  verifiedSummary:
    "Reliable fastening solutions for builders and hardware shops. Manufactured and supplied for carpentry, construction, packaging, and general hardware applications.",
  imageSrc: "/images/products/ms-wire-nails.webp",
  imageAlt: "Murugan Agencies MS Wire Nails",
};

export const SECONDARY_PRODUCTS: readonly ProductCategorySummary[] = [
  {
    id: "steel-rods",
    code: "02",
    name: "Steel Rods",
    verifiedSummary:
      "High-grade structural reinforcement for large-scale construction.",
    imageSrc: "/images/products/steel-rods.webp",
    imageAlt: "Bundled Steel Rods supplied by Murugan Agencies",
  },
  {
    id: "chain-links",
    code: "03",
    name: "Chain Links",
    verifiedSummary:
      "Durable security and fencing components for industrial sites.",
    imageSrc: "/images/products/chain-links.webp",
    imageAlt: "Galvanized Chain Link fencing rolls",
  },
  {
    id: "ms-wire",
    code: "04",
    name: "MS Wire",
    verifiedSummary:
      "High-tensile wire for fencing and structural reinforcement.",
    imageSrc: "/images/products/ms-wire.webp",
    imageAlt: "Mild Steel (MS) Wire coil",
  },
  {
    id: "j-bolts",
    code: "05",
    name: "J-Bolts",
    verifiedSummary:
      "Industrial fasteners for heavy-duty mechanical assemblies.",
    imageSrc: "/images/products/j-bolts.webp",
    imageAlt: "Threaded industrial J-Bolts",
  },
];

/**
 * Genuine Manufacturing Excellence & Inquiry Services migrated verbatim from Wix.
 */
export const MANUFACTURING_SERVICES: readonly ServiceItem[] = [
  {
    id: "wire-nail-supply",
    code: "01",
    name: "Wire Nail Supply",
    description:
      "MS wire nails are manufactured and supplied for carpentry, construction, packaging, and general hardware applications. Buyers can submit their required nail sizes, quantities, and delivery location to receive a tailored bulk quotation. The service is suitable for contractors, retailers, and wholesale distributors.",
    imageUrl: "/images/products/wire-nail-supply.webp",
    imageAlt: "Wire Nail Supply bulk inventory at Murugan Agencies",
    sourceUrl:
      "https://muruganagancies.wixsite.com/murugan-agencies/inquiry-services-page",
  },
  {
    id: "steel-rod-supply",
    code: "02",
    name: "Steel Rod Supply",
    description:
      "Murugan Agencies supplies quality steel rods for construction, fabrication, and infrastructure projects. Customers can request product specifications, available sizes, quantities, and bulk pricing through a quote inquiry. Reliable sourcing and wholesale fulfillment support builders, hardware shops, and dealers.",
    imageUrl: "/images/products/steel-rod-supply.webp",
    imageAlt: "Steel Rod Supply stacked bundles for construction",
    sourceUrl:
      "https://muruganagancies.wixsite.com/murugan-agencies/inquiry-services-page",
  },
  {
    id: "chain-link-fencing",
    code: "03",
    name: "Chain Link Fencing",
    description:
      "Murugan Agencies provides durable chain link fencing materials for property boundaries, construction sites, farms, industrial facilities, and security applications. Customers can request mesh dimensions, wire specifications, roll quantities, and bulk delivery pricing. Product recommendations and quotation support help buyers select suitable fencing materials for their project.",
    imageUrl: "/images/products/chain-link-fencing.webp",
    imageAlt: "Chain Link Fencing rolls and boundary mesh",
    sourceUrl:
      "https://muruganagancies.wixsite.com/murugan-agencies/inquiry-services-page",
  },
];

export const APPLICATIONS_LIST: readonly ApplicationItem[] = [
  {
    code: "01",
    title: "Construction",
    summary:
      "Steel nails, structural steel rods, and fastening supplies for builders and infrastructure projects.",
  },
  {
    code: "02",
    title: "Carpentry",
    summary:
      "MS wire nails supplied for carpentry, framing, and timber assembly requirements.",
  },
  {
    code: "03",
    title: "Packaging",
    summary:
      "MS wire nails for crate construction, pallet fastening, and industrial packaging applications.",
  },
  {
    code: "04",
    title: "Hardware Retail",
    summary:
      "Consistent product supply supporting hardware shops and regional retail counters.",
  },
  {
    code: "05",
    title: "Wholesale Supply",
    summary:
      "Bulk fulfillment and quotation support tailored for contractors and wholesale distributors.",
  },
  {
    code: "06",
    title: "Industrial & Fencing Sites",
    summary:
      "Chain link fencing, MS wire, and J-bolts for industrial facilities, farms, and mechanical assemblies.",
  },
];

export const WHY_MURUGAN_STRENGTHS: readonly StrengthItem[] = [
  {
    code: "01",
    title: "Steel nail focused product offering",
    description:
      "Primary focus on MS wire nails for carpentry, construction, packaging, and general hardware applications.",
  },
  {
    code: "02",
    title: "Supporting hardware product range",
    description:
      "Complementary supply of steel rods, chain links, MS wire, and J-bolts alongside our flagship steel nails.",
  },
  {
    code: "03",
    title: "Bulk enquiry support",
    description:
      "Tailored bulk quotations based on required sizes, quantities, and delivery location.",
  },
  {
    code: "04",
    title: "Product availability enquiries",
    description:
      "Direct communication for product specifications, available sizes, and project recommendations.",
  },
  {
    code: "05",
    title: "Customer-focused quotation process",
    description:
      "Reliable sourcing and wholesale fulfillment supporting builders, contractors, hardware shops, and dealers.",
  },
];
