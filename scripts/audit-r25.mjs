import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const migrationDir = path.join(root, 'supabase', 'migrations')
const migrationFiles = fs.existsSync(migrationDir)
  ? fs.readdirSync(migrationDir).filter(file => file.endsWith('.sql'))
  : []
const failures = []
const checks = []

function check(label, condition, detail = '') {
  checks.push({ label, passed: Boolean(condition), detail })
  if (!condition) failures.push(label)
}

check('Supabase CLI config exists', fs.existsSync(path.join(root, 'supabase', 'config.toml')))
check('Exactly one r25 migration exists', migrationFiles.length === 1, migrationFiles.join(', '))
const sql = migrationFiles.length
  ? fs.readFileSync(path.join(migrationDir, migrationFiles[0]), 'utf8')
  : ''

for (const table of [
  'admin_users', 'brands', 'categories', 'products', 'product_variants',
  'product_images', 'product_specs', 'homepage_sections',
  'homepage_section_products', 'banners', 'store_settings',
]) {
  check(`Migration defines ${table}`, new RegExp(`create table if not exists public\\.${table}\\b`, 'i').test(sql))
}

check('Single active admin is database-enforced', /unique index[^;]*admin_users_one_active_admin[\s\S]*?where is_active = true/i.test(sql))
check('Admin permission helper is security definer', /function public\.is_active_admin\(\)[\s\S]*?security definer/i.test(sql))
check('RLS enabled on products', /alter table public\.products enable row level security/i.test(sql))
check('Public product read restricted to published', /public can read published products[\s\S]*?using\s*\(\s*status\s*=\s*'published'/i.test(sql))
check('Admin write policy uses active-admin helper', /admin manages products[\s\S]*?public\.is_active_admin\(\)/i.test(sql))
check('Public media bucket configured', /'product-media'[\s\S]*?true[\s\S]*?8388608/i.test(sql))
check('No demo products seeded', !/insert\s+into\s+public\.products/i.test(sql))
check('Database enforces publish readiness', /function public\.validate_product_publish\(\)[\s\S]*?active default variant[\s\S]*?primary product image/i.test(sql))
check('No service-role secret in env example', !/^\s*(?:SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SECRET_KEY|VITE_SUPABASE_SERVICE_ROLE_KEY)\s*=/im.test(fs.readFileSync(path.join(root, '.env.example'), 'utf8')))
check('Public Supabase env declarations exist', /VITE_SUPABASE_URL/.test(fs.readFileSync(path.join(root, '.env.example'), 'utf8')) && /VITE_SUPABASE_PUBLISHABLE_KEY/.test(fs.readFileSync(path.join(root, '.env.example'), 'utf8')))
check('r25 setup documentation exists', fs.existsSync(path.join(root, 'docs', 'R25-BACKEND-FOUNDATION.md')))

for (const item of checks) {
  process.stdout.write(`${item.passed ? 'PASS' : 'FAIL'} ${item.label}${item.detail ? ` — ${item.detail}` : ''}\n`)
}
process.stdout.write(`\nr25 audit: ${checks.filter(item => item.passed).length}/${checks.length} passed\n`)
if (failures.length) process.exitCode = 1
