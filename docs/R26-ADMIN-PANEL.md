# EVER GADGET r26 — Single-admin catalogue control

## Included
- Isolated `/admin` application shell; the customer storefront header, footer, tabs and routes are not rendered on admin routes.
- Supabase email/password login and persisted session.
- Active-admin identity check against `public.admin_users`; authenticated users without the active row are denied.
- Dashboard counts and recent product updates.
- Product listing, status filters, search, draft creation, edit, archive, technical specifications and primary image upload.
- Category and brand creation plus active/inactive controls.
- Draft-first product workflow. Publishing invokes the existing database trigger, which requires an active category, active default variant and primary image.
- Responsive Dark Amber administration interface and reduced-motion support.
- No mock products are inserted. The production catalogue remains empty until the owner adds real products.

## Environment variables

Configure these in local `.env.local` and Vercel Project → Settings → Environment Variables:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the publishable key (or legacy anon key) only. Never use a service-role/secret key or database password in a VITE_ variable.

## Local run

```bash
npm install
npm run dev
```

Open `/admin/login`. Sign in with the Auth account that has the one active row in `public.admin_users`.

## Existing Supabase setup

r25 migration is already applied. r26 uses these existing tables and policies:
- `admin_users`
- `products`
- `product_images`
- `product_specs`
- `product_variants`
- `categories`
- `brands`

No new SQL migration is required for this r26 implementation.

## Important workflow notes
- Products are saved as drafts first.
- Publish requires an active category, a default active variant and a primary image. The editor creates a default variant if none exists.
- Archive is used instead of hard delete to preserve catalogue identity.
- The product image bucket is public-read and admin-write, as defined in r25.
- Categories and brands are created without invented descriptions, logos or fake catalogue data.
- Existing storefront product data is untouched. Connecting the customer storefront to the new database is a later integration milestone; r26 does not silently replace demo storefront data.

## Deployment

Add the two public environment variables to Vercel, then redeploy. No service-role key is required in the browser. All writes are constrained by Supabase RLS and the active-admin identity row.
