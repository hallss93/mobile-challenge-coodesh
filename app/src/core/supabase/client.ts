import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

const extras = (Constants.expoConfig?.extra ?? {}) as Record<string, string | undefined>;
const SUPABASE_URL = (extras.SUPABASE_URL ?? process.env.SUPABASE_URL)?.trim();
const SUPABASE_ANON_KEY = (extras.SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY)?.trim();

console.log('Supabase env', { SUPABASE_URL, SUPABASE_ANON_KEY });

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn(
    'Supabase url ou chave anônima não configuradas. Use um .env com SUPABASE_URL e SUPABASE_ANON_KEY.',
  );
}

export const supabase = createClient(
  SUPABASE_URL ?? 'https://placeholder.supabase.co',
  SUPABASE_ANON_KEY ?? 'public-anon-key',
);
