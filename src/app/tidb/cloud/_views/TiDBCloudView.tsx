import Image from 'next/image'
import {
  Activity,
  BookOpen,
  FlaskConical,
  Gauge,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  CtaSection,
  FeatureGridSection,
  FeatureMediaSection,
  Footer,
  Header,
  HeroSection,
  JsonLd,
  PrimaryButton,
  SectionHeader,
  SectionWrapper,
  SecondaryButton,
} from '@/components'
import { Badge } from '@/components/ui/badge'
import { buildPageSchema, softwareApplicationSchema } from '@/lib/schema'
import { navHref } from '@/lib/site-nav-i18n'
import { cn } from '@/lib/utils'
import { cloudCopy, cloudPath, cloudUrl, type CloudCopy, type CloudLocale } from '../_i18n'

/**
 * The TiDB Cloud page in one locale. Text comes from ../_i18n/<locale>.json;
 * links, icons and images are set here, so both locales share one layout.
 *
 * Rebuilt from the WordPress page at the same URL (WP page 29801), copy kept
 * as published except where noted. DEPLOY: /tidb/ is WordPress-served and
 * nginx forwards individual paths to this app, so the page only replaces the
 * WordPress one once its path is forwarded (see ../_i18n/README.md).
 */

const SIGNUP = 'https://tidbcloud.com/free-trial/'
const CONTACT = 'https://www.pingcap.com/contact-us/'
const TIDB_X_LOGO = 'https://static.pingcap.com/files/2025/09/29214825/TiDB_X.png'

// ─── Customer stories ──────────────────────────────────────────────────────────

function customerStories(t: CloudCopy['stories']['items']) {
  return [
    {
      ...t.dify,
      logo: 'https://static.pingcap.com/files/2025/06/02235950/dify-logo-white.svg',
      logoAlt: 'Dify',
      href: 'https://www.pingcap.com/case-study/dify-consolidates-massive-database-containers-into-one-unified-system-with-tidb/',
    },
    {
      ...t.catalyst,
      logo: 'https://static.pingcap.com/files/2025/03/26070714/Catalyst.svg',
      logoAlt: 'Catalyst',
      href: 'https://www.pingcap.com/case-study/catalyst-rearchitects-core-saas-platform-tidb-60x-faster-performance/',
    },
    {
      ...t.sbps,
      logo: 'https://static.pingcap.com/files/2024/12/03004537/SBPS-logo-white.png',
      logoAlt: 'SB Payment Service',
      href: 'https://www.pingcap.com/case-study/sb-payment-service-adopts-distributed-sql-for-zero-downtime-scaling/',
    },
  ]
}

// ─── Plans ─────────────────────────────────────────────────────────────────────

type BadgeTone = 'preview' | 'ga'

interface Plan {
  /** Anchor id; other pages link to /tidb/cloud/#byoc. */
  id?: string
  name: string
  badge?: { text: string; tone: BadgeTone }
  tagline: string
  description: string
  primary: { text: string; href: string }
  secondary?: { text: string; href: string }
  tidbX: boolean
}

function cloudPlans(t: CloudCopy['plans']['items']): Plan[] {
  const { starter, essential, premium, dedicated, byoc } = t
  return [
    {
      name: starter.name,
      tagline: starter.tagline,
      description: starter.description,
      primary: { text: starter.primaryCta, href: SIGNUP },
      secondary: {
        text: starter.secondaryCta,
        href: 'https://www.pingcap.com/tidb-cloud-starter/',
      },
      tidbX: true,
    },
    {
      name: essential.name,
      badge: { text: essential.badge, tone: 'preview' },
      tagline: essential.tagline,
      description: essential.description,
      primary: { text: essential.primaryCta, href: SIGNUP },
      tidbX: true,
    },
    {
      name: premium.name,
      badge: { text: premium.badge, tone: 'preview' },
      tagline: premium.tagline,
      description: premium.description,
      primary: { text: premium.primaryCta, href: SIGNUP },
      tidbX: true,
    },
    {
      name: dedicated.name,
      tagline: dedicated.tagline,
      description: dedicated.description,
      primary: {
        text: dedicated.primaryCta,
        href: 'https://tidbcloud.com/signup/?signup_source=pingcap-en-dedicated',
      },
      secondary: {
        text: dedicated.secondaryCta,
        href: 'https://www.pingcap.com/tidb-cloud-dedicated/',
      },
      tidbX: false,
    },
    {
      id: 'byoc',
      name: byoc.name,
      // Was "Preview" on the WordPress page; BYOC is now generally available on AWS.
      badge: { text: byoc.badge, tone: 'ga' },
      tagline: byoc.tagline,
      description: byoc.description,
      primary: { text: byoc.primaryCta, href: CONTACT },
      secondary: { text: byoc.secondaryCta, href: 'https://www.pingcap.com/pricing/#byoc' },
      tidbX: true,
    },
  ]
}

const BADGE_TONE: Record<BadgeTone, string> = {
  preview: 'border-brand-violet-medium bg-brand-violet-dark/20 text-brand-violet-light',
  ga: 'border-brand-teal-medium bg-brand-teal-dark/30 text-brand-teal-light',
}

function PlanCard({
  plan,
  poweredBy,
  locale,
}: {
  plan: Plan
  poweredBy: string
  locale: CloudLocale
}) {
  return (
    <article
      id={plan.id}
      className="flex h-full scroll-mt-24 flex-col border border-carbon-800 bg-bg-primary p-6 lg:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-h3-sm font-bold text-gradient-violet">{plan.name}</h3>
        {plan.badge && (
          <Badge className={cn('px-3 py-1', BADGE_TONE[plan.badge.tone])}>{plan.badge.text}</Badge>
        )}
      </div>
      <p className="mt-4 text-body-lg font-bold text-text-inverse">{plan.tagline}</p>
      <p className="mt-4 flex-1 text-body-md font-light leading-relaxed text-carbon-400">
        {plan.description}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <PrimaryButton href={navHref(locale, plan.primary.href)}>{plan.primary.text}</PrimaryButton>
        {plan.secondary && (
          <SecondaryButton href={navHref(locale, plan.secondary.href)}>
            {plan.secondary.text}
          </SecondaryButton>
        )}
      </div>
      {plan.tidbX && (
        <div
          className={cn(
            'mt-8 flex items-center gap-2 text-body-sm text-carbon-400',
            locale === 'ko' && 'font-normal'
          )}
        >
          <span>{poweredBy}</span>
          <Image src={TIDB_X_LOGO} alt="TiDB X" width={28} height={28} className="h-7 w-7" />
        </div>
      )}
    </article>
  )
}

// ─── Capabilities & benefits ───────────────────────────────────────────────────

function capabilityItems(t: CloudCopy['capabilities']['items']) {
  const media = ({ title, description, imageAlt }: typeof t.productivity, url: string) => ({
    title,
    description,
    image: { image: { url }, alt: imageAlt, width: 560, height: 400 },
  })
  const files = 'https://static.pingcap.com/files/2024/10'
  return [
    media(t.productivity, `${files}/08025239/Rapid-Productivity-Illustration.svg`),
    media(t.operations, `${files}/08025342/Reliable-Operations-Illustration.png`),
    media(t.security, `${files}/08025448/Robust-Security-Illustration.svg`),
    media(t.multiCloud, `${files}/08025553/Multi-Cloud-Availability.svg`),
  ]
}

const iconClass = 'h-12 w-12'

function benefitItems(t: CloudCopy['benefits']['items']) {
  return [
    { ...t.startFast, icon: <Rocket strokeWidth={1.5} className={iconClass} /> },
    { ...t.scale, icon: <Gauge strokeWidth={1.5} className={iconClass} /> },
    { ...t.insights, icon: <Sparkles strokeWidth={1.5} className={iconClass} /> },
    { ...t.resilience, icon: <ShieldCheck strokeWidth={1.5} className={iconClass} /> },
    { ...t.secure, icon: <Lock strokeWidth={1.5} className={iconClass} /> },
    { ...t.handsOff, icon: <Activity strokeWidth={1.5} className={iconClass} /> },
  ]
}

function resourceItems(t: CloudCopy['resources']['items'], locale: CloudLocale) {
  return [
    {
      ...t.docs,
      icon: <BookOpen strokeWidth={1.5} className={iconClass} />,
      cta: { text: t.docs.cta, href: 'https://docs.pingcap.com/tidbcloud/' },
    },
    {
      ...t.labs,
      icon: <FlaskConical strokeWidth={1.5} className={iconClass} />,
      // Not localized: the /ko/ copy of this URL is a 404.
      cta: { text: t.labs.cta, href: 'https://www.pingcap.com/education/tidb-hands-on-labs/' },
    },
    {
      ...t.customers,
      icon: <Users strokeWidth={1.5} className={iconClass} />,
      cta: { text: t.customers.cta, href: navHref(locale, 'https://www.pingcap.com/customers/') },
    },
  ]
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function TiDBCloudView({ locale }: { locale: CloudLocale }) {
  const t = cloudCopy(locale)
  const href = (url: string) => navHref(locale, url)
  const plans = cloudPlans(t.plans.items)

  const schema = buildPageSchema({
    path: cloudPath(locale),
    title: t.meta.title,
    description: t.meta.description,
    breadcrumbs: [
      { name: t.breadcrumbs.home, path: href('/') },
      { name: t.breadcrumbs.tidb, path: href('/tidb/') },
      { name: t.breadcrumbs.cloud, path: cloudPath(locale) },
    ],
    extraSchemas: [
      softwareApplicationSchema({
        name: 'TiDB Cloud',
        description: t.meta.description,
        url: cloudUrl(locale),
        featureList: t.schemaFeatures,
      }),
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
          locale === 'ko' && 'break-keep [&_p:not(.font-bold)]:font-normal'
        )}
      >
        <SectionWrapper style={{ spacing: 'hero' }}>
          <HeroSection
            layout="image-right"
            eyebrow={t.hero.eyebrow}
            headline={t.hero.headline}
            subheadline={t.hero.subheadline}
            primaryCta={{ text: t.hero.primaryCta, href: SIGNUP }}
            secondaryCta={{ text: t.hero.secondaryCta, href: href(CONTACT) }}
            heroImage={{
              image: {
                url: 'https://static.pingcap.com/files/2026/10/13004045/TiDB-Cloud-right-side-visual-storage-update-10s.mp4',
              },
              alt: t.hero.imageAlt,
              width: 800,
              height: 800,
            }}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <SectionHeader title={t.stories.title} className="mb-10" />
          <div className="grid gap-6 md:grid-cols-3">
            {customerStories(t.stories.items).map((story) => (
              <a
                key={story.href}
                href={href(story.href)}
                className="group flex h-full flex-col border border-carbon-800 bg-bg-primary p-6 transition-transform duration-200 ease-in-out hover:-translate-y-2"
              >
                <div className="mb-6 h-8">
                  <Image
                    src={story.logo}
                    alt={story.logoAlt}
                    width={120}
                    height={32}
                    className="h-full w-auto object-contain object-left"
                  />
                </div>
                <h3 className="text-h3-sm font-bold">{story.title}</h3>
                <p className="mt-4 flex-1 text-body-md font-light leading-relaxed text-carbon-400">
                  {story.description}
                </p>
                <SecondaryButton as="span" className="mt-8">
                  {t.stories.cta}
                </SecondaryButton>
              </a>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="plans" style={{ spacing: 'section' }}>
          <SectionHeader
            eyebrow={t.plans.eyebrow}
            title={t.plans.title}
            subtitle={t.plans.subtitle}
            className="mb-10"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.slice(0, 3).map((plan) => (
              <PlanCard key={plan.name} plan={plan} poweredBy={t.plans.poweredBy} locale={locale} />
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {plans.slice(3).map((plan) => (
              <PlanCard key={plan.name} plan={plan} poweredBy={t.plans.poweredBy} locale={locale} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <PrimaryButton href={href('/pricing/')}>{t.plans.primaryCta}</PrimaryButton>
            <SecondaryButton href="https://docs.pingcap.com/tidbcloud/features/">
              {t.plans.secondaryCta}
            </SecondaryButton>
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-top', spacing: 'section' }}>
          <FeatureMediaSection
            eyebrow={t.capabilities.eyebrow}
            title={t.capabilities.title}
            subtitle={t.capabilities.subtitle}
            items={capabilityItems(t.capabilities.items)}
          />
        </SectionWrapper>

        <SectionWrapper style={{ spacing: 'section' }}>
          <FeatureGridSection
            eyebrow={t.benefits.eyebrow}
            title={t.benefits.title}
            subtitle={t.benefits.subtitle}
            features={benefitItems(t.benefits.items)}
            columns={3}
          />
          <div className="mt-10 flex justify-center">
            <PrimaryButton href={SIGNUP}>{t.benefits.cta}</PrimaryButton>
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <FeatureGridSection
            title={t.resources.title}
            features={resourceItems(t.resources.items, locale)}
            columns={3}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'brand-violet', spacing: 'section' }}>
          <CtaSection
            title={t.closing.title}
            image={{
              image: { url: 'https://static.pingcap.com/files/2024/10/07235318/cta-1-1.svg' },
              alt: '',
              width: 278,
              height: 256,
            }}
            primaryCta={{ text: t.closing.cta, href: SIGNUP }}
          />
        </SectionWrapper>
      </main>
      <Footer language={locale} />
    </>
  )
}
