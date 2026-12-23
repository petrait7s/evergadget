-- EVER GADGET r25 — secure catalogue and storefront CMS foundation.
-- No demo products or fabricated business data are seeded by this migration.

begin;

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------------
-- Shared timestamp trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Single-admin identity. Create the Auth user in Supabase Dashboard first,
-- then insert exactly one active row from the SQL Editor (see docs/R25).
-- Active-admin uniqueness prevents a second active admin account.
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint admin_display_name_nonempty check (length(trim(display_name)) between 1 and 120)
);

create unique index if not exists admin_users_one_active_admin
  on public.admin_users (is_active)
  where is_active = true;

create or replace function public.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users a
    where a.user_id = (select auth.uid())
      and a.is_active = true
  );
$$;

revoke all on function public.is_active_admin() from public;
grant execute on function public.is_active_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Catalogue taxonomy
-- ---------------------------------------------------------------------------
create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  logo_path text,
  website_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint brands_name_nonempty check (length(trim(name)) between 1 and 160),
  constraint brands_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint brands_website_https check (website_url is null or website_url ~ '^https://')
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  description text,
  icon_key text,
  image_path text,
  seo_title text,
  seo_description text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_name_nonempty check (length(trim(name)) between 1 and 160),
  constraint categories_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint categories_not_own_parent check (parent_id is null or parent_id <> id)
);

create index if not exists categories_parent_sort_idx
  on public.categories(parent_id, sort_order);

-- ---------------------------------------------------------------------------
-- Products, variants, images and specifications
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid references public.brands(id) on delete restrict,
  category_id uuid references public.categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  model_number text,
  sku text unique,
  short_description text,
  description text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  currency char(3) not null default 'BDT'
    check (currency ~ '^[A-Z]{3}$'),
  base_price numeric(12,2) check (base_price is null or base_price >= 0),
  compare_at_price numeric(12,2)
    check (compare_at_price is null or compare_at_price >= 0),
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_name_nonempty check (length(trim(name)) between 1 and 240),
  constraint products_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint products_compare_price check (
    compare_at_price is null or base_price is null or compare_at_price >= base_price
  )
);

create index if not exists products_public_listing_idx
  on public.products(status, published_at desc, created_at desc);
create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_brand_idx on public.products(brand_id);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text unique,
  title text not null default 'Default',
  option_values jsonb not null default '{}'::jsonb
    check (jsonb_typeof(option_values) = 'object'),
  price numeric(12,2) not null check (price >= 0),
  compare_at_price numeric(12,2)
    check (compare_at_price is null or compare_at_price >= price),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  track_inventory boolean not null default true,
  is_default boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint product_variants_title_nonempty check (length(trim(title)) between 1 and 160)
);

create index if not exists product_variants_product_idx
  on public.product_variants(product_id, sort_order);
create unique index if not exists product_variants_one_default_per_product
  on public.product_variants(product_id)
  where is_default = true;

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  variant_id uuid references public.product_variants(id) on delete set null,
  storage_path text not null unique,
  alt_text text not null default '',
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint product_images_path_nonempty check (length(trim(storage_path)) > 0)
);

create index if not exists product_images_product_sort_idx
  on public.product_images(product_id, sort_order);
create unique index if not exists product_images_one_primary_per_product
  on public.product_images(product_id)
  where is_primary = true;

create table if not exists public.product_specs (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,
  value text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint product_specs_label_nonempty check (length(trim(label)) between 1 and 120),
  constraint product_specs_value_nonempty check (length(trim(value)) between 1 and 1000),
  unique(product_id, label)
);

create index if not exists product_specs_product_sort_idx
  on public.product_specs(product_id, sort_order);

-- Publishing requires a usable customer-facing record. The admin UI should
-- create a draft first, add its default variant and primary image, then publish.
create or replace function public.validate_product_publish()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'published' then
    if new.category_id is null or not exists (
      select 1 from public.categories c
      where c.id = new.category_id and c.is_active = true
    ) then
      raise exception 'A published product must belong to an active category';
    end if;

    if new.brand_id is not null and not exists (
      select 1 from public.brands b
      where b.id = new.brand_id and b.is_active = true
    ) then
      raise exception 'A published product cannot use an inactive brand';
    end if;

    if not exists (
      select 1 from public.product_variants v
      where v.product_id = new.id and v.is_active = true and v.is_default = true
    ) then
      raise exception 'A published product must have an active default variant';
    end if;

    if not exists (
      select 1 from public.product_images i
      where i.product_id = new.id and i.is_primary = true
    ) then
      raise exception 'A published product must have a primary product image';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists validate_product_publish on public.products;
create trigger validate_product_publish
  before insert or update of status, category_id, brand_id
  on public.products
  for each row execute function public.validate_product_publish();

-- ---------------------------------------------------------------------------
-- Homepage CMS: content is data-driven, not a free-form page builder.
-- ---------------------------------------------------------------------------
create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text not null,
  subtitle text,
  section_type text not null
    check (section_type in ('featured_products', 'category_explorer', 'editorial', 'promo')),
  content jsonb not null default '{}'::jsonb
    check (jsonb_typeof(content) = 'object'),
  is_active boolean not null default false,
  sort_order integer not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint homepage_sections_key_format check (section_key ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint homepage_sections_schedule check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create table if not exists public.homepage_section_products (
  section_id uuid not null references public.homepage_sections(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (section_id, product_id)
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_path text not null,
  mobile_image_path text,
  alt_text text not null default '',
  cta_label text,
  cta_url text,
  is_active boolean not null default false,
  sort_order integer not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint banners_title_nonempty check (length(trim(title)) between 1 and 200),
  constraint banners_schedule check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create table if not exists public.store_settings (
  id boolean primary key default true check (id = true),
  store_name text not null default 'EVER GADGET',
  logo_path text,
  currency char(3) not null default 'BDT' check (currency ~ '^[A-Z]{3}$'),
  contact_email text,
  contact_phone text,
  whatsapp_number text,
  address text,
  social_links jsonb not null default '{}'::jsonb
    check (jsonb_typeof(social_links) = 'object'),
  seo_title text,
  seo_description text,
  announcement_text text,
  announcement_active boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Updated-at triggers
-- ---------------------------------------------------------------------------
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'admin_users', 'brands', 'categories', 'products', 'product_variants',
    'homepage_sections', 'banners', 'store_settings'
  ]
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name
    );
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.admin_users enable row level security;
alter table public.brands enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.product_specs enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.homepage_section_products enable row level security;
alter table public.banners enable row level security;
alter table public.store_settings enable row level security;

-- Admin identity is self-readable only. Provisioning is done by project owner
-- from the Supabase SQL Editor; public signup and self-promotion are forbidden.
create policy "admin can read own identity"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()) and is_active = true);

-- Public read policies expose only active taxonomy and published catalogue.
create policy "public can read active brands"
  on public.brands for select to anon, authenticated
  using (is_active = true);

create policy "public can read active categories"
  on public.categories for select to anon, authenticated
  using (is_active = true);

create policy "public can read published products"
  on public.products for select to anon, authenticated
  using (status = 'published');

create policy "public can read active variants of published products"
  on public.product_variants for select to anon, authenticated
  using (
    is_active = true
    and exists (
      select 1 from public.products p
      where p.id = product_variants.product_id and p.status = 'published'
    )
  );

create policy "public can read images of published products"
  on public.product_images for select to anon, authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_images.product_id and p.status = 'published'
    )
  );

create policy "public can read specs of published products"
  on public.product_specs for select to anon, authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_specs.product_id and p.status = 'published'
    )
  );

create policy "public can read active homepage sections"
  on public.homepage_sections for select to anon, authenticated
  using (
    is_active = true
    and (starts_at is null or starts_at <= now())
    and (ends_at is null or ends_at > now())
  );

create policy "public can read products in active homepage sections"
  on public.homepage_section_products for select to anon, authenticated
  using (
    exists (
      select 1
      from public.homepage_sections s
      join public.products p on p.id = homepage_section_products.product_id
      where s.id = homepage_section_products.section_id
        and s.is_active = true
        and p.status = 'published'
        and (s.starts_at is null or s.starts_at <= now())
        and (s.ends_at is null or s.ends_at > now())
    )
  );

create policy "public can read active banners"
  on public.banners for select to anon, authenticated
  using (
    is_active = true
    and (starts_at is null or starts_at <= now())
    and (ends_at is null or ends_at > now())
  );

create policy "public can read store settings"
  on public.store_settings for select to anon, authenticated
  using (id = true);

-- Authenticated active admin has management rights. These policies do not
-- grant anonymous visitors any write access.
create policy "admin manages brands"
  on public.brands for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages categories"
  on public.categories for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages products"
  on public.products for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages variants"
  on public.product_variants for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages product images"
  on public.product_images for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages product specs"
  on public.product_specs for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages homepage sections"
  on public.homepage_sections for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages homepage section products"
  on public.homepage_section_products for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages banners"
  on public.banners for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "admin manages store settings"
  on public.store_settings for all to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));


-- ---------------------------------------------------------------------------
-- Explicit API grants. RLS remains the row-level authorization boundary.
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.brands, public.categories, public.products,
  public.product_variants, public.product_images, public.product_specs,
  public.homepage_sections, public.homepage_section_products, public.banners,
  public.store_settings to anon, authenticated;

grant select on public.admin_users to authenticated;

grant insert, update, delete on public.brands, public.categories, public.products,
  public.product_variants, public.product_images, public.product_specs,
  public.homepage_sections, public.homepage_section_products, public.banners,
  public.store_settings to authenticated;

-- The admin identity table is intentionally not writable through the public API.
revoke insert, update, delete on public.admin_users from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Storage: public delivery for published product assets; authenticated admin
-- only may upload, replace or remove objects in the product-media bucket.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-media',
  'product-media',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "public can view product media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'product-media');

create policy "admin can upload product media"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'product-media'
    and (select public.is_active_admin())
  );

create policy "admin can update product media"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'product-media'
    and (select public.is_active_admin())
  )
  with check (
    bucket_id = 'product-media'
    and (select public.is_active_admin())
  );

create policy "admin can delete product media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'product-media'
    and (select public.is_active_admin())
  );

-- Empty singleton settings row: owner fills real contact/business details later.
insert into public.store_settings (id, store_name, currency)
values (true, 'EVER GADGET', 'BDT')
on conflict (id) do nothing;

commit;
