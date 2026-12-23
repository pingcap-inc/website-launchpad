import type { Metadata } from 'next'
import en from './en.json'
import ko from './ko.json'

/**
 * The TiDB Cloud Filesystem page is published in English at www.pingcap.com/tidb/tidb-cloud-filesystem/ and
 * in Korean at www.pingcap.com/ko/tidb/tidb-cloud-filesystem/ (route: src/app/ko/tidb/tidb-cloud-filesystem/).
 *
 * All visible text lives in ./en.json and ./ko.json. The Korean file must keep
 * the English file's keys (checked by `satisfies` below), so a missing key fails
 * `pnpm type-check`. Links, icons and images stay in ../_views/FilesystemView.tsx.
 */
export type FilesystemLocale = 'en' | 'ko'
export type FilesystemCopy = typeof en

const copies = { en, ko: ko satisfies FilesystemCopy }

export function filesystemCopy(locale: FilesystemLocale): FilesystemCopy {
  return copies[locale]
}

const ORIGIN = 'https://www.pingcap.com'
const PATHS: Record<FilesystemLocale, string> = {
  en: '/tidb/tidb-cloud-filesystem/',
  ko: '/ko/tidb/tidb-cloud-filesystem/',
}
const OG_LOCALE: Record<FilesystemLocale, string> = { en: 'en_US', ko: 'ko_KR' }
// Social card art for this page. Lives in `public/` and is mirrored to the CDN
// by the deploy workflow (`public/` -> s3://uploads-pingcap-com/launchpad/), so
// the absolute URL is the CDN one — crawlers fetch it directly.
const OG_IMAGE =
  'https://static.pingcap.com/launchpad/images/social/tidb-cloud-filesystem-social.png'

export function filesystemPath(locale: FilesystemLocale): string {
  return PATHS[locale]
}

export function filesystemUrl(locale: FilesystemLocale): string {
  return `${ORIGIN}${PATHS[locale]}`
}

export function filesystemMetadata(locale: FilesystemLocale): Metadata {
  const { title, description } = filesystemCopy(locale).meta
  const url = filesystemUrl(locale)
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: filesystemUrl('en'),
        ko: filesystemUrl('ko'),
        'x-default': filesystemUrl('en'),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'TiDB',
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
      locale: OG_LOCALE[locale],
      alternateLocale: (Object.keys(PATHS) as FilesystemLocale[])
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@PingCAP',
      images: [OG_IMAGE],
    },
  }
}
