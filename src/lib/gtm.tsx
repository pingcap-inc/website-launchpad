/**
 * GTM dataLayer Utilities
 *
 * Ensures Next.js pages fire identical GTM events as WordPress pages.
 * Same event names, same property names — required for cross-stack analytics parity.
 *
 * Setup:
 *   1. Add GTM script to src/app/layout.tsx (see GTMScript component below)
 *   2. Use pushEvent() for all custom tracking calls (from gtm.client.ts)
 *   3. Page view is fired automatically by GTM on route change via the
 *      'page_view' event — no manual call needed per page
 *
 * WordPress parity contract:
 *   WordPress (via GTM): { event: 'page_view', page_type: 'blog' }
 *   Next.js must fire:   { event: 'page_view', page_type: 'glossary' } — same keys
 */

// ─── GTM Config ───────────────────────────────────────────────────────────────
//
// Only the All_websites container is loaded, same as the WordPress pages.
// Do not add the obsolete pingcap.com container (GTM-52K4D8X) back: both contain
// the G-9FRXHHPYVY Google tag, so loading both sends every page_view twice.

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID_ALL_WEBSITES

const SHOULD_LOAD_GTM = process.env.VERCEL_ENV === 'production'

// ─── GTM Script component ─────────────────────────────────────────────────────
// Add to src/app/layout.tsx inside <head> and after <body> opening tag

export function GTMScript() {
  if (!SHOULD_LOAD_GTM || !GTM_ID) return null
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
      }}
    />
  )
}

export function GTMNoScript() {
  if (!SHOULD_LOAD_GTM || !GTM_ID) return null
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  )
}
