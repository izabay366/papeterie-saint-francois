import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL?.trim();
const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD?.trim();

if (!url || !key || !email || !password) {
  throw new Error('Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL, and ADMIN_PASSWORD.');
}

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data, error: listError } = await supabase.auth.admin.listUsers({ perPage: 1000 });
if (listError) throw listError;

const existing = data.users.find((user) => user.email?.trim().toLowerCase() === email);
const result = existing
  ? await supabase.auth.admin.updateUserById(existing.id, {
      email,
      password,
      email_confirm: true,
    })
  : await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

if (result.error) throw result.error;

console.log(existing ? 'Updated owner account.' : 'Created owner account.');
