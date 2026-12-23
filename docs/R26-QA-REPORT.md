# r26 QA report

## Delivered
- Added Supabase browser client using only the public publishable key.
- Added persisted email/password sign-in and active-admin identity verification.
- Added isolated `/admin/login` and protected `/admin/*` routes. Storefront chrome is not rendered on admin routes.
- Added responsive Dark Amber admin shell and dashboard.
- Added product listing, search, status filters, draft creation, editing, archive, technical specifications and primary image upload.
- Added category and brand create/activate controls.
- Added database publish readiness flow using the r25 trigger and default variant creation.
- Added setup and deployment instructions.
- No mock products were imported or seeded.

## Automated checks run
- `node scripts/audit-r26.mjs`: 14/14 passed.
- `node scripts/audit-r25.mjs`: 24/24 passed.
- `node scripts/audit-ui.mjs`: 117/117 passed.

## Not verified
- `npm install` did not complete in this build environment within the available execution window; therefore `npm run build` and TypeScript checks were not run.
- Real-browser responsive checks and live sign-in / CRUD against the owner's Supabase project were not run.
- The Supabase project itself was not modified by this r26 source build; the existing r25 migration remains the required schema.

## Owner setup before deployment
1. Run `npm install` to resolve the newly added `@supabase/supabase-js` dependency and refresh `package-lock.json`.
2. Run `npm run audit:r26`, `npm run audit:r25`, `npm run audit:ui` and `npm run build`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to `.env.local` and Vercel environment variables.
4. Deploy and test `/admin/login` using the existing Auth account provisioned in `public.admin_users`.
5. Test category/brand creation, draft product creation, image upload, edit, publish and archive before launch.

## Important limitations
- This is the first functional admin milestone, not the full website CMS. Homepage editor, banner editor, multi-image gallery management and storefront live-catalogue integration remain subsequent milestones.
- The product editor currently manages a primary image, not a full reorderable gallery.
- Categories are currently managed as a flat list in the UI; the database supports parent categories, but hierarchy editing is a later enhancement.
