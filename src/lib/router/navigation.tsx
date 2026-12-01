import { useCallback, useMemo } from 'react'
import {
  Navigate,
  useLocation,
  useNavigate,
  useParams as useRouterParams,
  useSearchParams as useRouterSearchParams,
} from 'react-router-dom'

export interface NavigateOptions {
  /** Accepted for call-site compatibility; scroll position is the router's default. */
  scroll?: boolean
}

export interface AppRouter {
  push: (href: string, options?: NavigateOptions) => void
  replace: (href: string, options?: NavigateOptions) => void
  back: () => void
  forward: () => void
  /** Data is fetched by Apollo hooks, so there is no server tree to refresh. */
  refresh: () => void
  prefetch: (href: string) => void
}

export function useRouter(): AppRouter {
  const navigate = useNavigate()
  const push = useCallback((href: string) => navigate(href), [navigate])
  const replace = useCallback((href: string) => navigate(href, { replace: true }), [navigate])
  const back = useCallback(() => navigate(-1), [navigate])
  const forward = useCallback(() => navigate(1), [navigate])
  return useMemo(
    () => ({ push, replace, back, forward, refresh: () => {}, prefetch: () => {} }),
    [push, replace, back, forward],
  )
}

export function usePathname(): string {
  return useLocation().pathname
}

/** The current query string, read-only (the same shape Next returned). */
export function useSearchParams(): URLSearchParams {
  const [params] = useRouterSearchParams()
  return params
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string>>(): T {
  return useRouterParams() as T
}

/** Render-time redirect. Use in place of Next's `redirect()`. */
export function Redirect({ to }: { to: string }) {
  return <Navigate to={to} replace />
}
