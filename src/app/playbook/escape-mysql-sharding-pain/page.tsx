import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: "Unshard Your Future: TiDB's Playbook for Escaping MySQL",
  description:
    'Discover how TiDB helps you escape the MySQL sharding trap. Learn the benefits and get a clear migration path with this practical playbook.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pingcap.com/playbook/escape-mysql-sharding-pain/' },
  openGraph: {
    title: "Unshard Your Future: TiDB's Playbook for Escaping MySQL",
    description:
      'Discover how TiDB helps you escape the MySQL sharding trap. Learn the benefits and get a clear migration path with this practical playbook.',
    url: 'https://www.pingcap.com/playbook/escape-mysql-sharding-pain/',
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
  path: '/playbook/escape-mysql-sharding-pain/',
  title: "Unshard Your Future: TiDB's Playbook for Escaping MySQL",
  description:
    'Discover how TiDB helps you escape the MySQL sharding trap. Learn the benefits and get a clear migration path with this practical playbook.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    {
      name: 'Unshard Your Future: TiDB’s Playbook for MySQL Sharding Escape',
      path: '/playbook/escape-mysql-sharding-pain/',
    },
  ],
})

const dsl: PageDSL = {
  pageName: 'Unshard Your Future: TiDB’s Playbook for MySQL Sharding Escape',
  meta: {
    title: "Unshard Your Future: TiDB's Playbook for Escaping MySQL",
    description:
      'Discover how TiDB helps you escape the MySQL sharding trap. Learn the benefits and get a clear migration path with this practical playbook.',
    canonical: '/playbook/escape-mysql-sharding-pain/',
    card: {
      title: 'Escape MySQL Sharding Pain and Scale Fast',
      summary:
        'Manual sharding creates problems faster than it solves them. This covers what it actually costs to maintain sharded MySQL, how TiDB handles distribution at the storage layer, and how to migrate without a maintenance window.',
    },
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'Unshard Your Future: TiDB’s Playbook for MySQL Sharding Escape',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/bc95fdfd-escape-sharding.svg',
            alt: 'escape sharding',
            width: 397,
            height: 417,
          },
          alt: 'escape sharding',
          width: 300,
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
            id: 'who-s-this-playbook-for-storage-leads-sres',
            label: 'Who’s this playbook for: Storage Leads & SREs',
            level: 1,
          },
          {
            id: 'what-we-re-solving-today-manual-mysql-sharding-chaos',
            label: 'What We’re Solving Today: Manual MySQL Sharding Chaos',
            level: 1,
          },
          {
            id: '1-cross-shard-joins-data-silos-in-disguise',
            label: '1. Cross-Shard Joins — Data Silos in Disguise',
            level: 2,
          },
          {
            id: '2-re-sharding-events-the-weekend-killer',
            label: '2. Re-Sharding Events — The Weekend-Killer',
            level: 2,
          },
          {
            id: '3-app-side-routing-code-you-wish-you-didn-t-own',
            label: '3. App-Side Routing — Code You Wish You Didn’t Own',
            level: 2,
          },
          {
            id: 'the-math-of-the-sharding-tax',
            label: 'The Math of the Sharding Tax',
            level: 1,
          },
          {
            id: 'diy-sharding-survival-mysql-only-tactics',
            label: 'DIY Sharding Survival: MySQL-Only Tactics',
            level: 1,
          },
          {
            id: 'design-shard-keys-guess-check-pray',
            label: 'Design Shard Keys — Guess, Check, Pray',
            level: 2,
          },
          {
            id: 'build-and-maintain-a-routing-layer',
            label: 'Build and Maintain a Routing Layer',
            level: 2,
          },
          {
            id: 'hand-craft-re-shard-pipelines',
            label: 'Hand-Craft Re-Shard Pipelines',
            level: 2,
          },
          {
            id: 'chase-cross-shard-consistency',
            label: 'Chase Cross-Shard Consistency',
            level: 2,
          },
          {
            id: 'make-it-easier-on-yourself-with-tidb-s-anti-sharding-architecture',
            label: 'Make it Easier on Yourself with TiDB’s Anti-Sharding Architecture',
            level: 1,
          },
          {
            id: 'distributed-sql-that-speaks-mysql',
            label: 'Distributed SQL That Speaks MySQL',
            level: 2,
          },
          {
            id: 'online-auto-scaling-no-re-shard-required',
            label: 'Online Auto-Scaling—No Re-Shard Required',
            level: 2,
          },
          {
            id: 'global-acid-transactions-across-every-shard',
            label: 'Global ACID Transactions Across Every Shard',
            level: 2,
          },
          {
            id: 'how-tidb-eliminates-manual-sharding',
            label: 'How TiDB Eliminates Manual Sharding',
            level: 1,
          },
          {
            id: 'tooling-for-the-transition',
            label: 'Tooling for the Transition',
            level: 2,
          },
          {
            id: 'step-by-step-migration-guide',
            label: 'Step-by-Step Migration Guide',
            level: 1,
          },
          {
            id: 'map-your-shard-topology',
            label: 'Map Your Shard Topology',
            level: 2,
          },
          {
            id: 'move-data-with-dumpling-import-into-and-tidb-lightning',
            label: 'Move Data with Dumpling, IMPORT INTO, and TiDB Lightning',
            level: 2,
          },
          {
            id: 'cutover-validate-optimize',
            label: 'Cutover, Validate, Optimize',
            level: 2,
          },
          {
            id: 'operational-best-practices',
            label: 'Operational best practices',
            level: 1,
          },
          {
            id: 'observe-alert-with-tidb-dashboard',
            label: 'Observe & Alert with TiDB Dashboard',
            level: 2,
          },
          {
            id: 'backup-restore-shards-optional',
            label: 'Backup & Restore—Shards Optional',
            level: 2,
          },
          {
            id: 'elastic-scale-cost-guardrails',
            label: 'Elastic Scale & Cost Guardrails',
            level: 2,
          },
          {
            id: 'proof-in-production',
            label: 'Proof in Production',
            level: 1,
          },
          {
            id: 'flipkart-1m-qps-with-zero-downtime-maintenance',
            label: 'Flipkart: 1M+ QPS with Zero-Downtime Maintenance',
            level: 2,
          },
          {
            id: 'outcomes',
            label: 'Outcomes',
            level: 2,
          },
          {
            id: 'bolt-modernizing-mysql-to-scale-thousands-of-microservices-on-aws',
            label: 'Bolt: Modernizing MySQL to Scale Thousands of Microservices on AWS',
            level: 2,
          },
          {
            id: 'next-steps',
            label: 'Next Steps',
            level: 1,
          },
          {
            id: 'try-tidb-cloud',
            label: 'Try TiDB Cloud',
            level: 2,
          },
          {
            id: 'book-a-data-model-workshop',
            label: 'Book a Data-Model Workshop',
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
          'You didn’t *choose* to spend your career maintaining a maze of MySQL shards. It happened the way it always happens.\n\nFirst it was a single MySQL cluster with replicas for MySQL high availability. Then growth hit. Write throughput climbed. Tables ballooned. Indexes got heavier. Replication lag started showing up in the wrong dashboards at the wrong times.\n\nSo you “did the responsible thing” and implemented [horizontal sharding](https://www.pingcap.com/blog/database-sharding-defined/). It worked. Until it didn’t.\n\nNow you are living with the full tax of MySQL sharding:\n\n* “Simple” product features that require a cross shard query.  \n* Cross-shard joins that turn into app-side fan-out and data stitching.  \n* Re-sharding events that consume weekends (and confidence).  \n* A routing layer that is now a production dependency you cannot delete.  \n* A fleet of shards that multiplies backups, upgrades, schema changes, and on-call load.\n\nThis playbook is a practical path out. You will see what “survival mode” looks like in a MySQL-only world, and what changes when you move to TiDB, an open source [distributed SQL database](https://www.pingcap.com/blog/why-distributed-sql-databases-elevate-modern-app-dev/) that removes manual database sharding as an architectural requirement.\n\nPro-Tip\n\nQ: Is MySQL sharding still the best way to scale MySQL?\n\nA: MySQL sharding can scale write throughput, but it shifts complexity into the application layer: routing, re-sharding, and consistency management. Distributed SQL systems like TiDB remove the need for manual sharding by handling scale-out and transactions inside the database.\n\n## Who’s this playbook for: Storage Leads & SREs\n\nStorage leads own the database platform: capacity planning, cost, MySQL replication strategy, upgrade cadence, and the long-term shape of your database [horizontal scaling](https://www.pingcap.com/horizontal-scaling-vs-vertical-scaling/) plan.\n\nSREs own production reliability: SLOs, paging, incident response, and the runbooks that keep sharding “stable enough” to survive another quarter.\n\nIf any of these sound familiar, you’re the audience:\n\n* Your [MySQL scale out](https://www.pingcap.com/solutions/modernize-mysql-workloads/) strategy depends on shard-count math and luck.  \n* Your team debates shard key design more than product design.  \n* Your best engineers are maintaining routing and re-shard tooling instead of shipping.  \n* You have at least one table that cannot be re-sharded without downtime risk.\n\nThis playbook is designed to make the trade-offs explicit, then hand you a migration flight plan that you can actually execute.\n\n## What We’re Solving Today: Manual MySQL Sharding Chaos\n\nManual sharding is not one problem. It is three problems that compound.\n\n### 1. Cross-Shard Joins — Data Silos in Disguise\n\nShards create silos. The first time your product needs to join data across silos, “SQL” stops being your interface. Your interface becomes orchestration code.\n\nWhat it looks like in practice:\n\n* Reporting becomes: query each shard → merge in app → sort/aggregate → cache → pray.  \n* Global constraints are “best effort”.  \n* Latency becomes a function of your slowest shard.\n\n```\n-- Example: cross shard query fan-out pattern (anti-pattern)  \n-- shard_01.user_orders, shard_02.user_orders, shard_03.user_orders...  \nSELECT * FROM shard_01.user_orders WHERE user_id = 42  \nUNION ALL  \nSELECT * FROM shard_02.user_orders WHERE user_id = 42  \nUNION ALL  \nSELECT * FROM shard_03.user_orders WHERE user_id = 42;\n```\n\nThis works until shard count grows and every “simple” query becomes a distributed systems project.\n\n### 2. Re-Sharding Events — The Weekend-Killer\n\n[Re-sharding](https://www.pingcap.com/blog/navigating-business-growth-tidb-scaling-petabyte-level-data-volumes/) is the moment your architecture reveals what it really costs.\n\nWhen you outgrow a shard boundary, you have to:\n\n* Pick a new sharding function.  \n* Move data (often terabytes).  \n* Keep the system consistent during the move.  \n* Cut traffic over safely.  \n* Clean up the old world.\n\nEven if you do it “online,” you still pay in operational risk, performance cliffs, and engineering time. This is why resharding becomes a cultural event, not a routine task.\n\n### 3. App-Side Routing — Code You Wish You Didn’t Own\n\nOnce you shard, your application becomes the query planner.\n\nYou now own:\n\n* Routing rules.  \n* Shard maps.  \n* Consistent hashing, lookup tables, or both.  \n* Hot-spot detection and mitigation.  \n* “Special cases” for tenants, regions, or high-value customers.\n\n```\n# Example: app-side routing logic (illustrative)  \ndef route(user_id: int) -> str:  \n    shard = user_id % 64  \n    return f"mysql-shard-{shard:02d}.prod.internal"\n\n# Now every query path depends on routing being correct forever.\n```\n\nThe routing layer is rarely “done.” It is a permanent tax that expands with every new use case.\n\n## The Math of the Sharding Tax\n\nManual sharding introduces a "tax" on your infrastructure and engineering velocity that grows exponentially, not linearly, with your shard count.\n\n* **The Latency Floor:** In a sharded environment, a cross-shard query’s response time is governed by the "Long Tail" (the $P99$ of your slowest shard). If one shard experiences a minor compaction or background task, your entire app-side "UNION ALL" operation stalls.  \n* **The Complexity Equation:** A standard join on a single database is $O(1)$ in terms of orchestration complexity. A cross-shard join requires app-side fan-out, data stitching, and memory-intensive sorting, turning your application into a makeshift query engine.  \n* **The "Zombie" Capacity Cost:** Because shards are silos, you cannot easily share resources. If Shard A is at 90% capacity and Shard B is at 20%, you are forced to re-shard Shard A even though your total fleet has plenty of "zombie" headroom.\n\n## DIY Sharding Survival: MySQL-Only Tactics\n\nThis section is intentionally blunt. These tactics are common because they are achievable. They are also why manual sharding becomes a long-term trap.\n\n### Design Shard Keys — Guess, Check, Pray\n\nShard keys are permanent until they aren’t, and when they aren’t, you re-shard.\n\nShard key design usually fails in predictable ways:\n\n* You optimize for current access patterns, then the product evolves.  \n* One tenant / region / feature creates hot spots.  \n* Cardinality changes and shards skew.  \n* Secondary access paths demand cross-shard reads.\n\nUse the following checklist in your shard key design review:\n\n* Does the key distribute writes evenly today?  \n* Will it distribute writes evenly after 10× growth?  \n* Do your top 3 queries require joins on non-shard-key columns?  \n* Can you support new “global” features without fan-out?  \n* If you must re-shard, can you do it without downtime?\n\nIf you cannot answer these confidently, you are not “designing.” You are forecasting under uncertainty.\n\n### Build and Maintain a Routing Layer\n\nA routing layer starts small, then becomes a platform:\n\n* Service discovery for shard endpoints.  \n* Retry and failover behavior.  \n* Read/write splitting behavior.  \n* Connection pooling per shard.  \n* Versioning during re-shard migrations.\n\nMost teams eventually rebuild this multiple times because the first version cannot survive growth.\n\n### Hand-Craft Re-Shard Pipelines\n\nRe-sharding pipelines often include:\n\n* Backfill jobs (dump + load).  \n* Incremental replication streams.  \n* Dual-write windows.  \n* Cutover tooling.  \n* Consistency validation (diffing, sampling, checksum tooling).\n\nIf you are using mysql replication to “bridge” during re-sharding, you also inherit replication lag, replica drift risk, and operational complexity.\n\n### Chase Cross-Shard Consistency\n\nTransactions are where sharding gets expensive.\n\nOnce operations span shards, you are forced into one of these:\n\n* Application-level two-phase commit (complex and fragile).  \n* Saga patterns (eventual consistency + compensations).  \n* “Just don’t do cross-shard writes” (product constraints disguised as architecture).\n\nThis is the hidden cost behind “MySQL can scale out.” It can, but not without changing your correctness model.\n\n## Make it Easier on Yourself with TiDB’s Anti-Sharding Architecture\n\nTiDB is built to remove manual sharding from your application design. Instead of building a sharded MySQL cluster and pushing complexity into the app, TiDB provides a distributed SQL layer that handles scale-out and consistency inside the database.\n\n### Distributed SQL That Speaks MySQL\n\nTiDB is [MySQL compatible](https://docs.pingcap.com/tidb/stable/mysql-compatibility/) at the protocol and syntax level, which means most applications can migrate without rewriting their query layer.\n\nWhat changes immediately:\n\n* You keep SQL as your interface (not orchestration code).  \n* Cross-table joins remain joins.  \n* You reduce app-side routing and shard map dependencies.\n\n```\n-- Same intent, no cross-shard query fan-out:  \nSELECT o.*  \nFROM user_orders o  \nJOIN users u ON u.id = o.user_id  \nWHERE u.id = 42;\n```\n\n### Online Auto-Scaling—No Re-Shard Required\n\nWith manual shards, “scale” means “create more shards, then move data.”\n\nWith TiDB, “scale” means adding capacity and letting the system rebalance, instead of initiating a re-sharding event. This is the core escape hatch from resharding downtime and weekend cutovers.\n\n### Global ACID Transactions Across Every Shard\n\nManual sharding forces you to choose between correctness and complexity.\n\nTiDB keeps [ACID semantics](https://www.pingcap.com/blog/distributed-transactions-tidb/) while distributing data across nodes, so cross-range updates do not automatically become app-managed sagas.\n\nThat shift alone often eliminates entire classes of correctness bugs that only exist because your database stopped being a single transactional system.\n\n## How TiDB Eliminates Manual Sharding\n\nTiDB achieves "unsharded" scale by decoupling the SQL processing layer from the storage layer.\n\n* **Automatic Region Sharding:** Unlike MySQL, where you manually define shard keys, TiDB automatically splits data into small, manageable ["Regions" (configurable, ~256 MB by default in recent TiDB versions)](https://docs.pingcap.com/tidb/stable/tidb-storage/).  \n* **Dynamic Rebalancing:** The [Placement Driver (PD)](https://docs.pingcap.com/tidb/stable/tidb-scheduling/) acts as the "brain," constantly monitoring load. If one node becomes a hotspot, TiDB automatically moves Regions to quieter nodes in the background—no manual re-sharding or weekend cutovers required.  \n* **Raft-Based Consistency:** TiDB uses the [Raft consensus algorithm](https://www.pingcap.com/article/understanding-tidbs-raft-consensus-for-distributed-databases/) to ensure that every write is synchronously replicated, providing global ACID transactions across the entire cluster without the fragility of app-level two-phase commits.\n\n### Tooling for the Transition\n\n| Tool | Function | Best For |\n| :---- | :---- | :---- |\n| [**Dumpling**](https://docs.pingcap.com/tidb/stable/dumpling-overview/) | Consistent export from MySQL. | Snapshot each shard for initial load. |\n| [**IMPORT INTO (TiDB)**](https://docs.pingcap.com/tidb/stable/sql-statement-import-into/) | Distributed bulk import (physical). | Fast initial load from CSV/SQL/Parquet (often replaces Lightning). |\n| **[TiDB Lightning (Optional)](https://docs.pingcap.com/tidb/stable/tidb-lightning-overview/)** | Bulk import tool (physical). | When you prefer the Lightning workflow/existing runbooks. |\n| [**TiDB Data Migration (DM)**](https://docs.pingcap.com/tidb/stable/dm-overview/) | Binlog replication + shard merge. | Near-zero-downtime cutover into unified TiDB tables. |\n\n## Step-by-Step Migration Guide\n\nThis is a practical flight plan for moving from MySQL shards into TiDB with clear validation gates.\n\n### Map Your Shard Topology\n\nBefore executing your flight plan, evaluate your current MySQL environment against these critical markers.\n\n| Category | Sharding Pain Signal | What TiDB Changes |\n| :---- | :---- | :---- |\n| **Schema** | Schemas drift across shards. | Single logical schema. |\n| **Queries** | UNION ALL/app-side routing. | Native distributed joins. |\n| **Scaling** | Re-sharding causes downtime. | Online horizontal scaling. |\n| **Data Integrity** | App-enforced consistency. | Built-in global transactions. |\n| **Ops** | Engineers manage shards. | Engineers ship features. |\n\n### Move Data with Dumpling, IMPORT INTO, and TiDB Lightning\n\nFor large shard datasets, [TiDB docs](https://docs.pingcap.com/tidb/stable/migrate-from-sql-files-to-tidb/) outline a common approach:\n\n1. Export each shard with Dumpling.  \n2. Import into TiDB using IMPORT INTO (Physical Import Mode) or TiDB Lightning.  \n3. Use DM to replicate incremental changes from multiple shards into TiDB (merge mode where needed).\n\n```\n# Export (illustrative)  \ndumpling -u root -p \'***\' -h mysql-shard-01 \\  \n  --output /data/export/shard01 \\  \n  --filetype sql\n\n# Import (illustrative)  \nIMPORT INTO target_table  \nFROM ‘s3://bucket/prefix/*.csv’  \nWITH THREAD=16;\n\n# Import (illustrative)  \ntidb-lightning -config lightning.toml\n```\n\nIf your migration includes shard-merge behavior (multiple upstream tables into one downstream table), DM has explicit shard-merge support and best practices, including guidance on task modes and limitations.\n\n### Cutover, Validate, Optimize\n\nCutover is where migrations succeed or fail. Keep it boring.\n\nCutover pattern (common, low-risk):\n\n* Backfill historical data.  \n* Start incremental replication to keep TiDB current.  \n* Run validation checks continuously.  \n* Schedule a short write freeze.  \n* Drain writes from shards, let replication catch up.  \n* Flip application connections to TiDB.  \n* Monitor, then decommission shard infra in phases.\n\nValidation gates (examples):\n\n```\n-- Estimated row counts (stats-based). Use for rough sizing,  \nnot correctness  \nSELECT table_schema, table_name, table_rows  \nFROM information_schema.tables  \nWHERE table_schema NOT IN (\'mysql\',\'information_schema\',\'performance_schema\')  \nORDER BY table_rows DESC  \nLIMIT 20;\n\n-- Top latency statements (post-cutover hotspot hunt)  \nSELECT digest_text, sum_latency/1000 AS ms, exec_count  \nFROM information_schema.statements_summary  \nORDER BY ms DESC  \nLIMIT 20;\n```\n\nFor correctness validation (recommended), you can run sync-diff-inspector between the source MySQL database and the target TiDB database (row + checksum by chunk).\n\n## Operational best practices\n\nThis section turns your new architecture into stable day-two operations.\n\n### Observe & Alert with TiDB Dashboard\n\nTreat observability as part of the platform contract:\n\n* Hotspot visibility (regions / stores / skew).  \n* Top SQL by latency and contention.  \n* Capacity trend monitoring so scale-out is proactive, not reactive.\n\nUse a consistent weekly cadence: “top offenders,” “new hotspots,” “growth trend,” “cost guardrails.”\n\n### Backup & Restore—Shards Optional\n\nSharded backups are easy to start and hard to trust:\n\n* Different shard snapshots at different times.  \n* Restore complexity grows with shard count.  \n* [Disaster recovery](https://docs.pingcap.com/tidb/stable/dr-solution-introduction/) becomes a choreography problem.\n\nMove toward a restore posture that is tested, repeatable, and operationally boring.\n\n```\n# Illustrative BR full backup  \ntiup br backup full \\  \n  --pd "${PD_IP}:2379" \\  \n  --storage "s3://bucket/prefix"\n```\n\n### Elastic Scale & Cost Guardrails\n\nManual sharding hides cost in two places:\n\n* Idle capacity in each shard (fragmented headroom).  \n* Engineering time spent maintaining the sharding ecosystem.\n\nSet explicit guardrails:\n\n* Scale triggers (CPU, storage, hotspot thresholds).  \n* Budget policies (when scale-out is allowed, when it is reviewed).  \n* Performance SLO checks before and after capacity changes.\n\n## Proof in Production\n\nReal systems, real stakes. Here’s how two teams used TiDB to break out of MySQL scale and ops limits to keep performance predictable as workloads grew.\n\n### Flipkart: 1M+ QPS with Zero-Downtime Maintenance\n\n[Flipkart](https://www.pingcap.com/blog/how-flipkart-scales-over-1m-qps-with-zero-downtime-maintenance/) ran 900+ MySQL clusters and still hit classic scale pain: failover delays, async replication risk, a 3.5 TB storage ceiling that forced sharding, and limited cloud-native/Kubernetes support.\n\nTiDB gave them a distributed SQL foundation they could operate on Kubernetes and maintain without user-facing downtime.\n\n#### Outcomes\n\n* Sustained **1M+ QPS** with **P99 read latency ~7.4 ms** and **120K writes/sec (~13 ms)** in internal benchmarks.  \n* Achieved **zero downtime scheduled maintenance** via automated node draining and rebalancing workflows.  \n* Reduced alert noise by restructuring and suppressing redundant signals, improving response efficiency.\n\n[Why Flipkart Modernized Its Large MySQL Fleet with TiDB](https://www.youtube.com/watch?v=ST0Xdxv9AvM)\n\n### Bolt: Modernizing MySQL to Scale Thousands of Microservices on AWS\n\n[Bolt’s MySQL stack](https://www.pingcap.com/case-study/bolt-modernizing-mysql-tidb-scale-thousands-microservices-aws/) became a bottleneck for a fast-growing microservices footprint. Schema changes were painfully slow (adding a column to a 1 TB table could take up to a week). Even worse, multi-master clustering (Galera) still left gaps in durability and operational confidence.\n\nBolt needed horizontal scaling, strong consistency, and simpler HA and DR without redesigning every service.\n\n#### Outcomes\n\n* Delivered **up to 10× query performance improvement**, with previously timed-out queries completing in seconds.  \n* Supported **~7K package information updates per second**.  \n* Scaled production usage to **seven TiDB clusters** (including a downstream DR cluster) and processed **~35K QPS** on TiDB for critical systems like ordering, commerce, and payments.\n\n[Inside Bolt’s Journey to Modernize MySQL with TiDB](https://www.youtube.com/watch?v=wRhGkQVQ1Mc)\n\n## Next Steps\n\nIf you’re ready to stop debating sharding in theory and start validating an exit plan with real workload data, these next steps will get you to a clear go/no-go decision quickly.\n\n:::card-grid\n:::card\n### Try TiDB Cloud \n\nIf you want to see the impact fast without committing to a migration plan, start here. Signing up for a free trial of TiDB Cloud turns “it should work” into proof as you can run your real workload patterns against a single SQL endpoint.\n\nHere’s what you can test:\n\n* Real workload results without shard boundaries.  \n* Proof you can drop routing and fan-out by validating key flows through one SQL endpoint.  \n* A before/after ops comparison you can take to leadership.\n\n[**Start for Free**](https://tidbcloud.com/free-trial/)\n:::\n:::card\n### Book a Data-Model Workshop\n\nIf you need alignment and a concrete plan before you run tests, start here. This working session maps your current shard reality into a phased migration sequence with clear validation gates and a clean decommission path.\n\nHere’s what you’ll get:\n\n* A clear map of your shard topology (keys, hotspots, and schema drift).  \n* A prioritized list of costly cross-shard joins (fan-out reads, app merges, consistency tradeoffs).  \n* A low-risk migration sequence with phased rollout, incremental sync, and validation gates.\n\n[**Request a Workshop**](https://www.pingcap.com/contact-us/)\n:::\n:::',
        className: 'rich-text-block--raw-source',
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
      <JsonLd data={schema} />
      <PageRenderer dsl={dsl} withChrome />
    </>
  )
}
