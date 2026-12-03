import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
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
    modifiedAt: '2026-12-03T22:26:57.179Z',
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
        items: [
          {
            icon: 'Server',
            title: 'Silence the Noisy Neighbor in Multi-Tenant MySQL',
            description:
              "One bad tenant shouldn't take down the rest. This covers how to detect the source, cap it with TiDB Resource Groups, and pin repeat offenders to their own nodes with Placement Rules.",
            cta: {
              text: 'Read the Playbook',
              href: '/playbook/noisy-neighbor-multi-tenant-mysql/',
            },
          },
          {
            icon: 'Sparkles',
            title: 'Embed a Vector DB and Build RAG Faster with TiDB',
            description:
              'Running MySQL for transactions and a separate vector store for embeddings is two systems to babysit. TiDB handles both. This covers the native HNSW vector index, how to query embeddings alongside SQL in one statement, and a working RAG pipeline end to end.',
            cta: {
              text: 'Read the Playbook',
              href: '/playbook/embed-vector-db-build-rag/',
            },
          },
          {
            icon: 'LineChart',
            title: 'Escape MySQL Sharding Pain and Scale Fast',
            description:
              'Manual sharding creates problems faster than it solves them. This covers what it actually costs to maintain sharded MySQL, how TiDB handles distribution at the storage layer, and how to migrate without a maintenance window.',
            cta: {
              text: 'Read the Playbook',
              href: '/playbook/escape-mysql-sharding-pain/',
            },
          },
          {
            icon: 'Database',
            title: 'Build a Vibe Coding Stack That Holds Up in Production',
            description:
              'AI-generated code ships fast and breaks in predictable ways. This covers the full stack: Next.js and TypeScript guardrails, how to set up AI coding agents with repo rules, and why TiDB Cloud handles your database, vector search, and RAG pipeline in one place — so you scale without a rewrite.',
            cta: {
              text: 'Read the Playbook',
              href: '/playbook/vibe-coding-tech-stack-guide/',
            },
            layout: 'vertical',
          },
          {
            icon: 'Settings',
            title: 'Connect Cursor to a Live Database Without Breaking Things',
            description:
              'AI coding assistants hallucinate schema. MCP fixes that by giving Cursor live access to your tables, types, and relationships before it generates a query. This covers the full setup path for TiDB, the trust model, and what to review before any generated SQL touches production.',
            cta: {
              text: 'Read the Playbook',
              href: '/playbook/how-to-cursor-ai-database-integration/',
            },
            layout: 'vertical',
          },
          {
            icon: 'FileCode',
            title: 'From Idea to Live App in a Weekend',
            description:
              'AI coding assistants can generate an app quickly, but keeping it reliable as usage grows takes planning. This playbook covers how to scope, build, and deploy a live AI app in one weekend, with practical guidance on tool calling, RAG, vector search, production guardrails, and using TiDB Cloud to keep application data and embeddings in one scalable database.',
            cta: {
              text: 'Read the Playbook',
              href: '/playbook/idea-to-live-app-weekend-app-development-guide/',
            },
            layout: 'vertical',
          },
          {
            icon: 'Table',
            title: 'MySQL Schema Change at Lunch, Not 2 A.M.',
            description:
              "Schema changes shouldn't mean midnight maintenance windows. This playbook covers how TiDB's built-in Online DDL lets you add indexes and modify billion-row tables without blocking reads and writes, eliminating external tools and reducing operational overhead.",
            cta: {
              text: 'Read the Playbook',
              href: 'https://www.pingcap.com/playbook/schema-changes-midnight-maintenance/',
            },
            layout: 'vertical',
          },
          {
            icon: 'Puzzle',
            title:
              'AI Agent Memory Architecture: How to Store Long-Term Memory, State, and Retrieval Data',
            description:
              "AI agents lose context when every session starts from scratch. This playbook covers how to design production-ready agent memory, manage short-term and long-term state, and use TiDB's SQL and vector search capabilities to store and retrieve context at scale.",
            cta: {
              text: 'Read the Playbook',
              href: 'https://www.pingcap.com/playbook/ai-agent-memory/',
            },
            layout: 'vertical',
          },
          {
            icon: 'RefreshCw',
            title: 'Migrate from Aurora MySQL and Scale Writes Without Sharding',
            description:
              "Aurora's single-writer limits can hold back growth. This playbook covers how to migrate from Aurora MySQL to TiDB with minimal downtime, scale reads and writes horizontally, and eliminate application-level sharding while keeping MySQL compatibility.",
            cta: {
              text: 'Read the Playbook',
              href: 'https://www.pingcap.com/playbook/aurora-mysql-migration/',
            },
            layout: 'vertical',
          },
          {
            icon: 'Layers',
            title: 'Build an MCP Server with Persistent State Using TiDB',
            description:
              'Most MCP tutorials stop at simple tools that lose data on restart. This playbook covers how to build an MCP server in Python, connect it to TiDB Cloud Zero for persistent SQL state, and manage session history, tool outputs, and agent memory as you move from prototype to production.',
            cta: {
              text: 'Read the Playbook',
              href: 'https://www.pingcap.com/playbook/build-mcp-server/',
            },
            layout: 'vertical',
          },
          {
            icon: 'Rocket',
            title: 'Lovable AI App Builder: What to Do After You Ship',
            description:
              'Shipping an app with Lovable is the hard first step. This playbook covers how to get it launch-ready, how Lovable apps store data, the signals that your database needs to scale writes, and how engineering teams can move the data layer to TiDB Cloud when the time comes.',
            cta: {
              text: 'Read the Playbook',
              href: 'https://www.pingcap.com/playbook/lovable-ai-app-builder-post-launch-guide/',
            },
            layout: 'vertical',
          },
        ],
        columns: 2,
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
      <PageRenderer dsl={dsl} withChrome />
    </>
  )
}
