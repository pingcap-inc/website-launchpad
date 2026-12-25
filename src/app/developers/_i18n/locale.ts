import type { Metadata } from 'next'

/**
 * Locales the Developer Hub (/developers/*) is published in.
 *
 * English is served on www.pingcap.com/developers/*. Japanese is served on
 * pingcap.co.jp/developers/*: the pingcap.co.jp nginx proxies that path to this
 * app's /ja/developers/* routes (rewriting /developers → /ja/developers), so the
 * visitor never sees the /ja prefix. The routes under src/app/ja/developers/ are
 * therefore only reached directly on Vercel previews.
 *
 * Copy for each locale lives in ./messages/<locale>/*.json so it can be edited
 * without touching the page code.
 */
export type DevLocale = 'en' | 'ja'

export const DEV_LOCALES: DevLocale[] = ['en', 'ja']

/** Public origin each locale is served from. */
export const DEV_ORIGINS: Record<DevLocale, string> = {
  en: 'https://www.pingcap.com',
  ja: 'https://pingcap.co.jp',
}

const OG_LOCALE: Record<DevLocale, string> = { en: 'en_US', ja: 'ja_JP' }

const DEFAULT_SOCIAL_IMAGE =
  'https://static.pingcap.com/files/2026/10/08015109/tidb-social-image.png'

/**
 * Developer Hub sub-pages, keyed by the path segment after /developers/.
 * '' is the hub itself.
 */
export type DevPage =
  '' | 'get-started' | 'build-data-apps' | 'build-ai-apps' | 'migration-center' | 'learn'

/** Public path of a Developer Hub page — identical on both origins. */
export function devPath(page: DevPage): string {
  return page ? `/developers/${page}/` : '/developers/'
}

/** Absolute public URL of a Developer Hub page in a locale. */
export function devUrl(locale: DevLocale, page: DevPage): string {
  return `${DEV_ORIGINS[locale]}${devPath(page)}`
}

/**
 * Resolve an href written in the copy files for the page `from`.
 *
 * Links between Developer Hub pages are written as `/developers/<page>/` in
 * both locales. English keeps them as-is. Japanese turns them into relative
 * links, which resolve to pingcap.co.jp/developers/<page>/ in production and to
 * /ja/developers/<page>/ on a Vercel preview — so the Japanese pages link to
 * each other on both, without knowing which host they are on.
 *
 * Any other href (absolute URLs, other site paths) is returned unchanged.
 */
export function devHref(locale: DevLocale, from: DevPage, href: string): string {
  if (locale === 'en') return href
  const match = href.match(/^\/developers\/?([a-z-]*)\/?(#.*)?$/)
  if (!match) return href
  const target = match[1]
  const hash = match[2] ?? ''
  const up = from ? '../' : './'
  const rel = target ? `${up}${target}/` : up
  return `${rel}${hash}`
}

interface DevMetaInput {
  title: string
  description: string
  /** og:type. Default: 'website'. */
  ogType?: 'website' | 'article'
}

/**
 * Full Next.js metadata for a Developer Hub page in a locale: canonical on that
 * locale's origin, plus hreflang alternates pointing at both versions.
 */
export function devMetadata(locale: DevLocale, page: DevPage, meta: DevMetaInput): Metadata {
  const url = devUrl(locale, page)
  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: 'TiDB',
      images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630 }],
      locale: OG_LOCALE[locale],
      alternateLocale: DEV_LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      type: meta.ogType ?? 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [DEFAULT_SOCIAL_IMAGE],
      site: '@PingCAP',
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: devUrl('en', page),
        ja: devUrl('ja', page),
        'x-default': devUrl('en', page),
      },
    },
  }
}

export { DEFAULT_SOCIAL_IMAGE }
