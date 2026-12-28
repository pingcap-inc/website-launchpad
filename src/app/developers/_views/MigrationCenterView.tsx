import type React from 'react'
import { SectionHeader, HeroSection, SectionWrapper } from '@/components'
import { buildPageSchema, techArticleSchema } from '@/lib/schema'
import { DevPageShell } from '../_components/DevPageShell'
import {
  IconMySQLCompatibility,
  IconTiDBLimitations,
  IconTiDBCloudMigration,
  IconMigrateSelfManagedToCloud,
  IconMigrationOverview,
  IconPlanCluster,
  IconPerformanceReference,
  IconMigrateFromMySQL,
  IconMigrateIncremental,
  IconMigrateMySQLShards,
  IconMigrateAwsDms,
  IconPrecheckErrors,
  IconTroubleshootData,
} from '../_components/icons'
import {
  DEFAULT_SOCIAL_IMAGE,
  DEV_ORIGINS,
  devMetadata,
  devPath,
  devUrl,
  getCommonCopy,
  type DevLocale,
} from '../_i18n'
import en from '../_i18n/messages/en/migration-center.json'
import ja from '../_i18n/messages/ja/migration-center.json'

const PAGE = 'migration-center'

const copy: Record<DevLocale, typeof en> = { en, ja: ja satisfies typeof en }

export function migrationCenterMetadata(locale: DevLocale) {
  const { meta } = copy[locale]
  return devMetadata(locale, PAGE, {
    title: meta.title,
    description: meta.description,
    ogType: 'article',
  })
}

// ─── Non-text data, matched to the copy's arrays by position ───────────────────

// One icon per card, per journey stage.
const journeyIcons: React.ReactNode[][] = [
  [
    <IconMySQLCompatibility key="a" />,
    <IconTiDBLimitations key="b" />,
    <IconTiDBCloudMigration key="c" />,
    <IconMigrateSelfManagedToCloud key="d" />,
  ],
  [
    <IconMigrationOverview key="a" />,
    <IconPlanCluster key="b" />,
    <IconPerformanceReference key="c" />,
  ],
  [
    <IconMigrateFromMySQL key="a" />,
    <IconMigrateIncremental key="b" />,
    <IconMigrateMySQLShards key="c" />,
    <IconMigrateAwsDms key="d" />,
  ],
  [<IconPrecheckErrors key="a" />, <IconTroubleshootData key="b" />],
]

interface JourneyCard {
  title: string
  href: string
  icon?: React.ReactNode
}

function MigrationDocCard({ card }: { card: JourneyCard }) {
  return (
    <a
      href={card.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group w-[168px] min-h-[164px] px-4 py-5 border border-border-primary hover:-translate-y-2 transition-transform duration-200 ease-in-out flex flex-col items-center justify-start text-center"
    >
      <span className="mb-4 shrink-0">{card.icon}</span>
      <p className="text-body-sm text-text-inverse leading-snug">{card.title}</p>
    </a>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function MigrationCenterView({ locale }: { locale: DevLocale }) {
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
          className="pb-8"
          heroImage={{
            image: { url: '/images/developers/migrate-banner.svg' },
            alt: t.hero.imageAlt,
            width: 431,
            height: 329,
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
          background: 'gradient-dark-bottom',
          spacing: 'hero',
          className: 'py-section-sm lg:pb-section',
        }}
      >
        <div className="space-y-16">
          <SectionHeader title={t.journey.title} align="left" />
          <div className="space-y-10 lg:space-y-12">
            {t.journey.stages.map((stage, i) => (
              <div
                key={stage.title}
                className="grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-6 lg:gap-8 items-start"
              >
                <div>
                  <h3 className="text-h2-mb md:text-h2-sm font-bold text-text-inverse leading-tight mb-4">
                    {stage.title}
                  </h3>
                  <h4 className="text-h3-lg font-bold text-text-inverse leading-snug mb-3">
                    {stage.subtitle}
                  </h4>
                  <p className="text-body-md text-carbon-400 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {stage.cards.map((card, j) => (
                    <MigrationDocCard
                      key={card.title}
                      card={{ ...card, icon: journeyIcons[i]?.[j] }}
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
