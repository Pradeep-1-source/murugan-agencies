-- Align public catalog strictly to the 3 confirmed products (MS Wire Nails, Steel Rods, MS Wire)
delete from public.products where slug in ('chain-links', 'j-bolts');
delete from public.categories where slug in ('fencing-security', 'industrial-fasteners');

update public.categories set display_order = 1 where slug = 'steel-nails';
update public.categories set display_order = 2 where slug = 'structural-steel';
update public.categories set display_order = 3 where slug = 'industrial-wire';

update public.products set display_order = 1, is_featured = true where slug = 'ms-wire-nails';
update public.products set display_order = 2, is_featured = false where slug = 'steel-rods';
update public.products set display_order = 3, is_featured = false where slug = 'ms-wire';

update public.company_settings
set
  hero_subheadline = 'Leading the way in high-grade steel supply. We provide builders and hardware shops with reliable MS wire nails, steel rods, and MS wire designed for structural durability.',
  tagline = 'Industrial-grade MS wire nails, steel rods, and MS wire supplied for builders and wholesale hardware dealers.',
  business_hours = 'Monday to Friday, 09:00 AM – 06:00 PM'
where id = 1;

update public.seo_settings
set
  site_title = 'Murugan Agencies Madurai | MS Wire Nails, Steel Rods & Hardware Supplier',
  meta_description = 'Murugan Agencies in Madurai, Tamil Nadu — Trusted supplier of MS wire nails, steel rods, and MS wire for builders, hardware stores, and wholesale buyers.',
  og_title = 'Murugan Agencies Madurai | MS Wire Nails & Steel Rods Supplier',
  og_description = 'MS wire nails, steel rods, and MS wire supplied by Murugan Agencies in Melur, Madurai for builders and wholesale hardware dealers.',
  keywords = array['Murugan Agencies', 'MS Wire Nails', 'Steel Nails Supplier', 'Wire Nails Wholesale', 'Steel Rods Supplier', 'MS Wire Supplier', 'Hardware Products Supplier', 'Madurai', 'Tamil Nadu', 'Murugan Agencies Madurai']
where id = 1;
