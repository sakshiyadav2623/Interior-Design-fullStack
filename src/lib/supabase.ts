import { createClient, type SupabaseClient } from '@supabase/supabase-js';

function normalizeEnvValue(raw: string | undefined): string {
  if (!raw) return '';
  return raw.trim().replace(/^["']|["']$/g, '').trim();
}

function resolveSupabaseUrl(raw: string): {
  url: string;
  issue: string | null;
} {
  if (!raw || raw.includes('YOUR_') || raw.includes('MY_')) {
    return {
      url: '',
      issue: 'VITE_SUPABASE_URL',
    };
  }

  // Support both full HTTPS project URLs and bare Supabase project reference IDs
  if (/^[a-z0-9]{15,30}$/i.test(raw)) {
    return {
      url: `https://${raw.toLowerCase()}.supabase.co`,
      issue: null,
    };
  }

  const candidate =
    raw.startsWith('https://') || raw.startsWith('http://')
      ? raw.replace(/\/+$/, '')
      : `https://${raw.replace(/\/+$/, '')}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.hostname !== 'localhost') {
      return {
        url: '',
        issue: 'VITE_SUPABASE_URL (must be an https:// Supabase URL)',
      };
    }
    return { url: parsed.origin, issue: null };
  } catch {
    return {
      url: '',
      issue: 'VITE_SUPABASE_URL (invalid project URL format)',
    };
  }
}

const rawSupabaseUrl = normalizeEnvValue(import.meta.env.VITE_SUPABASE_URL);
const supabasePublishableKey = normalizeEnvValue(
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

const urlCheck = resolveSupabaseUrl(rawSupabaseUrl);

const keyIssue: string | null =
  !supabasePublishableKey ||
  supabasePublishableKey.includes('YOUR_') ||
  supabasePublishableKey.includes('MY_')
    ? 'VITE_SUPABASE_PUBLISHABLE_KEY'
    : supabasePublishableKey.startsWith('sb_secret_')
      ? 'VITE_SUPABASE_PUBLISHABLE_KEY (must be the public/publishable key, never a secret key)'
      : null;

export const supabaseUrl = urlCheck.url;

export const missingSupabaseVars: string[] = [
  ...(urlCheck.issue ? [urlCheck.issue] : []),
  ...(keyIssue ? [keyIssue] : []),
];

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabasePublishableKey && missingSupabaseVars.length === 0
);

const REMEMBER_ME_KEY = 'sahacarah_remember_me';

export function getRememberMePreference(): boolean {
  try {
    const val = window.localStorage.getItem(REMEMBER_ME_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setRememberMePreference(remember: boolean): void {
  try {
    window.localStorage.setItem(REMEMBER_ME_KEY, String(remember));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const dynamicStorage = {
  getItem: (key: string): string | null => {
    try {
      return (
        window.localStorage.getItem(key) ??
        window.sessionStorage.getItem(key)
      );
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      if (getRememberMePreference()) {
        window.localStorage.setItem(key, value);
        window.sessionStorage.removeItem(key);
      } else {
        window.sessionStorage.setItem(key, value);
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage errors
    }
  },
  removeItem: (key: string): void => {
    try {
      window.localStorage.removeItem(key);
      window.sessionStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
        storage: dynamicStorage,
      },
    })
  : null;

export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      `Supabase is not configured. Please verify: ${missingSupabaseVars.join(', ')}`
    );
  }
  return supabase;
}
