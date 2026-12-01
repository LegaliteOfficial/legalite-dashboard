/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GRAPHQL_URL?: string
  readonly VITE_LEGALITE_AI_URL?: string
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  readonly VITE_SITE_URL?: string
  /** Development builds only; ignored in production builds. */
  readonly VITE_DEV_BYPASS_AUTH?: string
  readonly VITE_TIME_TRACKER_CHECK_IN_MS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
