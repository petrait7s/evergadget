# r27 QA report

## Delivered
- Searchable, filterable, sortable product manager.
- Desktop product table and mobile compact list.
- Category, brand, primary image, price, status, updated date and aggregate variant stock display.
- Bulk selection and archive.
- CSV export for current filtered results.
- Removed the duplicate `useLocation` import and unused `supabaseConfigured` import that were corrected during the r26 local build.

## Automated checks run in the authoring environment
- `node scripts/audit-r27.mjs`: 14/14 passed.
- `node scripts/audit-r26.mjs`: 14/14 passed.
- `node scripts/audit-r25.mjs`: 24/24 passed.
- `node scripts/audit-ui.mjs`: 117/117 passed.

## Not verified
- Production TypeScript/Vite build was not run in this environment because dependency installation did not complete before timeout.
- Real-browser checks and live Supabase CRUD were not run.
- The package manifest has no new r27 dependencies. Run `npm install` locally to ensure the lockfile is in sync with the already-required r26 Supabase SDK.
- No database migration is required for r27; it reads the existing r25 tables and variant inventory fields.

## Inventory scope
The list displays aggregate stock across active variants with `track_inventory=true`. Stock editing and an auditable stock movement ledger are not included yet; those should be implemented as a dedicated inventory workflow.

## Data integrity
No mock products are seeded or imported. Bulk action is archive-only and preserves product records. CSV export includes only the currently filtered catalogue rows.
