import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

interface CreateSupabaseClientOptions {
  supabaseUrl: string;
  supabaseAnonKey: string;
  storage?: {
    getItem: (key: string) => string | null | Promise<string | null>;
    setItem: (key: string, value: string) => void | Promise<void>;
    removeItem: (key: string) => void | Promise<void>;
  };
}

export function createSupabaseClient({
  supabaseUrl,
  supabaseAnonKey,
  storage,
}: CreateSupabaseClientOptions) {
  return createClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      ...(storage
        ? {
            storage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
          }
        : {
            persistSession: false,
          }),
    },
  });
}
