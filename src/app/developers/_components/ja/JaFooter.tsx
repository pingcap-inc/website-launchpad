import { Globe } from 'lucide-react'
import { jaLinkProps } from './links'
import chrome from '../../_i18n/messages/ja/chrome.json'

/**
 * Footer for the Japanese Developer Hub on pingcap.co.jp, mirroring that site's
 * footer links. Edit them in _i18n/messages/ja/chrome.json.
 */
export function JaFooter({ englishHref }: { englishHref: string }) {
  const { footer } = chrome

  return (
    <footer className="bg-bg-primary">
      <div className="contain py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-8">
          {footer.columns.map((col) => (
            <div key={col.title} className="space-y-6">
              <p className="font-mono text-eyebrow text-carbon-400">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-body-md text-text-inverse hover:text-carbon-400 transition-colors duration-150"
                      {...jaLinkProps(link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-body-sm font-mono text-carbon-400">
            {footer.copyright}
            {footer.bottomLinks.map((link) => (
              <span key={link.href}>
                <span className="mx-1 text-carbon-700">/</span>
                <a
                  href={link.href}
                  className="hover:text-text-inverse transition-colors duration-150"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
          <a
            href={englishHref}
            lang="en"
            hrefLang="en"
            aria-label={chrome.english.ariaLabel}
            className="flex items-center gap-2 text-body-md text-text-inverse hover:text-carbon-400 transition-colors duration-150"
          >
            <Globe size={16} strokeWidth={1.5} />
            {chrome.english.label}
          </a>
        </div>
      </div>
    </footer>
  )
}
