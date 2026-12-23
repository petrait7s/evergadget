# EVER GADGET r25 — Backend Foundation

## Scope

r25 prepares the existing r24 storefront for a single-owner product and website CMS. It does **not** replace the React storefront and does not add a customer order/payment backend.

Included:
- PostgreSQL catalogue schema for a new, empty production catalogue.
- Single active admin identity with a database-enforced one-active-admin constraint.
- Row Level Security (RLS) for public published-catalogue reads and authenticated admin writes.
- Product, variant, image, specification, brand and category tables.
- Homepage sections, section-product placement, banners and public store settings.
- Public `product-media` storage bucket; only the active admin can upload, update or delete.
- Supabase CLI project configuration and setup instructions.

Not included yet:
- Admin UI and login screens.
- Supabase JavaScript client integration.
- Product CRUD UI and website CMS UI.
- Existing mock product import (intentionally excluded).
- Checkout, orders, payments, inventory movements, customers or staff roles.
- Real business details, product data, pricing or images.

## Repository structure

```text
supabase/
  config.toml
  migrations/
    20261223000100_ever_gadget_catalogue_foundation.sql
```

## 1. Create/link the Supabase project

The owner creates the Supabase project in the dashboard. Do not send database passwords, service-role keys or access tokens in chat or commit them to Git.

Install/use the Supabase CLI from the project root:

```bash
npx supabase --version
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
```

The project ref is visible in Supabase Dashboard → Project Settings → General. `supabase link` may request the database password in the terminal. Enter it there; do not put it in source control.

## 2. Review and apply the migration

Review the SQL file before applying. It creates an empty catalogue; it does not seed sample products.

```bash
npx supabase db push
```

Alternatively, copy the migration SQL into Supabase Dashboard → SQL Editor and run it once. Prefer CLI migrations for repeatable deployments. Do not run the same migration manually and then attempt to apply it again without reconciling migration history.

After applying, verify these tables exist in Table Editor:
- `admin_users`
- `brands`
- `categories`
- `products`
- `product_variants`
- `product_images`
- `product_specs`
- `homepage_sections`
- `homepage_section_products`
- `banners`
- `store_settings`

Verify Storage contains the `product-media` bucket.

## 3. Create the single Super Admin

Public email/password signup must remain disabled in Supabase Dashboard → Authentication → Providers → Email (disable new user signups). The local `supabase/config.toml` setting is for local Supabase environments; it does not by itself change the hosted project's dashboard setting.

1. In Supabase Dashboard → Authentication → Users, create/invite the one owner account.
2. Confirm the account and copy its Auth user UUID.
3. Open SQL Editor and run this statement, replacing the UUID and display name:

```sql
insert into public.admin_users (user_id, display_name, is_active)
values ('YOUR-AUTH-USER-UUID', 'Store Owner', true);
```

The partial unique index allows only one active admin row. The `admin_users` table has no public API insert/update/delete grants. Do not add a second active user. If the owner account must be replaced, deactivate the existing row from SQL Editor first, then provision the replacement.

The admin identity is checked by `public.is_active_admin()`. Admin CRUD policies use this function. Public users cannot promote themselves or create admin rows.

## 4. Configure frontend environment (later integration phase)

Add these values to local `.env.local` and the Vercel project's Environment Variables when the frontend Supabase client is implemented:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

The publishable/legacy anon key is intended for browser use with RLS. It is not a secret. Never expose:
- `service_role` key
- Supabase secret key
- Database password
- Supabase access token

r25 only adds typed environment declarations and examples; the customer storefront is not connected to Supabase yet. The actual SDK/client and data adapter are intentionally deferred to the admin-auth/product integration phase so the existing mock storefront is not accidentally left in a half-connected state.

## 5. Data and security model

### Public reads
- Active categories and brands.
- Published products only.
- Active variants belonging to published products.
- Images and specifications belonging to published products.
- Active, currently scheduled homepage sections and banners.
- The single public store settings row.

### Admin writes
An authenticated user must also have the single active row in `admin_users`. RLS then permits catalogue and CMS writes. Authentication alone is not sufficient.

### Product publishing
The database rejects publishing unless the product belongs to an active category, any assigned brand is active, an active default variant exists, and a primary image exists. The admin UI must create a product as `draft`, add these records, then publish it. Do not publish placeholder records.

### Product images
`product-media` is a public-read bucket because storefront images must be deliverable without login. Upload, update and delete are restricted to the active admin. Use generated storage paths, validate file type/size, and store only paths in `product_images`.

### Catalogue identity
Products use UUID primary keys and unique slugs. SKUs are unique when supplied. Variants carry their own SKU, price and stock quantity. Existing numeric mock IDs are not imported or reused.

## 6. Verify after migration

Run these checks in Supabase SQL Editor:

```sql
select table_name
from information_schema.tables
where table_schema = 'public'
order by table_name;

select id, store_name, currency
from public.store_settings;

select count(*) as product_count
from public.products;

select id, name, public
from storage.buckets
where id = 'product-media';
```

Expected initial product count: `0`.

Test RLS with a non-admin/anonymous session before launch:
- Anonymous select can see only active taxonomy and published product records.
- Anonymous insert/update/delete must fail.
- Authenticated user without an active `admin_users` row must not write.
- The single active admin can manage catalogue and CMS records.

## 7. Next implementation phase — r26

Once the owner has applied the migration and provisioned the admin account:
1. Add `@supabase/supabase-js` and generate typed database definitions.
2. Build a single-admin login route and protected `/admin` area.
3. Add session handling and server/RLS permission checks.
4. Build Product CRUD, Category CRUD and Brand CRUD.
5. Connect the product-media upload flow.
6. Keep the storefront on its current catalogue until r28, when the new verified catalogue is ready to replace mock data.

## Current deployment status

The existing Vercel deployment remains a static frontend. Creating a Supabase project does not automatically connect it. The migration must be applied and the public environment variables configured before frontend integration. No production backend connection is claimed by this r25 source package.
