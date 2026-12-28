'use client'

import { createContext, useContext } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { IconProps } from './header-icons'

/**
 * Which site's navigation the header renders. `<Header />` defaults to
 * www.pingcap.com; the Japanese Developer Hub passes the pingcap.co.jp menu so
 * the header matches that site.
 *
 * Kept in its own small module so `Header` can read it without statically
 * importing the (lazily loaded) `HeaderMenus` bundle.
 */

// ─── Menu content ─────────────────────────────────────────────────────────────

export interface DropdownItem {
  label: string
  href: string
  icon?: LucideIcon | React.FC<IconProps> | string
  description?: string
  /** Custom badge label shown next to the item label, e.g. 'New'. */
  badges?: string
}

export interface DropdownSection {
  title?: string
  titleHref?: string
  description?: string
  /** Shown after the other sections in the mobile menu, whatever its desktop position. */
  mobileLast?: boolean
  items: DropdownItem[]
}

export interface MenuCta {
  label: string
  href: string
}

/** One bordered product panel in the Product mega-menu's top row. */
export interface ProductPanel {
  title: string
  subtitle: string
  description: string
  cta: MenuCta
  badge?: string
  /** Spans two grid columns, gets the red accent rule and the deployment cards. */
  wide?: boolean
  cardsLabel?: string
  cards?: DropdownItem[]
}

/** Full-width row under the panels, e.g. the Pricing banner. */
export interface ProductBanner {
  icon: LucideIcon | React.FC<IconProps>
  title: string
  description: string
  cta: MenuCta
}

/**
 * Desktop-only layout for the Product menu (panels + links column + banner).
 * Mobile keeps rendering the plain `sections` list below.
 */
export interface ProductMenu {
  panels: ProductPanel[]
  links: DropdownSection
  banner: ProductBanner
}

export interface NavDropdown {
  label: string
  translateX?: string
  panelWidth?: string
  featured?: {
    description: string
    cta: MenuCta
  }
  /** When set, both desktop and mobile render the panel layout instead of `sections`. */
  product?: ProductMenu
  sections?: DropdownSection[]
}

// ─── Top-level nav row ────────────────────────────────────────────────────────

export interface NavDropdownLite {
  label: string
  kind: 'dropdown'
  /** The trigger is also a link (pingcap.co.jp's プロダクト goes to /tidb/). */
  href?: string
  /** Full-width menu positioned against the header (the Product mega-menu). */
  fullWidth?: boolean
}

export interface NavLinkLite {
  label: string
  kind: 'link'
  href: string
  external?: boolean
}

export type NavItemLite = NavDropdownLite | NavLinkLite

export interface HeaderSite {
  /** Desktop nav row and mobile list, in order. */
  navItems: NavItemLite[]
  /** Contents of the dropdowns in `navItems`; null uses the www.pingcap.com menus. */
  dropdowns: NavDropdown[] | null
  logoHref: string
  /** Host whose links open in place; every other host opens in a new tab. */
  internalHost: string
  showHelloBar: boolean
  showLanguageSwitcher: boolean
  /** Sign In row at the end of the mobile menu. */
  showMobileSignIn: boolean
  signIn: MenuCta
  startFree: MenuCta
  labels: { mainNav: string; openMenu: string; closeMenu: string }
  /** Extra classes for the desktop nav row, e.g. a smaller size where labels run long. */
  navClassName?: string
  /** BCP 47 language of the menu, set on the <header>, e.g. 'ja'. */
  lang?: string
  /** Extra classes for the <header> itself. */
  headerClassName?: string
  /** Extra classes for the desktop Sign In link and Start for Free button. */
  signInClassName?: string
  startFreeClassName?: string
  /** Extra classes for every desktop dropdown box. */
  dropdownClassName?: string
  /** Extra classes for the column dropdowns (not the full-width Product menu). */
  columnsClassName?: string
  /** Extra classes for the mobile menu. */
  mobileClassName?: string
}

export const WWW_HEADER_SITE: HeaderSite = {
  navItems: [
    { label: 'AI', kind: 'dropdown' },
    { label: 'Product', kind: 'dropdown', fullWidth: true },
    { label: 'Solutions', kind: 'dropdown' },
    { label: 'Resources', kind: 'dropdown' },
    { label: 'Company', kind: 'dropdown' },
    { label: 'Docs', kind: 'link', href: 'https://docs.pingcap.com/', external: true },
  ],
  dropdowns: null,
  logoHref: '/',
  internalHost: 'www.pingcap.com',
  showHelloBar: true,
  showLanguageSwitcher: true,
  showMobileSignIn: true,
  signIn: { label: 'Sign In', href: 'https://tidbcloud.com/signin' },
  startFree: { label: 'Start for Free', href: 'https://tidbcloud.com/free-trial/' },
  labels: { mainNav: 'Main navigation', openMenu: 'Open menu', closeMenu: 'Close menu' },
}

export const HeaderSiteContext = createContext<HeaderSite>(WWW_HEADER_SITE)

export function useHeaderSite(): HeaderSite {
  return useContext(HeaderSiteContext)
}

const ABSOLUTE_URL_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:|^\/\//

/** True when `href` leaves the header's own site (opens in a new tab). */
export function isExternalForSite(href: string | undefined, internalHost: string): boolean {
  if (!href || !ABSOLUTE_URL_RE.test(href)) return false
  if (/^(mailto|tel|sms):/.test(href)) return false
  try {
    return new URL(href, `https://${internalHost}`).hostname !== internalHost
  } catch {
    return false
  }
}

/** Link props for the current header site: new tab for other hosts. */
export function useSiteLinkProps() {
  const { internalHost } = useHeaderSite()
  return (href?: string) =>
    isExternalForSite(href, internalHost) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
