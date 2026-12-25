import { HeroSection, SectionHeader, SecondaryButton, SectionWrapper } from '@/components'
import { buildPageSchema, techArticleSchema } from '@/lib/schema'
import { DevPageShell } from '../_components/DevPageShell'
import { DeveloperResourceCard } from '../_components/DeveloperResourceCard'
import { IconAi, IconAiBackends, IconFinancial, IconRag, IconRealTime } from '../_components/icons'
import {
  DEFAULT_SOCIAL_IMAGE,
  DEV_ORIGINS,
  devMetadata,
  devPath,
  devUrl,
  getCommonCopy,
  type DevLocale,
} from '../_i18n'
import en from '../_i18n/messages/en/build-ai-apps.json'
import ja from '../_i18n/messages/ja/build-ai-apps.json'

const PAGE = 'build-ai-apps'

const copy: Record<DevLocale, typeof en> = { en, ja: ja satisfies typeof en }

export function buildAiAppsMetadata(locale: DevLocale) {
  const { meta } = copy[locale]
  return devMetadata(locale, PAGE, {
    title: meta.title,
    description: meta.description,
    ogType: 'article',
  })
}

// ─── Non-text data, matched to the copy's arrays by position ───────────────────

const useCaseStyles = [
  { icon: <IconFinancial />, borderClass: 'border-brand-red-primary' },
  { icon: <IconRag />, borderClass: 'border-brand-violet-medium' },
  { icon: <IconAi />, borderClass: 'border-brand-blue-medium' },
  { icon: <IconAiBackends />, borderClass: 'border-brand-teal-medium' },
  { icon: <IconRealTime />, borderClass: 'border-brand-red-primary' },
]

const DOCS_TAG_CLASS = 'bg-brand-violet-medium'

const frameworkLogos = [
  'https://static.pingcap.com/files/2026/02/28014556/aws.png',
  'https://static.pingcap.com/files/2025/07/01063253/icon-gemini.webp',
  'https://static.pingcap.com/files/2025/07/01063430/icon-langchain.webp',
  'https://static.pingcap.com/files/2025/07/01063357/icon-llamaindex.webp',
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export function BuildAiAppsView({ locale }: { locale: DevLocale }) {
  const t = copy[locale]
  const common = getCommonCopy(locale)
  const url = devUrl(locale, PAGE)

  const schema = buildPageSchema({
    path: devPath(PAGE),
    siteUrl: DEV_ORIGINS[locale],
    inLanguage: locale,
    title: t.meta.title,
    description: t.meta.description,
    pageType: 'WebPage',
    breadcrumbs: [
      { name: common.breadcrumbs.home, path: '/' },
      { name: common.breadcrumbs.hub, path: devPath('') },
      { name: t.meta.breadcrumb, path: devPath(PAGE) },
    ],
    image: DEFAULT_SOCIAL_IMAGE,
    extraSchemas: [
      techArticleSchema({
        title: t.meta.title,
        description: t.meta.description,
        url,
        image: DEFAULT_SOCIAL_IMAGE,
        proficiencyLevel: 'Intermediate',
        dateModified: '2026-02-28',
      }),
    ],
  })

  return (
    <DevPageShell locale={locale} page={PAGE} schema={schema}>
      <SectionWrapper
        style={{ background: 'primary', spacing: 'hero', className: 'py-10 md:py-0' }}
      >
        <HeroSection
          layout="image-right"
          eyebrow={t.hero.eyebrow}
          headline={t.hero.headline}
          subheadline={t.hero.subheadline}
          heroImage={{
            image: { url: '/images/developers/build-ai-apps-banner.svg' },
            alt: t.hero.imageAlt,
            width: 427,
            height: 444,
            align: 'right',
          }}
        />
      </SectionWrapper>

      {/* ── How-To Guides ── */}
      <SectionWrapper
        id="how-to-guides"
        style={{ background: 'gradient-dark-bottom', spacing: 'section' }}
      >
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-start">
            <div className="lg:pt-2">
              <SectionHeader
                title={t.howTo.title}
                h2Size="md"
                align="left"
                className="break-keep md:!mb-0"
              />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.howTo.items.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-l-4 border-brand-red-primary bg-bg-secondary hover:bg-carbon-800 px-5 py-4 transition-colors duration-200 ease-in-out"
                >
                  <p className="text-body-lg font-bold text-text-inverse leading-snug">
                    {item.title}
                  </p>
                  <span className="text-brand-red-primary text-lg shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper
        style={{
          background: 'primary',
          spacing: 'hero',
          className: 'py-section-sm lg:pb-section',
        }}
      >
        <div className="space-y-16">
          <SectionHeader title={t.useCases.title} subtitle={t.useCases.subtitle} align="left" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.useCases.items.map((item, i) => (
              <a
                key={item.title}
                href={item.href}
                className={`group min-h-[164px] px-8 py-5 border ${useCaseStyles[i].borderClass} hover:-translate-y-2 transition-transform duration-200 ease-in-out`}
              >
                <div className="flex items-start justify-between mb-4">
                  {useCaseStyles[i].icon}
                  <span className="font-mono text-label text-white px-2 py-0.5 bg-brand-red-light">
                    {t.useCases.tag}
                  </span>
                </div>
                <h3 className="text-h3-lg font-bold text-text-inverse mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-body-md text-carbon-400 leading-relaxed">{item.description}</p>
              </a>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
        <div className="space-y-16">
          <div className="mb-8 md:mb-16">
            <h2 className="text-h2-mb md:text-h2-lg font-bold leading-tight mb-4 text-text-inverse">
              {t.vectorHandsOn.title}
            </h2>
            <p className="text-body-2xl leading-relaxed text-text-secondary">
              {t.vectorHandsOn.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.vectorHandsOn.items.map((item) => (
              <DeveloperResourceCard
                key={item.title}
                item={{ ...item, tagClass: DOCS_TAG_CLASS }}
                tagText={common.resourceCard.defaultTag}
                openInNewTab
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                title={t.frameworks.title}
                subtitle={t.frameworks.subtitle}
                align="left"
                className="break-keep [&_p]:break-normal md:!mb-0"
              />
            </div>
            <div className="lg:col-span-7 grid md:grid-cols-2 xl:grid-cols-4 gap-3">
              {t.frameworks.items.map((framework, i) => (
                <div
                  key={framework.name}
                  className="group relative overflow-hidden min-h-[182px] border border-border-primary bg-bg-primary flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ease-out"
                >
                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                    <div className=" p-4 group-hover:opacity-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={frameworkLogos[i]}
                        alt={framework.name}
                        className="h-7 w-auto object-contain mb-3 mx-auto"
                      />
                      <p className="text-body-md text-text-inverse">{framework.subtitle}</p>
                    </div>
                    <a
                      href={framework.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 bg-brand-red-bg opacity-0 flex items-center justify-center group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <SecondaryButton className="mt-4 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        {framework.cta}
                      </SecondaryButton>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <div className="mb-8 md:mb-16">
            <h2 className="text-h2-mb md:text-h2-lg font-bold leading-tight mb-4 text-text-inverse">
              {t.tuneAndScale.title}
            </h2>
            <p className="text-body-2xl leading-relaxed text-text-secondary">
              {t.tuneAndScale.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.tuneAndScale.items.map((item) => (
              <DeveloperResourceCard
                key={item.title}
                item={{ ...item, tagClass: DOCS_TAG_CLASS }}
                tagText={common.resourceCard.defaultTag}
                openInNewTab
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </DevPageShell>
  )
}
