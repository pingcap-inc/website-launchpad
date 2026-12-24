'use client'

import { Header } from '@/components/ui/Header'
import * as icons from '@/components/ui/header-icons'
import type {
  DropdownItem,
  HeaderSite,
  NavDropdown,
  NavItemLite,
  ProductMenu,
} from '@/components/ui/header-site'
import chrome from '../../_i18n/messages/ja/chrome.json'

type IconName = keyof typeof icons

/** Icons are named in chrome.json; resolve them to the header icon components. */
function icon(name: string | undefined): DropdownItem['icon'] {
  if (!name) return undefined
  const found = icons[name as IconName]
  if (typeof found !== 'function') {
    throw new Error(`chrome.json: unknown header icon "${name}"`)
  }
  return found as DropdownItem['icon']
}

interface JsonItem {
  label: string
  href: string
  description?: string
  icon?: string
}

function items(list: JsonItem[]): DropdownItem[] {
  return list.map((item) => ({ ...item, icon: icon(item.icon) }))
}

const { header } = chrome

const dropdowns: NavDropdown[] = header.dropdowns.map((dropdown) => {
  if ('product' in dropdown && dropdown.product) {
    const p = dropdown.product
    const product: ProductMenu = {
      panels: p.panels.map((panel) => ({
        ...panel,
        cards: 'cards' in panel && panel.cards ? items(panel.cards) : undefined,
      })),
      links: { title: p.links.title, items: items(p.links.items) },
      banner: { ...p.banner, icon: icon(p.banner.icon) as ProductMenu['banner']['icon'] },
    }
    return { label: dropdown.label, product }
  }
  return {
    label: dropdown.label,
    sections: ('sections' in dropdown ? dropdown.sections : []).map((section) => ({
      ...section,
      items: items(section.items),
    })),
  }
})

// Line heights on pingcap.co.jp, which are looser than this site's scale.
const PRODUCT_LEADING = [
  '[&_.product-panel-title]:leading-[1.2] [&_.leading-snug]:leading-[1.4]',
  '[&_.leading-relaxed]:leading-[1.6] [&_.leading-normal]:leading-[1.5]',
].join(' ')

/**
 * The pingcap.co.jp header, rendered by the site's shared `<Header>` with that
 * site's menu (order, groups, labels, icons and links mirror pingcap.co.jp).
 * Edit the menu in _i18n/messages/ja/chrome.json.
 */
export const JA_HEADER_SITE: HeaderSite = {
  navItems: header.navItems as NavItemLite[],
  dropdowns,
  logoHref: header.logoHref,
  internalHost: 'pingcap.co.jp',
  // pingcap.co.jp has no announcement bar and no language selector in its header.
  showHelloBar: false,
  showLanguageSwitcher: false,
  // Nor a Sign In row in its mobile menu.
  showMobileSignIn: false,
  signIn: header.signIn,
  startFree: header.startFree,
  labels: header.labels,
  lang: 'ja',
  // pingcap.co.jp leaves font smoothing at the browser default, so its menu text
  // looks slightly bolder on macOS than this site's `antialiased` text.
  headerClassName: 'subpixel-antialiased',
  // Sizes, spacing and the dark grey dropdowns below match pingcap.co.jp, which
  // sets its menu slightly differently from www.pingcap.com.
  // The negative margin cancels the first and last items' own padding.
  navClassName: 'text-[15px] leading-6 font-normal lg:-mx-3',
  signInClassName: 'pl-0 pr-2 text-[15px] font-normal',
  startFreeClassName: 'px-3.5 [&_span]:text-[15px]',
  dropdownClassName: [
    '[background-image:linear-gradient(rgb(255_255_255/0.055),rgb(255_255_255/0.055))]',
    PRODUCT_LEADING,
  ].join(' '),
  columnsClassName: [
    'min-w-0 [&_.text-body-md]:leading-6 [&_p.font-medium]:font-normal',
    '[&_.header-link-column]:min-w-[360px] [&_.header-link-column]:w-[360px]',
    '[&_.header-link-column_p.font-light]:text-[15px] [&_.header-link-column_p.font-light]:leading-[26px]',
  ].join(' '),
  // Taller rows, all the same text size.
  mobileClassName: [
    PRODUCT_LEADING,
    '[&>li]:py-[11px] [&>li>a]:text-lg [&_a.font-medium.text-carbon-400]:font-light',
  ].join(' '),
}

export function JaHeader() {
  return <Header site={JA_HEADER_SITE} />
}
