# EVER GADGET r27 — Product Manager

## What changed
- Reworked `/admin/products` into a catalogue-first workspace.
- Added product count/status filters, text search, category and brand filters, and sorting.
- Added product image thumbnails and category/brand columns.
- Added read-only aggregate stock visibility from active, tracked product variants.
- Added multi-select and bulk archive.
- Added CSV export of the currently filtered result set.
- Added a compact mobile product list while retaining a detailed desktop table.
- No mock products are created or imported.

## Inventory note
The r25 schema stores stock at `product_variants.stock_quantity`. r27 displays the aggregate across active variants that have `track_inventory=true`. It does not yet provide stock editing or a stock movement ledger; those should be built as a separate inventory workflow to preserve stock auditability.

## Deployment
No database migration is required for r27. The implementation reads existing r25 tables and policies. Run `npm install`, `npm run audit:r27`, `npm run audit:r26`, `npm run audit:r25`, `npm run audit:ui`, and `npm run build` before pushing.
