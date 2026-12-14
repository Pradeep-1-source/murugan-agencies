-- Murugan Agencies — Genuine Migrated Content Seed
-- Source of truth: https://muruganagancies.wixsite.com/murugan-agencies
-- Note: Prices and unconfirmed SKU sizes remain null/empty; no invented ratings or claims.

-- 1. Categories
insert into public.categories (
  name,
  slug,
  description,
  image_url,
  image_alt,
  seo_title,
  meta_description,
  is_primary,
  display_order
) values
(
  'Steel Nails',
  'steel-nails',
  'Primary product line: MS Wire Nails manufactured and supplied for carpentry, construction, packaging, and general hardware applications.',
  '/images/categories/ms-wire-nails.webp',
  'Murugan Agencies MS Wire Nails packaged for builders and hardware shops',
  'Steel Nails & MS Wire Nails | Murugan Agencies Madurai',
  'Steel nails manufacturer and wholesale supplier of MS wire nails for construction, carpentry, packaging, and hardware dealers in Madurai.',
  true,
  1
),
(
  'Structural Steel',
  'structural-steel',
  'High-grade steel rods for large-scale construction, fabrication, and infrastructure reinforcement projects.',
  '/images/categories/steel-rods.webp',
  'Bundled steel rods supplied by Murugan Agencies for construction',
  'Steel Rods Supply | Structural Steel — Murugan Agencies',
  'Quality steel rods for construction, fabrication, and infrastructure projects with bulk quotation support from Murugan Agencies.',
  false,
  2
),
(
  'Industrial Wire',
  'industrial-wire',
  'High-tensile mild steel (MS) wire for fencing and structural reinforcement requirements.',
  '/images/categories/ms-wire.webp',
  'High-tensile mild steel MS wire coil',
  'MS Wire Supplier | Mild Steel Wire — Murugan Agencies',
  'High-tensile mild steel (MS) wire supplied for fencing, structural reinforcement, and general hardware projects.',
  false,
  3
)
on conflict (slug) do nothing;

-- 2. Genuine Products
insert into public.products (
  name,
  slug,
  description,
  category_id,
  category,
  image_url,
  image_alt,
  gallery,
  sizes,
  specifications,
  price,
  is_featured,
  display_order,
  status,
  seo_title,
  meta_description,
  seo_slug,
  focus_keyword,
  secondary_keywords,
  og_title,
  og_description,
  social_image,
  social_image_alt,
  robots_index,
  source_url
)
select
  'MS Wire Nails',
  'ms-wire-nails',
  'Reliable fastening solutions for builders and hardware shops. MS wire nails are manufactured and supplied for carpentry, construction, packaging, and general hardware applications. Buyers can submit required nail sizes, quantities, and delivery location for a tailored bulk quotation.',
  c.id,
  'Steel Nails',
  '/images/products/ms-wire-nails.webp',
  'Murugan Agencies MS Wire Nails packaged in industrial boxes for builders and hardware shops',
  '[
    {"url": "/frames/steel-nail/ezgif-frame-205.jpg", "alt": "Single polished silver steel nail on dark graphite studio surface"},
    {"url": "/images/products/ms-wire-nails.webp", "alt": "Murugan Agencies MS Wire Nails packaged in branded supply boxes"},
    {"url": "/images/products/wire-nail-supply.webp", "alt": "Bulk MS wire nails in storage bins ready for wholesale dispatch"},
    {"url": "/frames/steel-nail/ezgif-frame-300.jpg", "alt": "Finished mild steel wire nails alongside industrial steel range"}
  ]'::jsonb,
  '{}',
  '[]'::jsonb,
  null,
  true,
  1,
  'published',
  'Steel Nails & MS Wire Nails | Murugan Agencies Wholesale Supply',
  'MS wire nails and industrial steel nails supplied for carpentry, construction, packaging, and hardware stores. Request a tailored bulk quote from Murugan Agencies.',
  'ms-wire-nails',
  'MS Wire Nails',
  array['Steel Nails Manufacturer', 'Industrial Steel Nails', 'Wire Nails Supplier', 'Steel Nails Wholesale'],
  'MS Wire Nails & Steel Nails | Murugan Agencies',
  'Precision-engineered MS wire nails for builders, contractors, carpentry, and hardware shops in Madurai.',
  '/images/products/ms-wire-nails.webp',
  'Murugan Agencies MS Wire Nails primary product display',
  true,
  'https://muruganagancies.wixsite.com/murugan-agencies'
from public.categories c where c.slug = 'steel-nails'
on conflict (slug) do nothing;

insert into public.products (
  name,
  slug,
  description,
  category_id,
  category,
  image_url,
  image_alt,
  gallery,
  sizes,
  specifications,
  price,
  is_featured,
  display_order,
  status,
  seo_title,
  meta_description,
  seo_slug,
  focus_keyword,
  secondary_keywords,
  og_title,
  og_description,
  social_image,
  social_image_alt,
  robots_index,
  source_url
)
select
  'Steel Rods',
  'steel-rods',
  'High-grade structural reinforcement for large-scale construction, fabrication, and infrastructure projects. Customers can request product specifications, available sizes, quantities, and bulk pricing through a quote inquiry.',
  c.id,
  'Structural Steel',
  '/images/products/steel-rods.webp',
  'Bundled high-grade steel rods for construction and structural reinforcement',
  '[
    {"url": "/images/products/steel-rods.webp", "alt": "Bundled steel rods at Murugan Agencies yard"},
    {"url": "/images/products/steel-rod-supply.webp", "alt": "Stacked steel rods ready for wholesale dispatch"}
  ]'::jsonb,
  '{}',
  '[]'::jsonb,
  null,
  false,
  2,
  'published',
  'Steel Rods for Construction & Fabrication | Murugan Agencies',
  'Quality steel rods supplied for construction, fabrication, and infrastructure projects. Request specifications and bulk quotation from Murugan Agencies.',
  'steel-rods',
  'Steel Rods',
  array['Construction Steel Rods', 'Structural Reinforcement Rods', 'Steel Rod Supply Madurai'],
  'Steel Rods | Murugan Agencies',
  'High-grade steel rods supporting builders, fabrication workshops, and hardware dealers.',
  '/images/products/steel-rods.webp',
  'Bundled steel rods supplied by Murugan Agencies',
  true,
  'https://muruganagancies.wixsite.com/murugan-agencies'
from public.categories c where c.slug = 'structural-steel'
on conflict (slug) do nothing;

insert into public.products (
  name,
  slug,
  description,
  category_id,
  category,
  image_url,
  image_alt,
  gallery,
  sizes,
  specifications,
  price,
  is_featured,
  display_order,
  status,
  seo_title,
  meta_description,
  seo_slug,
  focus_keyword,
  secondary_keywords,
  og_title,
  og_description,
  social_image,
  social_image_alt,
  robots_index,
  source_url
)
select
  'MS Wire',
  'ms-wire',
  'High-tensile wire for fencing and structural reinforcement across construction, manufacturing, and general hardware requirements.',
  c.id,
  'Industrial Wire',
  '/images/products/ms-wire.webp',
  'Coiled mild steel (MS) wire supplied for construction and fencing',
  '[
    {"url": "/images/products/ms-wire.webp", "alt": "High-tensile mild steel MS wire coil"}
  ]'::jsonb,
  '{}',
  '[]'::jsonb,
  null,
  false,
  3,
  'published',
  'MS Wire (Mild Steel Wire) Supplier | Murugan Agencies',
  'High-tensile mild steel (MS) wire for fencing, structural reinforcement, construction, and general hardware applications.',
  'ms-wire',
  'MS Wire',
  array['Mild Steel Wire', 'MS Binding Wire', 'Industrial MS Wire'],
  'MS Wire | Murugan Agencies',
  'High-tensile MS wire supplied for construction, fencing, and industrial applications.',
  '/images/products/ms-wire.webp',
  'Mild steel MS wire coil',
  true,
  'https://muruganagancies.wixsite.com/murugan-agencies'
from public.categories c where c.slug = 'industrial-wire'
on conflict (slug) do nothing;

-- 3. Company Settings Singleton
insert into public.company_settings (
  id,
  name,
  hero_subheadline,
  tagline,
  footer_tagline,
  gst_number,
  address,
  phone,
  email,
  instagram_handle,
  business_hours,
  source_url
) values (
  1,
  'Murugan Agencies',
  'Leading the way in high-grade steel supply. We provide builders and hardware shops with reliable MS wire nails, steel rods, and MS wire designed for structural durability.',
  'Industrial-grade MS wire nails, steel rods, and MS wire supplied for builders and wholesale hardware dealers.',
  'From Steel to Strength.',
  '33DQVPM8777A1Z9',
  'Sri Vipul Nagar, Therkutheru, Melur, Madurai, Tamil Nadu - 625122, India',
  '+91 9944731974',
  'muruganagencies@gmail.com',
  'Muru.ganagencies',
  'Monday to Friday, 09:00 AM – 06:00 PM',
  'https://muruganagancies.wixsite.com/murugan-agencies'
)
on conflict (id) do nothing;

-- 4. Global SEO Settings Singleton (Analytics disabled until valid client-owned IDs are added)
insert into public.seo_settings (
  id,
  site_title,
  meta_description,
  keywords,
  canonical_url,
  default_og_image,
  default_og_image_alt,
  og_title,
  og_description,
  twitter_card_image,
  twitter_card_image_alt,
  robots_index,
  robots_follow,
  organization_name,
  organization_logo,
  google_site_verification,
  google_analytics_id
) values (
  1,
  'Murugan Agencies Madurai | MS Wire Nails, Steel Rods & Hardware Supplier',
  'Murugan Agencies in Madurai, Tamil Nadu — Trusted supplier of MS wire nails, steel rods, and MS wire for builders, hardware stores, and wholesale buyers.',
  array['Murugan Agencies', 'MS Wire Nails', 'Steel Nails Supplier', 'Wire Nails Wholesale', 'Steel Rods Supplier', 'MS Wire Supplier', 'Hardware Products Supplier', 'Madurai', 'Tamil Nadu', 'Murugan Agencies Madurai'],
  '',
  '/images/products/ms-wire-nails.webp',
  'Murugan Agencies MS Wire Nails and industrial steel products',
  'Murugan Agencies Madurai | MS Wire Nails & Steel Rods Supplier',
  'MS wire nails, steel rods, and MS wire supplied by Murugan Agencies in Melur, Madurai for builders and wholesale hardware dealers.',
  '/images/products/ms-wire-nails.webp',
  'Murugan Agencies MS Wire Nails primary showcase',
  true,
  true,
  'Murugan Agencies',
  '/images/company/murugan-logo.png',
  '',
  ''
)
on conflict (id) do nothing;
