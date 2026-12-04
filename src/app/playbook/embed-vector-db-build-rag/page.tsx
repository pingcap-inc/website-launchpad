import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: 'RAG Stack Simplified | TiDB',
  description:
    "Compare TiDB's embedded vector DB approach against the classic two-DB setup for RAG. Discover how TiDB unifies vector and SQL in one system.",
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pingcap.com/playbook/embed-vector-db-build-rag/' },
  openGraph: {
    title: 'RAG Stack Simplified | TiDB',
    description:
      "Compare TiDB's embedded vector DB approach against the classic two-DB setup for RAG. Discover how TiDB unifies vector and SQL in one system.",
    url: 'https://www.pingcap.com/playbook/embed-vector-db-build-rag/',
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
  path: '/playbook/embed-vector-db-build-rag/',
  title: 'RAG Stack Simplified | TiDB',
  description:
    "Compare TiDB's embedded vector DB approach against the classic two-DB setup for RAG. Discover how TiDB unifies vector and SQL in one system.",
  breadcrumbs: [
    { name: 'Home', path: '/' },
    {
      name: 'RAG Without Extra Luggage: TiDB’s Embedded Vector DB',
      path: '/playbook/embed-vector-db-build-rag/',
    },
  ],
})

const dsl: PageDSL = {
  pageName: 'RAG Without Extra Luggage: TiDB’s Embedded Vector DB',
  meta: {
    title: 'RAG Stack Simplified | TiDB',
    description:
      "Compare TiDB's embedded vector DB approach against the classic two-DB setup for RAG. Discover how TiDB unifies vector and SQL in one system.",
    canonical: '/playbook/embed-vector-db-build-rag/',
    createdBy: 'a.hire@pingcap.com',
    createdAt: '2026-10-27T19:18:51.830Z',
    modifiedBy: 'a.hire@pingcap.com',
    modifiedAt: '2026-10-27T19:18:51.830Z',
    card: {
      title: 'Embed a Vector DB and Build RAG Faster with TiDB',
      summary:
        'Running MySQL for transactions and a separate vector store for embeddings is two systems to babysit. TiDB handles both. This covers the native HNSW vector index, how to query embeddings alongside SQL in one statement, and a working RAG pipeline end to end.',
    },
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'RAG Without Extra Luggage: TiDB’s Embedded Vector DB',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/80f03bdf-rag-without-extra-luggage.svg',
            alt: 'rag without extra luggage',
            width: 421,
            height: 447,
          },
          alt: 'rag without extra luggage',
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
            id: 'who-is-this-playbook-for-storage-leads-sres-ai-startup-developers',
            label: 'Who is This Playbook for: Storage Leads, SREs, & AI Startup Developers',
            level: 1,
          },
          {
            id: 'pain-rag-needs-extra-vector-db-deeds',
            label: 'Pain: RAG Needs, Extra Vector DB Deeds',
            level: 1,
          },
          {
            id: 'two-databases-double-trouble',
            label: 'Two Databases, Double Trouble',
            level: 2,
          },
          {
            id: 'sync-drift-latency-spikes',
            label: 'Sync Drift & Latency Spikes',
            level: 2,
          },
          {
            id: 'diy-route-standalone-vector-store-ops-the-two-db-tango',
            label: 'DIY Route: Standalone Vector Store Ops (The Two-DB Tango)',
            level: 1,
          },
          {
            id: 'deploy-etl-monitor-repeat',
            label: 'Deploy, ETL, Monitor, Repeat',
            level: 2,
          },
          {
            id: 'hybrid-queries-in-app-code',
            label: 'Hybrid Queries in App Code',
            level: 2,
          },
          {
            id: 'tidb-route-embedded-vector-db-power',
            label: 'TiDB Route: Embedded Vector DB Power',
            level: 1,
          },
          {
            id: 'vector-columns-beside-rows',
            label: 'Vector Columns Beside Rows',
            level: 2,
          },
          {
            id: 'hybrid-similarity-sql-joins',
            label: 'Hybrid Similarity + SQL Joins',
            level: 2,
          },
          {
            id: 'labor-showdown-ops-hours-incidents-count',
            label: 'Labor Showdown: Ops Hours & Incidents Count',
            level: 1,
          },
          {
            id: 'step-by-step-guide',
            label: 'Step-by-Step Guide',
            level: 1,
          },
          {
            id: 'upgrade-ingest-query-tune',
            label: 'Upgrade, Ingest, Query, Tune',
            level: 2,
          },
          {
            id: 'operational-best-practices',
            label: 'Operational Best Practices',
            level: 1,
          },
          {
            id: 'vector-aware-metrics-in-tidb-dashboard',
            label: 'Vector-Aware Metrics in TiDB Dashboard',
            level: 2,
          },
          {
            id: 'online-re-indexing-auto-scaling-recommendations',
            label: 'Online Re-Indexing & Auto-Scaling Recommendations',
            level: 2,
          },
          {
            id: 'full-cluster-backup-including-vector-data',
            label: 'Full-Cluster Backup Including Vector Data',
            level: 2,
          },
          {
            id: 'proof-in-production',
            label: 'Proof in Production',
            level: 1,
          },
          {
            id: 'new-retail-giant-45-lower-costs-with-a-graphrag-knowledge-system',
            label: 'New Retail Giant: 45% Lower Costs with a GraphRAG Knowledge System',
            level: 2,
          },
          {
            id: 'outcomes',
            label: 'Outcomes',
            level: 2,
          },
          {
            id: 'innovative-saas-company-real-time-customer-feedback-intelligence-with-tidb-ai',
            label:
              'Innovative SaaS Company: Real-Time Customer Feedback Intelligence with TiDB \\+ AI',
            level: 2,
          },
          {
            id: 'next-steps',
            label: 'Next Steps',
            level: 1,
          },
          {
            id: 'spin-up-a-free-tidb-cloud-vector-sandbox',
            label: 'Spin Up a Free TiDB Cloud Vector Sandbox',
            level: 2,
          },
          {
            id: 'schedule-an-embedded-vector-db-architecture-workshop',
            label: 'Schedule an Embedded Vector DB Architecture Workshop',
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
          'You finally received the green light to ship [RAG](https://www.pingcap.com/article/retrieval-augmented-generation-rag/). But then reality shows up:\n\n* Someone asks, “Where do embeddings live?”  \n* Another person asks, “How do we keep them in sync?”  \n* Your on-call asks, “So… we’re running *two* databases now?”\n\nThis playbook shows you how to navigate two distinct courses of action:\n\n1. **The classic “two-DB tango”**: transactional DB + standalone vector database.  \n2. **The [TiDB](https://www.pingcap.com/tidb/) route**: an embedded vector database where vector similarity search and SQL live together in one system.\n\nYou’ll discover a practical path to RAG retrieval that reduces moving parts, maintains data consistency, and supports real hybrid search patterns.\n\n## Who is This Playbook for: Storage Leads, SREs, & AI Startup Developers\n\nThis playbook is for the engineers who own (or inherit) the reliability, scale, and cost of a RAG data stack. If you manage or build these systems, you know that while new capabilities ship fast, operational drag arrives later when simple architecture diagrams turn into incident reports.\n\nAs a storage lead or SRE, your KPIs involve:\n\n* **Latency Stability**: Keeping search and retrieval stable even under heavy load.  \n* **On-Call Surface Area**: Reducing the number of managed systems to minimize pages.  \n* **Data Integrity**: Avoiding "silent failure modes" like drift between your source-of-truth SQL DB and a standalone vector database like Pinecone or Milvus.  \n* **Multi-tenant Control**: Enforcing sane behavior so one AI experiment doesn\'t cause a global outage window.\n\nAnd if you’re a developer at an AI startup, you’re optimizing for:\n\n* **Speed to production:** Shipping RAG without standing up and integrating yet another datastore.  \n* **Simplicity:** Fewer services, fewer pipelines, fewer “where does truth live?” debates.  \n* **Cost discipline:** Preventing vector infrastructure and sync pipelines from becoming your biggest surprise bill.  \n* **Flexibility:** Iterating on schemas, chunking strategies, and models without rebuilding your entire platform.\n\n[TiDB 8.5](https://docs.pingcap.com/tidb/stable/release-8.5.0/) addresses these challenges by embedding vector search directly into the SQL engine. This allows you to store chunks, metadata, and embeddings together, run ANN retrieval with SQL joins, and enforce multi-tenant guardrails to keep performance stable while controlling costs.\n\n## Pain: RAG Needs, Extra Vector DB Deeds\n\nThe fundamental pain of modern RAG is the "extra luggage" of a separate data plane.\n\n### Two Databases, Double Trouble\n\nA standalone vector database such as Pinecone, Qdrant, or Milvus can absolutely work. But the minute you introduce a second data plane, you add:\n\n* **Another cluster** to deploy, scale, patch, and secure.  \n* **Another query path** to monitor (and explain) when latency spikes.  \n* **Another data pipeline** to keep consistent.\n\nAnd in practice, your “RAG architecture” becomes a choreography problem: ingestion, chunking, embedding generation, vector upserts, metadata joins, and cache invalidation across systems.\n\n### Sync Drift & Latency Spikes\n\nTwo failure modes show up fast in production:\n\n1. **Sync drift:** Your source-of-truth data changes, but the embeddings in the vector store lag or fail to update.  \n2. **Hybrid query tax:** Your application must perform a "vector search over here" and then a "SQL filter/join over there". This makes every request a multi-hop [distributed transaction](https://www.pingcap.com/blog/distributed-transactions-tidb/) that increases latency and lacks the guardrails of a single query engine.\n\nThe worst part? These issues often look “fine” in happy-path testing, but then appear in production under bursty traffic, partial failures, or backfills.\n\n## DIY Route: Standalone Vector Store Ops (The Two-DB Tango)\n\nThe "two-DB tango" is the classic approach of maintaining a transactional database alongside a standalone vector database.\n\n### Deploy, ETL, Monitor, Repeat\n\nThis route requires constant operational toil:\n\n* **Provisioning**: You must build and run a separate cluster, choosing index types and setting sharding.  \n* **Data Pipeline**: You have to ETL embeddings from your OLTP database to the vector store on a schedule, often using change-data-capture (CDC) pipelines with complex retry logic.  \n* **Maintenance**: You must patch, upgrade, and run separate backup/restore drills for a second system\n\nIt works. It just has a cost: more moving parts.\n\n### Hybrid Queries in App Code\n\nIn a two-system design, “hybrid search” often turns into application glue:\n\n1. Query vector DB → get topK IDs.  \n2. Query SQL DB → join IDs to metadata, permissions, tenant rules, freshness constraints.  \n3. Re-rank in the application.  \n4. Return results.\n\nThat is doable. It is also a reliability bet: if either side is slow or stale, the whole request degrades.\n\n## TiDB Route: Embedded Vector DB Power\n\nTiDB’s approach is simple: put vectors next to your rows and let SQL do the heavy lifting.\n\nTiDB supports vector data types (`VECTOR` / `VECTOR(D)`) designed for storing embeddings, with dimension enforcement and vector index support. It also supports vector search indexes (ANN via HNSW) and distance functions like cosine and L2.\n\n### Vector Columns Beside Rows\n\nInstead of splitting your world in two, you store the chunk text, the metadata you filter on (tenant, permissions), and the embedding vector in the same table.\n\nExample schema (single-DB retrieval table):\n\n```\nCREATE TABLE rag_chunks (  \n  id          BIGINT PRIMARY KEY,  \n  tenant_id   BIGINT NOT NULL,  \n  doc_id      BIGINT NOT NULL,  \n  chunk_text  TEXT,  \n  source      VARCHAR(128),  \n  meta        JSON,  -- flexible metadata (tags, uri, permissions, etc.)  \n  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,\n\n  -- 1536 is a common embedding dimension; use whatever your model outputs.  \n  embedding   VECTOR(1536),\n\n  -- Build an ANN vector index (HNSW) for fast similarity search  \n  VECTOR INDEX idx_embedding ((VEC_COSINE_DISTANCE(embedding)))  \n);\n```\n\nThis ensures [ACID consistency](https://www.pingcap.com/blog/acid-at-scale-why-mysql-needs-distributed-sql-alternative/) across your transactional and vector data, so when a row updates, the vector updates with it, eliminating sync drift.\n\nVector columns are first-class: they support dimension enforcement and an optimized storage format vs. dumping vectors into JSON. And vector search indexing is available across TiDB Self-Managed and TiDB Cloud deployment tiers (with minimum version guidance).\n\n![TiDB table](https://static.pingcap.com/files/2026/01/29013926/TiDB-table-1.jpg)\n\n*Figure 1. An example of a single TiDB table containing chunk text, metadata columns, and a VECTOR embedding column with an ANN index.*\n\n| TiDB Table: rag\\_chunks |  |  |  |\n| ----- | :---- | :---- | :---- |\n| **id **(BIGINT PRIMARY KEY) | **chunk\\_text** (TEXT) | **metadata** (JSON) | **embedding** (VECTOR(1536)) |\n| 1 | TiDB simplifies RAG by embedding vectors directly... | {**"doc\\_id"**: 101, **"source"**: "docs", **"timestamp"**: "2024-01-01T10:00:00Z"} | \\[0.12, -0.45, 0.88, ...\\] |\n| 2 | Store text, metadata, and embeddings in one table... | {**"doc\\_id"**: 102, **"source"**: **"blog"**, **"timestamp"**: "2024-01-02T11:30:00Z"} | \\[0.05, 0.91, -0.33, ...\\] |\n\n### Hybrid Similarity + SQL Joins\n\nBy using an embedded vector database, you can perform similarity searches, tenant filtering, and permission checks with one query planner.\n\nBasic vector similarity search (cosine distance):\n\n```\nSELECT id, doc_id, chunk_text,  \n       VEC_COSINE_DISTANCE(embedding, \'[0.1, 0.2, ...]\') AS distance  \nFROM rag_chunks  \nORDER BY distance  \nLIMIT 10;\n```\n\nThis `ORDER BY ... LIMIT` pattern is how TiDB applies the vector index for ANN search.\n\n**Important gotcha (and how to handle it):**  \nA pre-filter in `WHERE` can prevent the vector index from being used under SQL semantics. In TiDB, you can use the “KNN first, filter after” pattern.\n\n```\nSELECT *  \nFROM (  \n  SELECT id, tenant_id, doc_id, chunk_text,  \n         VEC_COSINE_DISTANCE(embedding, \'[0.1, 0.2, ...]\') AS distance  \n  FROM rag_chunks  \n  ORDER BY distance  \n  LIMIT 50  \n) t  \nWHERE tenant_id = 42  \nORDER BY distance  \nLIMIT 10;\n```\n\nYes, you may return fewer than 10 if your post-filter removes results. But that is the tradeoff.\n\n**Optional upgrade: full-text + vector (hybrid search)**  \nTiDB also offers full-text search with relevance ordering (BM25) and multilingual parsing, which is complementary to vector search in RAG scenarios.\n\nExample: add a FULLTEXT index on chunk text:\n\n```\nALTER TABLE rag_chunks  \n  ADD FULLTEXT INDEX (chunk_text)  \n  WITH PARSER MULTILINGUAL  \n  ADD_COLUMNAR_REPLICA_ON_DEMAND;\n```\n\nThen you can retrieve exact-keyword matches (and join/filter normally) using `fts_match_word()`.\n\n![Hybrid search flow](https://static.pingcap.com/files/2026/01/29013437/Hybrid-search-flow.jpg)\n\n*Figure 2. Hybrid search flow where TiDB runs full-text and vector search, then results are combined and reranked.*\n\n## Labor Showdown: Ops Hours & Incidents Count\n\nNow let’s make this concrete. Below is a simple way to compare operational surface area. This is not a benchmark, but rather a workload checklist you can plug your own numbers into. \n\n| Workstream | SQL DB + vector DB | TiDB embedded vector DB |\n| ----- | ----- | ----- |\n| Provisioning | Two clusters / services | One cluster |\n| Monitoring | Two dashboards, two alert trees | One |\n| Data correctness | Sync + drift detection | Single write path |\n| Backfills | Dual write + index rebuild plans | Table load + index build |\n| Incident blast radius | Query path splits across systems | One query engine |\n\n## Step-by-Step Guide\n\nIf you want a working RAG retrieval layer quickly, follow these steps.\n\n### Upgrade, Ingest, Query, Tune\n\n**Step 1: Upgrade / Install TiDB 8.5 (with Vector Search enabled)**\n\n[TiDB Cloud](https://www.pingcap.com/tidb/cloud/) (a fully-managed DBaaS offering of TiDB, fastest path):\n\n* Create a TiDB Cloud cluster on a plan that supports Vector Search.\n\n[TiDB Self-Managed](https://www.pingcap.com/tidb/self-managed/) (TiDB on-prem with full operational control, production-like):\n\n* Deploy TiDB 8.5 plus TiFlash nodes (ANN indexing relies on TiFlash).  \n* Run a quick smoke test to prove vector types and functions are active:\n\n```\nCREATE TABLE vector_smoke_test (  \n  id INT PRIMARY KEY,  \n  v  VECTOR(3)  \n);\n\nINSERT INTO vector_smoke_test VALUES (1, \'[0.3, 0.5, -0.1]\');  \nSELECT VEC_L2_DISTANCE(v, \'[0.3, 0.5, -0.1]\') FROM vector_smoke_test;\n```\n\n**Step 2: Create tables with `VECTOR(D)` (pick your embedding dimension)**\n\nPick **D** based on your embedding model’s output dimension. Use fixed dimension (`VECTOR(D)`) if you want an ANN index.\n\nRecommended baseline schema (RAG-ready):\n\n```\nCREATE TABLE documents (  \n  id        BIGINT PRIMARY KEY,  \n  tenant_id BIGINT NOT NULL,  \n  title     VARCHAR(255),  \n  is_active TINYINT NOT NULL DEFAULT 1  \n);\n\nCREATE TABLE rag_chunks (  \n  chunk_id   BIGINT PRIMARY KEY,  \n  tenant_id  BIGINT NOT NULL,  \n  doc_id     BIGINT NOT NULL,  \n  chunk_text TEXT NOT NULL,  \n  embedding  VECTOR(1536) NOT NULL,  -- <- set to your model’s dimension  \n  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,\n\n  VECTOR INDEX idx_embedding ((VEC_L2_DISTANCE(embedding))) USING HNSW  \n);\n```\n\nTo keep in mind: A vector index can only be built on **one vector column** and it cannot be a composite index with other columns.\n\nIf you add the vector index after table creation and the table has no TiFlash replica yet, create one first:\n\n```\nALTER TABLE rag_chunks SET TIFLASH REPLICA 1;\n```\n\n**Step 3: Ingest embeddings (TiDB Lightning or bulk `INSERT`)**\n\nYou can insert vectors using the bracket string format: `\'[<float>, <float>, ...]\'`.\n\nOption A: [TiDB Lightning](https://docs.pingcap.com/tidb/stable/tidb-lightning-overview/) (recommended for big backfills)\n\n* Export chunks to CSV/Parquet with columns like:  \n  * `chunk_id, tenant_id, doc_id, chunk_text, embedding`  \n* Store `embedding` as a string like `\'[0.01, 0.02, ...]\'`.  \n* Use TiDB Lightning to load fast, then wait for indexes to finish building before benchmarking.\n\nOption B: Bulk INSERT (simple \\+ works everywhere)\n\n* Batch inserts (e.g., 1k–10k rows per batch) and keep writes idempotent:\n\n```\nINSERT INTO rag_chunks (chunk_id, tenant_id, doc_id, chunk_text, embedding)  \nVALUES  \n  (1, 42, 1001, \'...\', \'[0.01, 0.02, ...]\'),  \n  (2, 42, 1001, \'...\', \'[0.03, 0.04, ...]\');\n```\n\nOption C: Auto Embedding (fastest proof, no vectors required up front)\n\nIf you want to validate the end-to-end loop without generating embeddings in your app first, use [Auto Embedding](https://docs.pingcap.com/tidbcloud/vector-search-auto-embedding-overview/?plan=starter#auto-embedding-overview). You simply insert plain text, and TiDB generates and stores the vectors for you.\n\n```\n-- Create a table with auto-embedding (dimension must match the model)  \nCREATE TABLE documents (  \n  id INT PRIMARY KEY AUTO_INCREMENT,  \n  content TEXT,  \n  content_vector VECTOR(1024) GENERATED ALWAYS AS (  \n    EMBED_TEXT("tidbcloud_free/amazon/titan-embed-text-v2", content)  \n  ) STORED,  \n  VECTOR INDEX ((VEC_L2_DISTANCE(content_vector))) USING HNSW  \n);\n\n-- Insert text only (vectors are generated automatically)  \nINSERT INTO documents (content) VALUES  \n  ("Electric vehicles reduce air pollution in cities."),  \n  ("Solar panels convert sunlight into renewable energy."),  \n  ("Plant-based diets lower carbon footprints significantly.");\n\n-- Search using plain text (TiDB embeds the query automatically)  \nSELECT id, content  \nFROM documents  \nORDER BY VEC_EMBED_L2_DISTANCE(  \n  content_vector,  \n  "Renewable energy solutions for environmental protection"  \n)  \nLIMIT 3;\n```\n\nYou can use Option C to get a working semantic retrieval loop in minutes. You can then switch to Option A/B when you want full control over your embedding pipeline, dimensions, models, and metadata joins.\n\n**Step 4: Build the RAG service (ANN via `ORDER BY` L2 distance \\+ SQL joins)**\n\nYour service flow:\n\n1. Take user query text  \n2. Generate `query_embedding` in the app  \n3. Run ANN search (KNN via `ORDER BY … LIMIT`)  \n4. Join to authoritative metadata (tenant, permissions, status)  \n5. Return top chunks to the LLM\n\nCore ANN query (L2 distance):\n\n```\nSELECT chunk_id, doc_id, chunk_text,  \n       VEC_L2_DISTANCE(embedding, :qvec) AS distance  \nFROM rag_chunks  \nORDER BY distance  \nLIMIT :k;\n```\n\n**Step 5: Bench & tune: index build, recall, QPS, and tail latency**\n\nBefore you benchmark:\n\n* Confirm the vector index is fully built after large loads (otherwise results look artificially slow).  \n* Verify the index is being used with `EXPLAIN ANALYZE`.\n\nBenchmarks to run (minimum set):\n\n* **Latency:** p50 / p95 / p99 for the retrieval query  \n* **Throughput:** max sustainable **QPS** at acceptable p95  \n* **Recall:** recall@k on a labeled eval set (or a “silver truth” set from historical clicks)\n\nPrimary tuning levers:\n\n* **Candidate pool size**: increase `:cand_k` for better recall; watch p95  \n* **Embedding dimension**: lower dimensions reduce compute and index cost (tradeoff: accuracy)  \n* **Payload size**: exclude vector columns from results; keep returned rows small  \n* **Warm-up behavior**: run representative queries to warm the index before measuring p95  \n* **Index readiness**: benchmark only after the system has caught up post-ingest/backfill\n\n## Operational Best Practices\n\nOperating an embedded vector db follows many of the same patterns as standard TiDB administration.\n\n### Vector-Aware Metrics in TiDB Dashboard\n\nTreat vector retrieval like any other latency-sensitive query path:\n\n* Watch query latency percentiles for the KNN query.  \n* Watch TiFlash health and replication status if you depend on ANN indexes.  \n* Use `INFORMATION_SCHEMA.TIFLASH_INDEXES` to validate index build completion after big ingests/backfills.\n\nOn-call tip: alert on “index build lag after ingest” the same way you’d alert on replica lag in other systems.\n\n### Online Re-Indexing & Auto-Scaling Recommendations\n\nYou will eventually change something:\n\n* A new embedding model (dimension change).  \n* A new similarity function choice (cosine vs L2).  \n* A new chunking strategy (data reshapes).\n\nPlan for:\n\n* A backfill window.  \n* Index build time.  \n* Controlled rollouts by tenant or by doc source.\n\nTiDB documents restrictions like “vector index needs a distance function,” “TiFlash must be deployed,” and “fixed dimensions are required for vector indexes.”\n\n### Full-Cluster Backup Including Vector Data\n\nOperationally, treat embeddings as first-class data:\n\n* Back up the tables that store chunk text \\+ vectors.  \n* Practice restore drills that validate the retrieval path (not just row counts).  \n* After restore, verify TiFlash replicas and vector indexes are healthy (and rebuild if your restore workflow requires it).\n\nIf you already run TiDB backup/restore with BR, keep your existing process and add a retrieval validation step to the runbook.\n\n## Proof in Production\n\nIn this section, you’ll see how teams are using TiDB Cloud \\+ Vector Search to ship [real AI workflows](https://www.pingcap.com/ai/), reduce fragmentation, and keep critical analysis fast and reliable at scale.\n\n### New Retail Giant: 45% Lower Costs with a GraphRAG Knowledge System\n\nA leading [New Retail company](https://www.pingcap.com/case-study/new-retail-giant-reduces-costs-with-tidb-graph-rag-system/) needed a better way to search and apply internal knowledge across two high-pressure environments: IT operations (troubleshooting, maintenance, incident response) and restaurant operations (SOPs, safety protocols, recipes, training). Their documentation was scattered across sources, slowing resolution times and increasing operational friction.\n\nThey implemented a knowledge graph-based RAG (GraphRAG) system powered by TiDB Cloud and [TiDB Vector Search](https://docs.pingcap.com/tidbcloud/vector-search-overview/) to unify retrieval across content types and deliver contextual answers for both engineers and frontline staff.\n\n#### Outcomes\n\n* Reduced documentation search time from **\\~30 minutes per query to seconds.**  \n* Improved retrieval accuracy by **10%.**  \n* Reduced training time by **\\~40%.**  \n* Drove a **70% decrease** in support ticket resolution time.  \n* Achieved **90% user adoption** across technical and restaurant teams.  \n* Delivered a **45% reduction in costs** tied to maintaining fragmented knowledge bases.\n\n### Innovative SaaS Company: Real-Time Customer Feedback Intelligence with TiDB \\+ AI\n\nThis [SaaS](https://www.pingcap.com/solutions/saas/) company built an [AI-powered feedback management platform](https://www.pingcap.com/case-study/innovative-saas-company-transforms-customer-feedback-analysis-with-tidb-ai/) that needed to ingest feedback from multiple channels, run semantic search, detect patterns, and surface actionable insights fast. Traditional analysis was too slow, and customers struggled to extract meaning from raw feedback, especially when they needed real-time response loops.\n\nThey used TiDB Cloud as the core database layer, pairing it with vector search to power advanced semantic retrieval and pattern discovery, with an AI-driven experience (dashboard \\+ chatbot \\+ analysis tools) on top.\n\n#### Outcomes\n\n* **75% reduction** in feedback analysis time.  \n* **90% improvement** in pattern recognition accuracy.  \n* **99.9% system reliability.**  \n* **40% average increase** in customer satisfaction rates.  \n* Successfully processed **1M+ feedback entries.**  \n* **95% accuracy** in AI-generated insights.\n\n## Next Steps\n\nReady to put this playbook into practice? Here are a couple ways you can take the next step with TiDB.\n\n:::card-grid\n:::card\n### Spin Up a Free TiDB Cloud Vector Sandbox\n\nSpin up a free TiDB Cloud Vector Sandbox and validate your RAG retrieval path end-to-end, without standing up another system. In minutes, you can load a small dataset, run real vector queries, and see how quickly you can get to stable p95 latency with one database.\n\nHere’s what you’ll get:\n\n* A working sandbox that stores chunks \\+ metadata \\+ embeddings in TiDB   \n* A repeatable set of vector similarity queries you can run and measure   \n* A simple checklist to validate topK, filters, and joins before you scale  \n* Screenshots and query results you can share with leadership to prove feasibility fast\n\n[**Start for Free**](https://tidbcloud.com/free-trial/)\n:::\n:::card\n### Schedule an Embedded Vector DB Architecture Workshop\n\nSchedule an Embedded Vector DB Architecture Workshop to turn this playbook into a concrete plan for your RAG stack. Alongside TiDB experts, we’ll review your data, embeddings, query patterns, and tenancy, then map how to unify vector search and SQL into one operable platform.\n\nHere’s what you’ll get:\n\n* A tailored RAG data model plus recommended index strategy and topK defaults  \n* A tenant isolation plan for RAG workloads  \n* A phased rollout plan with canaries, validation gates, and success metrics  \n* Updated runbooks for ingestion backfills, index rebuilds, and incident triage\n\n[**Request a Workshop**](https://www.pingcap.com/contact-us/)\n\n:::\n:::',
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
