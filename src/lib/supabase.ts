import { createClient } from '@supabase/supabase-js';

// Environment variables from Vite (.env)
const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
const placeholderSupabaseUrl = 'https://your-project.supabase.co';
const placeholderSupabaseKey = 'your-anon-key-here';

export const supabaseConfigError = !supabaseUrl || supabaseUrl === placeholderSupabaseUrl
  ? 'VITE_SUPABASE_URL is missing or still has the example value in the frontend environment.'
  : !supabaseAnonKey || supabaseAnonKey === placeholderSupabaseKey
    ? 'VITE_SUPABASE_ANON_KEY is missing or still has the example value in the frontend environment.'
    : null;

export const isSupabaseConfigured = supabaseConfigError === null;

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false },
    })
  : null;

