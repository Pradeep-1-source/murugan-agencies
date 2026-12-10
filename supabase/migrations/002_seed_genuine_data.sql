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
  'Fencing & Security',
  'fencing-security',
  'Durable chain link fencing materials for property boundaries, construction sites, farms, and industrial facilities.',
  '/images/categories/chain-links.webp',
  'Galvanized chain link fencing rolls by Murugan Agencies',
  'Chain Link Fencing Materials | Murugan Agencies Madurai',
  'Durable chain link fencing rolls for property boundaries, farms, construction sites, and industrial facilities.',
  false,
  3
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
  4
),
(
  'Industrial Fasteners',
  'industrial-fasteners',
  'Industrial J-bolts for heavy-duty mechanical assemblies and structural anchoring.',
  '/images/categories/j-bolts.webp',
  'Threaded industrial J-bolts for heavy-duty assemblies',
  'Industrial J-Bolts | Heavy-Duty Fasteners — Murugan Agencies',
  'Threaded industrial J-bolts for structural anchoring and heavy-duty mechanical assemblies supplied by Murugan Agencies.',
  false,
  5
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
  'Chain Links',
  'chain-links',
  'Durable security and fencing components for property boundaries, construction sites, farms, industrial facilities, and security applications. Customers can request mesh dimensions, wire specifications, roll quantities, and bulk delivery pricing.',
  c.id,
  'Fencing & Security',
  '/images/products/chain-links.webp',
  'Galvanized chain link fencing mesh rolls supplied by Murugan Agencies',
  '[
    {"url": "/images/products/chain-links.webp", "alt": "Galvanized chain link mesh roll closeup"},
    {"url": "/images/products/chain-link-fencing.webp", "alt": "Rows of chain link fencing rolls in stock"}
  ]'::jsonb,
  '{}',
  '[]'::jsonb,
  null,
  false,
  3,
  'published',
  'Chain Links & Fencing Mesh Rolls | Murugan Agencies',
  'Durable chain link fencing materials for property boundaries, construction sites, farms, and industrial facilities from Murugan Agencies.',
  'chain-links',
  'Chain Links',
  array['Chain Link Fencing', 'Boundary Fencing Mesh', 'Industrial Fencing Supply'],
  'Chain Links | Murugan Agencies',
  'Durable chain link fencing rolls for industrial, agricultural, and construction boundaries.',
  '/images/products/chain-links.webp',
  'Chain link fencing rolls by Murugan Agencies',
  true,
  'https://muruganagancies.wixsite.com/murugan-agencies'
from public.categories c where c.slug = 'fencing-security'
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
  4,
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
  'J-Bolts',
  'j-bolts',
  'Industrial fasteners for heavy-duty mechanical assemblies and structural anchoring requirements.',
  c.id,
  'Industrial Fasteners',
  '/images/products/j-bolts.webp',
  'Threaded steel J-bolts for structural anchoring and heavy-duty mechanical assemblies',
  '[
    {"url": "/images/products/j-bolts.webp", "alt": "Threaded industrial J-bolts"}
  ]'::jsonb,
  '{}',
  '[]'::jsonb,
  null,
  false,
  5,
  'published',
  'Industrial J-Bolts & Anchoring Fasteners | Murugan Agencies',
  'Industrial J-bolts for structural anchoring and heavy-duty mechanical assemblies supplied by Murugan Agencies.',
  'j-bolts',
  'J-Bolts',
  array['Industrial J-Bolts', 'Anchor J-Bolts', 'Hardware Fasteners'],
  'J-Bolts | Murugan Agencies',
  'Heavy-duty threaded J-bolts for structural anchoring and industrial hardware.',
  '/images/products/j-bolts.webp',
  'Threaded industrial J-bolts',
  true,
  'https://muruganagancies.wixsite.com/murugan-agencies'
from public.categories c where c.slug = 'industrial-fasteners'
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
  'Leading the way in high-grade steel manufacturing. We provide builders and hardware shops with precision-engineered rods, nails, and chain links designed for maximum durability and industrial reliability.',
  'Industrial-grade steel rods, MS wire nails, and hardware components for builders and wholesale dealers.',
  'From Steel to Strength.',
  '33DQVPM8777A1Z9',
  'Sri Vipul Nagar, Therkutheru, Melur, Madurai, Tamil Nadu - 625122, India',
  '+91 9944731974',
  'muruganagencies@gmail.com',
  'Muru.ganagencies',
  'Mon - Fri: 09:00 - 18:00',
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
  'Murugan Agencies | Industrial Steel Nails & Hardware Supply',
  'Industrial-grade MS wire nails (steel nails), steel rods, chain links, MS wire, and J-bolts supplied in Madurai, Tamil Nadu for builders and hardware dealers.',
  array['Steel Nails Manufacturer', 'MS Wire Nails', 'Industrial Steel Nails', 'Wire Nails Supplier', 'Steel Nails Wholesale', 'Steel Rods', 'Chain Links', 'MS Wire', 'J-Bolts', 'Murugan Agencies'],
  '',
  '/images/products/ms-wire-nails.webp',
  'Murugan Agencies MS Wire Nails and industrial steel products',
  'Murugan Agencies | Engineered Steel Nails & Industrial Supply',
  'Precision-engineered MS wire nails, steel rods, chain links, MS wire, and J-bolts for builders and wholesale hardware dealers.',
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
