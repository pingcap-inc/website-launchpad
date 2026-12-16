import { JsonLd } from '@/components/ui/JsonLd'
import { externalLinkProps } from '@/lib/links'
import { buildPageSchema } from '@/lib/schema'
import { cn } from '@/lib/utils'
import { Header } from '@/components/ui/Header'
import { Footer } from '@/components/ui/Footer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { HeroSection } from '@/components/sections/HeroSection'
import { LogoCloudSection } from '@/components/sections/LogoCloudSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { FeatureCard } from '@/components/ui/FeatureCard'
import { PricingPlansSection, type PricingPlan } from '../_components/PricingPlansSection'
import {
  localizeHref,
  pricingCopy,
  pricingPath,
  type PricingCopy,
  type PricingLocale,
} from '../_i18n'

/**
 * The Pricing page in one locale. Text comes from ../_i18n/<locale>.json;
 * everything that is not text (links, colors, images) is set here, so both
 * locales share one layout.
 */

const BILLING_DOCS = 'https://docs.pingcap.com/tidbcloudlake/pricing-billing/'
const DOWNLOAD_URL = 'https://www.pingcap.com/download/'
const CONTACT_URL = 'https://www.pingcap.com/contact-us/'
const TRUST_HUB_URL = 'https://www.pingcap.com/trust-hub/'
const TRIAL_URL = 'https://tidbcloud.com/free-trial'
const LAKE_SIGNUP_URL = 'https://tidbcloud.com/signup/?signup_source=pingcap-en-lake'
const LAKE_DETAILS_URL = 'https://www.pingcap.com/tidb-cloud-lake-pricing-details/'

// ─── TiDB Cloud ──────────────────────────────────────────────────────────────

function cloudPlans(t: PricingCopy['cloud']['plans']): PricingPlan[] {
  const { starter, essential, premium, dedicated } = t
  return [
    {
      name: starter.name,
      accent: 'magenta',
      border: 'grey',
      heading: starter.heading,
      description: starter.description,
      priceLabel: starter.priceLabel,
      price: starter.price,
      unit: starter.unit,
      priceNote: starter.priceNote,
      primaryCta: { text: starter.primaryCta, href: TRIAL_URL },
      secondaryCta: {
        text: starter.secondaryCta,
        href: 'https://www.pingcap.com/tidb-cloud-starter-pricing-details/',
      },
      detailsLabel: starter.detailsLabel,
      features: starter.features,
      detailNote: starter.detailNote,
      rates: [],
      overage: starter.overage,
    },
    {
      name: essential.name,
      accent: 'periwinkle',
      border: 'white',
      statusBadge: essential.statusBadge,
      heading: essential.heading,
      description: essential.description,
      priceLabel: essential.priceLabel,
      price: essential.price,
      unit: essential.unit,
      priceNote: essential.priceNote,
      primaryCta: { text: essential.primaryCta, href: TRIAL_URL },
      secondaryCta: {
        text: essential.secondaryCta,
        href: 'https://www.pingcap.com/tidb-cloud-essential-pricing-details/',
      },
      detailsLabel: essential.detailsLabel,
      features: essential.features,
      rates: [],
    },
    {
      name: premium.name,
      accent: 'blue',
      border: 'blue',
      statusBadge: premium.statusBadge,
      heading: premium.heading,
      description: premium.description,
      priceLabel: premium.priceLabel,
      price: premium.price,
      unit: premium.unit,
      priceNote: premium.priceNote,
      primaryCta: { text: premium.primaryCta, href: TRIAL_URL },
      secondaryCta: {
        text: premium.secondaryCta,
        href: 'https://www.pingcap.com/tidb-cloud-premium-pricing-details/',
      },
      detailsLabel: premium.detailsLabel,
      features: premium.features,
      rates: [],
    },
    {
      name: dedicated.name,
      accent: 'teal',
      border: 'teal',
      heading: dedicated.heading,
      description: dedicated.description,
      priceLabel: dedicated.priceLabel,
      price: dedicated.price,
      unit: dedicated.unit,
      priceNote: dedicated.priceNote,
      primaryCta: {
        text: dedicated.primaryCta,
        href: 'https://tidbcloud.com/signup/?signup_source=pingcap-en-dedicated',
      },
      secondaryCta: {
        text: dedicated.secondaryCta,
        href: 'https://www.pingcap.com/tidb-dedicated-pricing-details/',
      },
      detailsLabel: dedicated.detailsLabel,
      features: dedicated.features,
      rates: [],
    },
  ]
}

function cloudNotes(t: PricingCopy['cloud']['notes']) {
  return [
    { id: 'pr-starter-allowance', ...t.starterAllowance },
    { id: 'pr-compute-pricing', ...t.computePricing },
    { id: 'pr-dedicated-pricing', ...t.dedicatedPricing },
  ]
}

function cloudDeployment(t: PricingCopy['cloud']['byoc']) {
  return {
    id: 'byoc',
    label: t.label,
    statusBadge: t.statusBadge,
    title: t.title,
    description: t.description,
    detailsTitle: t.detailsTitle,
    features: t.features,
    // Same host as this page, so externalLinkProps would keep it in-tab.
    primaryCta: { text: t.primaryCta, href: CONTACT_URL, newTab: true },
    secondaryCta: {
      text: t.secondaryCta,
      href: 'https://docs.pingcap.com/tidbcloud/byoc/?plan=byoc',
    },
  }
}

// ─── TiDB Cloud Lake ─────────────────────────────────────────────────────────

function lakePlans(t: PricingCopy['lake']['plans']): PricingPlan[] {
  const { personal, business, dedicated } = t
  const shared = { accent: 'white', border: 'grey' } as const
  return [
    {
      ...shared,
      ...personal,
      primaryCta: { text: personal.primaryCta, href: LAKE_SIGNUP_URL },
      secondaryCta: { text: personal.secondaryCta, href: LAKE_DETAILS_URL },
    },
    {
      ...shared,
      ...business,
      primaryCta: { text: business.primaryCta, href: LAKE_SIGNUP_URL },
      secondaryCta: { text: business.secondaryCta, href: LAKE_DETAILS_URL },
    },
    {
      ...shared,
      ...dedicated,
      primaryCta: { text: dedicated.primaryCta, href: CONTACT_URL, newTab: true },
      secondaryCta: { text: dedicated.secondaryCta, href: LAKE_DETAILS_URL },
    },
  ]
}

// ─── Supporting sections ─────────────────────────────────────────────────────

// Certification names are proper names, so they are not translated.
const COMPLIANCE_LOGOS = [
  {
    name: 'ISO/IEC 27001 Information Security Management',
    image: { url: '/images/pricing/security-1.png' },
    width: 111,
    height: 56,
  },
  {
    name: 'ISO/IEC 27701 Privacy Information Management',
    image: { url: '/images/pricing/security-2.png' },
    width: 111,
    height: 56,
  },
  { name: 'AICPA SOC', image: { url: '/images/pricing/security-3.png' }, width: 56, height: 56 },
  { name: 'PCI DSS', image: { url: '/images/pricing/security-4.png' }, width: 56, height: 56 },
  { name: 'GDPR', image: { url: '/images/pricing/security-5.png' }, width: 56, height: 56 },
  {
    name: 'Data Privacy Framework',
    image: { url: '/images/pricing/security-6.svg' },
    width: 56,
    height: 56,
  },
  {
    name: 'Cloud Data Protection',
    image: { url: '/images/pricing/security-7.png' },
    width: 84,
    height: 54,
  },
  { name: 'CCPA', image: { url: '/images/pricing/security-8.svg' }, width: 56, height: 56 },
  { name: 'HIPAA', image: { url: '/images/pricing/security-9.png' }, width: 56, height: 56 },
]

function resourceCards(t: PricingCopy['resources']) {
  return [
    {
      ...t.docs,
      href: 'https://docs.pingcap.com/tidbcloud/',
      borderColor: 'border-brand-teal-medium',
    },
    {
      ...t.lakeQuickStart,
      href: 'https://docs.pingcap.com/tidbcloudlake/lake-quick-start/',
      borderColor: 'border-brand-violet-medium',
    },
    {
      ...t.faq,
      href: 'https://docs.pingcap.com/tidb/stable/faq-overview/',
      borderColor: 'border-brand-blue-medium',
    },
  ]
}

/** Send every www.pingcap.com link in a plan list to the locale's copy. */
function localizePlans(locale: PricingLocale, plans: PricingPlan[]): PricingPlan[] {
  return plans.map((plan) => ({
    ...plan,
    primaryCta: { ...plan.primaryCta, href: localizeHref(locale, plan.primaryCta.href) },
    secondaryCta: plan.secondaryCta && {
      ...plan.secondaryCta,
      href: localizeHref(locale, plan.secondaryCta.href),
    },
  }))
}

export function PricingView({ locale }: { locale: PricingLocale }) {
  const t = pricingCopy(locale)
  const href = (url: string) => localizeHref(locale, url)
  const homePath = locale === 'en' ? '/' : `/${locale}/`

  const schema = buildPageSchema({
    path: pricingPath(locale),
    title: t.meta.title,
    description: t.meta.description,
    breadcrumbs: [
      { name: t.breadcrumbs.home, path: homePath },
      { name: t.breadcrumbs.pricing, path: pricingPath(locale) },
    ],
  })

  const deployment = cloudDeployment(t.cloud.byoc)
  deployment.primaryCta.href = href(deployment.primaryCta.href)
  const downloadUrl = href(DOWNLOAD_URL)
  const contactUrl = href(CONTACT_URL)

  return (
    <>
      <JsonLd data={schema} />
      {/* The header and footer stay English (they mirror the WordPress site's
          menus); only their language selectors follow the page. */}
      <Header language={{ current: locale }} />
      {/* The root layout fixes <html lang="en">, so the page content declares
          its own language, as the LATAM page does. */}
      {/* Korean wraps between words, not between syllables (keep-all). */}
      <main
        lang={locale}
        className={cn(
          'bg-bg-primary pt-[62px] text-text-inverse lg:pt-20',
          locale === 'ko' && 'break-keep'
        )}
      >
        <SectionWrapper style={{ spacing: 'hero' }}>
          {/* heroImage is deliberately omitted: HeroSection only renders it in the
              image-right layout, so on a centered hero it is dead configuration. */}
          <HeroSection layout={'centered'} headline={t.hero.headline} />
        </SectionWrapper>

        <SectionWrapper id="tidb-cloud" style={{ spacing: 'sm', removePaddingTop: true }}>
          <PricingPlansSection
            intro={t.cloud.intro}
            navigation={[
              { text: t.cloud.nav.cloud, href: '#tidb-cloud' },
              { text: t.cloud.nav.lake, href: '#cloud-lake' },
            ]}
            labels={t.a11y}
            title={t.cloud.title}
            subtitle={t.cloud.subtitle}
            currency={t.cloud.currency}
            columns={'3-2'}
            deploymentLink={{ text: t.cloud.deploymentLink, href: '#byoc' }}
            plans={localizePlans(locale, cloudPlans(t.cloud.plans))}
            notes={cloudNotes(t.cloud.notes)}
            deployment={deployment}
          />
        </SectionWrapper>

        <SectionWrapper id="cloud-lake" style={{ spacing: 'section' }}>
          <PricingPlansSection
            labels={t.a11y}
            title={t.lake.title}
            subtitle={t.lake.subtitle}
            currency={t.lake.currency}
            columns={3}
            plans={localizePlans(locale, lakePlans(t.lake.plans))}
            footer={
              <>
                <p>{t.lake.billing}</p>
                <p className="mt-1">
                  {t.lake.integration}{' '}
                  <a
                    href={BILLING_DOCS}
                    className="text-white underline underline-offset-[3px]"
                    {...externalLinkProps(BILLING_DOCS)}
                  >
                    {t.lake.billingLink}
                  </a>
                </p>
              </>
            }
          />
          <p className="mt-8 text-center text-body-sm text-carbon-400">
            {t.lake.openSource}{' '}
            <a
              href={downloadUrl}
              className="text-white underline underline-offset-[3px]"
              {...externalLinkProps(downloadUrl)}
            >
              {t.lake.openSourceLink}
            </a>
          </p>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-top', spacing: 'section' }}>
          <LogoCloudSection
            className={'space-y-8'}
            cta={{ text: t.compliance.cta, href: href(TRUST_HUB_URL) }}
            logoClassName={'h-14 w-auto'}
            title={t.compliance.title}
            subtitle={t.compliance.subtitle}
            logos={COMPLIANCE_LOGOS}
            align={'center'}
            autoScroll={false}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'brand-violet', spacing: 'section' }}>
          <CtaSection
            title={t.help.title}
            subtitle={t.help.subtitle}
            image={{
              image: { url: '/images/pricing/cta-cubes.svg' },
              alt: t.help.imageAlt,
              width: 278,
              height: 256,
            }}
            primaryCta={{ text: t.help.cta, href: contactUrl, newTab: true }}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'primary', spacing: 'section' }}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {resourceCards(t.resources).map((card) => (
              <FeatureCard
                key={card.href}
                title={card.title}
                description={card.description}
                ctaText={card.cta}
                href={card.href}
                borderColor={card.borderColor}
              />
            ))}
          </div>
        </SectionWrapper>
      </main>
      <Footer language={locale} />
    </>
  )
}
