'use client'

import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { GhostButton } from './GhostButton'
import { HelloBar } from './HelloBar'
import { PrimaryButton } from './PrimaryButton'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import type { LanguageControl } from '@/lib/languages'
import { cn } from '@/lib/utils'
import { navHref, navText, type NavLocale } from '@/lib/site-nav-i18n'
import { HeaderLanguageSwitcher } from './HeaderLanguageSwitcher'
import {
  HeaderSiteContext,
  WWW_HEADER_SITE,
  isExternalForSite,
  useHeaderSite,
  type HeaderSite,
  type NavDropdownLite,
  type NavItemLite,
} from './header-site'

const HeaderMegaMenu = dynamic(() => import('./HeaderMenus').then((mod) => mod.HeaderMegaMenu))
const HeaderMobileMenu = dynamic(() => import('./HeaderMenus').then((mod) => mod.HeaderMobileMenu))

function isDropdown(item: NavItemLite): item is NavDropdownLite {
  return item.kind === 'dropdown'
}

// With the language selector in the row, the nav items run out of room below
// 1150px, so they close up (12px -> 8px -> 4px a side). The AI pill keeps its
// own padding. Measured to keep the row from overflowing down to 1024px.
const NAV_ITEM_NARROW_PADDING = 'max-[1149px]:px-2 max-[1099px]:px-1'

function Navbar({ locale }: { locale: NavLocale }) {
  const site = useHeaderSite()
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const preloadMenus = () => {
    ;(HeaderMegaMenu as unknown as { preload?: () => void }).preload?.()
  }

  const openMenu = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    preloadMenus()
    setOpenDropdown(label)
  }

  const closeMenuSoon = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 100)
  }

  return (
    <ul
      className={cn(
        'hidden lg:flex items-center gap-1 text-base font-medium text-text-inverse',
        site.navClassName
      )}
    >
      {site.navItems.map((item) =>
        isDropdown(item) ? (
          <li
            key={item.label}
            // The Product menu spans the container width and is positioned
            // against the <header>, so its item must not be a containing block.
            className={item.fullWidth ? undefined : 'relative'}
            onMouseEnter={() => openMenu(item.label)}
            onMouseLeave={closeMenuSoon}
            onFocus={() => openMenu(item.label)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setOpenDropdown(null)
              }
            }}
          >
            {item.href ? (
              // A trigger that is also a link (pingcap.co.jp's プロダクト → /tidb/).
              <a
                href={navHref(locale, item.href)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 whitespace-nowrap transition-colors duration-150 hover:text-carbon-400',
                  NAV_ITEM_NARROW_PADDING
                )}
              >
                {navText(locale, item.label)}
              </a>
            ) : (
              <button
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 whitespace-nowrap transition-colors duration-150 cursor-pointer',
                  item.label === 'AI'
                    ? 'bg-brand-red-primary text-text-inverse h-5 mr-3'
                    : cn('hover:text-carbon-400', NAV_ITEM_NARROW_PADDING)
                )}
              >
                {item.label === 'AI' && (
                  <span className="inline-block w-1 h-1 rounded-full bg-white animate-pulse" />
                )}
                {navText(locale, item.label)}
              </button>
            )}
            {openDropdown === item.label && <HeaderMegaMenu label={item.label} locale={locale} />}
          </li>
        ) : (
          <li key={item.label}>
            <a
              href={navHref(locale, item.href)}
              {...(item.external || isExternalForSite(item.href, site.internalHost)
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className={cn(
                'px-3 py-2 whitespace-nowrap hover:text-carbon-400 transition-colors duration-150 block',
                NAV_ITEM_NARROW_PADDING
              )}
            >
              {navText(locale, item.label)}
            </a>
          </li>
        )
      )}
    </ul>
  )
}

/**
 * `language` is passed by a page that is not in English: the LATAM page, which
 * can also switch language in place, and the Korean pages. Without it the page
 * is English and its selector links out.
 *
 * `site` swaps in another site's navigation (the Japanese Developer Hub passes
 * the pingcap.co.jp menu); it defaults to www.pingcap.com.
 */
export function Header({
  language,
  site = WWW_HEADER_SITE,
}: { language?: LanguageControl; site?: HeaderSite } = {}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)

  // Menus follow the page's language where a translation exists (Korean);
  // other languages (the LATAM page's Spanish and Portuguese) keep English menus.
  const locale: NavLocale = language?.current === 'ko' ? 'ko' : 'en'

  const toggleAccordion = (label: string) =>
    setOpenAccordion((prev) => (prev === label ? null : label))

  // A language switched in place from the mobile menu should also close it,
  // so the visitor sees the page change.
  const mobileLanguage: LanguageControl | undefined = language && {
    current: language.current,
    onSelect: (code) => {
      const handled = language.onSelect?.(code) ?? false
      if (handled) {
        setMobileOpen(false)
        setOpenAccordion(null)
      }
      return handled
    },
  }

  useEffect(() => {
    if (mobileOpen) {
      // Scroll the hello bar away first, so the panel below — sized against
      // the viewport minus the nav row — ends exactly at the bottom edge.
      const offset = headerRef.current?.getBoundingClientRect().top ?? 0
      if (offset > 0) window.scrollBy(0, offset)
    }
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <HeaderSiteContext.Provider value={site}>
      {site.showHelloBar && <HelloBar locale={locale} />}
      <header
        ref={headerRef}
        lang={site.lang}
        // Sticky rather than fixed so the hello bar above it can scroll away,
        // as it does on the main site. The negative bottom margin cancels the
        // nav row's own height in the flow, so pages keep compensating for it
        // with their existing pt-[62px] lg:pt-20.
        className={cn('sticky top-0 z-50 -mb-[62px] bg-bg-primary lg:-mb-20', site.headerClassName)}
      >
        <div className="h-[62px] lg:h-20">
          <nav
            className="contain h-full flex items-center justify-between"
            aria-label={navText(locale, site.labels.mainNav)}
          >
            <a href={navHref(locale, site.logoHref)} className="shrink-0">
              <Image
                src="https://static.pingcap.com/files/2026/02/12215103/logo-TiDB.svg"
                alt="TiDB"
                width={120}
                height={50}
                className="block w-[92px] h-[38px] lg:w-[120px] lg:h-[50px]"
                priority
              />
            </a>

            <Navbar locale={locale} />

            <div className="hidden lg:flex items-center gap-4 max-[1099px]:gap-3 shrink-0">
              {site.showLanguageSwitcher && <HeaderLanguageSwitcher language={language} />}
              <GhostButton href={site.signIn.href} className={site.signInClassName}>
                {navText(locale, site.signIn.label)}
              </GhostButton>
              <PrimaryButton href={site.startFree.href} className={site.startFreeClassName}>
                {navText(locale, site.startFree.label)}
              </PrimaryButton>
            </div>

            <button
              className="lg:hidden flex items-center justify-center w-6 h-6 text-text-inverse"
              aria-label={navText(
                locale,
                mobileOpen ? site.labels.closeMenu : site.labels.openMenu
              )}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => {
                setMobileOpen((p) => !p)
                if (mobileOpen) setOpenAccordion(null)
              }}
            >
              {mobileOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
            </button>
          </nav>
        </div>

        {mobileOpen && (
          <HeaderMobileMenu
            isOpen={mobileOpen}
            openAccordion={openAccordion}
            onToggleAccordion={toggleAccordion}
            language={mobileLanguage}
          />
        )}
      </header>
    </HeaderSiteContext.Provider>
  )
}
