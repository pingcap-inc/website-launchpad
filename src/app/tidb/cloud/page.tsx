import type { Metadata } from 'next'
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
import { cn } from '@/lib/utils'

// Rebuilt from the WordPress page at the same URL (WP page 29801), copy kept
// as published except where noted. DEPLOY: /tidb/ is WordPress-served and
// nginx forwards individual paths to this app, so this page only replaces the
// WordPress one once /tidb/cloud/ is added to the forwarding list.
const PATH = '/tidb/cloud/'
const CANONICAL = `https://www.pingcap.com${PATH}`
const TITLE = 'TiDB Cloud: Fully Managed Distributed SQL Database'
const DESCRIPTION =
  'TiDB Cloud is a fully managed, distributed SQL database with autoscaling, vector search and high availability. Compare plans and start for free.'
const OG_IMAGE = 'https://static.pingcap.com/files/2025/12/01184917/TiDB-Cloud-overview-1.png'

const SIGNUP = 'https://tidbcloud.com/free-trial/'
const TIDB_X_LOGO = 'https://static.pingcap.com/files/2025/09/29214825/TiDB_X.png'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'TiDB',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'TiDB Cloud overview' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@PingCAP',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
}

const schema = buildPageSchema({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'TiDB', path: '/tidb/' },
    { name: 'TiDB Cloud', path: PATH },
  ],
  extraSchemas: [
    softwareApplicationSchema({
      name: 'TiDB Cloud',
      description: DESCRIPTION,
      url: CANONICAL,
      featureList: [
        'Starter, Essential, Premium and Dedicated plans',
        'Bring Your Own Cloud (BYOC) deployment, generally available on AWS',
        'Autoscaling compute with storage on durable object storage',
        'MySQL- and PostgreSQL-compatible',
        'Full-text and vector search',
        'Available in over 30 regions on AWS, Google Cloud, Azure and Alibaba Cloud',
      ],
    }),
  ],
})

// ─── Customer stories ──────────────────────────────────────────────────────────

const stories = [
  {
    logo: 'https://static.pingcap.com/files/2025/06/02235950/dify-logo-white.svg',
    logoAlt: 'Dify',
    title: 'Unified AI Backend',
    description: '80% reduction in infrastructure costs, 90% decrease in operational overhead.',
    href: 'https://www.pingcap.com/case-study/dify-consolidates-massive-database-containers-into-one-unified-system-with-tidb/',
  },
  {
    logo: 'https://static.pingcap.com/files/2025/03/26070714/Catalyst.svg',
    logoAlt: 'Catalyst',
    title: 'Rearchitect SaaS Platform',
    description: 'Outstanding query response time, up to 60x performance boost.',
    href: 'https://www.pingcap.com/case-study/catalyst-rearchitects-core-saas-platform-tidb-60x-faster-performance/',
  },
  {
    logo: 'https://static.pingcap.com/files/2024/12/03004537/SBPS-logo-white.png',
    logoAlt: 'SB Payment Service',
    title: 'Zero-Downtime Scaling',
    description: 'Ensuring seamless performance and reliability for the growing payment systems.',
    href: 'https://www.pingcap.com/case-study/sb-payment-service-adopts-distributed-sql-for-zero-downtime-scaling/',
  },
]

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

const plans: Plan[] = [
  {
    name: 'Starter',
    tagline: 'Start Building Instantly for Free',
    description:
      'For developers building MySQL-compatible applications with on-demand compute that scales to zero when idle and a free usage quota. Explore PostgreSQL-compatible instances in public preview.',
    primary: { text: 'Start For Free', href: SIGNUP },
    secondary: { text: 'Learn More', href: 'https://www.pingcap.com/tidb-cloud-starter/' },
    tidbX: true,
  },
  {
    name: 'Essential',
    badge: { text: 'Preview', tone: 'preview' },
    tagline: 'Scale with Provisioned Capacity',
    description:
      'For growing applications that need control over provisioned compute capacity. Set your compute limit and let TiDB Cloud scale automatically with demand, reducing the need for manual capacity adjustments.',
    primary: { text: 'Sign Up', href: SIGNUP },
    tidbX: true,
  },
  {
    name: 'Premium',
    badge: { text: 'Preview', tone: 'preview' },
    tagline: 'Scale Critical Workloads with Isolation',
    description:
      'For business-critical applications that need elastic compute and advanced security. Scale compute on demand on isolated resources with private connectivity and customer-managed encryption keys.',
    primary: { text: 'Sign Up', href: SIGNUP },
    tidbX: true,
  },
  {
    name: 'Dedicated',
    tagline: 'Choose Your Cloud and Cluster Size',
    description:
      'For applications that need fully managed, dedicated clusters on AWS, Google Cloud, or Azure. Choose node sizes and counts to match your workload, and scale compute and storage independently.',
    primary: {
      text: 'Sign Up',
      href: 'https://tidbcloud.com/signup/?signup_source=pingcap-en-dedicated',
    },
    secondary: { text: 'Learn More', href: 'https://www.pingcap.com/tidb-cloud-dedicated/' },
    tidbX: false,
  },
  {
    id: 'byoc',
    name: 'Bring Your Own Cloud',
    // Was "Preview" on the WordPress page; BYOC is now generally available on AWS.
    badge: { text: 'GA on AWS', tone: 'ga' },
    tagline: 'Keep Your Data in Your Cloud',
    description:
      'For organizations that need a managed database with data in their own cloud environment. With TiDB Cloud’s BYOC deployment option, you manage your data and control how applications access it.',
    primary: { text: 'Contact Sales', href: 'https://www.pingcap.com/contact-us/' },
    secondary: { text: 'View Pricing', href: 'https://www.pingcap.com/pricing/#byoc' },
    tidbX: true,
  },
]

const BADGE_TONE: Record<BadgeTone, string> = {
  preview: 'border-brand-violet-medium bg-brand-violet-dark/20 text-brand-violet-light',
  ga: 'border-brand-teal-medium bg-brand-teal-dark/30 text-brand-teal-light',
}

function PlanCard({ plan }: { plan: Plan }) {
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
        <PrimaryButton href={plan.primary.href}>{plan.primary.text}</PrimaryButton>
        {plan.secondary && (
          <SecondaryButton href={plan.secondary.href}>{plan.secondary.text}</SecondaryButton>
        )}
      </div>
      {plan.tidbX && (
        <div className="mt-8 flex items-center gap-2 text-body-sm text-carbon-400">
          <span>Powered by TiDB X</span>
          <Image src={TIDB_X_LOGO} alt="TiDB X" width={28} height={28} className="h-7 w-7" />
        </div>
      )}
    </article>
  )
}

// ─── Capabilities & benefits ───────────────────────────────────────────────────

const capabilities = [
  {
    title: 'Rapid Productivity',
    description:
      'Create and connect to an elastically scalable, reliable, MySQL and PostgreSQL-compatible database in minutes with no software to install, configure, or manage.',
    image: {
      image: {
        url: 'https://static.pingcap.com/files/2024/10/08025239/Rapid-Productivity-Illustration.svg',
      },
      alt: 'Rapid productivity illustration',
      width: 560,
      height: 400,
    },
  },
  {
    title: 'Reliable Operations',
    description:
      'Use built-in monitoring and backup capabilities to support your database operations.',
    image: {
      image: {
        url: 'https://static.pingcap.com/files/2024/10/08025342/Reliable-Operations-Illustration.png',
      },
      alt: 'Reliable operations illustration',
      width: 560,
      height: 400,
    },
  },
  {
    title: 'Robust Security',
    description:
      'Protect your data with encryption and access controls, with options for isolated resources and private connectivity.',
    image: {
      image: {
        url: 'https://static.pingcap.com/files/2024/10/08025448/Robust-Security-Illustration.svg',
      },
      alt: 'Robust security illustration',
      width: 560,
      height: 400,
    },
  },
  {
    title: 'Multi-Cloud Availability',
    description:
      'Deploy database clusters anywhere in the world with availability in over 30 regions on Amazon Web Services, Google Cloud, Azure, and Alibaba Cloud.',
    image: {
      image: {
        url: 'https://static.pingcap.com/files/2024/10/08025553/Multi-Cloud-Availability.svg',
      },
      alt: 'Multi-cloud availability map',
      width: 560,
      height: 400,
    },
  },
]

const iconClass = 'h-12 w-12'

const benefits = [
  {
    icon: <Rocket strokeWidth={1.5} className={iconClass} />,
    title: 'Start Fast with No Infrastructure',
    description:
      'Launch instantly with TiDB Starter. Build and test freely with built-in storage and request capacity.',
  },
  {
    icon: <Gauge strokeWidth={1.5} className={iconClass} />,
    title: 'Scale on Demand, Automatically',
    description:
      'From on-demand serverless to provisioned capacity, TiDB Cloud adjusts to your workload with no manual sharding or tuning.',
  },
  {
    icon: <Sparkles strokeWidth={1.5} className={iconClass} />,
    title: 'Real-Time Insights and AI Readiness',
    description:
      'Power modern apps with low-latency analytics, full-text search, and native vector capabilities.',
  },
  {
    icon: <ShieldCheck strokeWidth={1.5} className={iconClass} />,
    title: 'Enterprise-Grade Resilience',
    description:
      'Built-in availability, automated failover, and backup retention—even for entry-tier users.',
  },
  {
    icon: <Lock strokeWidth={1.5} className={iconClass} />,
    title: 'Secure by Default',
    description:
      'All deployments include encryption in transit and at rest, backed by industry-leading security protocols.',
  },
  {
    icon: <Activity strokeWidth={1.5} className={iconClass} />,
    title: 'Hands-Off Operations',
    description:
      'Fully managed deployments with automated upgrades, health monitoring, and performance tuning built in.',
  },
]

const resources = [
  {
    icon: <BookOpen strokeWidth={1.5} className={iconClass} />,
    title: 'Documentation',
    description: 'Access detailed and comprehensive documentation covering all aspects of TiDB.',
    cta: { text: 'Read', href: 'https://docs.pingcap.com/tidbcloud/' },
  },
  {
    icon: <FlaskConical strokeWidth={1.5} className={iconClass} />,
    title: 'Hands-On Labs',
    description: 'Dive in and master TiDB’s unique capabilities through hands-on practices.',
    cta: { text: 'Explore', href: 'https://www.pingcap.com/education/tidb-hands-on-labs/' },
  },
  {
    icon: <Users strokeWidth={1.5} className={iconClass} />,
    title: 'Customer Stories',
    description: 'Read how companies support their most important workloads.',
    cta: { text: 'See TiDB in Action', href: 'https://www.pingcap.com/customers/' },
  },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function TiDBCloudPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main className="bg-bg-primary pt-[62px] text-text-inverse lg:pt-20">
        <SectionWrapper style={{ spacing: 'hero' }}>
          <HeroSection
            layout="image-right"
            eyebrow="TiDB Cloud"
            headline="The Easiest Way to Run TiDB at Scale"
            subheadline="TiDB Cloud delivers a fully managed, cloud-native database with autoscaling, durable object storage, and built-in support for modern AI and other workloads. It combines serverless simplicity with enterprise-grade scale and reliability."
            primaryCta={{ text: 'Start for Free', href: SIGNUP }}
            secondaryCta={{ text: 'Contact Sales', href: 'https://www.pingcap.com/contact-us/' }}
            heroImage={{
              image: {
                url: 'https://static.pingcap.com/files/2026/10/13004045/TiDB-Cloud-right-side-visual-storage-update-10s.mp4',
              },
              alt: 'Animated diagram of TiDB Cloud compute scaling over durable object storage',
              width: 800,
              height: 800,
            }}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <SectionHeader title="Trailblazing Organizations Depend on TiDB" className="mb-10" />
          <div className="grid gap-6 md:grid-cols-3">
            {stories.map((story) => (
              <a
                key={story.href}
                href={story.href}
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
                  Read More
                </SecondaryButton>
              </a>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="plans" style={{ spacing: 'section' }}>
          <SectionHeader
            eyebrow="TiDB Cloud"
            title="Choose How You Run"
            subtitle="Compare TiDB Cloud plans and the BYOC deployment option for your cloud environment."
            className="mb-10"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.slice(0, 3).map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {plans.slice(3).map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <PrimaryButton href="/pricing/">View Pricing</PrimaryButton>
            <SecondaryButton href="https://docs.pingcap.com/tidbcloud/features/">
              Compare Features
            </SecondaryButton>
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-top', spacing: 'section' }}>
          <FeatureMediaSection
            eyebrow="Key Capabilities"
            title="Unlock the Full Potential of TiDB in the Cloud"
            subtitle="TiDB Cloud offers a powerful set of capabilities designed to meet the demands of modern, data-intensive applications."
            items={capabilities}
          />
        </SectionWrapper>

        <SectionWrapper style={{ spacing: 'section' }}>
          <FeatureGridSection
            eyebrow="Benefits"
            title="Advanced Features That Maximize Efficiency and Performance"
            subtitle="TiDB Cloud brings you the best of distributed SQL—delivered as a managed service that fits every phase of your journey, from prototype to production."
            features={benefits}
            columns={3}
          />
          <div className="mt-10 flex justify-center">
            <PrimaryButton href={SIGNUP}>Start for Free</PrimaryButton>
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <FeatureGridSection
            title="Resources to Fuel Your TiDB Journey"
            features={resources}
            columns={3}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'brand-violet', spacing: 'section' }}>
          <CtaSection
            title="Start for Free. Pay as You Grow."
            image={{
              image: { url: 'https://static.pingcap.com/files/2024/10/07235318/cta-1-1.svg' },
              alt: '',
              width: 278,
              height: 256,
            }}
            primaryCta={{ text: 'Start for Free', href: SIGNUP }}
          />
        </SectionWrapper>
      </main>
      <Footer />
    </>
  )
}
