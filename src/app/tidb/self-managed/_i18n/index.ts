import type { Metadata } from 'next'
import en from './en.json'
import ko from './ko.json'

/**
 * The TiDB Self-Managed page is published in English at www.pingcap.com/tidb/self-managed/ and
 * in Korean at www.pingcap.com/ko/tidb/self-managed/ (route: src/app/ko/tidb/self-managed/).
 *
 * All visible text lives in ./en.json and ./ko.json. The Korean file must keep
 * the English file's keys (checked by `satisfies` below), so a missing key fails
 * `pnpm type-check`. Links, icons and images stay in ../_views/SelfManagedView.tsx.
 */
export type SelfManagedLocale = 'en' | 'ko'
export type SelfManagedCopy = typeof en

const copies = { en, ko: ko satisfies SelfManagedCopy }

export function selfManagedCopy(locale: SelfManagedLocale): SelfManagedCopy {
  return copies[locale]
}

const ORIGIN = 'https://www.pingcap.com'
const PATHS: Record<SelfManagedLocale, string> = {
  en: '/tidb/self-managed/',
  ko: '/ko/tidb/self-managed/',
}
const OG_LOCALE: Record<SelfManagedLocale, string> = { en: 'en_US', ko: 'ko_KR' }
const OG_IMAGE = 'https://static.pingcap.com/files/2026/10/10001038/20261010-150859.png'

export function selfManagedPath(locale: SelfManagedLocale): string {
  return PATHS[locale]
}

export function selfManagedUrl(locale: SelfManagedLocale): string {
  return `${ORIGIN}${PATHS[locale]}`
}

export function selfManagedMetadata(locale: SelfManagedLocale): Metadata {
  const { title, description } = selfManagedCopy(locale).meta
  const url = selfManagedUrl(locale)
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: selfManagedUrl('en'),
        ko: selfManagedUrl('ko'),
        'x-default': selfManagedUrl('en'),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'TiDB',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'TiDB Self-Managed' }],
      locale: OG_LOCALE[locale],
      alternateLocale: (Object.keys(PATHS) as SelfManagedLocale[])
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@PingCAP',
      title,
      description,
      images: [OG_IMAGE],
    },
  }
}
