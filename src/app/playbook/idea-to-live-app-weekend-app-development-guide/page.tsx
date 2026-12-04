import type { Metadata } from 'next'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema, withFaqFromDSL } from '@/lib/schema'
import { PageRenderer } from '@/lib/page-renderer'
import type { PageDSL } from '@/lib/dsl-schema'

export const metadata: Metadata = {
  title: 'From Idea to Live App in a Weekend: AI App Development Guide',
  description:
    'A weekend-ready AI app development guide. Go from idea to live app with agents, RAG, vector search, and TiDB Cloud on Kubernetes.',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://www.pingcap.com/playbook/idea-to-live-app-weekend-app-development-guide/',
  },
  openGraph: {
    title: 'From Idea to Live App in a Weekend: AI App Development Guide',
    description:
      'A weekend-ready AI app development guide. Go from idea to live app with agents, RAG, vector search, and TiDB Cloud on Kubernetes.',
    url: 'https://www.pingcap.com/playbook/idea-to-live-app-weekend-app-development-guide/',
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
  path: '/playbook/idea-to-live-app-weekend-app-development-guide/',
  title: 'From Idea to Live App in a Weekend: AI App Development Guide',
  description:
    'A weekend-ready AI app development guide. Go from idea to live app with agents, RAG, vector search, and TiDB Cloud on Kubernetes.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    {
      name: 'From Idea to Live App in a Weekend',
      path: '/playbook/idea-to-live-app-weekend-app-development-guide/',
    },
  ],
})

const dsl: PageDSL = {
  pageName: 'From Idea to Live App in a Weekend',
  meta: {
    title: 'From Idea to Live App in a Weekend: AI App Development Guide',
    description:
      'A weekend-ready AI app development guide. Go from idea to live app with agents, RAG, vector search, and TiDB Cloud on Kubernetes.',
    canonical: '/playbook/idea-to-live-app-weekend-app-development-guide/',
    card: {
      summary:
        'AI coding assistants can generate an app quickly, but keeping it reliable as usage grows takes planning. This playbook covers how to scope, build, and deploy a live AI app in one weekend, with practical guidance on tool calling, RAG, vector search, production guardrails, and using TiDB Cloud to keep application data and embeddings in one scalable database.',
    },
  },
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        layout: 'image-right',
        headline: 'From Idea to Live App in a Weekend',
        heroImage: {
          image: {
            url: 'https://static.pingcap.com/images/cdfb884c-group_1000011623__1_.png',
            alt: 'group 1000011623 1',
            width: 946,
            height: 664,
          },
          alt: 'group 1000011623 1',
          width: 946,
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
            id: 'what-this-ai-app-development-guide-covers-in-one-weekend',
            label: 'What This AI App Development Guide Covers in One Weekend',
            level: 1,
          },
          {
            id: 'weekend-outcome-definition',
            label: 'Weekend Outcome Definition',
            level: 2,
          },
          {
            id: 'the-weekend-checklist-for-building-and-deploying-a-web-app',
            label: 'The Weekend Checklist for Building and Deploying a Web App',
            level: 2,
          },
          {
            id: 'mvp-weekend-hackathon-stack-for-2026',
            label: 'MVP Weekend Hackathon Stack for 2026',
            level: 2,
          },
          {
            id: 'step-1-pick-a-problem-your-ai-coding-assistant-can-ship-fast',
            label: 'Step 1: Pick a Problem Your AI Coding Assistant Can Ship Fast',
            level: 1,
          },
          {
            id: 'choose-one-user-journey-and-one-data-model',
            label: 'Choose One User Journey and One Data Model',
            level: 2,
          },
          {
            id: 'where-no-code-tools-fit-and-where-they-break',
            label: 'Where No-Code Tools Fit and Where They Break',
            level: 2,
          },
          {
            id: 'step-2-prompt-engineering-that-produces-working-code-not-vibes',
            label: 'Step 2: Prompt Engineering That Produces Working Code, Not Vibes',
            level: 1,
          },
          {
            id: 'prompt-template-for-app-architecture-and-file-structure',
            label: 'Prompt Template for App Architecture and File Structure',
            level: 2,
          },
          {
            id: 'prompt-template-for-database-schema-and-migrations',
            label: 'Prompt Template for Database Schema and Migrations',
            level: 2,
          },
          {
            id: 'debug-loop-for-ai-assisted-coding',
            label: 'Debug Loop for AI-Assisted Coding',
            level: 2,
          },
          {
            id: 'step-3-build-the-core-app-with-tool-calling-and-function-calling',
            label: 'Step 3: Build the Core App with Tool Calling and Function Calling',
            level: 1,
          },
          {
            id: 'ai-agent-development-basics-for-weekend-mvps',
            label: 'AI Agent Development Basics for Weekend MVPs',
            level: 2,
          },
          {
            id: 'tool-calling-design-with-strict-inputs-and-outputs',
            label: 'Tool Calling Design with Strict Inputs and Outputs',
            level: 2,
          },
          {
            id: 'function-calling-for-database-reads-and-writes',
            label: 'Function Calling for Database Reads and Writes',
            level: 2,
          },
          {
            id: 'step-4-build-the-ai-retrieval-layer-with-rag-and-vector-search',
            label: 'Step 4: Build the AI Retrieval Layer with RAG and Vector Search',
            level: 1,
          },
          {
            id: 'what-rag-is-and-why-it-matters-for-ai-app-development',
            label: 'What RAG Is and Why It Matters for AI App Development',
            level: 2,
          },
          {
            id: 'embeddings-vector-search-semantic-search-and-rag-in-one-picture',
            label: 'Embeddings, Vector Search, Semantic Search, and RAG in One Picture',
            level: 2,
          },
          {
            id: 'vector-search-patterns-that-power-semantic-search-experiences',
            label: 'Vector Search Patterns That Power Semantic Search Experiences',
            level: 2,
          },
          {
            id: 'a-minimal-rag-pipeline-you-can-ship-this-weekend',
            label: 'A Minimal RAG Pipeline You Can Ship This Weekend',
            level: 2,
          },
          {
            id: 'quality-and-hallucination-prevention-checks',
            label: 'Quality and Hallucination Prevention Checks',
            level: 2,
          },
          {
            id: 'data-model-requirements-you-should-plan-for-now',
            label: 'Data Model Requirements You Should Plan for Now',
            level: 2,
          },
          {
            id: 'step-5-why-tidb-is-the-weekend-to-scale-database-for-ai-apps',
            label: 'Step 5: Why TiDB Is the Weekend-to-Scale Database for AI Apps',
            level: 1,
          },
          {
            id: 'what-your-weekend-ai-app-needs-from-a-database-by-monday',
            label: 'What Your Weekend AI App Needs from a Database by Monday',
            level: 2,
          },
          {
            id: 'distributed-sql-and-htap-for-real-ai-workloads',
            label: 'Distributed SQL and HTAP for Real AI Workloads',
            level: 2,
          },
          {
            id: 'mysql-compatibility-for-faster-shipping',
            label: 'MySQL Compatibility for Faster Shipping',
            level: 2,
          },
          {
            id: 'rag-ready-with-embeddings-and-vector-search',
            label: 'RAG-Ready with Embeddings and Vector Search',
            level: 2,
          },
          {
            id: 'step-6-deploy-on-kubernetes-without-derailing-the-weekend',
            label: 'Step 6: Deploy on Kubernetes Without Derailing the Weekend',
            level: 1,
          },
          {
            id: 'kubernetes-deployment-blueprint-for-an-ai-mvp',
            label: 'Kubernetes Deployment Blueprint for an AI MVP',
            level: 2,
          },
          {
            id: 'tidb-cloud-vs-self-managed-for-weekend-timelines',
            label: 'TiDB Cloud vs Self-Managed for Weekend Timelines',
            level: 2,
          },
          {
            id: 'production-guardrails-that-matter-most',
            label: 'Production Guardrails That Matter Most',
            level: 2,
          },
          {
            id: 'reference-architecture-for-a-weekend-to-scale-ai-app',
            label: 'Reference Architecture for a Weekend-to-Scale AI App',
            level: 1,
          },
          {
            id: 'end-to-end-architecture-overview',
            label: 'End-to-End Architecture Overview',
            level: 2,
          },
          {
            id: 'data-flow-walkthrough-from-prompt-to-answer',
            label: 'Data Flow Walkthrough from Prompt to Answer',
            level: 2,
          },
          {
            id: 'common-failure-modes-and-fixes',
            label: 'Common Failure Modes and Fixes',
            level: 1,
          },
          {
            id: 'hallucinations-and-how-rag-reduces-them',
            label: 'Hallucinations and How RAG Reduces Them',
            level: 2,
          },
          {
            id: 'latency-and-cost-blowups',
            label: 'Latency and Cost Blowups',
            level: 2,
          },
          {
            id: 'data-consistency-and-schema-drift',
            label: 'Data Consistency and Schema Drift',
            level: 2,
          },
          {
            id: 'get-started-with-tidb-cloud-for-your-next-weekend-build',
            label: 'Get Started with TiDB Cloud for Your Next Weekend Build',
            level: 1,
          },
          {
            id: 'quick-start-path',
            label: 'Quick Start Path',
            level: 2,
          },
          {
            id: 'what-to-build-next-after-the-weekend',
            label: 'What to Build Next After the Weekend',
            level: 2,
          },
          {
            id: 'faq',
            label: 'Frequently Asked Questions',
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
          '**Updated August 2026 | Author: Akshata Hire (Product Marketing Lead) | Reviewed by: Ravish Patel (Solutions Engineer)**\n\nYou have two days, one idea, and an AI coding assistant that will produce a plausible codebase in an afternoon. Writing the code is not the hard part anymore. The hard part is Monday, when the demo runs on your laptop, the database is a SQLite file, the embeddings live in a local index that nobody backs up, and the first real user doubles your write volume.\n\nThis AI app development guide is the version of that weekend that ends with something you can keep. It covers scoping, prompt engineering that returns working code instead of confident guesses, tool calling, a retrieval-augmented generation (RAG) layer built on vector search, and a deployment path that does not require a platform team. By the end you will have a live app and a data model that survives the transition from demo to production.\n\n## What This AI App Development Guide Covers in One Weekend\n\nA weekend build should produce a deployed application with authentication, one working core workflow, a durable database, and a retrieval layer that answers questions from your own documents. Anything past that scope is week two. The sections below define the deliverable, give an hour-by-hour checklist, and name the stack.\n\n### Weekend Outcome Definition\n\n"Live app" has a specific meaning here. It means all six of the following are true on Sunday night:\n- Authentication works, with real user records in a database rather than a hardcoded session.\n- One core workflow runs end to end, from user input through the model to a persisted result.\n- Application data and retrieval data both live in a managed database with backups.\n- The app is deployed at a public URL over HTTPS, not tunneled from a laptop.\n- Basic observability exists: request logs, error logs, and a record of every model call.\n- You can demo it in three minutes without apologizing for anything.\n\nWhat is explicitly out of scope: multi-tenancy beyond a tenant column, billing, an admin panel, fine-tuning, and any custom infrastructure you would have to maintain yourself.\n\n### The Weekend Checklist for Building and Deploying a Web App\n\nThe plan below assumes roughly 16 working hours across two days. Treat the hour budgets as caps, not targets. When a step runs over, cut scope inside that step rather than borrowing hours from deployment.\n\n1. **Hours 0 to 1: Scope.** Write the single user journey in one sentence. List the tables you will need. Stop when the list exceeds six tables.\n2. **Hours 1 to 2: Provision.** Create the database, generate credentials, and confirm you can connect from your local environment and from a deployed container.\n3. **Hours 2 to 4: Schema and migrations.** Write the DDL by hand or with a prompt, then run it. Schema first, application code second.\n4. **Hours 4 to 7: Core workflow.** Build the primary path with no AI features at all. Prove that create, read, and update work against the real database.\n5. **Hours 7 to 9: Auth and deploy.** Get the boring version live before adding the interesting parts. A deployed skeleton on Saturday evening removes Sunday\'s biggest risk.\n6. **Hours 9 to 12: Retrieval layer.** Ingest documents, chunk, embed, store, and run your first vector search query.\n7. **Hours 12 to 14: Agent and tools.** Define two or three tools with strict input schemas and wire them to the model.\n8. **Hours 14 to 15: Guardrails.** Add citation requirements, a refusal path when retrieval returns weak matches, rate limits, and error handling.\n9. **Hours 15 to 16: Demo pass.** Run the golden questions, fix what breaks, record the demo.\n\nThe ordering matters more than the timing. Deploying at hour nine rather than hour 15 is the single change that most often turns a stalled weekend into a shipped one.\n\n### MVP Weekend Hackathon Stack for 2026\n\nThe stack below is chosen for speed of first deploy and for the absence of a rewrite later. Each layer has one job.\n\n| Layer | Choice | Why This One |\n|---|---|---|\n| Frontend | Next.js, SvelteKit, or plain React with Vite | Next.js and SvelteKit provide route handlers. Plain React with Vite requires a separate API service. |\n| API | The framework\'s own route handlers, or FastAPI if the AI code is Python | One deployable unit is easier to debug at hour 14 than three. |\n| Background jobs | A queue table in the database, polled by a worker | Ingestion and embedding are the only async work you have. A dedicated broker is week three. |\n| AI layer | One hosted model provider with tool calling and structured outputs | Model choice is reversible. Data model choice is not. |\n| Retrieval | Embeddings and vector search inside the primary database | Removes a second datastore, a second consistency model, and a second set of credentials. |\n| Database | TiDB Cloud Starter | MySQL-compatible, distributed SQL, with vector search in the same cluster as transactional data. |\n| Deployment | A managed container platform, or Kubernetes with a small managed cluster | Kubernetes is worth it only if you already know it. See Step 6. |\n\n*Table 1: A weekend stack chosen so that no layer forces a rewrite in month two.*',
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
        subtitle: 'Give your weekend build a database that does not need a rewrite in month two.',
        primaryCta: {
          text: 'Start Free With TiDB Cloud',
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
          '## Step 1: Pick a Problem Your AI Coding Assistant Can Ship Fast\n\nThe most common weekend failure is scope, not skill. Pick a problem with one user journey, one primary object, and a natural stopping point. If you cannot describe the app in a single sentence that names the user and the outcome, the scope is still too large.\n\n### Choose One User Journey and One Data Model\n\nStart from a sentence in this shape: "A `[user]` uploads `[input]` and gets back `[output]` they can act on." Five candidates that work well in two days:\n- An internal knowledge assistant that answers questions from a team\'s documentation and cites the source paragraph.\n- A meeting notes tool that extracts decisions and owners into a structured table.\n- A support triage app that classifies inbound tickets and drafts a first reply.\n- A contract reader that surfaces named clauses across a folder of PDFs.\n- A research digest that summarizes a saved set of articles on a schedule.\n\nEvery one of these has the same core data model: documents, chunks, embeddings, users, and results. That shared shape is why they are achievable in a weekend. Success criteria should be equally concrete. Pick a target such as "answers 8 of 10 golden questions correctly with a working citation link" and write those 10 questions before you write any code.\n\n### Where No-Code Tools Fit and Where They Break\n\nNo-code and low-code builders are genuinely faster for the first two hours. They are the right choice when the app is a form, a workflow, and a dashboard, and when the data will stay small and single-tenant.\n\nThey break at three predictable points. The first is data ownership: when your embeddings and your business records live inside a vendor\'s opaque store, you cannot join them, back them up together, or migrate them without an export project. The second is concurrency: shared-tier no-code backends throttle under real traffic, and the failure mode is a timeout you cannot instrument. The third is schema change: adding a tenant column or a permissions model after launch means rebuilding the app rather than running a migration.\n\nA reasonable hybrid is to prototype the interface in a no-code tool and point it at a real SQL database from the start. The interface is cheap to rebuild. The data is not.\n\n## Step 2: Prompt Engineering That Produces Working Code, Not Vibes\n\nPrompt engineering for code generation is mostly constraint specification. Models produce working code when they are given the runtime, the library versions, the file layout, and the interface contracts; they produce plausible code when they are given a goal. The three templates below cover architecture, schema, and debugging.\n\n### Prompt Template for App Architecture and File Structure\n\nGive the model the constraints before the feature request. A template that holds up:\n\n```\nTarget: [framework + version], [language + version], deployed on [platform].\n\nDatabase: TiDB Cloud Starter, MySQL 8.0 wire protocol, accessed via [driver].\n\nConstraints:\n- No ORM migrations at runtime. Schema changes ship as .sql files.\n- All database access goes through a single module. No inline queries in route handlers.\n- Every external call has a timeout and one retry.\n\nDeliverable: the file tree first, as a list of paths with one line describing each file.\nDo not write implementation code until I approve the tree.\n```\n\nApproving the file tree before any implementation is what stops the model from inventing a directory layout you will spend Sunday untangling. It also gives you a natural place to cut scope.\n\n### Prompt Template for Database Schema and Migrations\n\nSchema is the part of the build that is expensive to change later, so it is worth spending prompt effort on. Ask for DDL, indexes, and constraints as one artifact:\n\n```\nWrite MySQL-compatible DDL for TiDB. Requirements:\n- Tables: documents, doc_chunks, users, queries, retrieval_log.\n- Every table has a tenant_id BIGINT NOT NULL and created_at TIMESTAMP.\n- Primary keys are BIGINT AUTO_RANDOM, not AUTO_INCREMENT.\n- doc_chunks stores a 1536-dimension embedding as VECTOR(1536).\n- Add secondary indexes for every WHERE clause in the queries listed below.\n\nOutput only the DDL, with a comment above each index naming the query it serves.\n```\n\nTwo details in that prompt matter for TiDB specifically. `AUTO_RANDOM` scatters primary keys across the key space, which avoids the write hot spot that monotonically increasing keys create in a range-sharded database. And asking the model to justify each index stops it from generating a dozen indexes that slow every write.\n\n### Debug Loop for AI-Assisted Coding\n\nWhen generated code fails, the productive loop is narrow and repeatable:\n1. **Reproduce.** Get a deterministic failing command. If the bug only appears through the UI, write the failing request as a curl command first.\n2. **Isolate.** Paste the error, the exact function, and the relevant schema. Do not paste the whole file. Models debug better with less context, not more.\n3. **Patch.** Ask for the minimal change and an explanation of the root cause. Reject fixes that only suppress the symptom.\n4. **Test.** Add one test that fails before the patch and passes after it.\n5. **Re-run.** Run the whole suite, not just the new test.\n\nSkipping step four is how weekend projects accumulate three fixes for the same bug.\n\n## Step 3: Build the Core App with Tool Calling and Function Calling\n\nAn agent is a model with a set of callable tools, a memory of the conversation, and rules about what it is allowed to do. Tool calling is the mechanism: the model returns a structured request naming a tool and its arguments, your code executes it, and the result goes back into the context. Keeping the tools narrow and strictly typed is what separates an agent that works from one that fails in demo.\n\n### AI Agent Development Basics for Weekend MVPs\n\nBuild exactly one agent with three tools. For a knowledge assistant, those are `search_docs`, `get_document`, and `save_answer`. That is enough to demonstrate retrieval, grounding, and persistence without a planner, a router, or a multi-agent framework.\n\nMemory in a weekend build is two things: the conversation turns you replay into the prompt, and the rows you write to the database. Everything the agent decides should end up in a table. If the only record of a decision is a log line, you cannot audit it, evaluate it, or show it in the demo.\n\nGuardrails are equally small at this stage: a maximum number of tool calls per request, a timeout on each tool, an allowlist of tools per endpoint, and a refusal path when the agent has nothing grounded to say.\n\n### Tool Calling Design with Strict Inputs and Outputs\n\nLoose tool schemas are the largest single source of agent failures. A tool that accepts a free-text query string and returns free-text output gives the model room to hallucinate arguments and misread results. Strict JSON Schema with enums, required fields, and bounded numbers removes most of that room:\n\n```json\n{\n  "name": "search_docs",\n  "description": "Search the tenant\'s document chunks by meaning. Returns ranked chunks with source metadata.",\n  "input_schema": {\n    "type": "object",\n    "properties": {\n      "query": { "type": "string", "minLength": 3, "maxLength": 400 },\n      "top_k": { "type": "integer", "minimum": 1, "maximum": 20, "default": 8 },\n      "document_ids": {\n        "type": "array",\n        "items": { "type": "string", "pattern": "^[0-9]+$" },\n        "description": "Optional. Restrict the search to these documents."\n      }\n    },\n    "required": ["query"],\n    "additionalProperties": false\n  }\n}\n```\n\nSet `additionalProperties` to false and validate the arguments server side before executing anything. The model is an untrusted client.\n\n### Function Calling for Database Reads and Writes\n\nWrite tools need tighter contracts than read tools. Three rules cover most of the risk in a weekend build. First, no tool takes raw SQL, ever: the tool takes typed parameters and your code builds the statement with placeholders. Second, every write tool is idempotent: the model passes a client-generated `request_id`, and the handler combines a unique index on that column with `INSERT ... ON DUPLICATE KEY UPDATE` or `INSERT IGNORE` so retries succeed without creating a duplicate row. Third, every tool call is logged with its arguments, its result size, its latency, and the user it ran on behalf of. That log is what you will use on Sunday to work out why the agent answered the way it did.\n\nTenant scoping belongs in the code, not the tool schema. The model never supplies `tenant_id`; your handler injects it from the session.\n\n## Step 4: Build the AI Retrieval Layer with RAG and Vector Search\n\nRetrieval-augmented generation grounds a model\'s answer in text you retrieved at query time rather than in what the model memorized during training. You embed your documents, store the vectors, find the closest ones to the user\'s question, and put that text in the prompt. The result is an answer you can cite, correct, and audit.\n\n### What RAG Is and Why It Matters for AI App Development\n\nRAG is a pattern, not a product. At request time the application converts the user\'s question into a vector, retrieves the most similar stored chunks, and passes them to the model as context alongside the question.\n\nIt matters for two reasons. It lets the model answer questions about data it has never seen, including data created five minutes ago. And it makes hallucination visible: when every claim in the answer maps to a retrieved chunk, a wrong answer is a retrieval problem you can debug rather than a model behavior you can only complain about.\n\n### Embeddings, Vector Search, Semantic Search, and RAG in One Picture\n\nThese four terms get used interchangeably and mean different things. The chain runs in one direction:\n- **Embeddings** turn text into vectors, which are fixed-length lists of numbers that encode meaning.\n- **A vector database** stores those vectors alongside the metadata that identifies them.\n- **Vector search** retrieves the nearest vectors to a query vector, ranked by distance.\n- **Semantic search** is the user-facing behavior that vector search produces: results that match meaning rather than keywords.\n- **RAG** takes those retrieved results and uses them as grounding context for a generated answer.\n\nEmbeddings are the representation, vector search is the operation, semantic search is the experience, and RAG is the application pattern. A "vector database" is a role a database plays, not necessarily a separate product you have to run.\n\n### Vector Search Patterns That Power Semantic Search Experiences\n\nThree patterns cover almost every semantic search feature you would build in a weekend.\n\n**Top-k retrieval** returns the k nearest chunks to the query vector. Start with k of 8 for question answering and 20 for browse-style search. This is the pattern behind knowledge base question answering and "search my docs."\n\n**Metadata filtering.** In TiDB, adding a `WHERE` filter to the vector query prevents the vector index from being used. Run the K-nearest-neighbor (KNN) search first, then apply tenant, document, date, or permission filters to the candidate set. Always apply tenant filtering before returning results. Because filtering happens after KNN, the query may return fewer than k results.\n\n**Re-ranking** takes 30 to 50 candidates from vector search and reorders them with a cross-encoder or a second model call. It measurably improves answer quality on ambiguous questions, and it is the first thing to cut if you are behind schedule. It is optional in a weekend build.\n\n### A Minimal RAG Pipeline You Can Ship This Weekend\n\nSeven steps, achievable in one long session:\n1. **Ingest.** Pull documents from an upload, a folder, or an API. Store the raw text and the source URL.\n2. **Chunk.** Split on structure first (headings, paragraphs), then on length. Around 500 to 800 tokens with 10 to 15 percent overlap is a reasonable default.\n3. **Embed.** Batch the chunks and call the embedding model. Batching is the difference between an ingestion that takes two minutes and one that takes 40.\n4. **Store.** Write chunks, embeddings, and metadata in a single transaction so a failed batch does not leave orphaned rows.\n5. **Retrieve.** Embed the question, run KNN with the vector index, then apply tenant filtering to the candidate set. The query may return fewer than k results.\n6. **Generate.** Build the prompt from the retrieved chunks and require the model to cite chunk IDs.\n7. **Log.** Record the question, the retrieved chunk IDs, the distances, the answer, and any user feedback. This table is your evaluation dataset.\n\nStep seven is the one people skip and the one that pays for itself fastest. Without it you have no way to tell whether Sunday\'s prompt change made retrieval better or worse.\n\n### Quality and Hallucination Prevention Checks\n\nA lightweight evaluation harness is 10 questions and a spreadsheet. Write the golden questions before you build, with the expected source document for each. After every change to chunking, k, or the prompt, re-run them and record how many returned the right source in the top three results.\n\nThree guardrails do most of the work:\n- **Required citations.** The model must return chunk IDs with each claim. Answers without citations are rejected in code, not in the prompt.\n- **A distance threshold.** If the nearest chunk is further away than your threshold, the app says it does not know instead of generating from nothing. Calibrate the threshold against your golden questions.\n- **A refusal path with a next step.** "I could not find this in your documents. Try rephrasing, or upload the source." A useful refusal beats a confident invention.\n\n### Data Model Requirements You Should Plan for Now\n\nBefore writing the schema, list everything the app will store by month two, not by Sunday: documents, chunks, embeddings, users, tenant IDs, permissions, timestamps, model call logs, retrieval logs, and user feedback.\n\nLook at that list and notice what it actually is. Half of it is transactional application data and half is retrieval data, and almost every useful query joins across the two. "Which chunks did we retrieve for the questions this customer asked last week, and how many of those answers got a thumbs down?" is a single query if both halves live in one database, and an export-and-reconcile job if they do not. That is the decision the next section is about.\n\n## Step 5: Why TiDB Is the Weekend-to-Scale Database for AI Apps\n\nThe database is the one choice from the weekend you will still be living with in month six. TiDB is a distributed SQL database that speaks the MySQL 8.0 wire protocol, scales horizontally by adding nodes, and supports vector data types and vector search indexes in the same cluster that holds your application tables. For a weekend AI build, that means one connection string, one backup, and one transaction boundary.\n\n### What Your Weekend AI App Needs from a Database by Monday\n\nFive requirements, none of which are negotiable once real users arrive:\n- **Horizontal scale without a rewrite.** Adding a node should not require application-level sharding logic.\n- **Strong consistency.** TiDB uses Raft for replication. The TiDB server coordinates two-phase commit for distributed transactions, while PD (Placement Driver) provides timestamps and cluster metadata. A read after a committed write returns the write.\n- **Online schema change.** You will add columns in week two. That should not require a maintenance window.\n- **Automatic daily backups.** TiDB Cloud Starter includes automatic daily backups with one-day retention on the free tier. Point-in-time recovery requires TiDB Cloud Essential.\n- **Access control and tenant isolation.** At minimum, a tenant column enforced in code and credentials that are not shared across environments.\n\n### Distributed SQL and HTAP for Real AI Workloads\n\nAI applications generate two workloads from the same rows. There is the operational path (write a message, read a session, retrieve chunks) and the analytical path (which prompts fail, which documents get retrieved, what the token spend looks like per tenant). Splitting those across two systems means a pipeline, a warehouse, and a lag measured in tens of minutes.\n\nTiDB handles both through HTAP, or hybrid transactional/analytical processing. TiKV stores rows for transactional access, TiFlash stores a columnar replica for each table you configure, and TiDB routes each query to the appropriate engine. After you configure a TiFlash replica, TiDB keeps it synchronized automatically, so there is no ETL job to write or monitor.\n\nTiFlash is built for real-time analytical queries on live transactional data: dashboards, cohort analysis, usage aggregations. It is not a replacement for a deep historical analytics platform like Snowflake or BigQuery, and if your roadmap includes petabyte-scale historical modeling you will still want one of those. For the "how is my agent behaving this week" questions that follow a weekend launch, it removes the need for a separate pipeline entirely.\n\nFor the longer version of this argument, see [why distributed SQL databases change modern app development](https://www.pingcap.com/blog/why-distributed-sql-databases-elevate-modern-app-dev/) and how HTAP databases work in practice.\n\n### MySQL Compatibility for Faster Shipping\n\nTiDB is compatible with the MySQL 8.0 protocol, which is a practical advantage on a two-day timeline rather than a checkbox. Your existing driver works. Prisma, SQLAlchemy, GORM, and Rails connect through MySQL adapters without a custom dialect. Django uses the `django-tidb` backend to handle compatibility differences. Your AI coding assistant has seen a large volume of MySQL DDL and will generate schema that runs on the first try, which is not true for every distributed database.\n\nTiDB is not a MySQL fork; the SQL layer was written from scratch, and a small set of MySQL features behave differently or are unsupported. Check the compatibility notes before relying on stored procedures, triggers, or specific character set behavior. For the migration angle specifically, see [practical MySQL alternatives with TiDB](https://www.pingcap.com/blog/practical-mysql-alternatives-tidb/).\n\n### RAG-Ready with Embeddings and Vector Search\n\nVector search is available in TiDB Self-Managed and in Public Preview on TiDB Cloud Starter and TiDB Cloud Dedicated. TiDB Self-Managed requires v8.4.0 or later, while TiDB Cloud Dedicated requires v8.5.0 or later. TiDB 8.5 is the current LTS line. Vectors support up to 16,383 dimensions, which covers every mainstream embedding model.\n\nThe schema below is the whole retrieval layer. It stores documents, chunks, embeddings, and tenancy in one place:\n\n```sql\nCREATE TABLE documents (\n  id BIGINT PRIMARY KEY AUTO_RANDOM,\n  tenant_id BIGINT NOT NULL,\n  title VARCHAR(512) NOT NULL,\n  source_url VARCHAR(1024),\n  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  INDEX idx_tenant (tenant_id)\n);\n\nCREATE TABLE doc_chunks (\n  id BIGINT PRIMARY KEY AUTO_RANDOM,\n  document_id BIGINT NOT NULL,\n  tenant_id BIGINT NOT NULL,\n  chunk_index INT NOT NULL,\n  content TEXT NOT NULL,\n  token_count INT NOT NULL,\n  embedding VECTOR(1536) NOT NULL,\n  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  VECTOR INDEX idx_embedding ((VEC_COSINE_DISTANCE(embedding))),\n  INDEX idx_tenant_doc (tenant_id, document_id)\n);\n```\n\nTwo things to know about that `VECTOR INDEX` clause. It builds an HNSW index, and TiDB currently supports cosine distance and L2 distance as the index distance functions. Vector indexes are served from TiFlash, and because the index is declared at table creation, TiDB creates the TiFlash replica for you. If you add a vector index to an existing table, create the replica first with `ALTER TABLE doc_chunks SET TIFLASH REPLICA 1;`.\n\nRetrieval is then an ordinary SQL query, which means your metadata filter, your join, and your similarity search are one statement and one round trip:\n\n```sql\nSELECT\n  c.id,\n  c.content,\n  d.title,\n  d.source_url,\n  c.distance\nFROM (\n  SELECT id, content, document_id, tenant_id,\n    VEC_COSINE_DISTANCE(embedding, ?) AS distance\n  FROM doc_chunks\n  ORDER BY distance\n  LIMIT 100\n) c\nJOIN documents d ON d.id = c.document_id\nWHERE c.tenant_id = ?\nORDER BY c.distance\nLIMIT 8;\n```\n\nThat single query replaces the pattern most weekend RAG apps end up with: query the vector store, collect the IDs, query the relational database for metadata, and reconcile the two in application code. Run `EXPLAIN` on it once your chunk count grows to confirm the vector index is being used. For more on the retrieval patterns TiDB supports, see the [AI database for RAG and LLM apps](https://www.pingcap.com/ai/) overview.',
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
          'Already running MySQL? See how a TiDB migration keeps your driver, your ORM, and your SQL intact.',
        primaryCta: {
          text: 'Explore MySQL Compatibility',
          href: 'https://www.pingcap.com/blog/practical-mysql-alternatives-tidb/',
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
          '## Step 6: Deploy on Kubernetes Without Derailing the Weekend\n\nKubernetes is worth using this weekend if you have already deployed to it before, and worth avoiding if you have not. The honest version of this section: for a two-day build, a managed container platform gets you to a public URL in 20 minutes, and Kubernetes gets you there in three hours. Use Kubernetes when you already have a cluster or when you know the app is moving into an existing platform.\n\n### Kubernetes Deployment Blueprint for an AI MVP\n\nIf you are going that route, the minimum viable manifest set is small:\n- A `Deployment` with two replicas, resource requests and limits, and a readiness probe that actually checks the database connection.\n- A `Service` and an `Ingress` with TLS from cert-manager.\n- A `Secret` for the database credentials and model API keys, mounted as environment variables and never baked into the image.\n- A `ConfigMap` for the non-secret configuration: model name, top-k, distance threshold.\n- A `HorizontalPodAutoscaler` on CPU, with a minimum of two replicas so normal scaling never drops below two pods.\n- Deployment rollout settings, specifically `maxUnavailable` and `maxSurge`, that preserve availability during rolling updates.\n- A `CronJob` for document ingestion, if ingestion is scheduled rather than user-triggered.\n\nThe readiness probe is the one people get wrong. A probe that returns 200 whenever the process is alive will happily route traffic to a pod that cannot reach the database.\n\n```yaml\nreadinessProbe:\n  httpGet:\n    path: /healthz/ready\n    port: 8080\n  initialDelaySeconds: 5\n  periodSeconds: 10\n  failureThreshold: 3\n```\n\nIf you are running TiDB yourself on Kubernetes rather than using TiDB Cloud, do it with TiDB Operator, which manages cluster lifecycle, scaling, and upgrades as Kubernetes resources. That is a week-two project, not an hour-nine one.\n\n### TiDB Cloud vs Self-Managed for Weekend Timelines\n\n| Deployment Option | Time to First Query | Operational Load | Cost Shape | When It Fits |\n|---|---|---|---|---|\n| TiDB Cloud Starter | Minutes. Create the instance, copy the connection string. | Backups, upgrades, and monitoring are managed. | Usage-based, with a free tier for development. | Weekend builds, prototypes, and most production apps. |\n| Self-Managed with TiDB Operator | Hours. Provision nodes, install the operator, deploy the cluster. | Yours, including PD, TiKV, and TiFlash capacity planning. | Node-based, plus your time. | Existing Kubernetes platform teams, strict data residency, or specific hardware requirements. |\n\n*Table 2: Deployment choice for a two-day timeline.*\n\n*TiDB Cloud deployment options include Starter, Essential (Public Preview), Premium, Dedicated, and BYOC. BYOC is not publicly priced.*\n\nFor a weekend, [TiDB Cloud as a managed database for fast AI app development](https://www.pingcap.com/tidb/cloud/) is the only choice that fits the timeline. Self-managed is a legitimate destination, just not a Saturday one.\n\n### Production Guardrails That Matter Most\n\nSix things separate a demo from something you can leave running:\n- **Authentication on every endpoint**, including the ones you added at hour 14 for testing.\n- **Rate limits per user and per tenant**, because a runaway client loop is expensive when every request is a model call.\n- **Structured logging** with a request ID that ties the HTTP request, the model calls, and the SQL queries together.\n- **Timeouts and one retry with backoff** on every model and embedding call. Retrying forever turns a provider blip into an outage.\n- **Backups you have restored at least once.** An untested backup is a hope.\n- **Least-privilege database credentials.** The application user does not need `DROP`.\n\n## Reference Architecture for a Weekend-to-Scale AI App\n\nThe architecture below has six components and one database. It is deliberately smaller than most reference architectures for AI applications, because every additional datastore adds a consistency model, a credential, and a failure mode.\n\n### End-to-End Architecture Overview\n\n- **Client.** A web UI that sends a question and renders an answer with citations.\n- **API layer.** Route handlers that authenticate the user, resolve the tenant, and orchestrate the request.\n- **Agent runtime.** The model call loop: system prompt, tool schemas, tool execution, and a call cap.\n- **Tools.** `search_docs`, `get_document`, and `save_answer`, each with a strict input schema and server-side validation.\n- **Embedding service.** The hosted model that converts text to vectors, called at ingestion and at query time.\n- **TiDB Cloud.** One cluster holding users, documents, chunks, embeddings, model call logs, and retrieval logs. TiKV serves the transactional reads and writes; TiFlash serves the vector index and, when the log tables have TiFlash replicas, analytical queries over those tables. Otherwise, analytical queries over the logs run on TiKV.\n- **Ingestion worker.** A background process that chunks, embeds, and writes documents in batches.\n\nData flows in one loop: documents in through ingestion, questions in through the API, retrieval and generation in the middle, and everything about both written back to the same database.\n\n### Data Flow Walkthrough from Prompt to Answer\n\n1. The user submits a question. The API authenticates the session and resolves `tenant_id`.\n2. The API writes a row to `queries` with the question text and returns the ID for correlation.\n3. The question is sent to the embedding model, producing a query vector.\n4. The agent calls `search_docs`. The handler runs KNN with the vector index, then applies `tenant_id` to the candidate set. The final result may contain fewer than top_k rows.\n5. Retrieved chunks and their distances are written to `retrieval_log`.\n6. If the nearest distance exceeds the threshold, the agent returns the refusal path and the request ends here.\n7. The prompt is assembled from the system instructions, the retrieved chunks with their IDs, and the question.\n8. The model generates an answer with chunk citations. The API validates that every cited ID appears in the retrieved set.\n9. The answer, the token counts, and the latency are written back to the `queries` row.\n10. The client renders the answer with links to source documents. User feedback updates the same row.\n\nSteps two, five, and nine are what make the system debuggable. Every answer can be reconstructed from the database with one query, which is exactly the capability you need when someone reports a bad answer on Tuesday.\n\n## Common Failure Modes and Fixes\n\nWeekend AI apps fail in a small number of predictable ways: retrieval that returns the wrong context, latency and cost that grow faster than usage, and schema drift between the code and the database. Each has a fix that takes under an hour.\n\n### Hallucinations and How RAG Reduces Them\n\nRAG reduces hallucination by changing the question the model is answering, from "what do you know about X" to "what do these five paragraphs say about X." It does not eliminate hallucination, and a RAG app with bad retrieval hallucinates confidently while citing sources.\n\nThe mitigations in order of impact: require citations and validate them in code, set a distance threshold below which the app refuses, keep the retrieved context tight (eight good chunks beat 30 mediocre ones), and maintain the golden question set so you can tell whether a change helped. When an answer is wrong, check retrieval before you touch the prompt. Most of the time the right chunk was never in the context.\n\n### Latency and Cost Blowups\n\nModel calls dominate both. Five fixes, in the order they usually pay off:\n1. **Batch embeddings at ingestion.** One request per 100 chunks instead of one per chunk.\n2. **Cache query embeddings.** Repeated questions are common, and an embedding call for a cache hit is pure waste.\n3. **Tune top-k downward.** Retrieved context is the largest variable in your prompt token count. Going from 20 chunks to eight often cuts cost by more than half with no measurable quality loss.\n4. **Use a smaller model for the easy calls.** Classification, routing, and query rewriting rarely need your largest model.\n5. **Move ingestion off the request path.** Nothing that takes more than two seconds should happen while a user waits.\n\nInstrument before you optimize. Log token counts and latency per request from hour one, and you will know which of these five actually matters for your app.\n\n### Data Consistency and Schema Drift\n\nSchema drift starts when the AI coding assistant adds a column in application code that never made it into a migration file. By Sunday the local database and the deployed one disagree, and the failure looks like a bug in the model.\n\nThree habits prevent it. Keep every schema change in a numbered `.sql` file in the repository, applied in order, and never edit an applied file. Enforce constraints in the database rather than in application code, since `NOT NULL` and unique indexes hold regardless of which code path writes the row. And use real transactions for multi-table writes: storing a document and its chunks in a single transaction means a failed embedding batch leaves no orphaned rows to clean up. Strong transactional guarantees are the reason this works the same way whether you are running one node or 20.\n\n## Get Started with TiDB Cloud for Your Next Weekend Build\n\nThe weekend is winnable if you deploy early, keep the agent small, and put your application data and your retrieval data in the same database. The retrieval layer is the part that looks optional on Saturday and turns out to be the product on Monday.\n\n### Quick Start Path\n\n1. Create a TiDB Cloud Starter instance and copy the connection string.\n2. Connect with any MySQL client to confirm access.\n3. Run the `documents` and `doc_chunks` DDL from Step 5.\n4. Ingest a folder of documents: chunk, embed in batches, and insert.\n5. Run your first vector search query and check the top result against a golden question.\n\n### What to Build Next After the Weekend\n\nThe roadmap after Monday, in rough order of urgency: real multi-tenancy with row-level enforcement, a permissions model on documents, an evaluation harness that runs your golden questions in CI, retrieval quality dashboards over the log tables you already populated, and re-ranking once you have enough logged queries to know which questions are failing. Scale comes last, and it comes as adding nodes rather than as a migration.',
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
      id: 'faq',
      type: 'faq',
      props: {
        title: 'Frequently Asked Questions',
        items: [
          {
            q: 'What is retrieval-augmented generation (RAG)?',
            a: 'RAG is a pattern where an application retrieves relevant text from its own data at query time and passes it to a language model as context. The model answers from the retrieved passages rather than from memorized training data, which makes the answer citable and correctable.',
          },
          {
            q: 'What is a vector database?',
            a: 'A vector database stores embeddings alongside metadata and supports similarity search over them. It can be a dedicated product or a role played by a general-purpose database. TiDB supports VECTOR columns and HNSW vector indexes, so vectors live in the same cluster as application tables.',
          },
          {
            q: 'How does vector search work?',
            a: 'An embedding model converts text into a fixed-length vector. Vector search compares the query vector to stored vectors using a distance function such as cosine distance, and returns the nearest matches. An approximate nearest neighbor index like HNSW makes that search fast enough for interactive use at scale.',
          },
          {
            q: 'When should I use distributed SQL for an AI app?',
            a: 'Use it when the application has both transactional and analytical access to the same rows, when write volume or data size will outgrow a single node, or when you want vector search and business data under one transaction boundary. If the app is single-tenant, small, and read-mostly, a single-node database is enough.',
          },
          {
            q: 'Can TiDB be used as a MySQL-compatible database?',
            a: 'Yes. TiDB implements the MySQL 8.0 wire protocol, so standard MySQL drivers and clients connect without modification, and most ORMs use their MySQL adapters. Django requires the `django-tidb` backend to handle compatibility differences. TiDB is not a MySQL fork, and some MySQL features behave differently, so check the compatibility documentation before depending on stored procedures, triggers, or specific character set behavior.\n\n:::cta bg="https://static.pingcap.com/files/2025/06/22211020/1000011435.png"\nStart a TiDB Cloud Starter instance and run your first vector search query before the weekend ends.\n[Get Started with TiDB Cloud](https://www.pingcap.com/tidb/cloud/)\n:::',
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
