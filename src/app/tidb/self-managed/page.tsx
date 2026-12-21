import type { Metadata } from 'next'
import Image from 'next/image'
import { BookOpen, Check, Code, Network, SlidersHorizontal, Users } from 'lucide-react'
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

// Rebuilt from the WordPress page at the same URL (WP page 29802), copy kept
// as published except where noted. DEPLOY: /tidb/ is WordPress-served and
// nginx forwards individual paths to this app, so this page only replaces the
// WordPress one once /tidb/self-managed/ is added to the forwarding list.
const PATH = '/tidb/self-managed/'
const CANONICAL = `https://www.pingcap.com${PATH}`
const TITLE = 'TiDB Self-Managed: Distributed SQL, Built for Control'
const DESCRIPTION =
  'Run a self-managed MySQL-compatible distributed SQL database with horizontal scaling, HA, and multi-region replication on your terms.'
const OG_IMAGE = 'https://static.pingcap.com/files/2026/10/10001038/20261010-150859.png'

// /tidb/cloud/ is still WordPress-served until its own forward lands, so link
// to it with the full URL and a plain <a>.
const BYOC_URL = 'https://www.pingcap.com/tidb/cloud/#byoc'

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
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'TiDB Self-Managed' }],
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

// ─── Content ───────────────────────────────────────────────────────────────────

const benefits = [
  {
    icon: {
      src: 'https://static.pingcap.com/files/2025/10/07070730/Deploy-with-confidence.svg',
      alt: '',
    },
    title: 'Deploy with Confidence',
    body: 'Run TiDB in your own VPC, data center, or Kubernetes cluster with full control over networking, access, and compliance.',
  },
  {
    icon: {
      src: 'https://static.pingcap.com/files/2025/10/07070740/customize-everything.svg',
      alt: '',
    },
    title: 'Customize Everything',
    body: 'Choose your infra, configure deployments your way, and tune performance at every layer.',
  },
  {
    icon: { src: 'https://static.pingcap.com/files/2025/10/07070749/no-lock.svg', alt: '' },
    title: 'No Lock-In',
    body: 'Avoid proprietary APIs or cloud-specific services. TiDB runs the same no matter where you deploy.',
  },
  {
    icon: { src: 'https://static.pingcap.com/files/2025/10/07070758/resilience.svg', alt: '' },
    title: 'Resilience by Design',
    body: 'Get automatic failover, data replication, and multi-zone HA without stitching together separate tools.',
  },
]

const iconClass = 'h-12 w-12'

const audiences = [
  {
    icon: <Users strokeWidth={1.5} className={iconClass} />,
    title: 'Well Staffed Teams',
    description: 'Enterprises with dedicated DBA or SRE teams',
  },
  {
    icon: <SlidersHorizontal strokeWidth={1.5} className={iconClass} />,
    title: 'Customizable Deployments',
    description:
      'Companies that require advanced customization, or prefer to deploy on-premises, on Kubernetes, or across multiple cloud environments',
  },
  {
    icon: <Network strokeWidth={1.5} className={iconClass} />,
    title: 'Hybrid Cloud Flexibility',
    description: 'Enterprises with complex, hybrid cloud, or multi-region requirements',
  },
]

const pillars = [
  {
    icon: {
      src: 'https://static.pingcap.com/files/2023/06/01174623/Horizontal-Scaling.svg',
      alt: '',
    },
    title: 'Scalability',
    body: 'Look for linearly scalable horizontal expansion. TiDB’s separation of compute and storage, automatic sharding, and elastic scale-out deliver predictable growth without manual partitioning.',
  },
  {
    icon: {
      src: 'https://static.pingcap.com/files/2024/06/25044749/automatic-sharding.svg',
      alt: '',
    },
    title: 'High Availability',
    body: 'A strong HA design includes automatic failover, replication, and multi-region support. TiDB offers built-in HA via Raft consensus, multi-AZ deployment, and multi-region replication.',
  },
  {
    icon: {
      src: 'https://static.pingcap.com/files/2025/12/11212722/strong-data-consistency.svg',
      alt: '',
    },
    title: 'Distributed Transactions',
    body: 'Guarantees like snapshot isolation, ACID semantics, and consistent SQL across nodes matter for correctness. TiDB provides fully distributed transactions with strong consistency.',
  },
  {
    icon: {
      src: 'https://static.pingcap.com/files/2024/06/25044644/MySQL-compatible.svg',
      alt: '',
    },
    title: 'MySQL Compatibility',
    body: 'Choose platforms that minimize migration friction. TiDB is a MySQL-compatible database that supports existing tools, drivers, ORM frameworks, and SQL syntax.',
  },
]

const whenToChoose = [
  {
    lead: 'Choose TiDB Self-Managed when you need to:',
    points: [
      'Run TiDB with your own team and set your deployment, upgrades, and maintenance processes.',
      'Tune hardware, storage IOPS, and Kubernetes configurations for your workloads.',
      'Deploy TiDB on premises or in air-gapped environments.',
      'Plan infrastructure spending around your own hardware investments and capacity requirements.',
    ],
    // The live column's "Learn More" linked back to this same page, so it is
    // left out here rather than shipping a link to the page the reader is on.
    cta: null,
  },
  {
    lead: 'Choose TiDB Cloud when you want to:',
    points: [
      'Keep data in your cloud with the BYOC deployment option on TiDB Cloud. Manage your data and control application access.',
      'Focus on applications while TiDB Cloud manages database infrastructure and routine maintenance.',
      'Scale compute automatically as application demand grows.',
      'Monitor database health and manage backups in the TiDB Cloud console.',
    ],
    cta: { text: 'Learn More', href: 'https://www.pingcap.com/tidb/cloud/' },
  },
]

const resources = [
  {
    icon: <BookOpen strokeWidth={1.5} className={iconClass} />,
    title: 'Documentation',
    description: 'Access detailed and comprehensive documentation covering all aspects of TiDB.',
    cta: { text: 'Read', href: 'https://docs.pingcap.com/tidb/stable' },
  },
  {
    icon: <Code strokeWidth={1.5} className={iconClass} />,
    title: 'Developer Hub',
    description: 'Explore tutorials, demos, podcasts and developer courses.',
    cta: { text: 'Explore', href: '/developers/' },
  },
  {
    icon: <Users strokeWidth={1.5} className={iconClass} />,
    title: 'Customer Stories',
    description: 'Read how companies support their most important workloads.',
    cta: { text: 'See TiDB in Action', href: 'https://www.pingcap.com/customers/' },
  },
]

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is TiDB a Self-Managed Database?',
    a: (
      <p>
        Yes. TiDB can run as a fully self-managed database, giving you complete control over
        infrastructure, networking, security, and upgrade cycles. It can be deployed on-premises, in
        your private cloud, or across multi-region environments.
      </p>
    ),
  },
  {
    q: 'Can I Use TiDB Cloud While Keeping Data in My Own Cloud?',
    a: (
      <p>
        Yes. With the BYOC deployment option on TiDB Cloud, your data stays in your cloud
        environment. You manage your data and control application access, while TiDB Cloud handles
        database operations. Choose Self-Managed when your team needs to operate TiDB itself. TiDB
        Cloud BYOC is generally available on AWS. <a href={BYOC_URL}>Explore BYOC on TiDB Cloud</a>
      </p>
    ),
  },
  {
    q: 'Does TiDB Support Horizontal Scaling?',
    a: (
      <p>
        Yes. TiDB offers{' '}
        <a href="https://www.pingcap.com/horizontal-scaling-vs-vertical-scaling/">
          horizontal scaling
        </a>{' '}
        with zero application changes. You can add compute or storage nodes at any time, and TiDB
        automatically rebalances data and queries without downtime or manual partitioning.
      </p>
    ),
  },
  {
    q: 'Is TiDB a MySQL-Compatible Database?',
    a: (
      <p>
        Yes. TiDB is a MySQL-compatible database, supporting MySQL syntax, drivers, and ecosystem
        tools without requiring schema rewrites or client-side logic changes. This makes{' '}
        <a href="https://www.pingcap.com/blog/migrating-mysql-tidb/">migration from MySQL</a>{' '}
        straightforward.
      </p>
    ),
  },
  {
    q: 'How Does TiDB Achieve High Availability?',
    a: (
      <p>
        TiDB is designed as a{' '}
        <a href="https://www.pingcap.com/article/tidb-scalable-consistent-and-highly-available-sql-database/">
          high availability database
        </a>
        . It uses Raft-based replication, automatic failover, multi-AZ redundancy, and continuous
        data protection. Nodes can fail without impacting application uptime.
      </p>
    ),
  },
  {
    q: 'What Environments Support TiDB Self-Managed?',
    a: (
      <>
        <p>You can deploy TiDB on:</p>
        <ul className="my-3 list-disc pl-6">
          <li>Bare metal</li>
          <li>VMs</li>
          <li>Kubernetes (via TiDB Operator)</li>
          <li>Hybrid cloud</li>
          <li>Multi-region setups</li>
        </ul>
        <p>
          Check our quick start guide{' '}
          <a href="https://docs.pingcap.com/tidb/stable/quick-start-with-tidb/">here</a>.
        </p>
      </>
    ),
  },
]

const schema = buildPageSchema({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'TiDB', path: '/tidb/' },
    { name: 'TiDB Self-Managed', path: PATH },
  ],
  extraSchemas: [
    softwareApplicationSchema({
      name: 'TiDB Self-Managed',
      description: DESCRIPTION,
      url: CANONICAL,
      price: null,
      featureList: [
        'Deploy on bare metal, VMs, Kubernetes (TiDB Operator), hybrid cloud or multi-region',
        'Horizontal scaling with automatic sharding and rebalancing',
        'High availability via Raft replication, automatic failover and multi-AZ deployment',
        'Fully distributed ACID transactions with strong consistency',
        'MySQL compatibility with existing tools, drivers and ORMs',
      ],
    }),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: reactNodeToPlainText(f.a) }))),
  ],
})

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function TiDBSelfManagedPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main className="bg-bg-primary pt-[62px] text-text-inverse lg:pt-20">
        <SectionWrapper style={{ spacing: 'hero' }}>
          <HeroSection
            layout="image-right"
            eyebrow="TiDB Self-Managed"
            headline="Full Control. Proven Scale. Built for You."
            subheadline="Deploy and manage TiDB on your own infrastructure with complete flexibility. Enjoy the power of open source, distributed SQL database while retaining full control over your environment."
            primaryCta={{ text: 'View Demo', href: 'https://www.pingcap.com/demo/' }}
            secondaryCta={{ text: 'Contact Sales', href: 'https://www.pingcap.com/contact-us/' }}
            heroImage={{
              image: {
                url: 'https://static.pingcap.com/files/2026/10/13003320/TiDB-Self-Managed-right-side-visual-10s.mp4',
              },
              alt: 'Animated diagram of TiDB running on infrastructure you manage',
              width: 800,
              height: 800,
            }}
          />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <SectionHeader
            eyebrow="Benefits"
            title="Designed for Control, Tuned for Scale"
            subtitle="TiDB Self-Managed gives you the architectural freedom to deploy anywhere, while still delivering the built-in scale, consistency, and reliability of an advanced distributed SQL database."
            className="mb-12"
          />
          <IconGrid items={benefits} columns={4} iconSize={96} />
        </SectionWrapper>

        <SectionWrapper style={{ background: 'brand-blue', spacing: 'section' }}>
          <FeatureGridSection
            title="Who Should Choose TiDB Self-Managed?"
            subtitle="Choose TiDB Self-Managed when your team needs to deploy, configure, and operate TiDB on infrastructure you manage."
            features={audiences}
            columns={3}
          />

          <div className="mt-16 grid items-center gap-10 border-t border-white/20 pt-16 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="TiDB Cloud"
                title="Keep Your Data in Your Cloud Environment"
                h2Size="sm"
                align="left"
              />
              <p className="mt-6 text-body-md leading-relaxed text-carbon-200">
                With the BYOC deployment option on TiDB Cloud, your data stays in your cloud
                environment. You manage your data and control how your applications access and use
                it.
              </p>
              <p className="mt-4 text-body-md leading-relaxed text-carbon-200">
                If keeping data in your own cloud is why you’re evaluating Self-Managed, BYOC gives
                you another deployment option to consider. Explore how it fits your environment and
                your organization’s data requirements.
              </p>
              <div className="mt-8">
                <PrimaryButton href={BYOC_URL}>Explore BYOC on TiDB Cloud</PrimaryButton>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="https://static.pingcap.com/files/2026/10/02132708/byoc-cloud-data.svg"
                alt="Data staying inside the customer's own cloud account with BYOC"
                width={520}
                height={400}
                className="h-auto w-full max-w-[520px]"
              />
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-top', spacing: 'section' }}>
          <SectionHeader
            title="Choosing the Right Distributed SQL Database for Your Workloads"
            subtitle="Choosing the right platform matters—especially when evaluating the best distributed SQL databases for mission-critical workloads. Below is a quick framework to understand how TiDB Self-Managed compares to other distributed systems and when each deployment model makes sense."
            className="mb-12"
          />
          <h3 className="text-h3-sm font-bold md:text-h3-lg">Key Evaluation Criteria</h3>
          <p className="mb-10 mt-3 text-body-md text-carbon-400">
            When comparing distributed SQL databases, teams typically evaluate four core pillars:
          </p>
          <IconGrid items={pillars} columns={4} iconSize={50} />
        </SectionWrapper>

        <SectionWrapper style={{ spacing: 'section' }}>
          <SectionHeader
            title="When to Choose TiDB Self-Managed vs. TiDB Cloud"
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {whenToChoose.map((col) => (
              <div
                key={col.lead}
                className="flex h-full flex-col border border-carbon-800 p-6 lg:p-8"
              >
                <p className="text-body-lg font-bold">{col.lead}</p>
                <ul className="mt-6 flex-1 space-y-4">
                  {col.points.map((point) => (
                    <li key={point} className="flex gap-3 text-body-md text-carbon-300">
                      <Check
                        strokeWidth={1.5}
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal-light"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {col.cta && (
                  <div className="mt-8">
                    <SecondaryButton href={col.cta.href}>{col.cta.text}</SecondaryButton>
                  </div>
                )}
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper style={{ background: 'gradient-dark-bottom', spacing: 'section' }}>
          <FeatureGridSection
            title="Resources to Fuel Your TiDB Journey"
            features={resources}
            columns={3}
          />
        </SectionWrapper>

        <SectionWrapper id="faq" style={{ spacing: 'section' }}>
          <FaqSection title="FAQs" items={faqs} />
        </SectionWrapper>

        <SeeTidbInAction />
      </main>
      <Footer />
    </>
  )
}
