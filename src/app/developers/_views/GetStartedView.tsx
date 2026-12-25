import {
  ColorCard,
  SectionHeader,
  HeroSection,
  IconFeatureItem,
  SectionWrapper,
} from '@/components'
import { buildPageSchema, techArticleSchema } from '@/lib/schema'
import { DevPageShell } from '../_components/DevPageShell'
import { DeveloperResourceCard } from '../_components/DeveloperResourceCard'
import {
  IconSeamless,
  IconMysql,
  IconAiVector,
  IconStrong,
  IconSimplified,
  IconDeveloper,
  IconTryFree,
  IconOltpD,
  IconSelfManagedC,
  IconBuildAi,
} from '../_components/icons'
import {
  DEFAULT_SOCIAL_IMAGE,
  DEV_ORIGINS,
  devHref,
  devMetadata,
  devPath,
  devUrl,
  getCommonCopy,
  type DevLocale,
} from '../_i18n'
import en from '../_i18n/messages/en/get-started.json'
import ja from '../_i18n/messages/ja/get-started.json'

const PAGE = 'get-started'

const copy: Record<DevLocale, typeof en> = { en, ja: ja satisfies typeof en }

export function getStartedMetadata(locale: DevLocale) {
  const { meta } = copy[locale]
  return devMetadata(locale, PAGE, {
    title: meta.title,
    description: meta.description,
    ogType: 'article',
  })
}

// ─── Non-text data, matched to the copy's arrays by position ───────────────────

const whyIcons = [
  <IconSeamless key="seamless" />,
  <IconMysql key="mysql" />,
  <IconAiVector key="ai" />,
  <IconStrong key="strong" />,
  <IconSimplified key="simplified" />,
  <IconDeveloper key="developer" />,
]

const quickStartTagClasses = [
  'bg-brand-violet-medium',
  'bg-brand-violet-medium',
  'bg-brand-violet-medium',
  'bg-brand-violet-medium',
]

const basicsTagClasses = [
  'bg-brand-red-light',
  'bg-brand-violet-medium',
  'bg-brand-violet-medium',
  'bg-brand-violet-medium',
  'bg-brand-violet-dark',
]

const nextStepStyles = [
  { variant: 'red' as const, icon: <IconOltpD /> },
  { variant: 'violet' as const, icon: <IconSelfManagedC /> },
  { variant: 'teal' as const, icon: <IconBuildAi /> },
  { variant: 'blue' as const, icon: <IconTryFree /> },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export function GetStartedView({ locale }: { locale: DevLocale }) {
  const t = copy[locale]
  const common = getCommonCopy(locale)
  const href = (h: string) => devHref(locale, PAGE, h)

  const schema = buildPageSchema({
    path: devPath(PAGE),
    siteUrl: DEV_ORIGINS[locale],
    inLanguage: locale,
    title: t.meta.title,
    description: t.meta.schemaDescription,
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
        proficiencyLevel: 'Beginner',
        dateModified: '2026-02-28',
      }),
    ],
  })

  return (
    <DevPageShell locale={locale} page={PAGE} schema={schema}>
      {/* ── Hero ── */}
      <SectionWrapper
        style={{ background: 'primary', spacing: 'hero', className: 'py-10 md:py-0' }}
      >
        <HeroSection
          layout="image-right"
          eyebrow={t.hero.eyebrow}
          headline={t.hero.headline}
          subheadline={t.hero.subheadline}
          heroImage={{
            image: { url: '/images/developers/get-started-banner.svg' },
            alt: t.hero.imageAlt,
            width: 517,
            height: 200,
            align: 'right',
          }}
        />
      </SectionWrapper>

      {/* ── Why TiDB ── */}
      <SectionWrapper
        style={{
          background: 'primary',
          spacing: 'hero',
          className: 'py-section-sm lg:pb-section',
        }}
      >
        <div className="space-y-16">
          <SectionHeader title={t.why.title} h2Size="md" align="left" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
            {t.why.items.map((f, i) => (
              <IconFeatureItem
                key={f.title}
                layout="horizontal"
                icon={whyIcons[i]}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Featured Quick Starts ── */}
      <SectionWrapper
        id="quick-starts"
        style={{ background: 'gradient-dark-bottom', spacing: 'section' }}
      >
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-center">
            <div className="lg:pt-2">
              <SectionHeader
                title={t.quickStarts.title}
                h2Size="md"
                align="left"
                className="break-keep md:!mb-0"
              />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.quickStarts.items.map((item, i) => (
                <DeveloperResourceCard
                  key={item.title}
                  item={{ ...item, tagClass: quickStartTagClasses[i] }}
                  tagText={common.resourceCard.defaultTag}
                  openInNewTab
                />
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Understand the Basics ── */}
      <SectionWrapper style={{ background: 'gradient-dark-top', spacing: 'section' }}>
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {/* Left: title + illustration */}
            <div className="flex flex-col gap-8">
              <h2 className="text-h2-mb md:text-h2-sm font-bold text-text-inverse leading-tight">
                {t.basics.title}
              </h2>
              <div className="hidden lg:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://static.pingcap.com/files/2024/09/05020155/features-bg.svg"
                  alt=""
                  className="w-full max-w-[360px]"
                />
              </div>
            </div>
            {/* Right: resource cards — 2 columns */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.basics.items.map((item, i) => (
                <DeveloperResourceCard
                  key={item.title}
                  item={{ ...item, tagClass: basicsTagClasses[i] }}
                  tagText={common.resourceCard.defaultTag}
                  openInNewTab
                />
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Choose What to Do Next ── */}
      <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <SectionHeader title={t.nextSteps.title} h2Size="sm" align="left" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.nextSteps.items.map((card, i) => (
              <ColorCard
                key={card.title}
                variant={nextStepStyles[i].variant}
                icon={nextStepStyles[i].icon}
                title={card.title}
                description={card.description}
                cta={{ text: card.cta.text, href: href(card.cta.href) }}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </DevPageShell>
  )
}
