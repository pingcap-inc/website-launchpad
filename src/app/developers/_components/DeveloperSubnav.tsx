import { cn } from '@/lib/utils'
import { devHref, devPath, getCommonCopy, type DevLocale, type DevPage } from '../_i18n'

interface DeveloperSubnavProps {
  locale?: DevLocale
  /** The page being rendered, so its item is highlighted. */
  current: DevPage
}

/**
 * The page is passed in rather than read from the URL: the Japanese pages are
 * served at a different path (pingcap.co.jp/developers/*) than the route that
 * renders them (/ja/developers/*), so the URL can't identify the page reliably.
 */
export function DeveloperSubnav({ locale = 'en', current }: DeveloperSubnavProps) {
  const subnav = getCommonCopy(locale).subnav

  return (
    <nav className="sticky top-[62px] lg:top-20 z-40 bg-bg-primary" aria-label={subnav.ariaLabel}>
      <div className="contain overflow-x-auto scrollbar-none">
        <ul className="flex -ml-4">
          {subnav.items.map((item) => {
            const page = item.page as DevPage
            const isActive = page === current
            return (
              <li key={item.page} className="shrink-0">
                <a
                  href={devHref(locale, current, devPath(page))}
                  className={cn(
                    'block px-4 py-4 text-sm  whitespace-nowrap transition-colors duration-150 ease-in-out',
                    isActive ? 'text-brand-red-primary' : 'text-text-inverse hover:text-carbon-400'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
