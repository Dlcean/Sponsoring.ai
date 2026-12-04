export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** Nom du bucket privé qui stocke photos et documents des athlètes */
export const STORAGE_BUCKET = "athlete-files";

/**
 * Sans variables Supabase, l'app tourne en « mode démo » : pas d'auth,
 * brouillons dans le localStorage. Pratique pour tester l'UI en 30 secondes.
 */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
