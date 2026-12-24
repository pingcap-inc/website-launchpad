import Image from 'next/image'
import {
  HeroSection,
  SecondaryButton,
  ColorCard,
  SectionHeader,
  FeatureCard,
  SectionWrapper,
} from '@/components'
import { buildPageSchema } from '@/lib/schema'
import { DevPageShell } from '../_components/DevPageShell'
import { IconOltpD, IconSelfManagedC, IconBuildAi, IconMigration } from '../_components/icons'
import { DEV_ORIGINS, devHref, devMetadata, devPath, getCommonCopy, type DevLocale } from '../_i18n'
import en from '../_i18n/messages/en/hub.json'
import ja from '../_i18n/messages/ja/hub.json'

const PAGE = ''

const copy: Record<DevLocale, typeof en> = { en, ja: ja satisfies typeof en }

export function hubMetadata(locale: DevLocale) {
  const { meta } = copy[locale]
  return devMetadata(locale, PAGE, {
    title: meta.title,
    description: meta.description,
  })
}

// ─── Non-text data, matched to the copy's arrays by position ───────────────────

const pathCardStyles = [
  { variant: 'red' as const, icon: <IconOltpD /> },
  { variant: 'violet' as const, icon: <IconSelfManagedC /> },
  { variant: 'blue' as const, icon: <IconBuildAi /> },
  { variant: 'teal' as const, icon: <IconMigration /> },
]

const tutorialImages = [
  '/images/developers/tutorials-1.png',
  '/images/developers/tutorials-2.png',
  '/images/developers/tutorials-3.png',
]

function courseIcon(src: string) {
  return <Image src={src} alt="" width={90} height={60} className="object-contain" />
}

const courseStyles = [
  {
    icon: courseIcon('/images/developers/course-beginner.svg'),
    borderColor: 'border-brand-red-primary',
  },
  {
    icon: courseIcon('/images/developers/course-ai.svg'),
    borderColor: 'border-brand-violet-medium',
  },
  {
    icon: courseIcon('/images/developers/course-architect.svg'),
    borderColor: 'border-brand-blue-medium',
  },
]

const communityStyles = [
  {
    bgColor: 'bg-brand-red-bg',
    path: 'M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.003.019.011.037.024.049a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z',
  },
  {
    bgColor: 'bg-brand-violet-bg',
    path: 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z',
  },
  {
    bgColor: 'bg-brand-blue-bg',
    path: 'M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z',
  },
  {
    bgColor: 'bg-brand-teal-bg',
    path: 'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z',
  },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export function HubView({ locale }: { locale: DevLocale }) {
  const t = copy[locale]
  const common = getCommonCopy(locale)
  const href = (h: string) => devHref(locale, PAGE, h)

  const schema = buildPageSchema({
    path: devPath(PAGE),
    siteUrl: DEV_ORIGINS[locale],
    inLanguage: locale,
    title: t.meta.schemaTitle,
    description: t.meta.schemaDescription,
    pageType: 'WebPage',
    breadcrumbs: [
      { name: common.breadcrumbs.home, path: '/' },
      { name: common.breadcrumbs.hub, path: devPath(PAGE) },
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
          primaryCta={t.hero.primaryCta}
          secondaryCta={t.hero.secondaryCta}
          heroImage={{
            image: { url: '/images/developers/developers-banner.svg' },
            alt: t.hero.imageAlt,
            width: 570,
            height: 444,
            align: 'right',
          }}
        />
      </SectionWrapper>

      {/* ── Choose Your Path ── */}
      <SectionWrapper
        style={{
          background: 'primary',
          spacing: 'hero',
          className: 'py-section-sm lg:pb-section',
        }}
      >
        <div className="space-y-16">
          <SectionHeader className="md:mb-6" subtitle={t.paths.subtitle} align="left" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.paths.cards.map((card, i) => (
              <ColorCard
                key={card.title}
                variant={pathCardStyles[i].variant}
                icon={pathCardStyles[i].icon}
                title={card.title}
                description={card.description}
                cta={{ text: card.cta.text, href: href(card.cta.href) }}
              />
            ))}
          </div>
        </div>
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

      {/* ── Featured Tutorials ── */}
      <SectionWrapper id="learn" style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <SectionHeader title={t.tutorials.title} align="left" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.tutorials.items.map((item, i) => (
              <a
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden bg-[#06111A] hover:bg-[#0A1828] hover:-translate-y-2 transition-all duration-200 ease-in-out"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[3/1] overflow-hidden">
                  <Image src={tutorialImages[i]} alt={item.title} fill className="object-contain" />
                </div>
                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <span className="inline-block font-mono text-label text-white bg-brand-red-light px-2 py-0.5 mb-4 self-start">
                    {item.tag}
                  </span>
                  <h3 className="text-h3-sm font-bold text-text-inverse leading-snug">
                    {item.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Courses ── */}
      <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <SectionHeader title={t.courses.title} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.courses.items.map((item, i) => (
              <FeatureCard
                key={item.title}
                icon={courseStyles[i].icon}
                title={`${item.tag}${locale === 'ja' ? '：' : ': '}${item.title}`}
                description={item.description}
                borderColor={courseStyles[i].borderColor}
                href={item.href}
              />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <SecondaryButton href={t.courses.viewMore.href}>
              {t.courses.viewMore.text}
            </SecondaryButton>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Community ── */}
      <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
        <div className="space-y-16">
          <SectionHeader title={t.community.title} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.community.items.map((platform, i) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border border-carbon-800 hover:-translate-y-2 transition-transform duration-200 ease-in-out"
              >
                <div
                  className={`flex items-center justify-center gap-3 h-24 py-4 ${communityStyles[i].bgColor}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-7 h-7 text-white shrink-0"
                  >
                    <path d={communityStyles[i].path} />
                  </svg>
                  <span className="text-white font-bold text-h3-sm">{platform.name}</span>
                </div>
                <div className="flex items-center justify-center py-10 bg-bg-primary">
                  <SecondaryButton>{platform.cta}</SecondaryButton>
                </div>
              </a>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </DevPageShell>
  )
}
