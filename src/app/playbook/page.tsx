import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import { resolveAutoItems } from '@/lib/child-page-cards'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: 'TiDB Engineering Playbooks | Hands-On Guides for Production Database Problems',
  description:
    'This is a collection of practical playbooks for engineers dealing with MySQL scaling, sharding, and AI data layers. No theory — just what to do and how to implement it.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pingcap.com/playbook/' },
  openGraph: {
    title: 'TiDB Engineering Playbooks | Hands-On Guides for Production Database Problems',
    description:
      'This is a collection of practical playbooks for engineers dealing with MySQL scaling, sharding, and AI data layers. No theory — just what to do and how to implement it.',
    url: 'https://www.pingcap.com/playbook/',
    siteName: 'TiDB',
    images: [
      {
        url: 'https://static.pingcap.com/files/2026/10/08015109/tidb-social-image.png',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@PingCAP',
    images: ['https://static.pingcap.com/files/2026/10/08015109/tidb-social-image.png'],
  },
}

const schema = buildPageSchema({
  path: '/playbook/',
  title: 'TiDB Engineering Playbooks | Hands-On Guides for Production Database Problems',
  description:
    'This is a collection of practical playbooks for engineers dealing with MySQL scaling, sharding, and AI data layers. No theory — just what to do and how to implement it.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Production Database Guides, Written for Engineers.', path: '/playbook/' },
  ],
})

const dsl: PageDSL = {
  pageName: 'TiDB Engineering Playbooks | Hands-On Guides for Production Database Problems',
  meta: {
    title: 'TiDB Engineering Playbooks | Hands-On Guides for Production Database Problems',
    description:
      'This is a collection of practical playbooks for engineers dealing with MySQL scaling, sharding, and AI data layers. No theory — just what to do and how to implement it.',
    canonical: '/playbook/',
    createdBy: 'a.hire@pingcap.com',
    createdAt: '2026-10-15T21:05:45.434Z',
    modifiedBy: 'a.hire@pingcap.com',
    modifiedAt: '2026-10-15T21:05:45.434Z',
  },
  sections: [
    {
      id: 'hero',
      type: 'hero',
      props: {
        layout: 'centered',
        headline: 'Production Database Guides, Written for Engineers.',
        subheadline:
          'Skip the theory. Each playbook covers a specific problem, the TiDB features that fix it, and how to implement them.',
        primaryCta: {
          text: 'Start free trial',
          href: 'https://tidbcloud.com/free-trial/',
        },
        secondaryCta: {
          text: 'View docs',
          href: 'https://docs.pingcap.com/',
        },
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/f54533cc-1000011158.svg',
          },
          alt: 'hero image',
          width: 500,
          height: 400,
        },
      },
      style: {
        spacing: 'hero',
        backgroundImage: {
          image: {
            url: 'https://static.pingcap.com/images/dd93d65c-group_1000011614.png',
            alt: 'group 1000011614',
            width: 1440,
            height: 601,
          },
        },
      },
    },
    {
      id: 'published-playbooks',
      type: 'featureGrid',
      props: {
        eyebrow: 'Published Playbooks',
        title: 'TiDB Engineering Playbooks',
        items: [],
        columns: 2,
        autoItemsFrom: '/playbook/',
        autoItemsCtaText: 'Read the Playbook',
        cardStyle: 'article',
      },
    },
    {
      id: 'cta',
      type: 'cta',
      props: {
        title: 'Try It on Your Own Data',
        subtitle: 'MySQL-compatible, no shard config, free tier available.',
        image: {
          image: {
            url: 'https://static.pingcap.com/images/f2890cff-cta-cube-violet-mini.svg',
          },
          alt: '',
          width: 278,
          height: 256,
        },
        primaryCta: {
          text: 'Start free trial',
          href: 'https://tidbcloud.com/free-trial/',
        },
        secondaryCta: {
          text: 'View docs',
          href: 'https://docs.pingcap.com/',
        },
      },
      style: {
        background: 'brand-violet',
      },
    },
  ],
}

export default function GeneratedPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageRenderer dsl={resolveAutoItems(dsl)} withChrome />
    </>
  )
}
