import type { Database } from "@repo/types/database";
import type { SupabaseClient as BaseSupabaseClient } from "@supabase/supabase-js";

export type { Database };
export type SupabaseClient = BaseSupabaseClient<Database>;
