import Image from 'next/image'
import { SectionHeader, HeroSection, SectionWrapper } from '@/components'
import { buildPageSchema, techArticleSchema } from '@/lib/schema'
import { DevPageShell } from '../_components/DevPageShell'
import { FrameworkSelector } from '../_components/FrameworkSelector'
import { DeveloperResourceCard } from '../_components/DeveloperResourceCard'
import {
  DEFAULT_SOCIAL_IMAGE,
  DEV_ORIGINS,
  devMetadata,
  devPath,
  devUrl,
  getCommonCopy,
  type DevLocale,
} from '../_i18n'
import en from '../_i18n/messages/en/build-data-apps.json'
import ja from '../_i18n/messages/ja/build-data-apps.json'

const PAGE = 'build-data-apps'

const copy: Record<DevLocale, typeof en> = { en, ja: ja satisfies typeof en }

export function buildDataAppsMetadata(locale: DevLocale) {
  const { meta } = copy[locale]
  return devMetadata(locale, PAGE, {
    title: meta.title,
    description: meta.description,
    ogType: 'article',
  })
}

// ─── Non-text data, matched to the copy's arrays by position ───────────────────

const demoImages = [
  '/images/developers/demo-ecommerce.png',
  '/images/developers/demo-automotive.png',
]

const TAG_BLOG = 'bg-brand-red-light'
const TAG_DOCS = 'bg-brand-violet-medium'

const localOrCloudTagClasses = [TAG_BLOG, TAG_DOCS]

const goDeeperTagClasses = [
  [TAG_DOCS, TAG_BLOG, TAG_DOCS, TAG_DOCS],
  [TAG_DOCS, TAG_DOCS],
  [TAG_DOCS, TAG_DOCS],
]

function DemoCard({
  title,
  image,
  href,
  tag,
}: {
  title: string
  image: string
  href: string
  tag: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden hover:-translate-y-1 transition-transform duration-200 ease-in-out"
    >
      <div className="h-[290px] relative">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute left-8 top-12 font-mono text-label text-text-inverse bg-white/25 px-2 py-0.5">
          {tag}
        </div>
        <div className="absolute left-8 top-24 text-h3-lg font-bold text-text-inverse leading-tight max-w-[80%]">
          {title}
        </div>
      </div>
    </a>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function BuildDataAppsView({ locale }: { locale: DevLocale }) {
  const t = copy[locale]
  const common = getCommonCopy(locale)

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
        url: devUrl(locale, PAGE),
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
            image: { url: '/images/developers/build-data-apps-banner.png' },
            alt: t.hero.imageAlt,
            width: 404,
            height: 388,
            align: 'center',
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
          <SectionHeader title={t.demos.title} align="left" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.demos.items.map((card, i) => (
              <DemoCard
                key={card.title}
                title={card.title}
                image={demoImages[i]}
                href={card.href}
                tag={t.demos.tag}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper style={{ background: 'primary', spacing: 'sm' }}>
        <div className="space-y-16">
          <SectionHeader title={t.localOrCloud.title} align="left" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {/* Left: two resource cards */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.localOrCloud.items.map((item, i) => (
                <DeveloperResourceCard
                  key={item.title}
                  item={{ ...item, tagClass: localOrCloudTagClasses[i] }}
                  tagText={common.resourceCard.defaultTag}
                  openInNewTab
                />
              ))}
            </div>
            {/* Right: TiDB Cloud Free Trial CTA */}
            <a
              href={t.localOrCloud.trial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-brand-red-primary hover:bg-brand-red-dark border border-brand-red-primary hover:-translate-y-1 transition-all duration-200 ease-in-out p-8 min-h-[160px]"
            >
              <div>
                <span className="font-mono text-label text-white bg-white/20 px-2 py-0.5 mb-4 inline-block">
                  {t.localOrCloud.trial.tag}
                </span>
                <h3 className="text-h2-mb md:text-h2-sm font-bold text-white leading-tight mt-3 mb-3">
                  {t.localOrCloud.trial.title}
                </h3>
                <p className="text-body-md text-white/80 leading-relaxed">
                  {t.localOrCloud.trial.description}
                </p>
              </div>
              <div className="mt-6">
                <span className="inline-flex items-center gap-2 border border-white text-white font-medium px-4 py-2 group-hover:bg-white group-hover:text-brand-red-primary transition-colors duration-200">
                  {t.localOrCloud.trial.cta}
                </span>
              </div>
            </a>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper style={{ background: 'primary', spacing: 'sm' }}>
        <div className="space-y-16">
          <SectionHeader title={t.frameworks.title} align="left" />
          <FrameworkSelector highlightClassName="text-brand-violet-medium" locale={locale} />
        </div>
      </SectionWrapper>

      <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <SectionHeader title={t.goDeeper.title} align="left" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.goDeeper.columns.map((column, c) => (
              <div key={column.title}>
                <p className="text-h3-lg font-normal text-text-inverse mb-4">{column.title}</p>
                <div className="grid grid-cols-1 gap-4">
                  {column.items.map((item, i) => (
                    <DeveloperResourceCard
                      key={item.title}
                      item={{ ...item, tagClass: goDeeperTagClasses[c][i] }}
                      tagText={common.resourceCard.defaultTag}
                      openInNewTab
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </DevPageShell>
  )
}
