import type { Metadata } from 'next'
import en from './en.json'
import ko from './ko.json'

/**
 * The TiDB Cloud page is published in English at www.pingcap.com/tidb/cloud/ and
 * in Korean at www.pingcap.com/ko/tidb/cloud/ (route: src/app/ko/tidb/cloud/).
 *
 * All visible text lives in ./en.json and ./ko.json. The Korean file must keep
 * the English file's keys (checked by `satisfies` below), so a missing key fails
 * `pnpm type-check`. Links, icons and images stay in ../_views/TiDBCloudView.tsx.
 */
export type CloudLocale = 'en' | 'ko'
export type CloudCopy = typeof en

const copies = { en, ko: ko satisfies CloudCopy }

export function cloudCopy(locale: CloudLocale): CloudCopy {
  return copies[locale]
}

const ORIGIN = 'https://www.pingcap.com'
const PATHS: Record<CloudLocale, string> = { en: '/tidb/cloud/', ko: '/ko/tidb/cloud/' }
const OG_LOCALE: Record<CloudLocale, string> = { en: 'en_US', ko: 'ko_KR' }
const OG_IMAGE = 'https://static.pingcap.com/files/2025/12/01184917/TiDB-Cloud-overview-1.png'

export function cloudPath(locale: CloudLocale): string {
  return PATHS[locale]
}

export function cloudUrl(locale: CloudLocale): string {
  return `${ORIGIN}${PATHS[locale]}`
}

export function cloudMetadata(locale: CloudLocale): Metadata {
  const { title, description, ogImageAlt } = cloudCopy(locale).meta
  const url = cloudUrl(locale)
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: cloudUrl('en'),
        ko: cloudUrl('ko'),
        'x-default': cloudUrl('en'),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'TiDB',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: ogImageAlt }],
      locale: OG_LOCALE[locale],
      alternateLocale: (Object.keys(PATHS) as CloudLocale[])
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
