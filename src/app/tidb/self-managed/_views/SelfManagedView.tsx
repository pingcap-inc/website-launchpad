import type { ReactNode } from 'react'
import Image from 'next/image'
import { Network, SlidersHorizontal, Users } from 'lucide-react'
import {
  FaqSection,
  FeatureGridSection,
  Footer,
  Header,
  HeroSection,
  JsonLd,
  PrimaryButton,
  SectionHeader,
  SectionWrapper,
  SecondaryButton,
} from '@/components'
import { IconGrid, SeeTidbInAction } from '@/app/solutions/_components/shared'
import { buildPageSchema, faqSchema, softwareApplicationSchema } from '@/lib/schema'
import { reactNodeToPlainText } from '@/lib/react-text'
import { navHref } from '@/lib/site-nav-i18n'
import { cn } from '@/lib/utils'
import {
  selfManagedCopy,
  selfManagedPath,
  selfManagedUrl,
  type SelfManagedCopy,
  type SelfManagedLocale,
} from '../_i18n'

/**
 * The TiDB Self-Managed page in one locale. Text comes from
 * ../_i18n/<locale>.json; links, icons and images are set here, so both locales
 * share one layout.
 *
 * Rebuilt from the WordPress page at the same URL (WP page 29802), copy kept
 * as published except where noted. DEPLOY: /tidb/ is WordPress-served and
 * nginx forwards individual paths to this app, so the page only replaces the
 * WordPress one once its path is forwarded (see ../_i18n/README.md).
 */

const WWW = 'https://www.pingcap.com'

// /tidb/cloud/ is still WordPress-served until its own forward lands, so link
// to it with the full URL and a plain <a>.
const BYOC_URL = `${WWW}/tidb/cloud/#byoc`

// ─── Content ───────────────────────────────────────────────────────────────────

function benefitItems(t: SelfManagedCopy['benefits']['items']) {
  return [
    {
      icon: {
        src: 'https://static.pingcap.com/files/2025/10/07070730/Deploy-with-confidence.svg',
        alt: '',
      },
      title: t.deploy.title,
      body: t.deploy.body,
    },
    {
      icon: {
        src: 'https://static.pingcap.com/files/2025/10/07070740/customize-everything.svg',
        alt: '',
      },
      title: t.customize.title,
      body: t.customize.body,
    },
    {
      icon: { src: 'https://static.pingcap.com/files/2025/10/07070749/no-lock.svg', alt: '' },
      title: t.noLockIn.title,
      body: t.noLockIn.body,
    },
    {
      icon: { src: 'https://static.pingcap.com/files/2025/10/07070758/resilience.svg', alt: '' },
      title: t.resilience.title,
      body: t.resilience.body,
    },
  ]
}

const iconClass = 'h-12 w-12'

function audienceItems(t: SelfManagedCopy['audiences']['items']) {
  return [
    {
      icon: <Users strokeWidth={1.5} className={iconClass} />,
      title: t.staffed.title,
      description: t.staffed.description,
    },
    {
      icon: <SlidersHorizontal strokeWidth={1.5} className={iconClass} />,
      title: t.customizable.title,
      description: t.customizable.description,
    },
    {
      icon: <Network strokeWidth={1.5} className={iconClass} />,
      title: t.hybrid.title,
      description: t.hybrid.description,
    },
  ]
}

function pillarItems(t: SelfManagedCopy['criteria']['items']) {
  return [
    {
      icon: {
        src: 'https://static.pingcap.com/files/2023/06/01174623/Horizontal-Scaling.svg',
        alt: '',
      },
      title: t.scalability.title,
      body: t.scalability.body,
    },
    {
      icon: {
        src: 'https://static.pingcap.com/files/2024/06/25044749/automatic-sharding.svg',
        alt: '',
      },
      title: t.availability.title,
      body: t.availability.body,
    },
    {
      icon: {
        src: 'https://static.pingcap.com/files/2025/12/11212722/strong-data-consistency.svg',
        alt: '',
      },
      title: t.transactions.title,
      body: t.transactions.body,
    },
    {
      icon: {
        src: 'https://static.pingcap.com/files/2024/06/25044644/MySQL-compatible.svg',
        alt: '',
      },
      title: t.mysql.title,
      body: t.mysql.body,
    },
  ]
}

function comparisonCards(t: SelfManagedCopy['comparison'], locale: SelfManagedLocale) {
  return [
    {
      lead: t.selfManaged.lead,
      points: t.selfManaged.points,
      // As on the live page, the whole card links; this one points at this page.
      href: selfManagedPath(locale),
      border: 'border-brand-blue-medium',
      illustration: {
        src: 'https://static.pingcap.com/files/2024/09/10210550/self-icon-2.svg',
        width: 76,
        height: 108,
      },
    },
    {
      lead: t.cloud.lead,
      points: t.cloud.points,
      href: navHref(locale, `${WWW}/tidb/cloud/`),
      border: 'border-brand-violet-medium',
      illustration: {
        src: 'https://static.pingcap.com/files/2024/09/10210554/serverless-icon-1.svg',
        width: 76,
        height: 117,
      },
    },
  ]
}

function resourceItems(t: SelfManagedCopy['resources']['items'], locale: SelfManagedLocale) {
  return [
    {
      icon: 'https://static.pingcap.com/files/2024/09/26011004/Documentation.svg',
      title: t.docs.title,
      description: t.docs.description,
      cta: { text: t.docs.cta, href: 'https://docs.pingcap.com/tidb/stable' },
    },
    {
      icon: 'https://static.pingcap.com/files/2024/09/26011024/Architecture.svg',
      title: t.developers.title,
      description: t.developers.description,
      cta: {
        text: t.developers.cta,
        // Full URL in Korean: this app has no /ko/developers/ route, so a relative
        // link 404s on previews.
        href: locale === 'en' ? '/developers/' : navHref(locale, `${WWW}/developers/`),
      },
    },
    {
      icon: 'https://static.pingcap.com/files/2024/09/26011132/Customer-Stories.svg',
      title: t.customers.title,
      description: t.customers.description,
      cta: { text: t.customers.cta, href: navHref(locale, `${WWW}/customers/`) },
    },
  ]
}

/** Copy with one inline link, marked `<link>text</link>` in the JSON. */
function withLink(text: string, href: string): ReactNode {
  const [before, linked, after] = text.split(/<\/?link>/)
  return (
    <>
      {before}
      <a href={href}>{linked}</a>
      {after}
    </>
  )
}

function faqItems(
  t: SelfManagedCopy['faq']['items'],
  locale: SelfManagedLocale
): { q: string; a: ReactNode; schemaText?: string }[] {
  const href = (url: string) => navHref(locale, url)
  return [
    { q: t.selfManaged.q, a: <p>{t.selfManaged.a}</p> },
    { q: t.byoc.q, a: <p>{withLink(t.byoc.a, href(BYOC_URL))}</p> },
    {
      q: t.scaling.q,
      a: <p>{withLink(t.scaling.a, href(`${WWW}/horizontal-scaling-vs-vertical-scaling/`))}</p>,
    },
    { q: t.mysql.q, a: <p>{withLink(t.mysql.a, href(`${WWW}/blog/migrating-mysql-tidb/`))}</p> },
    {
      q: t.availability.q,
      a: (
        <p>
          {withLink(
            t.availability.a,
            href(`${WWW}/article/tidb-scalable-consistent-and-highly-available-sql-database/`)
          )}
        </p>
      ),
    },
    {
      q: t.environments.q,
      // Flattening the JSX would run the list items together ("Bare metalVMs").
      schemaText: `${t.environments.intro} ${t.environments.list.join(', ')}. ${t.environments.outro.replace(/<\/?link>/g, '')}`,
      a: (
        <>
          <p>{t.environments.intro}</p>
          <ul className="my-3 list-disc pl-6">
            {t.environments.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            {withLink(
              t.environments.outro,
              'https://docs.pingcap.com/tidb/stable/quick-start-with-tidb/'
            )}
          </p>
        </>
      ),
    },
  ]
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function SelfManagedView({ locale }: { locale: SelfManagedLocale }) {
  const t = selfManagedCopy(locale)
  const href = (url: string) => navHref(locale, url)
  const faqs = faqItems(t.faq.items, locale)

  const schema = buildPageSchema({
    path: selfManagedPath(locale),
    title: t.meta.title,
    description: t.meta.description,
    breadcrumbs: [
      { name: t.breadcrumbs.home, path: href('/') },
      { name: t.breadcrumbs.tidb, path: href('/tidb/') },
      { name: t.breadcrumbs.selfManaged, path: selfManagedPath(locale) },
    ],
    extraSchemas: [
      softwareApplicationSchema({
        name: 'TiDB Self-Managed',
        description: t.meta.description,
        url: selfManagedUrl(locale),
        price: null,
        featureList: t.schemaFeatures,
      }),
      faqSchema(
        faqs.map((f) => ({ question: f.q, answer: f.schemaText ?? reactNodeToPlainText(f.a) }))
      ),
    ],
  })

  return (
    <>
      <JsonLd data={schema} />
      <Header language={{ current: locale }} />
      {/* The root layout fixes <html lang="en">, so the page content declares its
          own language. Korean wraps between words, not syllables (keep-all), and
          its body text is regular weight: Moderat has no Hangul, and the system
          fallback at the default light weight is too thin to read. */}
      <main
        lang={locale}
        className={cn(
          'bg-bg-primary pt-[62px] text-text-inverse lg:pt-20',
          locale === 'ko' && 'break-keep [&_li]:font-normal [&_p:not(.font-bold)]:font-normal'
        )}
      >
        <SectionWrapper style={{ spacing: 'hero' }}>
          <HeroSection
            layout="image-right"
            eyebrow={t.hero.eyebrow}
            headline={t.hero.headline}
            subheadline={t.hero.subheadline}
            primaryCta={{ text: t.hero.primaryCta, href: href(`${WWW}/demo/`) }}
            secondaryCta={{ text: t.hero.secondaryCta, href: href(`${WWW}/contact-us/`) }}
            heroImage={{
              image: {
                url: 'https://static.pingcap.com/files/2026/10/13003320/TiDB-Self-Managed-right-side-visual-10s.mp4',
              },
              alt: t.hero.imageAlt,
              width: 800,
              height: 800,
            }}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <SectionHeader
            eyebrow={t.benefits.eyebrow}
            title={t.benefits.title}
            subtitle={t.benefits.subtitle}
            className="mb-12"
          />
          <IconGrid items={benefitItems(t.benefits.items)} columns={4} iconSize={96} />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'brand-blue', spacing: 'section' }}>
          <FeatureGridSection
            title={t.audiences.title}
            subtitle={t.audiences.subtitle}
            features={audienceItems(t.audiences.items)}
            columns={3}
          />

          <div className="mt-16 grid items-center gap-10 border-t border-white/20 pt-16 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow={t.byoc.eyebrow}
                title={t.byoc.title}
                h2Size="sm"
                align="left"
              />
              <p className="mt-6 text-body-md leading-relaxed text-carbon-200">{t.byoc.body}</p>
              <p className="mt-4 text-body-md leading-relaxed text-carbon-200">{t.byoc.note}</p>
              <div className="mt-8">
                <PrimaryButton href={href(BYOC_URL)}>{t.byoc.cta}</PrimaryButton>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="https://static.pingcap.com/files/2026/10/02132708/byoc-cloud-data.svg"
                alt={t.byoc.imageAlt}
                width={520}
                height={400}
                className="h-auto w-full max-w-[520px]"
              />
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-top', spacing: 'section' }}>
          <div className="mx-auto max-w-[1050px] text-center">
            <h2 className="text-h2-mb font-bold md:text-h2-md">{t.criteria.title}</h2>
            <p className="mx-auto mt-8 max-w-[840px] text-body-xl font-light text-secondary md:text-body-2xl">
              {t.criteria.body}
            </p>
            <h3 className="mt-16 text-h2-mb font-bold md:mt-20 md:text-h2-sm">
              {t.criteria.pillarsTitle}
            </h3>
            <p className="mx-auto mb-12 mt-8 max-w-[840px] text-body-xl font-light text-secondary md:text-body-2xl">
              {t.criteria.pillarsBody}
            </p>
          </div>
          <IconGrid items={pillarItems(t.criteria.items)} columns={4} iconSize={80} />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <h2 className="mb-12 text-center text-h2-mb font-bold md:text-h2-sm">
            {t.comparison.title}
          </h2>
          <div className="grid gap-16 pb-12 md:grid-cols-2 md:gap-16">
            {comparisonCards(t.comparison, locale).map((card) => (
              <a
                key={card.lead}
                href={card.href}
                className={cn(
                  'relative flex h-full flex-col border p-6 transition-transform duration-200 ease-in-out hover:-translate-y-2',
                  card.border
                )}
              >
                <h3 className="text-h3-lg font-bold text-text-inverse">{card.lead}</h3>
                <ul className="mt-8 flex-1 list-disc space-y-0 pl-4 text-body-md font-light leading-[26px] text-secondary">
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <SecondaryButton as="span" className="mt-8 self-start">
                  {t.comparison.cta}
                </SecondaryButton>
                <Image
                  src={card.illustration.src}
                  alt=""
                  width={card.illustration.width}
                  height={card.illustration.height}
                  className="pointer-events-none absolute -bottom-[50px] right-1"
                />
              </a>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ spacing: 'section' }}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,387px)_1fr] lg:gap-4">
            <h2 className="text-h2-mb font-bold lg:text-[48px] lg:leading-[52px]">
              {t.resources.title}
            </h2>
            <div className="grid border border-carbon-100/90 md:grid-cols-3">
              {resourceItems(t.resources.items, locale).map((r, i) => (
                <a
                  key={r.title}
                  href={r.cta.href}
                  className={cn(
                    'group flex min-h-[359px] flex-col p-6',
                    i > 0 && 'border-t border-carbon-100/90 md:border-l md:border-t-0'
                  )}
                >
                  <Image src={r.icon} alt="" width={56} height={56} className="h-14 w-14" />
                  <h3 className="mt-[60px] text-body-2xl font-medium">{r.title}</h3>
                  <p className="mt-4 flex-1 text-body-md font-light text-secondary">
                    {r.description}
                  </p>
                  <SecondaryButton as="span" className="mt-6 self-end">
                    {r.cta.text}
                  </SecondaryButton>
                </a>
              ))}
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper id="faq" style={{ spacing: 'section' }}>
          <FaqSection title={t.faq.title} items={faqs} />
        </SectionWrapper>

        <SeeTidbInAction copy={t.demo} demoHref={href(`${WWW}/demo/`)} />
      </main>
      <Footer language={locale} />
    </>
  )
}
