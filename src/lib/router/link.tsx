import { forwardRef, type AnchorHTMLAttributes } from 'react'
import { Link as RouterLink } from 'react-router-dom'

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
  replace?: boolean
  /** Accepted for call-site compatibility; routes are code-split on demand. */
  prefetch?: boolean | null
  scroll?: boolean
}

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i

/**
 * Thin wrapper over react-router's Link that keeps the `href` prop used
 * across the app. Absolute URLs, mailto:/tel: links and fragment-only links
 * render a plain anchor.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, replace, prefetch: _prefetch, scroll: _scroll, ...rest },
  ref,
) {
  if (EXTERNAL.test(href) || href.startsWith('#')) {
    return <a ref={ref} href={href} {...rest} />
  }
  return <RouterLink ref={ref} to={href} replace={replace} {...rest} />
})

export default Link
