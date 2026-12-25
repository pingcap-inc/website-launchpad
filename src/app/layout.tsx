import type { Metadata } from 'next'
import Script from 'next/script'
import '@/styles/globals.css'
import { GTMScript, GTMNoScript } from '@/lib/gtm'
import { RouteTracker } from '@/components/ui/RouteTracker'

export const metadata: Metadata = {
  title: {
    default: 'TiDB, Powered by PingCAP',
    template: '%s',
  },
  description:
    'TiDB is an open-source, MySQL compatible, distributed SQL database. It powers companies like LinkedIn, Pinterest, Square, and more.',
  metadataBase: new URL('https://www.pingcap.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior lets Next turn off globals.css's smooth scrolling
    // during route transitions; without it, navigating smooth-scrolls to the footer.
    // suppressHydrationWarning: the Japanese Developer Hub sets lang="ja" on this
    // element with an inline script before hydration (see DevPageShell). It only
    // silences attribute mismatches on <html> itself, not its children.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <GTMScript />
        <link rel="preconnect" href="https://static.pingcap.com" />
        <link rel="dns-prefetch" href="https://static.pingcap.com" />
        <link rel="preconnect" href="https://js.hsforms.net" />
        <link rel="dns-prefetch" href="https://js.hsforms.net" />
      </head>
      <body className="font-sans bg-bg-primary text-text-inverse antialiased">
        <GTMNoScript />
        <RouteTracker />
        {children}
        <Script src="https://js.hsforms.net/forms/v2.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
