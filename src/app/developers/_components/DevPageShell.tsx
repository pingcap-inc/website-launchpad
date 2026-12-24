import type { ReactNode } from 'react'
import { Header, Footer, JsonLd } from '@/components'
import { DeveloperSubnav } from './DeveloperSubnav'
import { JaHeader } from './ja/JaHeader'
import { JaFooter } from './ja/JaFooter'
import { devUrl, type DevLocale, type DevPage } from '../_i18n'

interface DevPageShellProps {
  locale: DevLocale
  page: DevPage
  schema: Record<string, unknown>
  children: ReactNode
}

/**
 * Frame shared by every Developer Hub page: structured data, the site header
 * and footer for the locale (www.pingcap.com's for English, pingcap.co.jp's for
 * Japanese), and the Developer Hub subnav.
 *
 * The root layout renders <html lang="en">, which a page can't change without
 * making every route dynamic. So the Japanese content is wrapped in
 * lang="ja" (what screen readers and crawlers act on for the text), and a tiny
 * inline script also sets the document language before first paint.
 */
export function DevPageShell({ locale, page, schema, children }: DevPageShellProps) {
  const isJa = locale === 'ja'

  return (
    <>
      {isJa && (
        <script
          // Static string, no user input.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='ja'" }}
        />
      )}
      <JsonLd data={schema} />
      {isJa ? <JaHeader /> : <Header />}
      <div className="pt-[62px] lg:pt-20" lang={isJa ? 'ja' : undefined}>
        <DeveloperSubnav locale={locale} current={page} />
        <main>{children}</main>
        {isJa ? <JaFooter englishHref={devUrl('en', page)} /> : <Footer />}
      </div>
    </>
  )
}
