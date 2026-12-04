import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: "TiDB's Noisy-Neighbor Playbook | TiDB",
  description:
    'Learn how TiDB silences noisy neighbors in multi-tenant environments, ensuring consistent performance and reliability.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pingcap.com/playbook/noisy-neighbor-multi-tenant-mysql/' },
  openGraph: {
    title: "TiDB's Noisy-Neighbor Playbook | TiDB",
    description:
      'Learn how TiDB silences noisy neighbors in multi-tenant environments, ensuring consistent performance and reliability.',
    url: 'https://www.pingcap.com/playbook/noisy-neighbor-multi-tenant-mysql/',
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
  path: '/playbook/noisy-neighbor-multi-tenant-mysql/',
  title: "TiDB's Noisy-Neighbor Playbook | TiDB",
  description:
    'Learn how TiDB silences noisy neighbors in multi-tenant environments, ensuring consistent performance and reliability.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    {
      name: 'Silence the Screams: TiDB’s Noisy-Neighbor Playbook',
      path: '/playbook/noisy-neighbor-multi-tenant-mysql/',
    },
  ],
})

const dsl: PageDSL = {
  pageName: 'Silence the Screams: TiDB’s Noisy-Neighbor Playbook',
  meta: {
    title: "TiDB's Noisy-Neighbor Playbook | TiDB",
    description:
      'Learn how TiDB silences noisy neighbors in multi-tenant environments, ensuring consistent performance and reliability.',
    canonical: '/playbook/noisy-neighbor-multi-tenant-mysql/',
    card: {
      title: 'Silence the Noisy Neighbor in Multi-Tenant MySQL',
      summary:
        "One bad tenant shouldn't take down the rest. This covers how to detect the source, cap it with TiDB Resource Groups, and pin repeat offenders to their own nodes with Placement Rules.",
    },
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'Silence the Screams: TiDB’s Noisy-Neighbor Playbook',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/de560422-1000011706.svg',
            alt: '1000011706',
            width: 393,
            height: 343,
          },
          alt: '1000011706',
          width: 393,
          height: 343,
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
            label: 'Who’s This Playbook For: Storage Leads & SREs',
            level: 1,
          },
          {
            id: 'what-we-re-solving-today-the-noisy-neighbor-spiral',
            label: 'What We’re Solving Today: The Noisy-Neighbor Spiral',
            level: 1,
          },
          {
            id: 'tenant-a-floods-the-cluster-slas-melt',
            label: 'Tenant A Floods the Cluster — SLAs Melt',
            level: 2,
          },
          {
            id: 'symptoms-to-recognize',
            label: 'Symptoms to Recognize',
            level: 2,
          },
          {
            id: 'typical-pressure-paths',
            label: 'Typical Pressure Paths',
            level: 2,
          },
          {
            id: 'hard-isolation-silo-sprawl',
            label: 'Hard Isolation = Silo Sprawl & $$$',
            level: 2,
          },
          {
            id: 'why-costs-explode',
            label: 'Why Costs Explode',
            level: 2,
          },
          {
            id: 'functional-trade-offs',
            label: 'Functional Trade-Offs',
            level: 2,
          },
          {
            id: 'fire-drill-ops-on-call-burnout',
            label: 'Fire-Drill Ops & On-Call Burnout',
            level: 2,
          },
          {
            id: 'what-it-feels-like-in-practice',
            label: 'What It Feels Like in Practice',
            level: 2,
          },
          {
            id: 'diy-isolation-without-tidb-more-metal-more-headaches',
            label: 'DIY Isolation (Without TiDB): More Metal, More Headaches',
            level: 1,
          },
          {
            id: 'carve-siloed-databases-for-every-tenant',
            label: 'Carve Siloed Databases for Every Tenant',
            level: 2,
          },
          {
            id: 'hand-tune-os-vm-and-proxy-limits',
            label: 'Hand-Tune OS, VM, and Proxy Limits',
            level: 2,
          },
          {
            id: 'rewrite-app-logic-for-cross-tenant-joins',
            label: 'Rewrite App Logic for Cross-Tenant Joins',
            level: 2,
          },
          {
            id: 'over-provision-or-pray-during-spikes',
            label: 'Over-Provision or Pray During Spikes',
            level: 2,
          },
          {
            id: 'tidb-s-multi-tenant-shield-with-tidb',
            label: 'TiDB’s Multi-Tenant Shield (With TiDB)',
            level: 1,
          },
          {
            id: 'resource-groups-cpu-io-budgets-per-tenant-in-seconds',
            label: 'Resource Groups: CPU & IO Budgets per Tenant in Seconds',
            level: 2,
          },
          {
            id: 'placement-rules-pin-hot-data-keep-cold-cheap',
            label: 'Placement Rules: Pin Hot Data, Keep Cold Cheap',
            level: 2,
          },
          {
            id: 'fine-grained-role-based-access-control-rbac-least-privilege-zero-app-changes',
            label:
              'Fine-Grained Role-Based Access Control (RBAC): Least Privilege, Zero App Changes',
            level: 2,
          },
          {
            id: 'shared-hardware-isolated-performance',
            label: 'Shared Hardware, Isolated Performance',
            level: 2,
          },
          {
            id: 'implementation-flight-plan',
            label: 'Implementation Flight Plan',
            level: 1,
          },
          {
            id: 'assess-hotspots-tenant-qos',
            label: 'Assess Hotspots & Tenant QoS',
            level: 2,
          },
          {
            id: 'configure-resource-groups-placement-labels',
            label: 'Configure Resource Groups & Placement Labels',
            level: 2,
          },
          {
            id: 'rollout-monitor-optimize',
            label: 'Rollout, Monitor, Optimize',
            level: 2,
          },
          {
            id: 'operational-best-practices',
            label: 'Operational Best Practices',
            level: 1,
          },
          {
            id: 'tidb-dashboard-heatmaps-top-sql-tenant-lens',
            label: 'TiDB Dashboard: Heatmaps, Top SQL, Tenant Lens',
            level: 2,
          },
          {
            id: 'backups-with-resource-throttling',
            label: 'Backups with Resource Throttling',
            level: 2,
          },
          {
            id: 'capacity-forecasts-cost-guardrails',
            label: 'Capacity Forecasts & Cost Guardrails',
            level: 2,
          },
          {
            id: 'proving-noisy-neighbor-isolation-tenants-a-b',
            label: 'Proving Noisy-Neighbor Isolation (Tenants A & B)',
            level: 2,
          },
          {
            id: '1-minimal-setup',
            label: '1. Minimal Setup',
            level: 2,
          },
          {
            id: '2-prepare-data-with-sysbench-run-once-per-tenant',
            label: '2. Prepare Data with sysbench (Run Once Per Tenant)',
            level: 2,
          },
          {
            id: 'tenant-a-baseline-no-isolation-expect-interference',
            label: 'Tenant A Baseline: No Isolation (Expect Interference)',
            level: 2,
          },
          {
            id: 'tenant-b-baseline-enable-isolation-with-resource-groups-seconds',
            label: 'Tenant B Baseline: Enable isolation with Resource Groups (seconds)',
            level: 2,
          },
          {
            id: 'what-to-watch-during-the-run',
            label: 'What to Watch During the Run',
            level: 2,
          },
          {
            id: 'backups-and-maintenance-that-respect-budgets',
            label: 'Backups and Maintenance that Respect Budgets',
            level: 2,
          },
          {
            id: 'capacity-forecasts-guardrails',
            label: 'Capacity Forecasts & Guardrails',
            level: 2,
          },
          {
            id: 'why-tidb-handles-noisy-neighbors-well',
            label: 'Why TiDB Handles Noisy Neighbors Well',
            level: 1,
          },
          {
            id: 'proof-in-production',
            label: 'Proof in Production',
            level: 1,
          },
          {
            id: 'atlassian-from-hundreds-of-postgres-clusters-to-16-tidb-clusters-with-50-efficiency',
            label:
              'Atlassian: From Hundreds of Postgres Clusters to 16 TiDB Clusters with 50× Efficiency',
            level: 2,
          },
          {
            id: 'outcomes',
            label: 'Outcomes',
            level: 2,
          },
          {
            id: 'plaid-faster-upgrades-higher-uptime-non-disruptive-scale',
            label: 'Plaid: Faster Upgrades, Higher Uptime, Non-Disruptive Scale',
            level: 2,
          },
          {
            id: 'next-steps',
            label: 'Next Steps',
            level: 1,
          },
          {
            id: 'launch-a-free-tidb-cluster',
            label: 'Launch a Free TiDB Cluster',
            level: 2,
          },
          {
            id: 'book-a-multi-tenant-architecture-workshop',
            label: 'Book a Multi-Tenant Architecture Workshop',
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
          "You run a multi-tenant SaaS platform. Most days are quiet. But then one tenant surges and everyone else slows down. Latency SLOs slip, dashboards go red, and your team scrambles with throttles and hot fixes. That’s the noisy-neighbor problem in the database tier: a single burst monopolizes CPU and IO, leaders pile onto a few stores, and well-behaved tenants inherit the wait.\n\nThere are two common architectures to tackle this:\n\n* **Shared-Schema:** all tenants share the same tables, and their data is isolated by a `tenant_id` column. This approach typically relies on row-level security (RLS). PostgreSQL is usually the first choice for this design.  \n* **Schema/Database-per-Tenant:** each tenant gets its own schema or database. Schema and database scalability are critical for this architecture.\n\nThis playbook focuses on how to stop that spiral using the schema/database-per-tenant model with [TiDB](https://www.pingcap.com/tidb/): how to detect floods quickly, contain impact without downtime, and harden the system so the next surge is a non-event.\n\n## Who’s This Playbook For: Storage Leads & SREs\n\n**Storage leads** own the database platform (i.e., capacity planning, cost, replication/backup strategy, schema governance, and upgrade cadence) and must keep a multi-tenant [MySQL estate](https://www.pingcap.com/solutions/modernize-mysql-workloads/) efficient as it grows. \n\nOn the other hand, **Site Reliability Engineers (SREs)** own reliability and performance in production, including SLOs/error budgets, observability, incident response, runbooks, and change management.\n\nTop pains include:\n\n* Latency SLO misses that appear “out of nowhere”  \n* Over-provisioning just to survive peak bursts  \n* On-call fatigue from throttle scripts and fire drills\n\nTiDB’s [multi-tenant controls](https://www.pingcap.com/blog/multi-tenant-architecture-enhancing-database-scalability-tidb/) mute noisy neighbors while cutting costs: enforceable per-tenant budgets, data placement by heat, and least-privilege access without rewrites.\n\n## What We’re Solving Today: The Noisy-Neighbor Spiral\n\nWhen one tenant surges, shared database resources concentrate on a few hot leaders and stores. Queues form, p95 and p99 climb, and well-behaved neighbors miss their SLOs. Teams often react with emergency throttles or by carving out per-tenant databases, which removes contention but destroys pooled efficiency and inflates cost.\n\n### Tenant A Floods the Cluster — SLAs Melt\n\nA burst of small writes or range scans saturates CPU and IO on a narrow set of regions and leaders. Followers then spend extra time catching up, and background compactions contend with foreground work. Neighbor queries now wait on the same thread pools and the same hot ranges.\n\n#### Symptoms to Recognize\n\n* Sudden p95 and p99 jumps for unrelated tenants during one tenant’s event.  \n* Spikes in CPU, write amplification, and scheduler wait while other tenants’ QPS stays flat.  \n* Growing DDL or compaction backlogs that delay otherwise routine work.\n\n#### Typical Pressure Paths\n\n* **CPU saturation:** Hot leaders spend cycles on transaction scheduling, Raft messaging, and compactions. Neighbor requests queue behind them.  \n* **IO starvation**: Write bursts trigger flushes and compactions. Background tasks delay reads for other tenants.  \n* **Hotspot amplification**: Skewed keys or time-aligned workloads push many requests to a small set of regions. Rebalancing lags the surge.\n\n### Hard Isolation = Silo Sprawl & $$$\n\n#### Why Costs Explode\n\n* **N× fixed overhead**: Every tenant needs nodes for HA, backups, and observability. Three nodes per tenant yields 300 nodes at 100 tenants before scaling for load.  \n* **Low average utilization**: Dedicated capacity sits idle. Unused CPU and IO cannot be shared.  \n* **Operational sprawl**: Patching, upgrades, schema changes, and backups multiply with tenant count. Every automation must target many clusters.\n\n#### Functional Trade-Offs\n\n* Cross-tenant features become harder. Shared catalogs, analytics, and global search require fan-out across many databases or a new data pipeline.  \n* Capacity planning fragments. You size for individual peaks instead of pooling headroom. The result is more over-provisioning and slower onboarding.\n\n### Fire-Drill Ops & On-Call Burnout\n\n#### What It Feels Like in Practice\n\n* SREs are forced into manual throttling, cgroup tweaks, proxy limit changes, and ad-hoc scripts.  \n* Incidents trigger cross-team blame and executive pressure to “fix it now.”  \n* The node count only moves in one direction. Burnout follows.\n\n## DIY Isolation (Without TiDB): More Metal, More Headaches\n\nWhen teams face noisy neighbors without TiDB, they usually stitch together “DIY isolation.” It works, until it doesn’t: per-tenant silos, OS/proxy throttles, app-level fan-out for reporting, and expensive over-provisioning just to survive spikes. In this section, we’ll walk through each of these stopgaps so you can clearly see the trade-offs.\n\n### Carve Siloed Databases for Every Tenant\n\nSpin up siloed MySQL clusters or Kubernetes namespaces per tenant. Isolation rises. Cost and toil rise faster.\n\n```\n# Example anti-pattern: per-tenant clusters that do not share headroom\nkubectl create ns tenant-a\nhelm install mysql-tenant-a bitnami/mysql -n tenant-a\n```\n\n### Hand-Tune OS, VM, and Proxy Limits\n\nHand-tune cgroups, proxies, and throttle scripts to chase traffic spikes.\n\n```\n# OS-level CPU cap (illustrative)\ncgcreate -g cpu:/tenantA && echo 40000 > /sys/fs/cgroup/cpu/tenantA/cpu.cfs_quota_us\n```\n\n### Rewrite App Logic for Cross-Tenant Joins\n\nCross-tenant reporting and shared catalogs become application code problems.\n\n```\n-- Fan-out reporting pattern that grows with tenant count\n-- (multiple connections and unions per tenant database)\n```\n\n### Over-Provision or Pray During Spikes\n\nProvision for worst case. Watch utilization stay low off-peak and bills stay high.\n\n## TiDB’s Multi-Tenant Shield (With TiDB)\n\nTiDB gives you isolation without silos. In this section, we’ll explore how three native controls turn shared hardware into predictable, per-tenant performance.\n\n### Resource Groups: CPU & IO Budgets per Tenant in Seconds\n\n[Resource Groups](https://docs.pingcap.com/tidb/stable/information-schema-resource-groups/) let TiDB enforce per-tenant compute budgets using Request Units (RUs). You define tiers (e.g., bronze/silver/gold), and the scheduler throttles or shapes each tenant’s CPU/IO so a burst from one tenant won’t degrade others. Budgets are soft-capped (with optional bursting) and can be changed instantly—no app changes required.\n\n```\nCREATE RESOURCE GROUP rg_bronze RU_PER_SEC=3000  BURSTABLE;\nCREATE RESOURCE GROUP rg_silver RU_PER_SEC=8000  BURSTABLE;  \nCREATE RESOURCE GROUP rg_gold   RU_PER_SEC=20000 BURSTABLE;\n\nCREATE USER 'tenantA' IDENTIFIED BY '***';\nALTER USER 'tenantA' RESOURCE GROUP 'rg_gold';\n```\n\n### Placement Rules: Pin Hot Data, Keep Cold Cheap\n\n[Placement Rules](https://docs.pingcap.com/tidb/stable/configure-placement-rules/) control where data lives and replicates. You can pin hot partitions to low-latency nodes (NVMe/“fast” zones) and park cold/archival data on cost-optimized storage—while keeping replica counts and resilience policies intact. This improves tail latency and reduces cost without changing application logic.\n\n```\nCREATE PLACEMENT POLICY p_hot  CONSTRAINTS='+zone=fast'  FOLLOWERS=2; \nCREATE PLACEMENT POLICY p_cold CONSTRAINTS='+zone=cheap' FOLLOWERS=2;\n\n-- Apply at table or partition granularity  \nALTER TABLE orders PARTITION p0 PLACEMENT POLICY = p_hot;   -- hot tenant  \nALTER TABLE orders PARTITION p1 PLACEMENT POLICY = p_cold;  -- archive\n```\n\n### Fine-Grained Role-Based Access Control (RBAC): Least Privilege, Zero App Changes\n\n[Role-Based Access Control](https://docs.pingcap.com/tidb/stable/role-based-access-control/) in TiDB lets you enforce per-tenant and per-object permissions at the database layer without touching application code. \n\n```\nCREATE ROLE r_tenantA;\nGRANT SELECT,INSERT,UPDATE,DELETE ON orders TO r_tenantA;\nGRANT r_tenantA TO 'tenantA'; \nSET DEFAULT ROLE r_tenantA TO 'tenantA';\n```\n\nYou create roles that encapsulate the minimum privileges needed (least privilege), grant those roles on specific tables/schemas, then assign the roles to tenant principals (users or service accounts). By setting a default role, every new session inherits the right permissions automatically, so existing connection strings, ORMs, and query paths continue to work.\n\n### Shared Hardware, Isolated Performance\n\nBudgets cap noisy tenants. Placement keeps hot data close to fast nodes. RBAC limits blast radius. Result: shared hardware with isolated performance and no more screaming neighbors.\n\n## Implementation Flight Plan\n\nThe following step-by-step plan will allow you to assess hotspots and tenant QoS, configure Resource Groups and placement, and roll out, monitor, and tune in phased cohorts with clear validation gates.\n\n### Assess Hotspots & Tenant QoS\n\nProfile tenants. Identify burst shapes and skew.\n\n```\n-- Store CPU snapshot (highest first)\nSELECT address, cpu_usage\nFROM information_schema.tikv_store_status\nORDER BY cpu_usage DESC;\n\n-- Leader distribution (higher = more leadership load)\nSELECT store_id,\n       `SUM(CASE WHEN is_leader = 1 THEN 1 ELSE 0 END) AS leaders`  \nFROM information_schema.tikv_region_peers \nGROUP BY store_id \nORDER BY leaders DESC;\n```\n\n### Configure Resource Groups & Placement Labels\n\nSet budgets and data placement via SQL. Label stores by zone or storage class.\n\n```\n-- Budgets\nCREATE RESOURCE GROUP rg_silver RU_PER_SEC=8000 BURSTABLE;\nALTER USER 'tenantB' RESOURCE GROUP 'rg_silver';\n\n-- Placement labels and policies\n-- (Store labels are configured in cluster; policies used here)\nCREATE PLACEMENT POLICY p_fast CONSTRAINTS='+zone=fast' FOLLOWERS=2;\n```\n\n### Rollout, Monitor, Optimize\n\nPhase rollout by tenant cohorts. Validate SLOs. Tune limits and placement.\n\n```\n-- Validate normalization after changes\nSELECT digest_text, SUM_latency/1000 AS ms\nFROM information_schema.statements_summary\nORDER BY ms DESC LIMIT 10;\n```\n\n## Operational Best Practices\n\nThis section turns guardrails into daily habits. Think of these as the routines that keep noisy neighbors quiet long after the initial rollout.\n\n### TiDB Dashboard: Heatmaps, Top SQL, Tenant Lens\n\nUse heatmaps to spot drift and Top SQL to identify offenders quickly.\n\n```\n-- Quick Top SQL view by total latency\nSELECT digest_text, SUM_latency/1000 AS ms, exec_count\nFROM information_schema.statements_summary\nORDER BY ms DESC LIMIT 20;\n```\n\n### Backups with Resource Throttling\n\nThrottle BR and restores so maintenance respects tenant budgets.\n\n```\ntiup br backup full \\\n  --pd \"http://pd:2379\" \\\n  --storage \"s3://bucket/prefix\" \\\n  --ratelimit 120\n```\n\n### Capacity Forecasts & Cost Guardrails\n\nTrack RU per tier, leader skew, and compaction backlog. Right-size nodes and set guardrails for automatic scale-out.\n\n```\n-- Simple RU consumption by user (illustrative if exposed)\n-- SELECT user, SUM(ru_consumed) FROM mysql.resource_usage GROUP BY user;\n```\n\n### Proving Noisy-Neighbor Isolation (Tenants A & B)\n\nWe’ll now run two concurrent `sysbench` loads to show how Resource Groups (and optional Placement Policies) keep one tenant’s surge from degrading another.\n\n#### 1. Minimal Setup\n\n```\n-- Two tenant DBs and users\nCREATE DATABASE tenantA; CREATE DATABASE tenantB;\nCREATE USER 'tenantA' IDENTIFIED BY '***';\nCREATE USER 'tenantB' IDENTIFIED BY '***';\nGRANT ALL ON tenantA.* TO 'tenantA';\nGRANT ALL ON tenantB.* TO 'tenantB';\n\n-- Optional: isolate hot tenant to faster nodes; keep others on standard tier\nCREATE PLACEMENT POLICY p_fast  CONSTRAINTS='+zone=fast'  FOLLOWERS=2;\nCREATE PLACEMENT POLICY p_std   CONSTRAINTS='+zone=std'   FOLLOWERS=2;\nALTER DATABASE tenantA PLACEMENT POLICY = p_fast;   -- premium / hot\nALTER DATABASE tenantB PLACEMENT POLICY = p_std;    -- standard\n```\n\n#### 2. Prepare Data with sysbench (Run Once Per Tenant)\n\n```\n# Common vars\nHOST=127.0.0.1 PORT=4000 PSWD=***\nTABLES=24 SIZE=10000\n\n# Tenant A (hot, write-heavy)\nsysbench oltp_write_only --mysql-host=$HOST --mysql-port=$PORT \\\n  --mysql-user=tenantA --mysql-password=$PSWD --tables=$TABLES --table-size=$SIZE prepare\n\n# Tenant B (steady, read-mostly)\nsysbench oltp_read_only --mysql-host=$HOST --mysql-port=$PORT \\\n  --mysql-user=tenantB --mysql-password=$PSWD --tables=$TABLES --table-size=$SIZE prepare\n```\n\n#### Tenant A Baseline: No Isolation (Expect Interference)\n\nRun both for 5 minutes at the same time:\n\n```\n# Terminal 1 – Tenant A (write-heavy surge)\nsysbench oltp_write_only --time=300 --threads=64 \\\n  --mysql-host=$HOST --mysql-port=$PORT \\\n  --mysql-user=tenantA --mysql-password=$PSWD run\n\n# Terminal 2 – Tenant B (read-only, steady)\nsysbench oltp_read_only --time=300 --threads=64 \\\n  --mysql-host=$HOST --mysql-port=$PORT \\\n  --mysql-user=tenantB --mysql-password=$PSWD run\n```\n\nIllustrative outcome (no Resource Groups):\n\n| Metric (5m avg) | Tenant A (write) | Tenant B (read) |\n| ----- | ----- | ----- |\n| Throughput (tps) | 18,900 | 22,400 → **15,300** during A’s spikes |\n| Avg latency (ms) | 6.1 | **3.8 → 8.5** during A’s spikes |\n| Top SQL share (%) | 72% | 28% |\n\nAs you can see in the above table, Tenant A’s write burst monopolizes CPU/IO. Tenant B’s latency doubles during spikes, which is a classic noisy neighbor.\n\n#### Tenant B Baseline: Enable isolation with Resource Groups (seconds)\n\n```\n-- Tiered RU budgets; allow short bursts\nCREATE RESOURCE GROUP rg_premium RU_PER_SEC=20000 BURSTABLE;\nCREATE RESOURCE GROUP rg_standard RU_PER_SEC=8000  BURSTABLE;\n\n-- Attach tenants (no app changes)\nALTER USER 'tenantA' RESOURCE GROUP 'rg_premium';\nALTER USER 'tenantB' RESOURCE GROUP 'rg_standard';\n```\n\nNow re-run the same `sysbench` commands concurrently.\n\nIllustrative outcome (with Resource Groups):\n\n| Metric (5m avg) | Tenant A (write) | Tenant B (read) |\n| ----- | ----- | ----- |\n| Throughput (tps) | 17,600 (shaped) | **22,100 → 21,700** (stable) |\n| Avg latency (ms) | 6.8 (shaped) | **3.9 → 4.2** (minor ripple) |\n| Top SQL share (%) | 65% | 35% |\n\nAs you can see, Tenant A still gets high throughput (within premium budget), but Tenant B’s latency stays stable. The budget prevents A from starving B.\n\n#### What to Watch During the Run\n\nIn the TiDB Dashboard, keep an eye on:\n\n* **Heatmaps:** look for flat tail latency under load after enforcing budgets.  \n* **Top SQL:** confirm heavy digests are attributed to Tenant A during its surge.  \n* **KV/Regions:** ensure leader distribution isn’t skewed; rebalancing stable.\n\nYou can also run a couple quick SQL checks:\n\n```\n-- Tenant-scoped view (replace with your statement fingerprint or user filter)\nSELECT user, digest_text,\n       SUM(exec_count) AS execs,\n       ROUND(SUM(sum_latency)/1000) AS total_ms\nFROM information_schema.statements_summary\nGROUP BY user, digest_text\nORDER BY total_ms DESC LIMIT 10;\n\n-- Leader distribution sanity check\nSELECT store_id,\n       SUM(CASE WHEN is_leader=1 THEN 1 ELSE 0 END) AS leaders\nFROM information_schema.tikv_region_peers\nGROUP BY store_id\nORDER BY leaders DESC;\n```\n\n#### Backups and Maintenance that Respect Budgets\n\nKeep “background” work quiet so it doesn’t reintroduce noisy-neighbor effects:\n\n```\n# Throttled BR full backup (respects rate limit)\ntiup br backup full \\\n  --pd \"http://pd:2379\" \\\n  --storage \"s3://bucket/prefix\" \\\n  --ratelimit 120   # MB/s – tune per tier\n```\n\n#### Capacity Forecasts & Guardrails\n\nTrack consumption and set caps before tenants get noisy.\n\n```\n-- (Illustrative) RU by user if exposed in your env\n-- SELECT user, SUM(ru_consumed) AS ru_total\n-- FROM mysql.resource_usage\n-- GROUP BY user ORDER BY ru_total DESC;\n```\n\nPolicy tips:\n\n* Premium tenants → higher RU, fast tier placement.  \n* Standard tenants → moderate RU, standard tier.  \n* When a tenant upgrades/downgrades, it’s a SQL change, not a migration.\n\nWith Resource Groups (and optional Placement Policies), Tenant B’s experience remains consistent, even while Tenant A surges. That’s the day-two habit that keeps noisy neighbors quiet long after rollout.\n\n## Why TiDB Handles Noisy Neighbors Well\n\nNoisy neighbors happen when one tenant’s burst steals CPU/IO from others. TiDB enforces performance isolation on shared hardware, so you keep multi-tenant efficiency without sacrificing SLAs or cost.\n\n* **Resource Groups (RU budgets):** cap per-tenant compute/IO; shape surges before they hurt neighbors.  \n* **Lower cost, faster scale:** separate compute and object storage to scale in seconds; RU metering exposes per-query/tenant spend to curb over-provisioning.  \n* **Simple ops:** SQL-first controls for budgets, tier moves, and throttled background jobs; online DDL and rolling upgrades keep changes inside SLOs.  \n* **Right placement:** policies pin hot data to fast nodes, cold to cheaper storage, with full HA.  \n* **Mixed workloads, one platform:** OLTP on TiKV (row storage) and analytics on TiFlash (columnar storage) keep heavy reads off the transactional path.  \n* **Clean patterns:** schema/database per tenant scales, limits blast radius, and simplifies audit/residency/recovery.\n\nWith TiDB, p95/p99 stay predictable during bursts, tenants stop colliding, and you manage budgets, placement, and change with a few SQL statements.\n\n## Proof in Production\n\nReal systems, real stakes. In this section, you’ll discover how real-world teams tamed noisy neighbors at massive scale, consolidating fleets, enforcing per-tenant budgets, and shipping changes without downtime.\n\n### Atlassian: From Hundreds of Postgres Clusters to 16 TiDB Clusters with 50× Efficiency\n\n[Atlassian](https://www.pingcap.com/blog/scaling-3-million-tables-how-tidb-powers-atlassian-forge-saas-platform/) needed to run millions of tenant schemas and hundreds of tables per product while supporting per-tenant features (BYOK, data residency, PITR) and a sprawling plugin ecosystem. Traditional siloed Postgres fleets multiplied operational toil and made fleet-wide schema changes painfully slow. After evaluating distributed SQL options, Atlassian moved to TiDB to get deterministic multi-tenant performance, far denser bin-packing, and online evolution at Jira scale without breaking the developer experience.\n\n#### Outcomes\n\n* Successfully tested with **4,000+ schemas** across **3M+ tables within a single TiDB cluster**.  \n* ~**50×** improvement in bin-packing efficiency (many more tenants per cluster).  \n* Fleet consolidation from **hundreds of Postgres clusters** to about **16 TiDB clusters** (12 global regions + 4 regulated).  \n* Zero-downtime major-version upgrades.  \n* **6–7× faster** DDL pipeline, enabling **24-hour** fleet-wide schema evolution.  \n* Stronger multi-tenant controls (resource isolation, placement) while **reducing infra and ops costs**.\n\n[Insert Atlassian SCaiLE Keynote Video](https://www.youtube.com/embed/asnCJI39MpE)\n\n### Plaid: Faster Upgrades, Higher Uptime, Non-Disruptive Scale \n\n[Plaid’s](https://www.pingcap.com/blog/accelerating-distributed-sql-adoption-plaid-amazon-aurora-migration/) high-growth payments and data-network services outgrew Amazon Aurora MySQL operationally: **300+ clusters** and **800+ servers** made upgrades a months-long project and write scaling difficult. TiDB’s MySQL compatibility, horizontal scale, and online schema changes let Plaid migrate service by service with a blue-green-red cutover pattern and feature-flag rollouts, preserving developer velocity while raising availability.\n\n#### Outcomes\n\n* **41 services** migrated in roughly a year with **minimal disruption**.  \n* **Non-disruptive scaling** (reads and writes) and **faster upgrades** vs. Amazon Aurora MySQL.  \n* **Higher uptime** and lower maintenance burden through online DDL and elastic scale-out.  \n* **Lower operational complexity** by retiring dozens of bespoke Amazon Aurora clusters and procedures.\n\n[Insert Plaid Customer Testimonial Video](https://www.youtube.com/embed/o6eetnpi-3Q)\n\n## Next Steps\n\nReady to put this playbook into practice? Here are a couple ways you can take the next step with TiDB.\n\n:::card-grid\n:::card\n### Launch a Free TiDB Cluster \n\nSpin up a free TiDB sandbox and prove that noisy neighbors don’t wreck your SLOs. In minutes, you’ll validate per-tenant budgets, pin hot data to fast nodes, and watch neighbor latency stay flat during a surge.\n\nHere’s what you’ll get:\n\n* Validate Resource Groups and Placement Rules with your traffic shape  \n* See predictable per-tenant p95 without per-tenant silos  \n* Walk away with screenshots you can share with leadership\n\n[Start for Free](https://tidbcloud.com/free-trial/)\n:::\n:::card\n### Book a Multi-Tenant Architecture Workshop\n\nTurn this playbook into a roadmap. In a 60–90 minute working session with TiDB experts, we’ll map your tenant tiers, set RU budgets, and design data placement so you can protect SLOs on shared hardware without exploding fleet size.\n\nHere’s what you’ll get:\n\n* A tailored tenant tiering model (Gold/Silver/Bronze) with starting RU budgets  \n* A draft placement plan for hot vs. cold datasets across zones/storage classes  \n* A phased rollout strategy (canary tenants, validation gates, success metrics)  \n* Concrete runbook updates for incident triage and ongoing operations\n\n[Request a Workshop](https://www.pingcap.com/contact-us/)\n:::\n:::",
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
