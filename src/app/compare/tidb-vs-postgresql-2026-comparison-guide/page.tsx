import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: "TiDB vs PostgreSQL (2026): A Platform Team's Guide | TiDB",
  description:
    'Compare TiDB and PostgreSQL for scale-out, high availability, and real-time analytics. Choose the right database for your cloud-native apps.',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://www.pingcap.com/compare/tidb-vs-postgresql-2026-comparison-guide/',
  },
  openGraph: {
    title: "TiDB vs PostgreSQL (2026): A Platform Team's Guide | TiDB",
    description:
      'Compare TiDB and PostgreSQL for scale-out, high availability, and real-time analytics. Choose the right database for your cloud-native apps.',
    url: 'https://www.pingcap.com/compare/tidb-vs-postgresql-2026-comparison-guide/',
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
  path: '/compare/tidb-vs-postgresql-2026-comparison-guide/',
  title: "TiDB vs PostgreSQL (2026): A Platform Team's Guide | TiDB",
  description:
    'Compare TiDB and PostgreSQL for scale-out, high availability, and real-time analytics. Choose the right database for your cloud-native apps.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    {
      name: 'TiDB vs PostgreSQL (2026) Comparison Guide for Platform Teams',
      path: '/compare/tidb-vs-postgresql-2026-comparison-guide/',
    },
  ],
})

const dsl: PageDSL = {
  pageName: 'TiDB vs PostgreSQL (2026) Comparison Guide for Platform Teams',
  meta: {
    title: "TiDB vs PostgreSQL (2026): A Platform Team's Guide | TiDB",
    description:
      'Compare TiDB and PostgreSQL for scale-out, high availability, and real-time analytics. Choose the right database for your cloud-native apps.',
    canonical: '/compare/tidb-vs-postgresql-2026-comparison-guide/',
    createdBy: 'a.hire@pingcap.com',
    createdAt: '2026-10-27T21:20:11.736Z',
    modifiedBy: 'liwen.xu@pingcap.com',
    modifiedAt: '2026-10-28T09:00:33.096Z',
    card: {
      title: 'TiDB vs PostgreSQL',
      summary:
        'When Postgres hits its scaling limits (single-primary writes, vacuum overhead, sharding pain), distributed SQL becomes the conversation. Covers horizontal scaling, HTAP, and a realistic migration path.',
      group: 'head-to-head',
    },
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'TiDB vs PostgreSQL (2026) Comparison Guide for Platform Teams',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/e3d29e15-group-1000011601.png',
            alt: 'group 1000011601',
            width: 590,
            height: 450,
          },
          alt: 'group 1000011601',
          width: 400,
          height: 300,
        },
      },
      style: {
        background: 'primary',
        spacing: 'section',
      },
    },
    {
      id: 'tableOfContents-1',
      type: 'tableOfContents',
      props: {
        items: [
          {
            id: 'intro',
            label: 'Introduction',
            level: 1,
          },
          {
            id: 'jump-to-a-section',
            label: 'Jump to a Section',
            level: 1,
          },
          {
            id: 'tidb-vs-postgresql-at-a-glance',
            label: 'TiDB vs PostgreSQL at a Glance',
            level: 1,
          },
          {
            id: 'key-differences-that-change-workload-fit',
            label: 'Key Differences That Change Workload Fit',
            level: 2,
          },
          {
            id: 'how-tidb-vs-postgresql-differs-in-architecture',
            label: 'How TiDB vs PostgreSQL Differs in Architecture',
            level: 1,
          },
          {
            id: 'why-tidb-scales-out-differently',
            label: 'Why TiDB Scales Out Differently',
            level: 2,
          },
          {
            id: 'why-postgresql-remains-strong-on-single-node-maturity',
            label: 'Why PostgreSQL Remains Strong on Single-Node Maturity',
            level: 2,
          },
          {
            id: 'which-database-performs-better-as-workloads-grow',
            label: 'Which Database Performs Better as Workloads Grow?',
            level: 1,
          },
          {
            id: 'tidb-vs-postgresql-performance-for-oltp',
            label: 'TiDB vs PostgreSQL Performance for OLTP',
            level: 2,
          },
          {
            id: 'tidb-vs-postgresql-performance-for-analytics',
            label: 'TiDB vs PostgreSQL Performance for Analytics',
            level: 2,
          },
          {
            id: 'key-differences-that-affect-latency-and-throughput',
            label: 'Key Differences That Affect Latency and Throughput',
            level: 2,
          },
          {
            id: 'what-to-benchmark-in-a-poc',
            label: 'What to Benchmark in a POC',
            level: 2,
          },
          {
            id: 'how-tidb-vs-postgresql-handles-scalability-and-high-availability',
            label: 'How TiDB vs PostgreSQL Handles Scalability and High Availability',
            level: 1,
          },
          {
            id: 'tidb-vs-postgresql-scalability-for-growing-saas-apps',
            label: 'TiDB vs PostgreSQL Scalability for Growing SaaS Apps',
            level: 2,
          },
          {
            id: 'how-failover-and-replication-differ',
            label: 'How Failover and Replication Differ',
            level: 2,
          },
          {
            id: 'when-operational-simplicity-matters-more-than-raw-familiarity',
            label: 'When Operational Simplicity Matters More Than Raw Familiarity',
            level: 2,
          },
          {
            id: 'how-do-integrations-analytics-and-ai-workloads-compare',
            label: 'How Do Integrations, Analytics, and AI Workloads Compare?',
            level: 1,
          },
          {
            id: 'postgresql-extensions-and-ecosystem-depth',
            label: 'PostgreSQL Extensions and Ecosystem Depth',
            level: 2,
          },
          {
            id: 'tidb-for-real-time-analytics-and-modern-data-workloads',
            label: 'TiDB for Real-Time Analytics and Modern Data Workloads',
            level: 2,
          },
          {
            id: 'what-do-deployment-governance-support-and-pricing-model-look-like',
            label: 'What Do Deployment, Governance, Support, and Pricing Model Look Like?',
            level: 1,
          },
          {
            id: 'managed-service-vs-self-managed-tradeoffs',
            label: 'Managed Service vs Self-Managed Tradeoffs',
            level: 2,
          },
          {
            id: 'how-to-compare-pricing-without-oversimplifying-cost',
            label: 'How to Compare Pricing Without Oversimplifying Cost',
            level: 2,
          },
          {
            id: 'support-and-governance-considerations-for-enterprise-teams',
            label: 'Support and Governance Considerations for Enterprise Teams',
            level: 2,
          },
          {
            id: 'who-should-choose-tidb-and-who-should-choose-postgresql',
            label: 'Who Should Choose TiDB and Who Should Choose PostgreSQL?',
            level: 1,
          },
          {
            id: 'choose-tidb-if',
            label: 'Choose TiDB If…',
            level: 2,
          },
          {
            id: 'choose-postgresql-if',
            label: 'Choose PostgreSQL If…',
            level: 2,
          },
          {
            id: 'how-tidb-helps-teams-outgrow-postgresql-limits',
            label: 'How TiDB Helps Teams Outgrow PostgreSQL Limits',
            level: 1,
          },
          {
            id: 'when-tidb-becomes-the-better-next-step',
            label: 'When TiDB Becomes the Better Next Step',
            level: 2,
          },
          {
            id: 'start-your-evaluation',
            label: 'Start Your Evaluation',
            level: 2,
          },
          {
            id: 'tidb-vs-postgresql-faqs',
            label: 'TiDB vs PostgreSQL FAQs',
            level: 1,
          },
          {
            id: 'is-tidb-postgresql-compatible',
            label: 'Is TiDB PostgreSQL Compatible?',
            level: 2,
          },
          {
            id: 'is-tidb-faster-than-postgresql',
            label: 'Is TiDB Faster Than PostgreSQL?',
            level: 2,
          },
          {
            id: 'can-postgresql-scale-horizontally',
            label: 'Can PostgreSQL Scale Horizontally?',
            level: 2,
          },
          {
            id: 'when-should-you-move-from-postgresql-to-tidb',
            label: 'When Should You Move from PostgreSQL to TiDB?',
            level: 2,
          },
          {
            id: 'which-database-is-better-for-analytics-and-ai-workloads',
            label: 'Which Database Is Better for Analytics and AI Workloads?',
            level: 2,
          },
        ],
        sticky: true,
      },
    },
    {
      id: 'intro',
      type: 'richTextBlock',
      props: {
        content:
          '**Updated April 27, 2026 | Author: [Brian Foster](https://www.pingcap.com/blog/author/brian-james-foster/) (Content Director) | Reviewed by: Ravish Patel (Solutions Engineer)**\n\n---\n\nTiDB and PostgreSQL both speak SQL, but they are built for different scaling realities. PostgreSQL is a proven relational database for workloads that fit on a single server, backed by a rich extension ecosystem and decades of community refinement. TiDB is a MySQL-compatible distributed SQL database designed for horizontal scale-out with ACID transactions, automatic high availability, and an HTAP path to run operational analytics on fresh OLTP data via TiKV and TiFlash.\n\n**Verdict:** Choose PostgreSQL when your workload fits comfortably on a single well-provisioned server and you want the broadest extension ecosystem and managed service selection. Choose TiDB when you need elastic horizontal scaling, automatic failover with zero data loss, and real-time analytics on live transactional data without building a separate warehouse pipeline.\n\n## Jump to a Section\n\n- [TiDB vs PostgreSQL at a Glance](#tidb-vs-postgresql-at-a-glance)\n- [Architecture Differences](#how-tidb-vs-postgresql-differs-in-architecture)\n- [Performance as Workloads Grow](#which-database-performs-better-as-workloads-grow)\n- [Scalability and High Availability](#how-tidb-vs-postgresql-handles-scalability-and-high-availability)\n- [Integrations, Analytics, and AI Workloads](#how-do-integrations-analytics-and-ai-workloads-compare)\n- [Deployment, Governance, Support, and Pricing](#what-do-deployment-governance-support-and-pricing-model-look-like)\n- [Who Should Choose Which](#who-should-choose-tidb-and-who-should-choose-postgresql)\n- [When TiDB Becomes the Better Next Step](#how-tidb-helps-teams-outgrow-postgresql-limits)\n- [FAQs](#tidb-vs-postgresql-faqs)\n\n## TiDB vs PostgreSQL at a Glance\n\n:::card tone=light\n\n**Key Takeaways:**\n- Choose TiDB if you are hitting (or approaching) single-server scaling limits and want to avoid application-level sharding.\n- Choose TiDB if you need automatic high availability with Raft-based zero-data-loss failover and no external HA tooling to maintain.\n- Choose TiDB if you need real-time analytics on operational data and want to reduce ETL lag and dual-system complexity.\n- Choose PostgreSQL if your workload fits a single primary and you want the simplest operational model with the richest extension ecosystem.\n- Choose PostgreSQL if you depend on PostgreSQL-specific extensions (PostGIS, pgvector, pg_cron) that are central to your architecture.\n\n:::\n\nThe core tradeoff: TiDB trades single-node depth and PostgreSQL\'s extension ecosystem for built-in horizontal scaling, automatic high availability, and integrated real-time analytics.\n\n| Criteria | TiDB | PostgreSQL | Best Fit |\n|---|---|---|---|\n| Architecture | Distributed SQL (compute + storage separation). TiDB Server + TiKV + PD + optional TiFlash. | Single-node relational database with optional extensions for distribution (Citus). | TiDB when data or traffic outgrows a single node. PostgreSQL for smaller, single-node workloads. |\n| Scaling model | Horizontal scaling: add TiDB nodes for compute, TiKV nodes for storage. No manual sharding. | Vertical scaling by default. Horizontal reads via streaming replication. Write scale-out requires Citus or manual sharding. | TiDB when write scaling or automatic sharding is needed. |\n| High Availability | Built-in via Raft consensus (TiKV). Automatic failover, self-healing. No additional tooling required. | Requires external tooling (Patroni, repmgr, pg_auto_failover) for automated HA and failover. | TiDB for simpler HA operations at scale. |\n| Analytics / HTAP | TiFlash columnar engine provides real-time OLAP on live OLTP data without ETL. | Strong single-node OLAP via parallel query, table partitioning, and materialized views. Heavy analytics typically offloaded. | TiDB when you need analytics on fresh transactional data without a separate pipeline. |\n| Ecosystem | MySQL-compatible drivers and ORMs. TiCDC for streaming. Growing integration catalog. | Massive extension ecosystem: PostGIS, pgvector, TimescaleDB, pg_trgm, Citus, and thousands more. | PostgreSQL when extension breadth is a primary requirement. |\n| Deployment | Self-managed (VMs/K8s via TiDB Operator) or TiDB Cloud (AWS, GCP, Azure, and Alibaba Cloud). | Self-managed, or managed via Amazon RDS/Aurora, Azure Database, Google Cloud SQL, Supabase, Neon, and others. | Similar managed options; TiDB Cloud adds HTAP and scale-out natively. |\n| Pricing Model | OSS (Apache 2.0) self-managed or TiDB Cloud (free, usage-based, and provisioned tiers). | OSS (PostgreSQL License) self-managed or managed service pricing per provider. | Both free for self-managed; compare managed service costs under your workload. |\n| SQL Dialect | MySQL protocol and syntax. | PostgreSQL protocol and syntax. | Depends on your existing stack and team expertise. |\n\n*Table: TiDB vs PostgreSQL side-by-side comparison across architecture, scaling model, HA, analytics, ecosystem, deployment, pricing, and SQL dialect.*\n\n### Key Differences That Change Workload Fit\n\nTwo factors most often separate "PostgreSQL is good enough" from "we need a different architecture."\n\nThe first is **scaling model**. PostgreSQL scales vertically until it hits hardware limits, then requires Citus, manual sharding, or read replicas — each adding operational complexity. TiDB scales by adding nodes, with no application-level sharding logic required.\n\nThe second is **analytics architecture**. PostgreSQL can run analytics on a single node, but heavy OLAP queries compete with OLTP traffic for shared resources. TiDB\'s TiFlash runs analytical workloads on isolated columnar replicas without impacting transactional performance, eliminating the need for a separate data warehouse for many operational analytics use cases.',
        className: 'rich-text-block--raw-source',
      },
      style: {
        background: 'none',
        spacing: 'section',
        removePaddingTop: true,
        removePaddingBottom: true,
      },
    },
    {
      id: 'cta-intro-1',
      type: 'cta',
      props: {
        title: '',
        subtitle: 'See how TiDB handles the scale your PostgreSQL deployment is approaching.',
        primaryCta: {
          text: 'Try TiDB Cloud Free',
          href: 'https://www.pingcap.com/tidb/cloud/',
        },
      },
      style: {
        background: 'brand-violet',
        spacing: 'sm',
        backgroundImage: {
          image: {
            url: 'https://static.pingcap.com/files/2025/06/22092103/1000011430.png',
          },
        },
      },
    },
    {
      id: 'pre-1',
      type: 'richTextBlock',
      props: {
        content:
          "## How TiDB vs PostgreSQL Differs in Architecture\n\nThe distributed SQL vs PostgreSQL comparison comes down to a fundamental design difference. TiDB is a distributed system designed from the start for horizontal scale. PostgreSQL is a single-node relational database designed for depth on one server. Understanding this distinction predicts how each will behave as your data and traffic grow.\n\n### Why TiDB Scales Out Differently\n\nTiDB separates compute from storage so each layer scales independently.\n\n![TiDB compute layer with TiKV distributed KV storage and TiFlash columnar replicas for HTAP workloads.](https://static.pingcap.com/files/2026/02/27123334/image-9.png)\n*Figure 1: TiDB architecture — stateless compute layer (TiDB Server), distributed transactional storage (TiKV), cluster metadata and scheduling (PD), and optional columnar analytics (TiFlash).*\n\nThe **TiDB Server** layer handles SQL parsing and optimization as stateless nodes. You can add or remove them without any data migration.\n\n**TiKV** provides distributed transactional row storage using Raft consensus. Data is automatically split into ~256 MB Regions that rebalance across nodes as the cluster grows or shrinks. Each Region is replicated (three copies by default) for durability and fault tolerance.\n\n**PD** (Placement Driver) manages cluster metadata, allocates timestamps for distributed transactions, and schedules data placement across TiKV nodes. **TiFlash** adds optional columnar storage for real-time analytics, receiving data asynchronously from TiKV via the Raft Learner protocol without slowing transactional writes.\n\nThe result: scaling is an operational action (add nodes), not an application redesign (implement sharding logic).\n\nFor a deeper comparison of how this architecture differs from traditional databases, see: [TiDB vs Traditional Databases: Scalability and Performance](https://www.pingcap.com/article/tidb-vs-traditional-databases-scalability-and-performance/)\n\n### Why PostgreSQL Remains Strong on Single-Node Maturity\n\nPostgreSQL is one of the most feature-rich relational databases available. Its query optimizer handles complex joins, window functions, CTEs, and recursive queries with sophistication that benefits from decades of refinement.\n\n![](https://static.pingcap.com/files/2026/04/24111818/20260424-111809.png)\n\nUnder the hood, PostgreSQL uses Multi-Version Concurrency Control (MVCC) to allow readers and writers to operate without blocking each other. A write-ahead log (WAL) ensures durability and crash recovery: every change is written to the WAL before it reaches the data files, so PostgreSQL can recover to a consistent state after an unexpected restart. WAL also powers streaming replication, the foundation for read replicas and HA tooling like Patroni.\n\nThe extension ecosystem is unmatched: PostGIS for geospatial data, pgvector for vector similarity search, TimescaleDB for time-series, pg_trgm for full-text search, and thousands more. For workloads that fit on a single well-provisioned server, PostgreSQL delivers exceptional performance, stability, and flexibility.\n\nThe limitations emerge at scale. MVCC creates dead tuples that VACUUM must clean up, and VACUUM overhead grows with write volume. Connection handling uses one process per connection, creating memory pressure at high concurrency even with PgBouncer. And write throughput is bounded by a single primary node, since PostgreSQL's replication is read-only by default.\n\n## Which Database Performs Better as Workloads Grow?\n\nPerformance comparisons without context are misleading. The right question is: which database performs better for your specific workload shape as it grows? We break this down by workload type.\n\n### TiDB vs PostgreSQL Performance for OLTP\n\nPostgreSQL is faster for low-concurrency OLTP on a single node. With proper connection pooling (PgBouncer) and index tuning, it handles transactional workloads efficiently. However, as connection counts, write volume, or data size increase, single-node PostgreSQL encounters CPU saturation, I/O contention, and VACUUM overhead. At that point, teams either scale up (bigger hardware with diminishing returns) or bolt on extensions for distribution.\n\nTiDB is more predictable for high-concurrency OLTP at scale. It distributes connections across multiple stateless TiDB nodes and spreads data across TiKV. Cross-shard transactions add a small coordination overhead compared to single-node PostgreSQL, but TiDB avoids the cliff-edge scaling limits that force PostgreSQL teams into sharding decisions.\n\n### TiDB vs PostgreSQL Performance for Analytics\n\nPostgreSQL is capable of moderate analytics on a single node. Parallel query execution, table partitioning, and materialized views all help. But heavy OLAP queries — wide scans, complex aggregations across large tables — compete for the same CPU, memory, and I/O as OLTP traffic.\n\nThis resource contention is why most PostgreSQL teams at scale offload analytics to a separate data warehouse, introducing ETL pipelines and accepting data staleness as a tradeoff.\n\nTiDB eliminates this tradeoff with TiFlash. Analytical queries run on columnar replicas isolated from TiKV's transactional workload. The TiDB optimizer automatically routes queries to the most efficient engine and can combine row and columnar access in a single query. The result: fresh operational analytics without ETL pipelines and without impacting OLTP latency.\n\n### Key Differences That Affect Latency and Throughput\n\n**Single-query latency on local data** favors PostgreSQL. For a point lookup or single-row update at low concurrency, PostgreSQL has lower latency because there is no distributed coordination overhead. TiDB incurs Raft consensus and cross-node communication costs on every write.\n\n**Tail latency at scale** favors TiDB. As concurrency and data volume grow, TiDB's distributed architecture maintains more predictable p95/p99 latency by spreading load across nodes. PostgreSQL's tail latency can spike under contention, VACUUM pressure, or write-heavy workloads that saturate a single node's I/O.\n\n**Mixed OLTP+OLAP latency** favors TiDB. TiFlash isolates analytical queries from transactional workloads. In PostgreSQL, a long-running analytical scan competes directly with OLTP transactions for shared CPU, memory, and I/O.\n\n### What to Benchmark in a POC\n\nSynthetic benchmarks (pgbench, sysbench) provide directional guidance but do not capture your application's specific access patterns. Prioritize these tests:\n- **Latency under concurrency:** Run your top 20 queries by frequency and your top 20 by latency/CPU at realistic data volumes. Measure p95/p99 under peak concurrency, not just average throughput.\n- **Write-heavy and mixed workloads:** Include write bursts and mixed read/write scenarios. Measure VACUUM impact on PostgreSQL and cross-shard transaction overhead on TiDB.\n- **Schema changes under load:** Run `ADD INDEX` or `ADD COLUMN` on your largest table during peak traffic. TiDB performs online DDL without blocking reads or writes, but measure actual completion time and latency impact under your workload. For PostgreSQL, measure lock contention and whether concurrent queries stall during large-table DDL operations.\n- **Failover behavior:** Kill a node mid-transaction. Measure recovery time, error rates, and data correctness against your SLOs.\n- **Analytics on live data:** Run your dashboard or reporting queries alongside OLTP traffic. Measure if OLTP latency degrades.\n\n## How TiDB vs PostgreSQL Handles Scalability and High Availability\n\nThis is where the architectural differences create the most visible operational impact. Scaling and HA in TiDB are built into the system. In PostgreSQL, they are assembled from separate tools and patterns.\n\n### TiDB vs PostgreSQL Scalability for Growing SaaS Apps\n\nThe inflection point is predictable. Your PostgreSQL database handles the first 100 GB well, but at 500 GB–1 TB with thousands of concurrent connections and growing write throughput, you start evaluating sharding strategies.\n\nPostgreSQL's scaling options at this stage all add complexity. Vertical scaling (bigger instance) buys time but has diminishing returns. Read replicas offload reads but do not help with write throughput. Citus distributes writes but introduces constraints around co-location and cross-shard joins. Application-level sharding pushes routing complexity into your code and fragments schema management.\n\nTiDB handles this growth curve without bolting on additional systems. Add TiKV nodes for storage and write throughput. Add TiDB server nodes for connection capacity and query throughput. PD rebalances data automatically. No application-level sharding logic, no coordinator single points of failure. This is particularly valuable for SaaS platforms with multi-tenant workloads where tenant data sizes and access patterns vary unpredictably.\n\nIf sharding pain resonates with your team's experience, see: [MySQL sharding pain](https://www.pingcap.com/playbook/escape-mysql-sharding-pain/)\n\n### How Failover and Replication Differ\n\nTiDB's high availability is built in. TiKV replicates data across nodes using Raft consensus (three replicas by default). When a node fails, Raft automatically elects a new leader and the cluster self-heals. No separate failover tooling is required. Failover is typically completed within seconds.\n\nPostgreSQL does not include automatic failover out of the box. Its replication is streaming (physical) or logical, but promotion of a replica to primary requires external coordination.\n\nTeams assemble HA stacks using Patroni (the most common choice), repmgr, or pg_auto_failover. Each tool has different dependency requirements:\n- **Patroni** relies on a distributed consensus store (etcd, ZooKeeper, or Consul) plus load balancer reconfiguration on failover.\n- **repmgr** uses a shared replication metadata scheme and requires a fencing or witness node to avoid split-brain scenarios.\n- **pg_auto_failover** runs its own monitor node for failure detection without an external consensus store, but still requires careful network and promotion configuration.\n\nAll three demand regular failover testing and ongoing operational investment to maintain reliability that TiDB provides natively.\n\n### When Operational Simplicity Matters More Than Raw Familiarity\n\nPostgreSQL's familiarity is a genuine advantage. Most database engineers know PostgreSQL, and the community knowledge base is enormous.\n\nBut familiarity with single-node PostgreSQL does not translate directly to expertise in operating a Patroni + Citus + PgBouncer + replication stack at scale. Each component adds configuration surface area, failure modes, and upgrade coordination. At a certain growth stage, the operational burden of assembling and maintaining this toolchain can exceed the learning curve of adopting TiDB, where scaling, HA, and workload isolation are integrated into a single product.\n\n> **The question to ask:** What is the total operational cost — including scaling infrastructure, HA engineering, and analytics architecture — over the next two to three years?",
        className: 'rich-text-block--raw-source',
      },
      style: {
        background: 'none',
        spacing: 'section',
        removePaddingTop: true,
        removePaddingBottom: true,
      },
    },
    {
      id: 'cta-intro-2',
      type: 'cta',
      props: {
        title: '',
        subtitle:
          'Eliminate Patroni, Citus, and ETL pipelines — benchmark TiDB against your PostgreSQL baselines.',
        primaryCta: {
          text: 'Try TiDB Cloud Free',
          href: 'https://www.pingcap.com/tidb/cloud/',
        },
        secondaryCta: {
          text: 'Escape MySQL/PostgreSQL Sharding Pain',
          href: 'https://www.pingcap.com/playbook/escape-mysql-sharding-pain/',
        },
      },
      style: {
        background: 'brand-violet',
        spacing: 'sm',
        backgroundImage: {
          image: {
            url: 'https://static.pingcap.com/files/2025/06/22184957/1000011432.png',
          },
        },
      },
    },
    {
      id: 'pre-2',
      type: 'richTextBlock',
      props: {
        content:
          "## How Do Integrations, Analytics, and AI Workloads Compare?\n\nBoth TiDB and PostgreSQL serve as foundations for modern application stacks, but they approach ecosystem breadth and analytical capability from different positions. PostgreSQL leads with the deepest extension ecosystem in open source databases, an advantage that can be decisive when a workload depends on specialized functionality. TiDB provides value when teams want fewer moving parts across transactional, analytical, and AI workloads by consolidating capabilities that would otherwise require separate systems.\n\n### PostgreSQL Extensions and Ecosystem Depth\n\nPostgreSQL's extension ecosystem is its defining strength. PostGIS provides industry-leading geospatial capabilities. pgvector enables vector similarity search for AI and RAG workloads. TimescaleDB optimizes time-series data. pg_trgm provides trigram-based text matching. Citus adds horizontal distribution.\n\nThe sheer breadth of extensions means PostgreSQL can be adapted to an extraordinary range of use cases. If your workload depends on a specific PostgreSQL extension, this is a strong reason to stay in the PostgreSQL ecosystem.\n\n### TiDB for Real-Time Analytics and Modern Data Workloads\n\nTiDB reduces architectural complexity for teams that need OLTP and analytics in one system. Instead of PostgreSQL + Citus for scale + a separate OLAP warehouse + ETL pipelines connecting them, TiDB provides transactional storage (TiKV) and columnar analytics (TiFlash) in a single cluster.\n\nTiDB also supports vector data types and vector indexes for AI and RAG workloads, enabling similarity search directly within the distributed SQL database. For a detailed comparison of vector capabilities, see: [pgvector vs TiDB Vector Storage](https://www.pingcap.com/article/vector-database-scalability-a-comparative-analysis-of-pgvector-and-tidb-serverless/)\n\nThe tradeoff: TiDB's extension ecosystem is narrower than PostgreSQL's. If your workload requires PostGIS, TimescaleDB, or dozens of niche PostgreSQL extensions, TiDB is not a drop-in replacement. If your priority is reducing architectural complexity for scale-out OLTP + analytics, TiDB simplifies the stack.\n\n## What Do Deployment, Governance, Support, and Pricing Model Look Like?\n\nHow a database is deployed, managed, and priced affects total cost of ownership as much as raw performance. Both TiDB and PostgreSQL offer open source self-managed and commercial managed service options, but the operational tradeoffs differ significantly.\n\n### Managed Service vs Self-Managed Tradeoffs\n\nPostgreSQL has more managed-service options than any other open-source database. Amazon RDS, Aurora PostgreSQL, Azure Database for PostgreSQL, Google Cloud SQL, Supabase, Neon, and Crunchy Bridge are just the most prominent. This breadth gives PostgreSQL teams many paths for offloading operational overhead. However, most managed PostgreSQL services inherit the single-node architecture — they do not natively provide distributed writes or HTAP analytics.\n\nTiDB is available as [TiDB Cloud](https://www.pingcap.com/tidb/cloud/) on AWS, GCP, Azure, and Alibaba Cloud, with Dedicated, Essential, and Starter (free) tiers. TiDB Cloud manages the full distributed stack (TiDB + TiKV + PD + TiFlash) including monitoring, backup, and scaling automation.\n\nFor self-managed deployments on Kubernetes, TiDB Operator provides purpose-built lifecycle automation: rolling upgrades with automatic rollback, horizontal scaling via Custom Resource modifications, automated backup to S3-compatible storage, and native Prometheus/Grafana integration. PostgreSQL on Kubernetes typically involves assembling Patroni or CloudNativePG for HA, plus separate operators or Helm charts for backup, monitoring, and connection pooling. TiDB Operator consolidates these concerns into a single operator, reducing the Kubernetes configuration surface area for platform teams.\n\nFor a managed-service comparison, see: [TiDB Cloud Starter vs Amazon RDS](https://www.pingcap.com/tidb-cloud-serverless-vs-amazon-rds/)\n\n### How to Compare Pricing Without Oversimplifying Cost\n\nBoth databases are free to self-manage. TiDB is Apache 2.0; PostgreSQL uses the PostgreSQL License. Neither charges license fees.\n\nTotal cost of ownership is what actually differs. For PostgreSQL at scale, factor in operating HA tooling (Patroni cluster), sharding infrastructure (Citus), connection pooling (PgBouncer), and a separate analytics system. Each adds infrastructure cost and engineering hours.\n\nFor TiDB, factor in the multi-component cluster (TiDB + TiKV + PD + optional TiFlash) and its infrastructure footprint. TiDB Cloud simplifies this into free, usage-based, and provisioned pricing tiers with managed operations included.\n\nThe right way to compare cost is to model it against your projected workload growth over two to three years, not just today's steady state. A PostgreSQL deployment that is cheaper today may become more expensive than TiDB once you add the tooling required to scale it.\n\n### Support and Governance Considerations for Enterprise Teams\n\nPostgreSQL is governed by the PostgreSQL Global Development Group, a well-established open-source community with no single corporate owner. Commercial support is available from EDB, Crunchy Data, Percona, and managed cloud providers.\n\nTiDB is developed by PingCAP with commercial support available directly and through TiDB Cloud. TiKV, TiDB's storage engine, has graduated from the CNCF, which provides an additional governance signal for enterprises evaluating open-source risk.\n\nFor enterprise teams: evaluate support SLAs, security audit availability, and compliance certifications from the specific vendor or managed service you plan to use.\n\n## Who Should Choose TiDB and Who Should Choose PostgreSQL?\n\nThe right choice depends on workload characteristics, growth trajectory, team expertise, and operational priorities. Neither database is universally superior.\n\n### Choose TiDB If…\n\n- **You need horizontal write scaling** without implementing application-level sharding or adopting Citus.\n- **You need built-in high availability** with automatic Raft-based failover, without assembling Patroni + etcd + load balancer stacks.\n- **You need real-time analytics on operational data** without building and maintaining ETL pipelines to a separate data warehouse.\n- **You're a MySQL shop** and want distributed SQL that speaks your existing protocol and works with your existing drivers and ORMs.\n- **You're running a SaaS platform** with multi-tenant workloads that are outgrowing single-node PostgreSQL or MySQL and you want fewer operational moving parts at scale.\n\n### Choose PostgreSQL If…\n\n- **Your workload fits comfortably on a single well-provisioned server** and you do not anticipate needing distributed writes or multi-terabyte growth.\n- **You depend on specific PostgreSQL extensions** like PostGIS, pgvector (with tight PG integration), TimescaleDB, or other specialized extensions.\n- **Your team's expertise is deeply PostgreSQL-native** and the operational cost of learning a distributed SQL system outweighs the scaling benefits for your current workload.\n- **You're optimizing for single-query latency on local data** where the overhead of distributed coordination is not justified by your concurrency or data volume.\n- **You already have a working PostgreSQL HA and analytics stack** (Patroni + Citus + warehouse) and the operational investment is stable and sustainable at your current scale.\n\n## How TiDB Helps Teams Outgrow PostgreSQL Limits\n\nMany teams start with PostgreSQL and run it successfully for years. TiDB becomes relevant when workloads reach a point where single-node scaling, manual sharding, or the operational burden of HA tooling and separate analytics systems creates more friction than the application can tolerate.\n\n### When TiDB Becomes the Better Next Step\n\nThe inflection point typically arrives when one or more of these pressures emerge:\n- **Write throughput** exceeds what vertical scaling can handle cost-effectively.\n- **The HA toolchain** (Patroni, repmgr, etcd) becomes a significant operational burden to maintain and test.\n- **Analytics queries** compete with production OLTP traffic and you're building ETL pipelines to offload them.\n- **Multi-tenant data growth** makes sharding decisions increasingly complex and error-prone.\n\nTiDB addresses all four of these pressures in a single system. It consolidates scale-out OLTP, built-in HA, and real-time analytics without requiring you to assemble and maintain separate tools for each capability.\n\nThe migration tradeoff is real: TiDB speaks MySQL, not PostgreSQL, so moving from PostgreSQL requires query adaptation and driver changes. For teams already operating MySQL workloads or willing to invest in the transition, TiDB replaces multiple PostgreSQL add-on systems with integrated capabilities that are maintained and tested as a single product.\n\n### Start Your Evaluation\n\nIf your PostgreSQL deployment is approaching the limits of single-node scaling, if your HA stack is consuming increasing operational bandwidth, or if your analytics architecture is growing more complex to maintain, TiDB is worth evaluating with your actual workload.\n\nGet started with a free [TiDB Cloud](https://www.pingcap.com/tidb/cloud/) Starter cluster and benchmark against your current PostgreSQL performance baselines. Teams that want guidance on topology planning or migration sequencing can also request an architecture review from TiDB experts.\n\n## TiDB vs PostgreSQL FAQs\n\n### Is TiDB PostgreSQL Compatible?\n\nNo. TiDB is MySQL-compatible, not PostgreSQL-compatible. Migrating from PostgreSQL to TiDB requires adapting queries to MySQL syntax and updating drivers and ORMs.\n\n### Is TiDB Faster Than PostgreSQL?\n\nIt depends on the workload. PostgreSQL often has lower single-query latency on local data because there is no distributed coordination overhead. As concurrency and data volume grow, TiDB maintains more stable p95/p99 latency by spreading load across nodes. For analytical queries, TiDB's TiFlash columnar engine is significantly faster than row-oriented PostgreSQL scans.\n\n### Can PostgreSQL Scale Horizontally?\n\nNot natively for writes. PostgreSQL scales reads via streaming replication and can distribute writes using Citus, but Citus introduces constraints around co-located joins, cross-shard transactions, and coordinator management. TiDB handles horizontal scaling natively — automatic sharding, rebalancing, and distributed transactions — without extensions or application changes.\n\n### When Should You Move from PostgreSQL to TiDB?\n\nConsider the move when write throughput requires increasingly expensive vertical scaling, your HA toolchain (Patroni, repmgr) is consuming significant operational capacity, or analytics workloads are impacting OLTP performance. TiDB consolidates scale-out writes, built-in HA, and HTAP analytics into a single system.\n\n### Which Database Is Better for Analytics and AI Workloads?\n\nFor analytics, TiDB's TiFlash provides real-time columnar analytics on live transactional data without ETL. PostgreSQL handles moderate analytics on a single node but heavy workloads need a separate OLAP system. For AI/vector workloads, PostgreSQL's pgvector is more mature today; TiDB supports vector types and indexes but with a narrower ecosystem. Choose based on whether operational analytics at scale or extension depth matters more.",
        className: 'rich-text-block--raw-source',
      },
      style: {
        background: 'none',
        spacing: 'section',
        removePaddingTop: true,
        removePaddingBottom: true,
      },
    },
    {
      id: 'cta-intro-3',
      type: 'cta',
      props: {
        title: '',
        subtitle:
          'Ready to benchmark TiDB against your PostgreSQL baselines? Start with a free cluster — no credit card required.',
        primaryCta: {
          text: 'Try TiDB Cloud Free',
          href: 'https://www.pingcap.com/tidb/cloud/',
        },
        secondaryCta: {
          text: 'TiDB vs Traditional Databases: Scalability and Performance',
          href: 'https://www.pingcap.com/article/tidb-vs-traditional-databases-scalability-and-performance/',
        },
      },
      style: {
        background: 'brand-violet',
        spacing: 'sm',
        backgroundImage: {
          image: {
            url: 'https://static.pingcap.com/files/2025/06/22211020/1000011435.png',
          },
        },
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
