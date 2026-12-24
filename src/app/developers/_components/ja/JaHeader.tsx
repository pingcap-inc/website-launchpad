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
  signIn: header.signIn,
  startFree: header.startFree,
  labels: header.labels,
  // Japanese labels are wider than the English ones; step the size down so the
  // row still fits at 1024px.
  navClassName: 'max-[1149px]:text-[15px]',
}

export function JaHeader() {
  return <Header site={JA_HEADER_SITE} />
}
