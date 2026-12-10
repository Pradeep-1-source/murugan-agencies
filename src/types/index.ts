export type NavItem = {
  label: string;
  href: string;
};

export type ProductGalleryItem = {
  url: string;
  alt: string;
};

export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductStatus = "draft" | "published";
export type EnquiryStatus = "new" | "contacted" | "completed";

/**
 * Full Supabase-ready product record (product catalog + image SEO + per-product SEO).
 * Missing commercial fields remain null / empty until client confirmation.
 */
export type SupabaseProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_id: string | null;
  category: string;
  image_url: string;
  image_alt: string;
  gallery: string[];
  gallery_items: ProductGalleryItem[];
  sizes: string[];
  specifications: ProductSpecification[];
  price: number | null;
  is_featured: boolean;
  display_order: number;
  status: ProductStatus;
  seo_title: string;
  meta_description: string;
  seo_slug: string;
  focus_keyword: string;
  secondary_keywords: string[];
  canonical_url: string;
  og_title: string;
  og_description: string;
  social_image: string;
  social_image_alt: string;
  robots_index: boolean;
  created_at: string;
  updated_at?: string;
  source_url: string;
};

export type CategoryRecord = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string | null;
  image_alt: string;
  seo_title: string;
  meta_description: string;
  canonical_url: string;
  is_primary: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
};

export type CompanySettingsRecord = {
  id: number;
  name: string;
  hero_subheadline: string;
  tagline: string;
  footer_tagline: string;
  gst_number: string;
  address: string;
  phone: string;
  email: string;
  instagram_handle: string;
  business_hours: string;
  source_url: string;
  updated_at?: string;
};

export type SeoSettingsRecord = {
  id: number;
  site_title: string;
  meta_description: string;
  keywords: string[];
  canonical_url: string;
  default_og_image: string;
  default_og_image_alt: string;
  og_title: string;
  og_description: string;
  twitter_card_image: string;
  twitter_card_image_alt: string;
  robots_index: boolean;
  robots_follow: boolean;
  organization_name: string;
  organization_logo: string;
  google_site_verification: string;
  google_analytics_id: string;
  updated_at?: string;
};

export type EnquiryRecord = {
  id: string;
  first_name: string;
  last_name: string;
  company_name: string;
  email: string;
  phone: string;
  product_id: string | null;
  product_selection: string;
  required_quantity: string;
  delivery_location: string;
  inquiry_details: string;
  status: EnquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at?: string;
};

export type ProductImageMapEntry = {
  key: string;
  localPath: string;
  folder: "products" | "categories" | "blog" | "company";
  originalWixMediaId: string;
  originalWixUrl: string;
  width: number;
  height: number;
  mappedTo: string;
};

export type ServiceItem = {
  id: string;
  code: string;
  name: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  sourceUrl: string;
};

export type BlogPostSection = {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly { label: string; detail: string }[];
};

export type BlogPost = {
  slug: string;
  title: string;
  publishedLabel: string;
  readTime: string;
  author: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  sourceUrl: string;
  sections: readonly BlogPostSection[];
};

export type ProductCategorySummary = {
  id: string;
  code: string;
  name: string;
  isPrimary?: boolean;
  verifiedSummary: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type ApplicationItem = {
  code: string;
  title: string;
  summary: string;
};

export type StrengthItem = {
  code: string;
  title: string;
  description: string;
};

export type CompanyInfo = {
  name: string;
  heroSubheadline: string;
  tagline: string;
  footerTagline: string;
  gstNumber: string;
  address: string;
  addressLines: readonly string[];
  phone: string;
  email: string;
  instagramHandle: string;
  businessHours: string;
  sourceUrl: string;
};

export type EnquiryFormPayload = {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  phone: string;
  productSelection: string;
  requiredQuantity: string;
  deliveryLocation: string;
  inquiryDetails: string;
};
