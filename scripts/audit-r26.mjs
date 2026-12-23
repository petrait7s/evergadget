import fs from 'node:fs'
import path from 'node:path'
const root=process.cwd()
const checks=[]
function check(name,ok){checks.push([name,!!ok])}
const app=fs.readFileSync(path.join(root,'src/admin/AdminApp.tsx'),'utf8')
const auth=fs.readFileSync(path.join(root,'src/admin/AdminAuth.tsx'),'utf8')
const client=fs.readFileSync(path.join(root,'src/lib/supabase.ts'),'utf8')
const main=fs.readFileSync(path.join(root,'src/App.tsx'),'utf8')
const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'))
check('Supabase SDK dependency declared',!!pkg.dependencies['@supabase/supabase-js'])
check('Supabase client uses publishable key',/VITE_SUPABASE_PUBLISHABLE_KEY/.test(client))
check('No service-role key in browser client',!/service_role|sb_secret_/i.test(client))
check('Email/password login implemented',/signInWithPassword/.test(auth))
check('Admin identity checked against admin_users',/from\('admin_users'\)/.test(auth))
check('Inactive/non-admin account denied',/Admin access not assigned/.test(app))
check('Admin route isolated from storefront chrome',/isAdminRoute/.test(main))
check('Product create/edit UI exists',/function ProductEditor/.test(app))
check('Product image upload uses product-media bucket',/storage\.from\('product-media'\)\.upload/.test(app))
check('Product specs management exists',/product_specs/.test(app))
check('Category and brand management exists',/TaxonomyManager/.test(app))
check('Archive instead of destructive delete',/status:'archived'/.test(app))
check('Draft/publish workflow exists',/Save & publish/.test(app))
check('No demo product seeding',!/insert\s+into\s+public\.products/i.test(app))
for(const [name,ok] of checks) process.stdout.write(`${ok?'PASS':'FAIL'} ${name}\n`)
process.stdout.write(`\nr26 audit: ${checks.filter(x=>x[1]).length}/${checks.length} passed\n`)
if(checks.some(x=>!x[1]))process.exitCode=1
