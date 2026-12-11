-- Murugan Agencies — Initial Database Schema, Storage Bucket, Indexes & Row Level Security
-- Safe to run on a fresh Supabase PostgreSQL instance.

create extension if not exists "pgcrypto";

-- Automatic updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. Authorized Admin Users Table (no public registration)
create table if not exists public.admin_users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default timezone('utc', now())
);

-- Helper function used across RLS policies to verify authenticated admin identity
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users au
    where au.id = auth.uid()
      and au.role = 'admin'
  );
$$;

-- 2. Categories Table
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  image_url text,
  image_alt text not null default '',
  seo_title text,
  meta_description text,
  canonical_url text,
  is_primary boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_categories_updated_at on public.categories;
create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

create index if not exists idx_categories_slug on public.categories (slug);
create index if not exists idx_categories_order on public.categories (display_order asc, name asc);

-- 3. Products Table (including per-product SEO & Image metadata)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  category_id uuid references public.categories (id) on delete set null,
  category text not null,
  image_url text not null default '',
  image_alt text not null default '',
  gallery jsonb not null default '[]'::jsonb,
  sizes text[] not null default '{}',
  specifications jsonb not null default '[]'::jsonb,
  price numeric(12, 2),
  is_featured boolean not null default false,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  -- Per-product SEO columns
  seo_title text,
  meta_description text,
  seo_slug text unique,
  focus_keyword text,
  secondary_keywords text[] not null default '{}',
  canonical_url text,
  og_title text,
  og_description text,
  social_image text,
  social_image_alt text,
  robots_index boolean not null default true,
  source_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

create index if not exists idx_products_slug on public.products (slug);
create index if not exists idx_products_seo_slug on public.products (seo_slug);
create index if not exists idx_products_category_id on public.products (category_id);
create index if not exists idx_products_status_order on public.products (status, is_featured desc, display_order asc);

-- 4. Enquiries Table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  company_name text not null,
  email text not null,
  phone text not null,
  product_id uuid references public.products (id) on delete set null,
  product_selection text not null,
  required_quantity text not null,
  delivery_location text not null,
  inquiry_details text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'completed')),
  admin_notes text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

create index if not exists idx_enquiries_status_created on public.enquiries (status, created_at desc);
create index if not exists idx_enquiries_product_id on public.enquiries (product_id);

-- 5. Company Settings Singleton Table
create table if not exists public.company_settings (
  id integer primary key default 1 check (id = 1),
  name text not null,
  hero_subheadline text not null default '',
  tagline text not null default '',
  footer_tagline text not null default '',
  gst_number text not null default '',
  address text not null default '',
  phone text not null default '',
  email text not null default '',
  instagram_handle text not null default '',
  business_hours text not null default '',
  source_url text not null default '',
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_company_settings_updated_at on public.company_settings;
create trigger trg_company_settings_updated_at
  before update on public.company_settings
  for each row execute function public.set_updated_at();

-- 6. SEO Settings Singleton Table
create table if not exists public.seo_settings (
  id integer primary key default 1 check (id = 1),
  site_title text not null,
  meta_description text not null default '',
  keywords text[] not null default '{}',
  canonical_url text not null default '',
  default_og_image text not null default '',
  default_og_image_alt text not null default '',
  og_title text not null default '',
  og_description text not null default '',
  twitter_card_image text not null default '',
  twitter_card_image_alt text not null default '',
  robots_index boolean not null default true,
  robots_follow boolean not null default true,
  organization_name text not null,
  organization_logo text not null default '',
  google_site_verification text not null default '',
  google_analytics_id text not null default '',
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_seo_settings_updated_at on public.seo_settings;
create trigger trg_seo_settings_updated_at
  before update on public.seo_settings
  for each row execute function public.set_updated_at();

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================

alter table public.admin_users enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.enquiries enable row level security;
alter table public.company_settings enable row level security;
alter table public.seo_settings enable row level security;

-- admin_users: authenticated admins can only inspect their own record
drop policy if exists "admin_users_select_self" on public.admin_users;
create policy "admin_users_select_self"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = id);

-- categories: public read, admin write
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "categories_admin_all" on public.categories;
create policy "categories_admin_all"
  on public.categories for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- products: public reads ONLY published rows; admins can read & manage all rows
drop policy if exists "products_public_read_published" on public.products;
create policy "products_public_read_published"
  on public.products for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "products_admin_all" on public.products;
create policy "products_admin_all"
  on public.products for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- enquiries: public may ONLY insert new enquiries with status='new'; admins read/update/delete
drop policy if exists "enquiries_public_insert" on public.enquiries;
create policy "enquiries_public_insert"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "enquiries_admin_select" on public.enquiries;
create policy "enquiries_admin_select"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "enquiries_admin_update" on public.enquiries;
create policy "enquiries_admin_update"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "enquiries_admin_delete" on public.enquiries;
create policy "enquiries_admin_delete"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

-- company_settings: public read-only, admin write
drop policy if exists "company_settings_public_read" on public.company_settings;
create policy "company_settings_public_read"
  on public.company_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "company_settings_admin_all" on public.company_settings;
create policy "company_settings_admin_all"
  on public.company_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- seo_settings: public read-only for rendering metadata; only admins can insert/update/delete
drop policy if exists "seo_settings_public_read" on public.seo_settings;
create policy "seo_settings_public_read"
  on public.seo_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "seo_settings_admin_all" on public.seo_settings;
create policy "seo_settings_admin_all"
  on public.seo_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Explicit role table privileges (all anon/authenticated access remains gated by RLS policies above)
grant usage on schema public to anon, authenticated, service_role;
grant select on public.categories, public.products, public.company_settings, public.seo_settings to anon, authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select on public.admin_users to authenticated;
grant all on public.categories, public.products, public.enquiries, public.company_settings, public.seo_settings to authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

-- =============================================================================
-- SUPABASE STORAGE BUCKET & POLICIES (Product & SEO Images)
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'product-images');

drop policy if exists "product_images_admin_insert" on storage.objects;
create policy "product_images_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "product_images_admin_update" on storage.objects;
create policy "product_images_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "product_images_admin_delete" on storage.objects;
create policy "product_images_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
