/**
 * Typed access to build-time configuration. Only VITE_* values reach the
 * browser, so nothing secret belongs here.
 */
export const env = {
  graphqlUrl:
    import.meta.env.VITE_GRAPHQL_URL ?? 'https://legalite-backend-production.up.railway.app/graphql',
  aiUrl: import.meta.env.VITE_LEGALITE_AI_URL as string | undefined,
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL as string | undefined,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined,
  /** Public URL of the marketing website, for links back to it. */
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://legalite.com',
}
