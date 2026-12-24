import { HubSpotForm } from '@/components/ui/HubSpotForm'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { socialLinks } from '@/components/ui/Footer'
import { findLanguage } from '@/lib/languages'
import { jaLinkProps } from './links'
import chrome from '../../_i18n/messages/ja/chrome.json'

/** Social icons are named in chrome.json; the drawings are the shared footer's. */
function socialIcon(name: string) {
  const found = socialLinks.find((link) => link.label === name)
  if (!found) throw new Error(`chrome.json: unknown social icon "${name}"`)
  return found.svgContent
}

/**
 * Footer for the Japanese Developer Hub, mirroring the pingcap.co.jp footer.
 * Edit its text and links in _i18n/messages/ja/chrome.json. As on that site the
 * language list holds only English; here it opens the same page in English.
 */
export function JaFooter({ englishHref }: { englishHref: string }) {
  const { footer } = chrome
  const { newsletter } = footer
  const languageSwitcher = (
    <LanguageSwitcher current="ja" languages={[{ ...findLanguage('en'), href: englishHref }]} />
  )

  return (
    <footer lang="ja" className="bg-bg-primary subpixel-antialiased">
      <div className="contain pt-[60px] pb-16">
        <div className="mb-10 lg:hidden">{languageSwitcher}</div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 lg:grid-cols-6">
          {footer.columns.map((col, i) => (
            <div key={col.title}>
              <p className="font-mono text-[15px] leading-[21px] text-carbon-400">{col.title}</p>
              <ul className="mt-[26px] space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href} className="leading-6">
                    <a
                      href={link.href}
                      className="text-base font-light text-text-inverse hover:text-carbon-400 transition-colors duration-150"
                      {...jaLinkProps(link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              {i === 0 && <div className="mt-4 hidden lg:block">{languageSwitcher}</div>}
            </div>
          ))}

          <div className="col-span-2 mt-12 text-center md:col-span-4 lg:col-span-2 lg:mt-0 lg:pr-8 lg:text-left">
            <p className="font-mono text-[15px] leading-[21px] text-carbon-400">
              {newsletter.title}
            </p>
            <div className="mt-[26px]">
              <HubSpotForm
                formId={newsletter.formId}
                className="hs-newsletter"
                errorText={newsletter.loadError}
                minHeight={56}
              />
            </div>
            <p className="mt-2.5 text-base font-light leading-[26px] text-text-inverse">
              {newsletter.consent.before}
              <a
                href={newsletter.consent.link.href}
                className="hover:text-carbon-400 transition-colors duration-150"
              >
                {newsletter.consent.link.label}
              </a>
              {newsletter.consent.after}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:mt-14 lg:justify-start">
              {footer.social.map(({ icon, label, href }) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-text-inverse hover:opacity-75 transition-opacity duration-150"
                >
                  <svg
                    viewBox="0 0 25 25"
                    width={26}
                    height={25}
                    fill="currentColor"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: socialIcon(icon) }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[60px] font-mono text-sm leading-5 text-carbon-400 md:flex">
          <p>{footer.copyright}</p>
          <p className="mt-1 text-center md:mt-0">
            {footer.bottomLinks.map((link, i) => (
              <span key={link.href}>
                <span className={i === 0 ? 'mx-3 hidden md:inline' : 'mx-3'}>/</span>
                <a
                  href={link.href}
                  className="hover:text-text-inverse transition-colors duration-150"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
