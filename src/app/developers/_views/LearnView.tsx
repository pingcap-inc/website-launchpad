import { HeroSection, ColorCard, SectionWrapper } from '@/components'
import { buildPageSchema, techArticleSchema } from '@/lib/schema'
import { DevPageShell } from '../_components/DevPageShell'
import { IconLearnCourse, IconLearnDoing } from '../_components/icons'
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
import en from '../_i18n/messages/en/learn.json'
import ja from '../_i18n/messages/ja/learn.json'

const PAGE = 'learn'

const copy: Record<DevLocale, typeof en> = { en, ja: ja satisfies typeof en }

export function learnMetadata(locale: DevLocale) {
  const { meta } = copy[locale]
  return devMetadata(locale, PAGE, {
    title: meta.title,
    description: meta.description,
    ogType: 'article',
  })
}

// ─── Non-text data, matched to the copy's arrays by position ───────────────────

const cardStyles = [
  { variant: 'teal' as const, icon: <IconLearnCourse className="text-text-inverse" /> },
  { variant: 'blue' as const, icon: <IconLearnDoing className="text-text-inverse" /> },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export function LearnView({ locale }: { locale: DevLocale }) {
  const t = copy[locale]
  const common = getCommonCopy(locale)
  const href = (h: string) => devHref(locale, PAGE, h)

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
        proficiencyLevel: 'Beginner',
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
          className="pb-10"
          heroImage={{
            image: { url: '/images/developers/learn-banner.svg' },
            alt: t.hero.imageAlt,
            width: 463,
            height: 332,
            align: 'right',
          }}
        />
      </SectionWrapper>

      <SectionWrapper
        style={{
          background: 'primary',
          spacing: 'hero',
          className: 'pb-section-sm lg:py-section',
        }}
      >
        <div className="space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.cards.map((card, i) => (
              <ColorCard
                key={card.title}
                variant={cardStyles[i].variant}
                icon={cardStyles[i].icon}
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
