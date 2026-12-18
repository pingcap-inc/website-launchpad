import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema, withFaqFromDSL } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: 'MCP Database Selection Guide: SQLite to TiDB | TiDB',
  description:
    'Compare eight databases for Model Context Protocol servers. Learn when SQLite, PostgreSQL, TiDB, or CockroachDB fits your AI agent workload and concurrent',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pingcap.com/compare/mcp-agent-tools-database/' },
  openGraph: {
    title: 'MCP Database Selection Guide: SQLite to TiDB | TiDB',
    description:
      'Compare eight databases for Model Context Protocol servers. Learn when SQLite, PostgreSQL, TiDB, or CockroachDB fits your AI agent workload and concurrent',
    url: 'https://www.pingcap.com/compare/mcp-agent-tools-database/',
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
  path: '/compare/mcp-agent-tools-database/',
  title: 'MCP Database Selection Guide: SQLite to TiDB | TiDB',
  description:
    'Compare eight databases for Model Context Protocol servers. Learn when SQLite, PostgreSQL, TiDB, or CockroachDB fits your AI agent workload and concurrent',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Best Database for MCP and Agent Tools', path: '/compare/mcp-agent-tools-database/' },
  ],
})

const dsl: PageDSL = {
  pageName: 'Best Database for MCP and Agent Tools',
  meta: {
    title: 'MCP Database Selection Guide: SQLite to TiDB | TiDB',
    description:
      'Compare eight databases for Model Context Protocol servers. Learn when SQLite, PostgreSQL, TiDB, or CockroachDB fits your AI agent workload and concurrent',
    canonical: '/compare/mcp-agent-tools-database/',
    unlisted: false,
    createdBy: 'a.hire@pingcap.com',
    createdAt: '2026-12-18T18:12:41.364Z',
    modifiedBy: 'a.hire@pingcap.com',
    modifiedAt: '2026-12-18T18:12:41.364Z',
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'Best Database for MCP and Agent Tools',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/c9f9f284-___87_1.png',
            alt: '87 1',
            width: 1045,
            height: 664,
          },
          alt: '87 1',
          width: 1045,
          height: 664,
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
            id: 'quick-answer-which-database-is-best-for-your-mcp-use-case',
            label: 'Quick Answer: Which Database Is Best for Your MCP Use Case?',
            level: 1,
          },
          {
            id: 'compare-the-best-databases-for-mcp-servers-at-a-glance',
            label: 'Compare the Best Databases for MCP Servers at a Glance',
            level: 1,
          },
          {
            id: 'how-should-you-read-this-mcp-database-comparison-table',
            label: 'How Should You Read This MCP Database Comparison Table?',
            level: 1,
          },
          {
            id: 'what-makes-a-database-a-strong-fit-for-mcp-servers-and-ai-agents',
            label: 'What Makes a Database a Strong Fit for MCP Servers and AI Agents?',
            level: 1,
          },
          {
            id: 'mcp-compatibility-depth',
            label: 'MCP Compatibility Depth',
            level: 2,
          },
          {
            id: 'concurrent-agent-session-handling',
            label: 'Concurrent Agent Session Handling',
            level: 2,
          },
          {
            id: 'what-the-tool-can-query',
            label: 'What the Tool Can Query',
            level: 2,
          },
          {
            id: 'how-we-chose-the-best-databases-for-mcp',
            label: 'How We Chose the Best Databases for MCP',
            level: 1,
          },
          {
            id: 'how-should-you-benchmark-a-database-for-your-mcp-agent-workload',
            label: 'How Should You Benchmark a Database for Your MCP Agent Workload?',
            level: 1,
          },
          {
            id: 'define-your-agent-workload-before-benchmarking',
            label: 'Define Your Agent Workload Before Benchmarking',
            level: 2,
          },
          {
            id: 'measure-performance-under-realistic-concurrency',
            label: 'Measure Performance Under Realistic Concurrency',
            level: 2,
          },
          {
            id: 'account-for-operational-and-scaling-costs',
            label: 'Account for Operational and Scaling Costs',
            level: 2,
          },
          {
            id: 'best-databases-for-mcp-servers-reviewed',
            label: 'Best Databases for MCP Servers Reviewed',
            level: 1,
          },
          {
            id: 'sqlite',
            label: 'SQLite',
            level: 2,
          },
          {
            id: 'postgresql',
            label: 'PostgreSQL',
            level: 2,
          },
          {
            id: 'mysql',
            label: 'MySQL',
            level: 2,
          },
          {
            id: 'sql-server',
            label: 'SQL Server',
            level: 2,
          },
          {
            id: 'oracle-database',
            label: 'Oracle Database',
            level: 2,
          },
          {
            id: 'cockroachdb',
            label: 'CockroachDB',
            level: 2,
          },
          {
            id: 'tidb',
            label: 'TiDB',
            level: 2,
          },
          {
            id: 'mongodb',
            label: 'MongoDB',
            level: 2,
          },
          {
            id: 'when-does-distributed-sql-make-sense-for-mcp',
            label: 'When Does Distributed SQL Make Sense for MCP?',
            level: 1,
          },
          {
            id: 'example-a-support-agent-that-pauses-for-approval',
            label: 'Example: A Support Agent That Pauses for Approval',
            level: 2,
          },
          {
            id: 'scaling-multi-agent-concurrent-sessions',
            label: 'Scaling Multi-Agent Concurrent Sessions',
            level: 2,
          },
          {
            id: 'mixed-transactional-and-analytical-agent-queries',
            label: 'Mixed Transactional and Analytical Agent Queries',
            level: 2,
          },
          {
            id: 'persistent-agent-state-without-schema-rewrites',
            label: 'Persistent Agent State Without Schema Rewrites',
            level: 2,
          },
          {
            id: 'how-do-you-choose-the-right-database-for-your-mcp-server',
            label: 'How Do You Choose the Right Database for Your MCP Server?',
            level: 1,
          },
          {
            id: 'step-1-define-your-agent-use-case-and-workload-type',
            label: 'Step 1: Define Your Agent Use Case and Workload Type',
            level: 2,
          },
          {
            id: 'step-2-match-requirements-to-database-architecture',
            label: 'Step 2: Match Requirements to Database Architecture',
            level: 2,
          },
          {
            id: 'step-3-plan-for-session-growth-and-horizontal-scale',
            label: 'Step 3: Plan for Session Growth and Horizontal Scale',
            level: 2,
          },
          {
            id: 'step-4-validate-mcp-ecosystem-support-and-operational-readiness',
            label: 'Step 4: Validate MCP Ecosystem Support and Operational Readiness',
            level: 2,
          },
          {
            id: 'what-architecture-patterns-work-best-for-mcp-database-deployments',
            label: 'What Architecture Patterns Work Best for MCP Database Deployments?',
            level: 1,
          },
          {
            id: 'local-stdio-with-a-file-based-database',
            label: 'Local Stdio with a File-Based Database',
            level: 2,
          },
          {
            id: 'remote-http-with-a-single-node-relational-database',
            label: 'Remote HTTP with a Single-Node Relational Database',
            level: 2,
          },
          {
            id: 'remote-http-with-a-distributed-sql-database',
            label: 'Remote HTTP with a Distributed SQL Database',
            level: 2,
          },
          {
            id: 'best-practices-for-mcp-database-permissions',
            label: 'Best Practices for MCP Database Permissions',
            level: 1,
          },
          {
            id: 'test-a-least-privilege-mcp-connection',
            label: 'Test a Least-Privilege MCP Connection',
            level: 1,
          },
          {
            id: 'ready-to-connect-your-agents-to-a-production-mcp-database',
            label: 'Ready to Connect Your Agents to a Production MCP Database?',
            level: 1,
          },
          {
            id: 'faq',
            label: 'MCP Database FAQs',
            level: 1,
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
          "**Updated December 2026 | Author: [Akshata Hire](https://www.pingcap.com/blog/author/akshata/) (Product Marketing Lead) | Reviewed by: [Bernard Kavanagh](https://www.pingcap.com/blog/author/bkavanagh/) (Principal Solutions Architect) **\n\nAn agent that loses its session state on restart, or stalls when 50 sessions write at once, fails in production regardless of the model behind it. An MCP database is the database behind a Model Context Protocol server: it stores the records and agent state that AI agents read and write through MCP tools. This guide compares eight options and shows when each one fits.\n\n**Key Takeaways:**\n- MCP standardizes how agents call database tools. What an agent can do depends on the tools the MCP server exposes and the privileges of the database user it connects as.\n- SQLite suits local prototypes but does not handle concurrent agent sessions or horizontal scale.\n- Distributed SQL databases such as [TiDB](https://www.pingcap.com/what-is-tidb/) and CockroachDB fit when many agents share changing data. TiDB also runs fresh analytics and vector search in the same database.\n- Production MCP deployments should consider the number of tools available to agents. Enforce authorisation for sensitive operations, and use least-privilege database credentials for the services executing those operations.\n\n## Quick Answer: Which Database Is Best for Your MCP Use Case?\n\n:::card tone=light\n\nStart with what your agent does. Take a support agent that checks the current status of an order, finds the return policy that applies, and saves where each case left off so it can resume later. That agent needs point reads on live tables, similarity search over policy text, and safe concurrent writes to shared case state.\n\nSQLite covers that agent on one laptop. PostgreSQL or MySQL covers it for one team at single-primary scale. A distributed SQL database fits when many agents share the same order and case data: CockroachDB if you want Postgres compatibility, TiDB if you also want analytics and vector search on that data in the same database.\n\n- **Best for local prototyping and single-agent tools:** SQLite (zero setup, file-based).\n- **Best for teams standardized on Postgres:** PostgreSQL with the official MCP server from your managed provider, or Postgres MCP Pro in restricted mode.\n- **Best for Microsoft-stack production agents:** SQL Server with SQL MCP Server in Data API builder 1.7 or later.\n- **Best for Oracle-native enterprise agents:** Oracle Database Tools MCP Server.\n- **Best for Postgres-compatible distributed SQL:** CockroachDB, with an official MCP server that is read-only by default.\n- **Best fit for many agents sharing changing operational data, with lookups, vector search, and analytics in one system:** TiDB (MySQL-compatible, horizontally scalable, HTAP). See how TiDB works as an [AI database](https://www.pingcap.com/ai/).\n\n:::\n\n## Compare the Best Databases for MCP Servers at a Glance\n\nThe table below scores eight databases on the three criteria this article uses throughout: MCP compatibility depth, concurrent agent session handling, and what the tool can query. Each vendor review below covers architecture, deployment, pricing, and getting started.\n\n|**Database**|**Best for**|**MCP support**|**Concurrent agent sessions**|**What can the tool query?**|\n|---|---|---|---|---|\n|SQLite|Local prototypes, single-agent tools|Community servers; original reference server archived; Google MCP Toolbox source|One writer at a time|Tables in one local database file|\n|PostgreSQL|Postgres teams, up to single-primary production|Official servers from managed providers (Neon, Supabase, Cloud SQL, AlloyDB, AWS, Azure); Postgres MCP Pro; Google MCP Toolbox|Process per connection; pooler such as PgBouncer at high agent counts|Live application tables; similarity search through the pgvector extension|\n|MySQL|MySQL, Aurora MySQL, Cloud SQL, and HeatWave shops|Official servers from Oracle, AWS, and Google; Google MCP Toolbox|Single primary for writes|Live application tables; HeatWave adds in-database analytics and a vector store|\n|SQL Server|Microsoft-stack production agents|SQL MCP Server in Data API builder 1.7+, RBAC per entity|Scales up; RBAC per agent role|Tables, views, and stored procedures exposed as Data API builder entities|\n|Oracle Database|Oracle-native enterprise agents|Database Tools MCP Server on OCI, SQLcl MCP, ORDS MCP endpoint|Managed, multi-tenant MCP service on OCI|Tables plus custom SQL and PL/SQL tools|\n|CockroachDB|Postgres-compatible distributed SQL|Official server (read-only by default); managed MCP server in CockroachDB Cloud|Writes spread across nodes|Live application tables; vector search with C-SPANN indexes|\n|TiDB|Many agents sharing changing operational data|TiDB MCP Server (stdio or streamable HTTP); Google MCP Toolbox TiDB source|Writes spread across TiKV nodes; stateless SQL layer scales out|Live application tables, analytics on fresh data through TiFlash, and built-in vector search|\n|MongoDB|Document-model agents|Official MongoDB MCP Server with `--readOnly` mode|Sharded clusters scale writes|Collections; Atlas Vector Search on Atlas|\n*Table 1: Eight MCP database options compared by MCP support, concurrent agent sessions, and what the tool can query.*\n\n## How Should You Read This MCP Database Comparison Table?\n\nStart with your agent count, then check what the tool can query. A single local agent needs a zero-config option. Concurrent production agents need connection pooling and a path to horizontal scale.\n\n- \"MCP compatibility depth\" separates databases with an official or maintained MCP server from those that depend on archived or community connectors.\n- \"What can the tool query?\" shows whether one MCP server can reach live tables, fresh analytics, and vector search, or whether the agent needs a second system for some of them.\n- Pair a database with a cache such as Redis when agents need short-lived shared state, and with a vector store only if the database lacks native vector search.\n\n## What Makes a Database a Strong Fit for MCP Servers and AI Agents?\n\nA database fits an MCP database deployment when it exposes schema inspection, DML, and query tools to agents safely, without custom connector code per client. Three criteria decide that fit, and each vendor review below uses them.\n\n### MCP Compatibility Depth\n\nThis measures whether a maintained MCP server exists, which transports it supports, and whether it works with database-level permissions. Stdio suits local servers and streamable HTTP suits remote ones; the older HTTP+SSE transport is deprecated in the MCP specification. An archived reference server counts as shallow support.\n\n### Concurrent Agent Session Handling\n\nThis measures how the database behaves when dozens or hundreds of agent sessions open connections and write state at the same time. Single-writer locks and connection limits show up here first.\n\n### What the Tool Can Query\n\nThis measures whether agents can run transactional writes, analytical aggregations, and vector similarity queries against the same data without an ETL pipeline in between.\n\n## How We Chose the Best Databases for MCP\n\nWe included databases with a maintained official or community MCP server that teams use in production agent builds. Databases with no MCP server ecosystem were excluded. The eight options cover embedded, single-primary relational, distributed SQL, and document databases, so each architecture has at least one entry.\n\nA human editor verifies G2, Capterra, and Clutch scores, pricing, and features before publication and records the retrieval date.\n\n## How Should You Benchmark a Database for Your MCP Agent Workload?\n\nBenchmark with your own agent traffic pattern, not a generic OLTP suite. Agent workloads mix short state writes, bursty tool calls, and occasional heavy reads, and generic benchmarks miss that mix. Discard any published number that lacks a year and a named methodology.\n\n### Define Your Agent Workload Before Benchmarking\n\nList the tool calls your agents make, the ratio of reads to writes, and the size of the state each session keeps. Capture whether agents run aggregations over live data or only point lookups.\n\n### Measure Performance Under Realistic Concurrency\n\nTest these parameters at 50, 100, and 500 simultaneous MCP tool calls:\n- p95 and p99 latency per tool call\n- Throughput before errors appear\n- Connection pool exhaustion point\n- Failover time when a node or primary goes down\n- Impact of a DDL change on running agent queries\n- Analytical query latency on live transactional data\n\n### Account for Operational and Scaling Costs\n\nRecord storage cost per GB, the cost of the next capacity step, and the engineering time each scaling step requires, such as adding a pooler, a read replica, or application-level sharding.\n\n## Best Databases for MCP Servers Reviewed\n\nEach review below follows the same template so you can compare options directly. Pricing reflects public vendor pages as of December 2026 and needs verification before publication. For a hands-on path, see [Build MCP Server with TiDB Cloud Zero](https://www.pingcap.com/playbook/build-mcp-server/), and for how agents keep state across restarts, see [MCP server persistence](https://www.pingcap.com/blog/mcp-server-persistence/).\n\n### SQLite\n\n- **Best for:** Local prototypes and single-agent tools.\n- **Why it's on the list:** It is the default database in MCP tutorials because it needs no server process.\n- **Key features:** Single-file storage, zero configuration, a source in Google MCP Toolbox.\n- **Pros:** Starts in seconds and resets easily between test runs.\n- **Cons and tradeoffs:** One writer at a time and no network access. The original mcp-server-sqlite reference server is archived.\n- **Pricing:** Free, public domain. Verify before publication.\n- **Getting started:** `uvx mcp-server-sqlite --db-path ./agent.db`\n\n### PostgreSQL\n\n- **Best for:** Teams standardized on Postgres, from read-only schema exploration to production agents at single-primary scale.\n- **Why it's on the list:** Most managed Postgres providers, including Neon, Supabase, Google Cloud SQL and AlloyDB, AWS, and Microsoft Azure, publish an official MCP server, and community servers fill the gaps.\n- **Key features:** Official servers vary by provider; Postgres MCP Pro adds a restricted mode (read-only transactions with execution time limits), index tuning, and explain plans.\n- **Pros:** Mature SQL, broad MCP support across managed providers, and similarity search through pgvector.\n- **Cons and tradeoffs:** The original @modelcontextprotocol/server-postgres is archived with no security guarantees. Writes are bounded by one primary, and high agent counts need a pooler such as PgBouncer.\n- **Pricing:** Open source; managed services bill by instance size. Verify before publication.\n- **Getting started:** `pipx install postgres-mcp`, then run with `--access-mode=restricted`, or use your provider's official server.\n\n### MySQL\n\n- **Best for:** Teams already on MySQL, Amazon Aurora MySQL, Cloud SQL for MySQL, or MySQL HeatWave.\n- **Why it's on the list:** Oracle, AWS, and Google each publish an official MySQL MCP server.\n- **Key features:** Oracle's server adds HeatWave ML, GenAI, and vector store tools; AWS Labs' server covers Aurora MySQL, RDS for MySQL, and self-hosted MySQL.\n- **Pros:** Large driver and ORM ecosystem; HeatWave adds in-database analytics.\n- **Cons and tradeoffs:** Scaling writes past one primary needs application-level sharding. AWS describes its server's read-only mode as a best-effort SQL-text check, so pair it with a read-only database user.\n- **Pricing:** Community Edition is free under GPL; HeatWave bills by shape. Verify before publication.\n- **Getting started:** `uvx oracle.mysql-mcp-server` or `uvx awslabs.mysql-mcp-server@latest`\n\n### SQL Server\n\n- **Best for:** Production agents on the Microsoft stack.\n- **Why it's on the list:** Microsoft ships SQL MCP Server in Data API builder 1.7 and later.\n- **Key features:** Seven built-in DML tools, such as read_records and aggregate_records, with per-entity role-based access.\n- **Pros:** Agents never query the database directly, and one set of RBAC rules covers MCP, REST, and GraphQL.\n- **Cons and tradeoffs:** No DDL and no NL2SQL by design, so agents work only with predefined entities.\n- **Pricing:** Data API builder is open source and free; SQL Server licensing applies. Verify before publication.\n- **Getting started:** Define entities in dab-config.json, then run `dab start`.\n\n### Oracle Database\n\n- **Best for:** Enterprises standardized on Oracle AI Database.\n- **Why it's on the list:** Oracle offers SQLcl MCP Server for local use, a managed Database Tools MCP Server on OCI (announced May 12, 2026), and an ORDS MCP endpoint.\n- **Key features:** Built-in plus custom SQL and PL/SQL tools; OAuth 2.0 through OCI IAM.\n- **Pros:** A managed MCP service with enterprise identity integration.\n- **Cons and tradeoffs:** The managed server runs only on OCI and depends on Oracle licensing.\n- **Pricing:** Not listed in the release note; check OCI pricing. Verify before publication.\n- **Getting started:** `sql -mcp` with a saved SQLcl connection.\n\n### CockroachDB\n\n- **Best for:** Teams that want Postgres-compatible distributed SQL for agents that share state across nodes.\n- **Why it's on the list:** Cockroach Labs publishes an official MCP server and runs a managed MCP server in CockroachDB Cloud.\n- **Key features:** The self-hosted server is read-only by default: write tools register only when `CRDB_MCP_ENABLE_WRITE_QUERIES=true`, and SQL sessions are otherwise forced read-only. The Cloud server uses HTTP with OAuth read and write scopes. Vector search uses the VECTOR type and C-SPANN vector indexes.\n- **Pros:** Secure defaults out of the box; PostgreSQL wire protocol, so Postgres drivers connect; writes spread across nodes.\n- **Cons and tradeoffs:** Enabling writes turns on every write tool together, including create_database and create_table, so per-operation limits must come from the SQL role's privileges. Vector indexes must be enabled with a cluster setting.\n- **Pricing:** Check Cockroach Labs pricing for CockroachDB Cloud tiers and self-hosted licensing. Verify before publication.\n- **Getting started:** `go install github.com/cockroachdb/cockroachdb-mcp-server@latest`, or connect to the CockroachDB Cloud managed MCP server.\n\n### TiDB\n\n- **Best for:** Many agents sharing changing operational data, with lookups, vector search, and analytics on the same tables.\n- **Why it's on the list:** Its official MCP server supports stdio and streamable HTTP, writes scale across nodes, and one database handles transactions, fresh analytics, and vector search.\n- **Key features:** TiDB MCP Server (pytidb[mcp]) exposes db_query for read-only SQL, db_execute for DML or DDL, and user-management tools. Streamable HTTP is available as of pytidb v0.0.15, and TiDB is also a Google MCP Toolbox source.\n- **Pros:** MySQL compatibility, plus [PostgreSQL compatibility](https://docs.pingcap.com/tidbcloud/pg-faq/) on TiDB Cloud Starter in public preview for development and evaluation, so existing drivers and clients connect; TiFlash columnar replicas run analytics on live data.\n- **Cons and tradeoffs:** Self-managed clusters have more components (TiDB, TiKV, PD, TiFlash) to operate. db_execute accepts DDL, so the DML boundary must come from database privileges. Stored procedures, triggers, and events are not supported.\n- **Pricing:** TiDB Cloud Starter is usage-based with a free monthly allowance, then billed by Request Units and storage. Essential (public preview) and Dedicated bill for provisioned capacity. See [pricing](https://www.pingcap.com/pricing/).\n- **Getting started:** `uvx --from \"pytidb[mcp]\" tidb-mcp-server`, or run the end-to-end test after the permissions section below.\n\n### MongoDB\n\n- **Best for:** Agents that store document-shaped state.\n- **Why it's on the list:** MongoDB maintains an official MCP server for database and Atlas operations.\n- **Key features:** `--readOnly` mode limits the server to read, connect, and metadata operations.\n- **Pros:** Flexible schema for evolving agent memory; sharding scales writes; Atlas Vector Search.\n- **Cons and tradeoffs:** Read-only mode is off by default, and validation logic moves into the application.\n- **Pricing:** The MCP server is open source; database cost depends on deployment. Verify before publication.\n- **Getting started:** `npx -y mongodb-mcp-server@latest --readOnly`",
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
        subtitle:
          'Ready to test hands-on? Build your first MCP server with TiDB Cloud Zero in Python with the official MCP SDK.',
        primaryCta: {
          text: 'Build your first MCP server',
          href: 'https://www.pingcap.com/playbook/build-mcp-server/',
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
      id: 'pre-1',
      type: 'richTextBlock',
      props: {
        content:
          "## When Does Distributed SQL Make Sense for MCP?\n\nDistributed SQL makes sense when many agents read and write the same changing operational data and a single-primary database starts to limit writes, connections, or analytics. MCP gives an agent a way to call the database. The database still has to keep shared state consistent while agents pause, resume, and run in parallel. TiDB, CockroachDB, YugabyteDB, and Google Spanner all spread writes across nodes; the example below uses TiDB. For TiDB tool-level detail, see [TiDB MCP server and agent state](https://www.pingcap.com/article/tidb-mcp-server-natural-language-database-interaction/).\n\n### Example: A Support Agent That Pauses for Approval\n\nTake the support agent from the quick answer, handling a return. It reads the current status of order 1001, finds the matching return policy by similarity search over policy text, and saves the case with its next step: waiting for a supervisor to approve the refund. Hours later the approval arrives and any agent instance can resume the case. In the meantime, another agent or the warehouse system may have changed the order, so the agent must not act on what it read before the pause. This example is illustrative, not a customer deployment.\n\nEach step maps to a database requirement:\n- **Shared state that survives the pause:** The case lives in a support_cases table, not in the agent's memory, so a different agent instance can pick it up after approval.\n- **A consistent resume:** The agent re-reads the order and updates the case in one transaction, with a version check. If another session moved the case first, the update changes zero rows and the agent re-reads instead of issuing a second refund.\n- **Many cases at once:** Hundreds of agents writing case progress spread their writes across nodes instead of one primary.\n- **Retrieval and analytics in the same database:** In TiDB, the policy lookup uses VEC_COSINE_DISTANCE, and a TiFlash replica of support_cases lets you count open cases per policy on fresh data.\n\n```sql\nBEGIN;\nSELECT status FROM orders WHERE order_id = 1001 FOR UPDATE;\nUPDATE support_cases SET step = 'refund_issued', version = version + 1\n  WHERE case_id = 42 AND version = 7;\nCOMMIT;\n```\n\nTiDB uses pessimistic transactions by default, so SELECT ... FOR UPDATE holds the order row until the transaction commits. The same version-check pattern works on PostgreSQL, MySQL, or CockroachDB, and one team with modest volume can run this workflow on a single primary. Distributed SQL matters when many agents share the data and write volume or analytics outgrow one primary.\n\n### Scaling Multi-Agent Concurrent Sessions\n\nDistributed SQL databases split data into ranges replicated across nodes. In TiDB, TiKV splits data into Regions, and each Region's replicas form a Raft group on different nodes. Writes from many agent sessions spread across Regions instead of queuing on one primary. [Kimi](https://www.pingcap.com/case-study/kimi-2-6-agent-hosting-platform-tidb-cloud/), the AI product from Moonshot AI, runs the hosting platform for its K2.6 Agent on TiDB Cloud and reports sub-second database provisioning per agent task.\n\n### Mixed Transactional and Analytical Agent Queries\n\nDistributed SQL databases differ most here. In TiDB, after you add a TiFlash replica to a table, TiFlash keeps a columnar copy of its TiKV data in the same cluster, replicated through Raft Learner with no separate pipeline. An agent can write session state and then aggregate over live data, such as open cases per policy, in the same SQL connection. TiFlash targets real-time, moderate-scale analytics on fresh data; it does not replace a warehouse such as Snowflake or BigQuery for deep historical analysis.\n\n```sql\nALTER TABLE support_cases SET TIFLASH REPLICA 1;\n```\n\n### Persistent Agent State Without Schema Rewrites\n\nIn TiDB, MVCC lets plain SELECT statements read a committed snapshot while other sessions write session state; locking reads such as SELECT ... FOR UPDATE still wait. Online DDL adds columns or indexes without blocking agent DML, though adding an index puts extra read and write load on the cluster while it backfills.\n\n## How Do You Choose the Right Database for Your MCP Server?\n\nSQLite or single-node PostgreSQL and MySQL are enough while one team runs a handful of agents with modest write volume. Plan for distributed SQL once agent sessions grow past what one primary can absorb, or once agents need analytics on live data. For more on agent design with TiDB, see [MCP and TiDB agent development](https://www.pingcap.com/blog/building-intelligent-ai-agents-a-new-data-application-paradigm-with-mcp-and-tidb/).\n\n### Step 1: Define Your Agent Use Case and Workload Type\n\nNote whether agents only read, write state, or also run aggregations.\n\n### Step 2: Match Requirements to Database Architecture\n\nMap point writes to OLTP, aggregations to HTAP, and similarity search to native vector support.\n\n### Step 3: Plan for Session Growth and Horizontal Scale\n\nEstimate concurrent sessions 12 months out. If that exceeds one primary's limits, choose a database that scales out by adding nodes.\n\n### Step 4: Validate MCP Ecosystem Support and Operational Readiness\n\nConfirm a maintained MCP server, check that its transport is stdio or streamable HTTP rather than the deprecated HTTP+SSE, confirm it works with a least-privilege database user, and test failover.\n\n## What Architecture Patterns Work Best for MCP Database Deployments?\n\nThree patterns cover most Model Context Protocol deployments, and they differ mainly in transport and database topology. In all three, restrict agents to DML.\n\n### Local Stdio with a File-Based Database\n\nThe MCP client launches the MCP server as a local process that reads a SQLite file. Pitfall: no concurrent access from other hosts, and state lives with one machine.\n\n### Remote HTTP with a Single-Node Relational Database\n\nA remote MCP server over streamable HTTP connects to one PostgreSQL or MySQL primary. Pitfall: connection pool exhaustion under multi-agent load.\n\n### Remote HTTP with a Distributed SQL Database\n\nA remote MCP server connects to a distributed SQL database such as TiDB or CockroachDB, so the database layer scales with agent count. Run TiDB MCP Server with `--transport streamable-http` for remote clients. Over streamable HTTP the server is stateless, so `switch_database` does not carry over between calls; set `TIDB_DATABASE` or qualify tables as `<db_name>.<table_name>`. Use the TiDB source in Google MCP Toolbox instead if you want one generic server across several databases, or a custom server built with the MCP SDK, as the Cloud Zero playbook shows, when agents need application-specific tools. Pitfall: cluster operations, so smaller teams should use a managed cloud option.\n\n## Best Practices for MCP Database Permissions\n\nMCP does not enforce data permissions on its own. The tools an MCP server exposes and the privileges of the database user it connects as decide what an agent can do, so treat each agent tool like a service account with least privilege.\n\n- **Use role-based access for each agent tool.** Give each tool its own database user or role with only the privileges it needs. In the support example, the lookup tool reads orders and return policies, and the case tool saves progress to the case table only.\n- **Keep DDL and user management out of agent reach.** TiDB MCP Server includes db_execute, db_create_user, and db_remove_user. An agent user without ALTER, DROP, or CREATE USER privileges makes those calls fail.\n- **Don't grant DELETE to agents.** A wrong DELETE removes data that a wrong UPDATE would only change. Record outcomes with a status column, such as closing a case, and leave deletions to people or batch jobs.\n- **Enforce read-only at the database.** Server-side read-only flags help, but AWS calls its own SQL-text check best-effort, not a security boundary. A user with only SELECT is the control that holds.\n- **Keep credentials out of prompts.** Put them in the MCP server's environment variables and rotate them like any service credential.\n- **Don't expose a remote MCP server directly.** TiDB MCP Server binds to `127.0.0.1` by default. If you open it to other hosts, keep it on a private network or behind an authenticating proxy. Binding to `0.0.0.0` turns off its Host and Origin header checks, so any client that reaches the port can run tools as the configured TiDB user.\n- **Require human approval for writes with business impact,** such as the refund in the support example, and log every tool call with the SQL it ran.\n- **Test against a copy first.** Point new agents at a development branch, a replica, or a Zero database before production data.\n\n```sql\n-- Lookup tool: read only the tables it queries\nCREATE USER '<prefix>.support_lookup'@'%' IDENTIFIED BY '<strong-password>';\nGRANT SELECT ON support_app.orders TO '<prefix>.support_lookup'@'%';\nGRANT SELECT ON support_app.return_policies TO '<prefix>.support_lookup'@'%';\n\n-- Case tool: save progress on the case table only (no DELETE)\nCREATE USER '<prefix>.support_cases'@'%' IDENTIFIED BY '<strong-password>';\nGRANT SELECT, INSERT, UPDATE ON support_app.support_cases TO '<prefix>.support_cases'@'%';\n```\n\nThe case tool keeps SELECT on its own table so it can run the version check. On self-managed TiDB or MySQL, drop the `<prefix>.` part of each user name.\n\n## Test a Least-Privilege MCP Connection\n\nBefore you connect an agent to real data, confirm the MCP server can read a row and cannot change it. The steps below use a free TiDB Cloud Zero database as the worked example; the same check works on any database with an MCP server.\n\n**Create the database.** One unauthenticated API call returns the connection details, a claim URL, and an expiry time. Zero databases are in Public Preview, use TiDB Cloud Starter's free quota with a hard $1 spending limit, and last up to 30 days unless you claim them.\n\n```bash\ncurl -s -X POST https://zero.tidbapi.com/v1beta1/instances \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"tag\":\"mcp-quickstart\"}' | tee tidb-zero.json\n```\n\n**Add a sample row and a read-only user.** Connect with the root credentials from `tidb-zero.json` over TLS (for example, `mysql --ssl-mode=REQUIRED`), then run the SQL below. On Zero and TiDB Cloud Starter, [new user names must start with the same prefix as the root user](https://docs.pingcap.com/tidbcloud/select-cluster-tier#user-name-prefix), the part of the returned username before the dot.\n\n```sql\nCREATE DATABASE support_app;\nUSE support_app;\nCREATE TABLE orders (order_id BIGINT PRIMARY KEY, status VARCHAR(32), updated_at DATETIME);\nINSERT INTO orders VALUES (1001, 'delivered', NOW());\nCREATE USER '<prefix>.support_lookup'@'%' IDENTIFIED BY '<strong-password>';\nGRANT SELECT ON support_app.orders TO '<prefix>.support_lookup'@'%';\n```\n\n**Put the read-only user in the MCP server config.** The connection details go in the env block of your MCP client's configuration file:\n\n```json\n{\n  \"mcpServers\": {\n    \"tidb-lookup\": {\n      \"command\": \"uvx\",\n      \"args\": [\"--from\", \"pytidb[mcp]\", \"tidb-mcp-server\"],\n      \"env\": {\n        \"TIDB_HOST\": \"<host from tidb-zero.json>\",\n        \"TIDB_PORT\": \"4000\",\n        \"TIDB_USERNAME\": \"<prefix>.support_lookup\",\n        \"TIDB_PASSWORD\": \"<strong-password>\",\n        \"TIDB_DATABASE\": \"support_app\"\n      }\n    }\n  }\n}\n```\n\n**Read the row back.** Name the server and tool in your prompt, for example: “Use the tidb-lookup server’s db_query tool to run the statement below.” A client with other connectors installed may otherwise send the question to a different tool. The query returns delivered. If you then ask it to change the row with db_execute, TiDB rejects the statement with error 8121 (privilege check for 'Update' fail) because the user only has SELECT.\n\n```sql\nSELECT status FROM orders WHERE order_id = 1001;\n```\n\nTo serve remote clients, start the same server with `--transport streamable-http`. It listens on `127.0.0.1:8000` unless you set `--host` and `--port`. Clients connect to `http://127.0.0.1:8000/mcp`.\n\n## Ready to Connect Your Agents to a Production MCP Database?\n\nIf you are building an agent like the support example, start on a free TiDB Cloud Zero database, run the connection test above, and claim it into TiDB Cloud Starter when you want to keep it. If your agents already run on PostgreSQL or MySQL and are outgrowing one primary, the same test shows how they behave on distributed SQL. Explore TiDB as an [AI database](https://www.pingcap.com/ai/).\n\n**Editorial policy:** Vendors were selected based on the three evaluation criteria defined in this article applied equally to all options. This page is reviewed and updated when major MCP server versions ship or database features change. Pricing and feature availability are verified by a human editor before publication. PingCAP publishes this content; TiDB's inclusion follows the same selection criteria as all other products.\n\n*About the author: Akshata Hire is Product Marketing Lead at PingCAP, where she covers distributed SQL, AI agent infrastructure, and database selection for TiDB users. She works with PingCAP solutions architects to test the patterns in articles like this one against real deployments.*\n\n*Methodology note: MCP server versions, pricing, and feature availability in this article were checked against vendor documentation in December 2026 and are verified again by a human editor before publication.*",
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
          'Start on a free TiDB Cloud Zero database, run the connection test, and see how TiDB works as an AI database.',
        primaryCta: {
          text: 'Explore TiDB as an AI database',
          href: 'https://www.pingcap.com/ai/',
        },
        secondaryCta: {
          text: 'Build an MCP server with TiDB Cloud Zero',
          href: 'https://www.pingcap.com/playbook/build-mcp-server/',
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
    {
      id: 'faq',
      type: 'faq',
      props: {
        title: 'MCP Database FAQs',
        items: [
          {
            q: 'What Database Should I Use for an MCP Server in Production?',
            a: '- Match the database to what the agent does and how many agents share its data.\n- PostgreSQL or MySQL handles a single-team agent like the support example at single-primary scale.\n- Choose distributed SQL such as TiDB or CockroachDB when many agents share changing data or writes outgrow one primary; TiDB also covers analytics and vector search in the same system.\n- Use SQLite for local prototypes only.',
          },
          {
            q: 'Does TiDB Have an MCP Server for AI Agents?',
            a: '- Yes. TiDB MCP Server ships as pytidb[mcp]; see the [TiDB MCP Server docs](https://docs.pingcap.com/ai/tidb-mcp-server/) for current status.\n- It runs over stdio by default and supports streamable HTTP for remote clients as of pytidb v0.0.15.\n- TiDB is also a source in Google MCP Toolbox.',
          },
          {
            q: 'What Is the Difference Between an MCP Server and a Database?',
            a: '- The MCP server is a protocol adapter; the database stores the data.\n- The MCP server exposes database tools to agents and does not replace the database.',
          },
          {
            q: 'How Do I Migrate from SQLite to a Production Database in an MCP Architecture?',
            a: '- Export the schema and data from SQLite.\n- Test the schema against a MySQL- or Postgres-compatible target; TiDB Cloud Zero is one free option.\n- Update the MCP server connection config.\n- Pick a target that speaks the same wire protocol as your existing drivers to reduce migration effort.',
          },
          {
            q: 'Should MCP Agents Have DDL Access to the Database?',
            a: '- No. Restrict production agents to the DML they need, and leave out DELETE.\n- Give each tool its own database user with only the privileges it needs, such as SELECT on the tables it reads.\n- Keep schema-change and user-management credentials outside the MCP tool surface.',
          },
        ],
      },
      style: {
        background: 'none',
        spacing: 'section',
        removePaddingTop: true,
        removePaddingBottom: true,
      },
    },
  ],
}

export default function GeneratedPage() {
  return (
    <>
      <JsonLd data={withFaqFromDSL(schema, dsl)} />
      <PageRenderer dsl={dsl} withChrome />
    </>
  )
}
