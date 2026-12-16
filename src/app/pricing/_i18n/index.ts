import type { Metadata } from 'next'
import en from './en.json'
import ko from './ko.json'

/**
 * The Pricing page is published in English at www.pingcap.com/pricing/ and in
 * Korean at www.pingcap.com/ko/pricing/ (route: src/app/ko/pricing/).
 *
 * All visible text lives in ./en.json and ./ko.json. The Korean file must keep
 * the English file's keys and list lengths (checked by `satisfies` below), so a
 * missing key fails `pnpm type-check`. Links, icons, colors and images stay in
 * the view (../_views/PricingView.tsx).
 */
export type PricingLocale = 'en' | 'ko'
export type PricingCopy = typeof en

const copies = { en, ko: ko satisfies PricingCopy }

export function pricingCopy(locale: PricingLocale): PricingCopy {
  return copies[locale]
}

/**
 * Whether the Korean page is ready to be found: translated, reviewed, and
 * served at www.pingcap.com/ko/pricing/ by nginx (see README.md).
 *
 * While false, /ko/pricing/ is noindex and neither page announces the other
 * with hreflang. Flip it in the same PR that lands the reviewed Korean copy.
 */
export const KO_PRICING_LIVE: boolean = false

const ORIGIN = 'https://www.pingcap.com'
const PATHS: Record<PricingLocale, string> = { en: '/pricing/', ko: '/ko/pricing/' }
const OG_LOCALE: Record<PricingLocale, string> = { en: 'en_US', ko: 'ko_KR' }
const SOCIAL_IMAGE = 'https://static.pingcap.com/files/2026/10/08015109/tidb-social-image.png'

export function pricingPath(locale: PricingLocale): string {
  return PATHS[locale]
}

export function pricingUrl(locale: PricingLocale): string {
  return `${ORIGIN}${PATHS[locale]}`
}

/**
 * Point a www.pingcap.com link at its Korean copy. The WordPress site serves
 * Korean pages under /ko/ (TranslatePress), and every www link on this page has
 * one. In-page anchors and other hosts are returned unchanged.
 */
export function localizeHref(locale: PricingLocale, href: string): string {
  if (locale === 'en') return href
  const prefix = `${ORIGIN}/`
  if (!href.startsWith(prefix) || href.startsWith(`${prefix}${locale}/`)) return href
  return `${prefix}${locale}/${href.slice(prefix.length)}`
}

export function pricingMetadata(locale: PricingLocale): Metadata {
  const { title, description } = pricingCopy(locale).meta
  const url = pricingUrl(locale)
  const indexable = locale === 'en' || KO_PRICING_LIVE
  return {
    title,
    description,
    robots: { index: indexable, follow: true },
    alternates: {
      canonical: url,
      ...(KO_PRICING_LIVE && {
        languages: {
          en: pricingUrl('en'),
          ko: pricingUrl('ko'),
          'x-default': pricingUrl('en'),
        },
      }),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'TiDB',
      images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630 }],
      locale: OG_LOCALE[locale],
      ...(KO_PRICING_LIVE && {
        alternateLocale: (Object.keys(PATHS) as PricingLocale[])
          .filter((l) => l !== locale)
          .map((l) => OG_LOCALE[l]),
      }),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@PingCAP',
      images: [SOCIAL_IMAGE],
    },
  }
}
