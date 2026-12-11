-- Remove Chain Links product and Fencing & Security category from live database
delete from public.products where slug = 'chain-links';
delete from public.categories where slug = 'fencing-security';

-- Re-sequence remaining product and category display orders cleanly
update public.categories set display_order = 3 where slug = 'industrial-wire';
update public.categories set display_order = 4 where slug = 'industrial-fasteners';

update public.products set display_order = 3 where slug = 'ms-wire';
update public.products set display_order = 4 where slug = 'j-bolts';

-- Clean Chain Links mentions from company_settings & seo_settings if seeded previously
update public.company_settings
set hero_subheadline = 'Leading the way in high-grade steel manufacturing. We provide builders and hardware shops with precision-engineered rods, nails, wire, and fasteners designed for maximum durability and industrial reliability.'
where id = 1;

update public.seo_settings
set
  meta_description = 'Industrial-grade MS wire nails (steel nails), steel rods, MS wire, and J-bolts supplied in Madurai, Tamil Nadu for builders and hardware dealers.',
  og_description = 'Precision-engineered MS wire nails, steel rods, MS wire, and J-bolts for builders and wholesale hardware dealers.',
  keywords = array_remove(keywords, 'Chain Links')
where id = 1;
