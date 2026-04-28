import { createClient } from "@supabase/supabase-js";

/**
 * Serwerowy klient Supabase do użycia w API routes.
 * Używa service_role key — pełne uprawnienia, OMIJA RLS.
 * NIGDY nie eksportować do client-side.
 */
export function createServerSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Brak konfiguracji Supabase. Sprawdź NEXT_PUBLIC_SUPABASE_URL i SUPABASE_SERVICE_ROLE_KEY w .env.local"
    );
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
