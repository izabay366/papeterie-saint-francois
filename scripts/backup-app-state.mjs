// One-time backup of the Supabase app_state row.
// Run from the project folder:  node scripts/backup-app-state.mjs
// The backup is saved on your Desktop (outside the git project) so it is never committed.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const here = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(here, '..');
const envFile = path.join(projectDir, '.env');

const env = {};
for (const line of fs.readFileSync(envFile, 'utf-8').replace(/^\uFEFF/, '').split(/\r?\n/)) {
  const match = line.match(/^\s*(?:export\s+)?([A-Z_]+)\s*=\s*(.*?)\s*$/);
  if (!match) continue;
  let value = match[2];
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    value = value.slice(1, -1);
  } else {
    value = value.replace(/\s+#.*$/, '').trim();
  }
  env[match[1]] = value;
}

if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing from .env');
  process.exit(1);
}

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data, error } = await supabase.from('app_state').select('*').eq('id', 'main').single();
if (error) {
  console.error('Backup failed:', error.message);
  process.exit(1);
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const outFile = path.resolve(projectDir, '..', `app_state-backup-${stamp}.json`);
fs.writeFileSync(outFile, JSON.stringify(data, null, 2), 'utf-8');

console.log('Backup saved to:', outFile);
console.log('Products in backup:', Array.isArray(data.payload?.products) ? data.payload.products.length : 0);
