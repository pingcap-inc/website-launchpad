import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema, withFaqFromDSL } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: 'Cursor AI Database Integration with TiDB',
  description:
    'Connect TiDB to Cursor for faster SQL, schema exploration, and AI coding. Show the exact setup path, common issues, and where TiDB fits best.',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://www.pingcap.com/playbook/how-to-cursor-ai-database-integration/',
  },
  openGraph: {
    title: 'Cursor AI Database Integration with TiDB',
    description:
      'Connect TiDB to Cursor for faster SQL, schema exploration, and AI coding. Show the exact setup path, common issues, and where TiDB fits best.',
    url: 'https://www.pingcap.com/playbook/how-to-cursor-ai-database-integration/',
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
  path: '/playbook/how-to-cursor-ai-database-integration/',
  title: 'Cursor AI Database Integration with TiDB',
  description:
    'Connect TiDB to Cursor for faster SQL, schema exploration, and AI coding. Show the exact setup path, common issues, and where TiDB fits best.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    {
      name: 'How to Connect TiDB to Cursor for AI-Assisted App Development',
      path: '/playbook/how-to-cursor-ai-database-integration/',
    },
  ],
})

const dsl: PageDSL = {
  pageName: 'How to connect TiDB to Cursor for AI-assisted app development',
  meta: {
    title: 'Cursor AI Database Integration with TiDB',
    description:
      'Connect TiDB to Cursor for faster SQL, schema exploration, and AI coding. Show the exact setup path, common issues, and where TiDB fits best.',
    canonical: '/playbook/how-to-cursor-ai-database-integration/',
    card: {
      title: 'Connect Cursor to a Live Database Without Breaking Things',
      summary:
        'AI coding assistants hallucinate schema. MCP fixes that by giving Cursor live access to your tables, types, and relationships before it generates a query. This covers the full setup path for TiDB, the trust model, and what to review before any generated SQL touches production.',
    },
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'How to Connect TiDB to Cursor for AI-Assisted App Development',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/8596fd96-___2.png',
            alt: '2',
            width: 1051,
            height: 664,
          },
          alt: '2',
          width: 1051,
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
            id: 'how-to-connect-tidb-to-cursor',
            label: 'How to connect TiDB to Cursor',
            level: 1,
          },
          {
            id: 'set-up-tidb-cloud-access-for-cursor',
            label: 'Set up TiDB Cloud access for Cursor',
            level: 2,
          },
          {
            id: 'add-tidb-mcp-server-to-cursor',
            label: 'Add TiDB MCP Server to Cursor',
            level: 2,
          },
          {
            id: 'test-schema-access-and-run-a-first-query',
            label: 'Test schema access and run a first query',
            level: 2,
          },
          {
            id: 'what-do-you-need-before-cursor-can-access-your-database',
            label: 'What do you need before Cursor can access your database?',
            level: 1,
          },
          {
            id: 'how-cursor-ai-database-integration-works-with-mcp',
            label: 'How Cursor AI database integration works with MCP',
            level: 1,
          },
          {
            id: 'why-mcp-is-better-than-pasting-schema-by-hand',
            label: 'Why MCP is better than pasting schema by hand',
            level: 2,
          },
          {
            id: 'where-tidb-fits-in-an-ai-coding-workflow',
            label: 'Where TiDB fits in an AI coding workflow',
            level: 2,
          },
          {
            id: 'how-to-use-tidb-and-cursor-for-real-app-development',
            label: 'How to use TiDB and Cursor for real app development',
            level: 1,
          },
          {
            id: 'generate-sql-with-live-schema-context',
            label: 'Generate SQL with live schema context',
            level: 2,
          },
          {
            id: 'debug-backend-code-faster-with-database-access',
            label: 'Debug backend code faster with database access',
            level: 2,
          },
          {
            id: 'review-ai-output-before-production-use',
            label: 'Review AI output before production use',
            level: 2,
          },
          {
            id: 'checklist-for-a-safe-and-reliable-cursor-database-connection',
            label: 'Checklist for a safe and reliable Cursor database connection',
            level: 1,
          },
          {
            id: 'how-to-troubleshoot-tidb-and-cursor-integration-issues',
            label: 'How to troubleshoot TiDB and Cursor integration issues',
            level: 1,
          },
          {
            id: 'fix-authentication-and-permission-errors',
            label: 'Fix authentication and permission errors',
            level: 2,
          },
          {
            id: 'resolve-mcp-server-and-dependency-issues',
            label: 'Resolve MCP server and dependency issues',
            level: 2,
          },
          {
            id: 'check-trust-settings-and-security-controls',
            label: 'Check trust settings and security controls',
            level: 2,
          },
          {
            id: 'how-tidb-helps-cursor-work-better-with-live-data',
            label: 'How TiDB helps Cursor work better with live data',
            level: 1,
          },
          {
            id: 'why-tidb-is-a-strong-fit-for-ai-assisted-app-development',
            label: 'Why TiDB is a strong fit for AI-assisted app development',
            level: 2,
          },
          {
            id: 'build-ai-applications-on-tidb',
            label: 'Build AI applications on TiDB',
            level: 1,
          },
          {
            id: 'cursor-ai-database-integration-faqs',
            label: 'Cursor AI database integration FAQs',
            level: 1,
          },
          {
            id: 'can-cursor-connect-to-tidb-directly',
            label: 'Can Cursor connect to TiDB directly?',
            level: 2,
          },
          {
            id: 'what-is-mcp-in-cursor',
            label: 'What is MCP in Cursor?',
            level: 2,
          },
          {
            id: 'is-it-safe-to-give-cursor-access-to-a-live-database',
            label: 'Is it safe to give Cursor access to a live database?',
            level: 2,
          },
          {
            id: 'how-long-does-it-take-to-connect-tidb-to-cursor',
            label: 'How long does it take to connect TiDB to Cursor?',
            level: 2,
          },
          {
            id: 'can-cursor-help-write-sql-for-tidb',
            label: 'Can Cursor help write SQL for TiDB?',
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
          "**Updated June 2026 | Author: Akshata Hire (Product Marketing Lead) | Reviewed by: Bernard Kavanagh (Principal Solutions Architect)**\n\nCursor connects to databases through MCP servers: local processes that the editor spawns to retrieve schema context, run read queries, and pass results into the model's context window before generation. Without an MCP server, the model generates SQL against whatever schema it saw during training, which is stale the moment your table structure diverges from common patterns. With one, it generates against your actual schema state.\n\nTiDB's official MCP server, maintained by PingCAP, handles schema introspection, read query execution, and metadata retrieval. This guide covers the setup path for TiDB Cloud and self-managed clusters, the security model you need in place before enabling live database access, and the specific architectural properties (HTAP, MySQL compatibility, native vector search) that make TiDB a practical choice for teams building AI-assisted applications on distributed SQL.\n\n:::card tone=light\n\n**Key Takeaways**\n\n- TiDB is the only distributed SQL database with an official MCP server maintained by its own engineering team, tested against current Cursor releases rather than left to community maintenance.\n- TiDB's HTAP architecture lets the same cluster serve both transactional writes and analytical reads through TiFlash, removing the pipeline dependency that forces most distributed SQL setups to route analytics queries elsewhere.\n- MySQL wire-protocol compatibility means Cursor generates correct-dialect SQL without adjustment, which matters for any team already running MySQL drivers, ORMs, or query builders.\n- Schema metadata retrieved by the MCP server enters the model context and is sent to Cursor's model provider. Teams with sensitive schemas should connect against a sanitized read replica, not a production cluster.\n- Never grant DROP, DELETE, or DDL to the Cursor database user. Prompt injection via a data value in a retrieved row is a real attack surface if write permissions are in scope.\n\n:::",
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
          'Start a free TiDB Cloud Starter cluster and connect to Cursor in under 30 minutes.',
        primaryCta: {
          text: 'Start for Free',
          href: 'https://www.pingcap.com/ai/',
        },
        secondaryCta: {
          text: 'TiDB Integrations',
          href: 'https://www.pingcap.com/integrations/',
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
          '## How to Connect TiDB to Cursor\n\nTiDB Cloud is the recommended setup path. Connection details, CA certificates, and IP allowlisting are all managed from one console. Self-managed TiDB clusters use the same MCP configuration but require you to handle cert distribution and network exposure independently.\n\nThe prerequisites table below doubles as a configuration checklist. The most common first-time failures are a missing CA cert path, an IP allowlist entry that does not match the machine running Cursor, and a Python version below 3.10.\n\n| Requirement | Where to Configure It | Why It Matters |\n|---|---|---|\n| Cursor 1.0+ | cursor.com/download | MCP server management and one-click tool activation shipped in 1.0. Earlier builds have limited or no MCP support. Check cursor.com/changelog before assuming compatibility. |\n| TiDB Cloud cluster or self-managed TiDB | tidbcloud.com or your ops runbook | TiDB Cloud Starter gives you a gateway-connected cluster in under 5 minutes. Self-managed clusters require you to expose port 4000 and handle cert distribution. |\n| uv or Python 3.10+ | astral.sh/uv or python.org | The TiDB MCP Server is a Python process. uv handles the install and version management in one command. If your environment already has Python 3.10+, pip install works instead. |\n| Dedicated DB user with SELECT | TiDB Cloud console or: `CREATE USER` / `GRANT SELECT` | Do not reuse an admin credential. The MCP server holds this credential in plaintext env vars. A dedicated read-only user limits blast radius on exposure. |\n| Connection string + CA cert path | TiDB Cloud console > Connect > General | TiDB Cloud Starter connects via a gateway hostname (e.g. gateway01.us-east-1.prod.aws.tidbcloud.com). Dedicated connects directly. Both use port 4000 with TLS required. |\n| MCP config registered in Cursor | Settings → Tools & MCP (global) or .cursor/mcp.json (per-project) | Per-project config takes priority over global. Use per-project if different repos need different database users or schemas. |\n*Table 1: Prerequisites and configuration checklist for connecting TiDB to Cursor.*\n\n### Set up TiDB Cloud Access for Cursor\n\nTiDB Cloud Starter provisions in under five minutes and is the right target for initial integration work: isolated from production, free tier available, and disposable if you want to reset. TiDB Cloud Dedicated is the path for persistent development environments or teams that need dedicated compute.\n\nIn the cluster overview, open **Connect** and select **General** as the connection type. Copy the host, port, default database, and CA certificate path. TiDB Cloud Starter clusters connect through a gateway hostname; Dedicated clusters connect directly. Both use port 4000 with TLS required.\n\nCreate a dedicated database user before configuring the MCP server. Do not use the admin credential:\n\n```sql\n-- Minimum viable permissions for Cursor MCP access\nCREATE USER \'cursor_ro\'@\'%\' IDENTIFIED BY \'<strong_password>\';\n-- Scope to the schemas Cursor needs, not the entire cluster\nGRANT SELECT ON your_app_db.* TO \'cursor_ro\'@\'%\';\nFLUSH PRIVILEGES;\n\n-- Verify before proceeding\nSHOW GRANTS FOR \'cursor_ro\'@\'%\';\n```\n\nFor the complete TiDB Cloud connection walkthrough including SSL options and connection pooling notes, see [use TiDB Cloud with AI tools like Cursor](https://docs.pingcap.com/tidbcloud/use-tidb-cloud-with-ai-tools/).\n\n### Add TiDB MCP Server to Cursor\n\nCursor supports two MCP config scopes: global via **Settings → Tools & MCP**, or per-project via a **.cursor/mcp.json** file in the repository root. Per-project config takes priority. Use per-project when different repositories need different database users, schema scopes, or cluster endpoints.\n\n```json\n// .cursor/mcp.json\n{\n  "mcpServers": {\n    "tidb": {\n      "command": "uvx",\n      "args": ["tidb-mcp-server"],\n      "env": {\n        "TIDB_HOST": "gateway01.us-east-1.prod.aws.tidbcloud.com",\n        "TIDB_PORT": "4000",\n        "TIDB_USER": "cursor_ro",\n        "TIDB_PASSWORD": "${TIDB_PASSWORD}",\n        "TIDB_DATABASE": "your_app_db",\n        "TIDB_SSL_CA": "/path/to/ca-cert.pem"\n      }\n    }\n  }\n}\n```\n\nReference the password via an environment variable (`${TIDB_PASSWORD}`) rather than hardcoding it. If uv is not installed:\n\n```bash\ncurl -LsSf https://astral.sh/uv/install.sh | sh\n```\n\nRestart Cursor after saving the config. Changes to mcp.json are not hot-reloaded. Confirm the server is active under Settings → Tools & MCP before proceeding. For alternative Python setup paths, see [integrate TiDB MCP Server with Cursor](https://docs.pingcap.com/ai/tidb-mcp-cursor/).\n\n### Test Schema Access and Run The First Query\n\nTwo tests confirm the integration is working end-to-end: schema introspection and SQL generation. If either returns a generic response instead of schema-grounded output, the MCP server is not connected. Check the troubleshooting section before proceeding.\n\n*Schema introspection test:*\n\n```\nList the tables in the current database with their column names,\ndata types, and any foreign key relationships.\n```\n\nA working connection returns your actual schema. A non-working one returns a generic description or an error. Once schema introspection passes, test SQL generation against a multi-table query to confirm join resolution:\n\n*SQL generation test:*\n\n```\nWrite a query showing the 7-day rolling retention rate by signup cohort.\nUse the users and events tables. Filter to the last 90 days.\n```\n\nThis is a query type that exposes whether the model is reasoning about your actual schema or hallucinating column names. Review the generated SQL against your table structure before executing.\n\n## What Do You Need Before Cursor Can Access Your Database?\n\nThree layers need to be working independently before the MCP integration functions. Debugging is faster when you check each layer in isolation rather than treating the setup as a single pipeline.\n\n**Cursor and MCP tooling:** Cursor 1.0 or later with the MCP server entry registered and showing as active in Settings → Tools & MCP. This is independent of any Cursor extensions or plugins.\n\n**MCP server process:** The tidb-mcp-server process, managed by uvx, running successfully on your local machine with valid credentials and a reachable endpoint. Errors here surface in the Cursor MCP status panel.\n\n**Network and TLS:** Port 4000 reachable from your local machine to the TiDB Cloud cluster, your local IP on the TiDB Cloud allowlist, and the CA cert path correctly set in TIDB_SSL_CA. TiDB Cloud will refuse connections without TLS. This is the most common misconfiguration.\n\nThe security boundary that matters most before enabling write access is the difference between **what the MCP server can do** and **what the LLM can request**. The MCP server executes whatever SQL the model generates, within the permissions of the database user. If the user has SELECT only, the worst case from a prompt injection is a full-table scan. If the user has DELETE or DDL rights, the worst case is data loss. Keep the Cursor database user scoped to SELECT, even on a development cluster.\n\nSchema metadata the MCP server retrieves enters the model\'s context window. That context is sent to Cursor\'s model provider for inference. Teams with PII column names, sensitive taxonomy, or regulated identifiers in their schema should connect against a sanitized read replica rather than a direct cluster connection.\n\n## How Cursor AI Database Integration Works with MCP\n\nMCP (Model Context Protocol) is the open standard Anthropic published for connecting AI assistants to external tools. In Cursor\'s implementation, an MCP server is a local process that Cursor can invoke as a tool call, passing arguments, receiving structured results, and injecting those results into the model context before generating a response.\n\nFor database integration, the sequence is: Cursor receives a prompt, determines database context is relevant, calls the TiDB MCP Server tool, receives schema or query results as structured JSON, appends that context to the prompt, then generates a response grounded in your actual database state. The model never touches the database directly. All access goes through the MCP server process, which enforces the permissions of the database user you configured.\n\n### Why MCP is Better Than Pasting Schema\n\nManually pasting schema into Cursor context breaks in three predictable ways at engineering-team scale: it drifts the moment any column is added or renamed, it does not capture foreign key relationships and index definitions that affect query generation, and it does not fit in context when a query spans more than a handful of tables.\n\nMCP retrieves the current schema state on each invocation. The model sees your actual table structure as it exists when the query is generated, not as it existed when someone last updated a markdown file. For teams running frequent migrations, this is the difference between AI-generated SQL that runs and SQL that needs a round of manual corrections before it can.\n\n### Where TiDB Fits in an AI Coding Workflow\n\nTiDB\'s HTAP (hybrid transactional/analytical processing) architecture is the property most relevant to AI-assisted development. TiKV handles transactional writes with Raft-based consensus and ACID guarantees across distributed nodes. TiFlash, the columnar engine, replicates from TiKV automatically and handles analytical queries from the same cluster, with no ETL, no separate pipeline, and no consistency lag between the operational store and the analytics layer.\n\nFor AI-assisted development, this matters because the queries Cursor generates most frequently are not pure OLTP. Schema exploration, cohort analysis, usage rollups, and debugging queries routinely cross the OLTP/OLAP boundary. On a database without HTAP, those queries either hit the transactional engine with full-table scans or require a separate data warehouse the Cursor workflow cannot reach through the same MCP connection. On TiDB, the MCP server reaches both workload types from one endpoint.\n\nTiDB\'s MySQL compatibility operates at the wire protocol level. MySQL drivers, ORMs, and query builders connect without modification. This means queries Cursor generates for a MySQL-native schema work against TiDB without syntax adjustment. For more on how live schema access changes AI output quality, see [natural language database interaction with TiDB MCP Server](https://www.pingcap.com/article/tidb-mcp-server-natural-language-database-interaction/).\n\n## How to Use TiDB and Cursor for Real App Development\n\nThe examples below are scoped to the query types architects and platform engineers run during AI-assisted backend development: not simple lookups, but the multi-table, multi-condition queries where schema context actually changes the quality of the output.\n\n### Generate SQL with Live Schema Context\n\nSchema-grounded SQL generation changes the most for complex analytical queries, where the model needs to resolve join paths across multiple tables and choose between competing indexes. With the MCP server connected, you can specify the query in business terms and let the model handle the SQL structure:\n\n*Prompt in Cursor chat:*\n\n```\nWrite a query for the 30-day user retention funnel.\nDefine activation as completing the onboarding_events.type = \'first_action\' event.\nUse the users, sessions, and onboarding_events tables.\nGroup by signup week. Return the raw counts and the D1/D7/D30 retention rates.\n```\n\nThe model resolves join paths, date truncation logic, and aggregation structure against your actual schema. Before running: verify the WHERE filters match your event taxonomy, confirm the date column names and types match what the generated query assumes, and run EXPLAIN to check whether the query uses the indexes you have on the sessions and events tables.\n\nThis pattern extends to schema migrations. When adding a new table or modifying a column, ask Cursor to generate the corresponding ORM model, API handler, or migration script against the updated schema. The MCP server retrieves the post-migration schema state, provided the migration has run in the target environment.\n\n### Debug Backend Code Faster with Database Access\n\nWhen a backend endpoint returns unexpected data, the debugging loop typically involves switching between the ORM query, the raw SQL it generates, the database client, and the application logs. With Cursor connected to TiDB, you can keep that loop inside the editor.\n\nOpen the file containing the problematic query and ask Cursor to explain what it generates against your actual schema, identify whether the ORM is producing a suboptimal join or a missing index hint, or rewrite it with explicit query hints for TiDB\'s optimizer. Cursor can also identify N+1 patterns, incorrect isolation levels for transactional boundaries, and cases where a query would benefit from routing to TiFlash instead of TiKV.\n\nThe same caveat applies: verify suggested changes against your actual data and execution plan before merging. Index additions and transaction boundary changes have real latency and consistency implications in a distributed system.\n\n### Review AI Output Before Production Use\n\nThe failure modes for AI-generated SQL are predictable: incorrect join conditions that produce a cartesian product, missing WHERE filters that cause full-table scans on large tables, aggregations that group by the wrong key, and subqueries that defeat the optimizer. None of these produce a syntax error. They produce wrong results or runaway query costs. Review every query before production execution. The guide on [production-grade AI coding for TiDB](https://www.pingcap.com/blog/introducing-tidb-skills/) documents specific patterns for making AI-assisted development reliable at the scale where these failure modes have real consequences.\n\nFor schema changes and index additions, understand the operational impact before accepting the suggestion. Adding an index on a large TiKV table has write amplification costs. Changing a transaction boundary in a distributed system affects consistency guarantees across nodes. These are not changes to accept because the diff looks clean.',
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
          "TiDB's official MCP server is maintained against current Cursor releases. Test the integration against your own schema.",
        primaryCta: {
          text: 'Start for Free',
          href: 'https://www.pingcap.com/ai/',
        },
        secondaryCta: {
          text: 'Cursor + TiDB Setup Guide',
          href: 'https://docs.pingcap.com/ai/tidb-mcp-cursor/',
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
          "## Checklist for a Safe and Reliable Cursor Database Connection\n\nRun through this before enabling live database access in Cursor. The items marked with specific technical detail address failure modes that generic security checklists miss for AI coding workflows specifically.\n\n| Area | Action |\n|---|---|\n| **Credentials** | Create a dedicated DB user for Cursor. Store its password in an environment variable, not in the mcp.json file directly. Rotate after any shared use. |\n| **Least privilege** | GRANT SELECT only on the schemas Cursor needs. Never grant DROP, DELETE, or DDL, not even on a dev cluster. A prompt injection attack via a poisoned data value can cause the model to issue destructive statements if it has the permissions to execute them. |\n| **Environment separation** | Point the MCP server at a dev or staging cluster. If you use TiDB Cloud, the Starter tier is purpose-built for this: isolated from prod, free, and disposable. |\n| **Schema scoping** | Set TIDB_DATABASE to the specific schema Cursor needs. Exposing every schema in the cluster increases the size of the context the model retrieves on each call and raises the risk surface. |\n| **LLM context exposure** | Schema metadata retrieved by the MCP server enters the model context and is transmitted to Cursor's model provider (currently Anthropic or OpenAI depending on your Cursor settings). If your schema includes PII column names, regulatory classifications, or proprietary taxonomy, use a sanitized schema or read replica rather than a direct production connection. |\n| **SQL review** | Treat every model-generated query as a draft. Check JOIN conditions, WHERE filters, and whether the query plan uses the indexes you expect. Run EXPLAIN before executing on a dataset with more than a few thousand rows. |\n| **SSL** | TLS is required for TiDB Cloud. Download the CA cert from the Connect dialog and pass the path as TIDB_SSL_CA. Without it, the MCP server connection will be refused. |\n| **Audit trail** | Enable TiDB's statement summary tables (`tidb_stmt_summary`) or the slow query log to trace what was executed during AI-assisted sessions. This matters for incident review. |\n| **Secrets management** | Do not commit mcp.json if it contains credentials. Add it to .gitignore or use a secrets manager to inject env vars at runtime. |\n*Table 2: Security and reliability checklist before enabling live database access in Cursor.*\n\n## How to Troubleshoot TiDB and Cursor Integration Issues\n\nFailures fall into three categories. Check the Cursor MCP status panel first. It surfaces whether the server process started and whether the last tool call returned an error. If the panel shows the server as active but Cursor responses are not schema-grounded, the server is running but not being invoked. This is usually a Cursor version or MCP config scope issue.\n\n### Fix Authentication and Permission Errors\n\n- **Access denied for user.** The credential in TIDB_USER/TIDB_PASSWORD does not match an existing user or the password is wrong. Verify independently: `mysql -h HOST -P 4000 -u cursor_ro -p` from the terminal. If this fails, the MCP server will too.\n- **SSL connection required / certificate error.** TIDB_SSL_CA is missing or points to the wrong file. TiDB Cloud's CA cert is downloadable from the Connect dialog. The path must be absolute, not relative.\n- **SELECT command denied.** The database user exists but lacks SELECT on the target schema. Run `SHOW GRANTS FOR 'cursor_ro'@'%';` to check. Re-run GRANT SELECT if needed.\n- **Host is not allowed.** The machine's IP is not on the TiDB Cloud allowlist. TiDB Cloud Starter and Dedicated both enforce IP allowlisting. Add the current IP in the cluster network settings, or if behind a NAT, add the outbound IP your traffic exits from.\n\n### Resolve MCP Server and Dependency Issues\n\n- `uvx: command not found.` uv is not installed. Run `curl -LsSf https://astral.sh/uv/install.sh | sh` and restart the terminal. If you prefer pip: `pip install tidb-mcp-server`\n- **MCP server inactive after config change.** Cursor does not hot-reload mcp.json. A full restart is required after any config edit.\n- **Server active, schema returns empty.** TIDB_DATABASE does not match an existing schema name. TiDB schema names are case-sensitive. Verify with `SHOW DATABASES;` from a direct connection.\n- **Python version error.** The MCP server requires Python 3.10+. uv manages Python versions independently of the system Python. Run `uv python install 3.11` if the system version is older.\n\n### Check Trust Settings and Security Controls\n\n- Cursor prompts to trust the MCP server on first use. Approve in the Cursor settings panel. This is a one-time prompt per server config entry.\n- Endpoint security software (CrowdStrike, Carbon Black, Jamf) can silently kill local process spawning. If the MCP server fails to start with no clear error, check the EDR logs before debugging the config.\n- On macOS, Gatekeeper quarantines unsigned binaries. Run the tidb-mcp-server process once directly from the terminal to trigger the approval prompt, then retry from Cursor.\n- Per-project mcp.json files should be in `.gitignore` unless credentials are fully externalized via environment variables. A committed mcp.json with credentials in it is a secret leak.\n\n## How TiDB Helps Cursor Work Better with Live Data\n\nThe value of an MCP database connection scales with what the database can do from a single endpoint. A database that requires separate connections for transactions, analytics, and vector search means separate MCP server configurations, separate schema contexts, and more integration surface for Cursor to reason across. TiDB consolidates those workloads.\n\n### Why TiDB is a Strong Fit for AI-assisted App Development\n\nTiDB's distributed architecture shards data across TiKV nodes transparently, with no application-level sharding logic, no schema changes at scale thresholds, and no Vitess-style shard routing in the application layer. TiDB enforces ACID transactions across nodes via two-phase commit, with the Placement Driver coordinating timestamps. This means Cursor-generated transactional code does not need to account for eventual consistency or distributed transaction caveats that some competing systems require.\n\nTiFlash handles real-time, lightweight OLAP on live transactional data from the same cluster. The distinction matters for AI coding workflows: queries that aggregate across large fact tables (events, logs, metrics) run against TiFlash automatically when the optimizer determines columnar execution is faster, while point lookups and writes hit TiKV. From the MCP server's perspective, this is one connection. Cursor does not need separate configuration for analytical versus transactional query generation.\n\nTiDB also supports vector search natively through SQL, with no separate index service or external embedding store required. That means an application storing embeddings for RAG, semantic search, or recommendation features can keep them in the same TiDB cluster as its operational data. Cursor can generate SQL across both in one query.\n\nFor the current list of supported framework integrations (LangChain, LlamaIndex, Airbyte, dbt, Terraform, and deployment platforms), see the [TiDB integrations](https://www.pingcap.com/integrations/) page.\n\n## Build AI Applications on TiDB\n\nConnecting TiDB to Cursor solves the schema context problem in your development environment. The same architecture (distributed SQL, HTAP, native vector search, ACID guarantees) carries through to production AI applications: RAG pipelines that query embeddings and relational data in the same transaction, multi-agent systems that need isolated state per agent branch, and high-volume inference logging that needs both fast writes and analytical access to prompt-response history.\n\nMCP gives Cursor live schema access, and that is what makes AI-generated SQL accurate rather than plausible. TiDB ships an official MCP server maintained against current Cursor releases, combined with the architectural properties that make the same database useful beyond the development environment.\n\nStart a free TiDB Cloud Starter cluster and run the first AI-assisted query in under 30 minutes. For production use cases, architecture guidance, and code samples on combining vector search with distributed SQL, see the [TiDB AI solutions](https://www.pingcap.com/ai/) page.\n\n*About the author: This guide was produced by the PingCAP technical content team. PingCAP builds TiDB and TiDB Cloud. Technical claims are reviewed by PingCAP engineers. To report an error, contact the team via the PingCAP website.*",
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
        subtitle: 'Ready to connect TiDB to Cursor? Start a free cluster in under 5 minutes.',
        primaryCta: {
          text: 'Start for Free — TiDB Cloud Starter',
          href: 'https://www.pingcap.com/ai/',
        },
        secondaryCta: {
          text: 'Read the TiDB MCP Server Docs',
          href: 'https://docs.pingcap.com/ai/tidb-mcp-cursor/',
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
      id: 'faq-1780555052895',
      type: 'faq',
      props: {
        title: 'Cursor AI Database Integration FAQs',
        items: [
          {
            q: 'Can Cursor connect to TiDB directly?',
            a: "Cursor connects to TiDB through the TiDB MCP Server, a local process that handles schema introspection and query execution on Cursor's behalf. There is no direct database connector built into Cursor. TiDB Cloud simplifies the setup by providing connection strings, CA certificates, and IP allowlisting from one console. Self-managed TiDB clusters use the same MCP configuration but require independent cert distribution and network access management.",
          },
          {
            q: 'What is MCP in Cursor?',
            a: "MCP (Model Context Protocol) is the open standard that defines how Cursor invokes external tools and injects their results into the model context before generating a response. An MCP server is a local process Cursor spawns on demand. For database integration, the MCP server handles the connection to TiDB, retrieves schema metadata or query results, and returns structured data that Cursor appends to the prompt. The model never has direct database access. All queries go through the MCP server process and are bounded by the database user's permissions.",
          },
          {
            q: 'Is it safe to give Cursor access to a live database?',
            a: "Safe with the right controls in place. Use a dedicated database user with SELECT-only permissions. Never use the admin credential, and never grant DROP, DELETE, or DDL rights, even on a dev cluster. Schema metadata goes into the model context and is transmitted to Cursor's model provider, so teams with sensitive column names or regulated schemas should connect against a sanitized read replica. Keep the connection pointed at a development or staging cluster during active AI-assisted development, and review every generated query before executing it in production.",
          },
          {
            q: 'How long does it take to connect TiDB to Cursor?',
            a: "Under 30 minutes for a first-time TiDB Cloud setup from cluster creation to a working AI-assisted query. The steps that actually take time are creating and verifying the database user, downloading the CA certificate and setting the correct path, and adding your machine's IP to the TiDB Cloud allowlist. The MCP config itself is a handful of environment variable entries. Self-managed cluster setups take longer because network access and certificate management are not automated.",
          },
          {
            q: 'Can Cursor help write SQL for TiDB?',
            a: "Yes, and the quality of the output is meaningfully higher with the MCP server connected than without it. With live schema access, Cursor generates SQL with your actual column names, data types, and foreign key relationships rather than inferred or hallucinated ones. TiDB's MySQL compatibility means that SQL works without dialect adjustment for teams on MySQL drivers. That said, review generated queries before production execution. Correct schema context does not eliminate logical errors in JOIN conditions, filter clauses, or aggregation keys.",
          },
        ],
      },
      style: {
        background: 'primary',
        spacing: 'sm',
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
