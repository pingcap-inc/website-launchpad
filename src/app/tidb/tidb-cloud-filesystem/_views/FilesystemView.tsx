import { Fragment } from 'react'
import { JsonLd } from '@/components/ui/JsonLd'
import { buildPageSchema, faqSchema, softwareApplicationSchema } from '@/lib/schema'
import { reactNodeToPlainText } from '@/lib/react-text'
import { Header } from '@/components/ui/Header'
import { Footer } from '@/components/ui/Footer'
import { Badge } from '@/components/ui/badge'
import { PrimaryButton } from '@/components/ui/PrimaryButton'
import { SecondaryButton } from '@/components/ui/SecondaryButton'
import { CtaSection } from '@/components/sections/CtaSection'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { CountUp } from '@/components/ui/CountUp'
import { SlideIn } from '@/components/ui/SlideIn'
import { Command } from '../Command'
import { DataPlaneDiagram } from '../DataPlaneDiagram'
import { FitScenarios } from '../FitScenarios'
import { HeroShade } from '../HeroShade'
import { LoopStrip } from '../LoopStrip'
import { PrismBackground } from '../PrismBackground'
import { navHref } from '@/lib/site-nav-i18n'
import { cn } from '@/lib/utils'
import {
  filesystemCopy,
  filesystemPath,
  filesystemUrl,
  type FilesystemCopy,
  type FilesystemLocale,
} from '../_i18n'

/**
 * The TiDB Cloud Filesystem page in one locale. Text comes from
 * ../_i18n/<locale>.json; links, icons, commands and diagrams are set here, so
 * both locales share one layout.
 */

// Mechanism captions from the "1st cut" design.
// Kept on for launch (Heidi, 2026-08-25): the CLI commands and mechanism
// names are what the coding-agent audience reads this section for, and the
// "preview, not guaranteed" note on step 07 is a useful honest disclosure.
const SHOW_MECHANISMS = true

const DOCS_BASE = 'https://docs.pingcap.com'

// Filesystem now has its own documentation set, so anything that is a question
// about the product goes there. The CLI docs keep exactly one slot below — the
// place where "what is this ti binary" is the actual question.
const DOCS_FS = `${DOCS_BASE}/tidbcloud-filesystem`
// "Get Started with TiDB Cloud Filesystem": install the CLI, configure it,
// create a Filesystem, write and read a file. Its step 1 installs the CLI, so
// nothing about the CLI entry point is lost by pointing here. The CLI's own
// quick start ends by asking you to choose between Filesystem and a Starter
// database — a fork someone arriving from this page should not have to take.
const DOCS_QUICKSTART = `${DOCS_FS}/filesystem-quick-start/`
const DOCS_FS_INTRO = `${DOCS_FS}/filesystem-intro/`
const DOCS_REGIONS = `${DOCS_FS}/filesystem-regions-and-limitations/`
const DOCS_AI_PROVIDERS = `${DOCS_FS}/configure-filesystem-ai-providers/`
const DOCS_LAYERS = `${DOCS_FS}/filesystem-layers-checkpoints/`
// Handoff between runtimes: drain or unmount, then verify with a direct read.
const DOCS_SHARING = `${DOCS_FS}/filesystem-sharing/`
const DOCS_MOUNT_WRITES = `${DOCS_FS}/filesystem-mount/#fuse-write-behavior`
// The one CLI slot: the hero's code panel asks you to install `ti`, and this is
// the only page that answers what that binary is.
const DOCS_CLI_OVERVIEW = `${DOCS_BASE}/ai/ti-overview/`
// "Persist Agent State Across Disposable Sandboxes" — its three steps
// (provision, start the first sandbox, resume in a replacement) are what the
// closing section's copy describes, so the closing CTA lands there rather than
// back on the quickstart the hero already offered.
const DOCS_SANDBOX_HANDOFF = `${DOCS_BASE}/ai/ti-persistent-agent-state-example/`

// LAUNCH GATE — the Kimi Work story has no published URL yet, and per the
// evidence canon its outcome wording has to come from the authorization
// holder rather than be inferred. The CTA renders only once this is set, so
// no dead link ships in the meantime.
const KIMI_STORY_URL: string | null = null

// One product, described by both languages' pages and by the pricing details
// page, so all of them point at the same (English) @id.
const PRODUCT_ID = `${filesystemUrl('en')}#software`

const LINK_CLASS = 'text-brand-red-light underline underline-offset-4 hover:text-brand-red-primary'

type RichTags = Record<string, (children: string) => React.ReactNode>

/** Copy with inline markup: `<name>text</name>` in the JSON is rendered by `tags[name]`. */
function rich(text: string, tags: RichTags): React.ReactNode {
  return text.split(/(<\w+>[^<]*<\/\w+>)/).map((part, i) => {
    const match = part.match(/^<(\w+)>([^<]*)<\/\w+>$/)
    return match ? <Fragment key={i}>{tags[match[1]](match[2])}</Fragment> : part
  })
}

/** The inline tags the copy uses. An unknown tag in the JSON fails the build. */
function richTags(locale: FilesystemLocale): RichTags {
  const link = (href: string, className?: string) => {
    const RichLink = (children: string) => (
      <a href={navHref(locale, href)} className={className}>
        {children}
      </a>
    )
    return RichLink
  }
  const subtle =
    'text-carbon-200 underline underline-offset-4 transition-colors duration-150 hover:text-white'
  return {
    code: (children) => <code>{children}</code>,
    br: () => <br />,
    quickstart: link(DOCS_QUICKSTART, subtle),
    cloud: link('https://www.pingcap.com/tidb/cloud/', subtle),
    intro: link(DOCS_FS_INTRO, LINK_CLASS),
    mountWrites: link(DOCS_MOUNT_WRITES, LINK_CLASS),
    sharing: link(DOCS_SHARING, LINK_CLASS),
    regions: link(DOCS_REGIONS, LINK_CLASS),
    aiProviders: link(DOCS_AI_PROVIDERS, LINK_CLASS),
    layers: link(DOCS_LAYERS, LINK_CLASS),
    pricing: link('https://www.pingcap.com/tidb-cloud-filesystem-pricing-details/'),
  }
}

const workingSetFiles = [
  'app.tsx',
  'upload.pdf',
  'dataset.csv',
  'junit.xml',
  'build.log',
  'patch.diff',
]

// Salience ramps downward with agent-ness: the baseline stays neutral, the
// agent's own leavings get progressively redder — a second order cue on top
// of the staggered entrance.
const gitBands: {
  n: string
  name: string
  caption: keyof FilesystemCopy['different']['git']['bands']
  className: string
}[] = [
  {
    n: '01',
    name: 'clean tree',
    caption: 'clean',
    className: 'ti-band-a border-white/[0.14]',
  },
  {
    n: '02',
    name: 'dirty overlay',
    caption: 'dirty',
    className: 'ti-band-b border-brand-red-primary/50 bg-brand-red-primary/[0.05]',
  },
  {
    n: '03',
    name: 'object pack',
    caption: 'pack',
    className: 'ti-band-c border-brand-red-primary bg-brand-red-primary/[0.10]',
  },
]

const localOnlyFiles = ['node_modules', '.tsbuildinfo', 'dist', '.turbo', 'coverage']

/** Links for the "use" cell — for the categories TiDB itself ships. */
const FIT_ROW_LINKS: Partial<Record<keyof FilesystemCopy['fit']['rows'], string>> = {
  lake: 'https://www.pingcap.com/tidb-cloud-lake/',
}

/** Official Kimi wordmark (kimi.com), currentColor so it takes the page's text color. */
function KimiLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 32"
      fill="currentColor"
      role="img"
      aria-label="Kimi"
      className={className}
    >
      <path d="M35.768 31.329c0 .37.3.671.67.671h4.305c.371 0 .672-.3.672-.671V.67c0-.37-.3-.671-.672-.671H36.44c-.37 0-.671.3-.671.671zm54.584 0c0 .37.3.671.67.671h4.305c.371 0 .672-.3.672-.671V.67c0-.37-.3-.671-.672-.671h-4.304c-.37 0-.671.3-.671.671zM73.256 0a.67.67 0 0 0-.652.512l-6.366 26.1c-.106.428-.607.428-.71 0L59.159.512A.67.67 0 0 0 58.511 0H47.725c-.37 0-.668.3-.668.671V31.33c0 .37.3.671.67.671h4.781c.37 0 .671-.292.671-.662V5.554c0-.515.604-.622.726-.127l6.358 26.06a.67.67 0 0 0 .653.513h9.931c.31 0 .58-.212.653-.512L77.855 5.43c.122-.495.726-.388.726.127v25.772c0 .37.3.671.671.671h4.78c.371 0 .672-.3.672-.671V.67c0-.37-.3-.671-.671-.671zM15.279 14.837 28.264 1.133A.671.671 0 0 0 27.777 0h-6.043a.67.67 0 0 0-.477.199L6.374 15.223c-.231.234-.573.025-.573-.35V.672c0-.37-.3-.671-.671-.671H.67a.67.67 0 0 0-.67.67V31.33c0 .37.3.671.671.671H5.13c.37 0 .671-.3.671-.671v-6.114a.5.5 0 0 1 .13-.35l4.594-4.69a.293.293 0 0 1 .386-.045l12.286 9.305c1.796 1.245 4.083 2.06 6.178 2.401a.645.645 0 0 0 .743-.648v-5.537a.7.7 0 0 0-.562-.677c-1.215-.262-2.565-.758-3.59-1.468L15.332 15.58c-.22-.152-.248-.544-.052-.744" />
    </svg>
  )
}

function HeroCodePanel({ t, links }: { t: FilesystemCopy; links: RichTags }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
      <div className="flex items-stretch border-b border-white/10">
        <div className="grid justify-items-start gap-[5px] border-b-2 border-brand-red-primary bg-white/5 px-[18px] py-3.5 text-white">
          <span className="font-mono text-xs">bash · ti</span>
          <span className="font-mono text-[9px] tracking-[0.06em] text-brand-red-primary">
            {t.hero.panel.available}
          </span>
        </div>
        <div className="grid justify-items-start gap-[5px] border-b-2 border-transparent px-[18px] py-3.5 text-carbon-700">
          <span className="font-mono text-xs">TypeScript · Python</span>
          <span className="font-mono text-[9px] tracking-[0.06em]">{t.hero.panel.comingSoon}</span>
        </div>
      </div>
      <div className="px-6 py-[22px] font-mono text-[13px] leading-[1.7] text-carbon-200">
        {/* The mount block assumes a filesystem already exists and access is
            configured, so first-time readers get pointed at the quickstart. */}
        <p className="mb-4 font-mono text-xs leading-[1.6] text-carbon-400">
          {rich(t.hero.panel.hint, links)}
        </p>
        {/* tidb.link/fs-skill.md redirects to the skill the product team owns,
            skills/mount-tidb-cloud-fs/SKILL.md in pingcap/agent-rules. It used to
            point at a copy served from this repo's public/ directory; that copy is
            gone, so the source of truth now sits with the team that owns the CLI.
            Nothing to change here if the skill moves — repoint the shortlink. */}
        <div className="whitespace-pre-wrap [overflow-wrap:anywhere] text-carbon-700">
          {t.hero.panel.once}
        </div>
        <Command
          copyText={t.hero.copy}
          cmd={`curl -fsSL https://tidb.link/ti-cli-install | sh

curl -fsSL https://tidb.link/fs-skill.md >> AGENTS.md`}
        >
          <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="text-brand-red-light">curl</span>{' '}
            <span className="text-brand-blue-light">-fsSL</span> https://tidb.link/ti-cli-install{' '}
            <span className="text-carbon-600">|</span>{' '}
            <span className="text-brand-red-light">sh</span>
          </div>
          <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="text-brand-red-light">curl</span>{' '}
            <span className="text-brand-blue-light">-fsSL</span> https://tidb.link/fs-skill.md{' '}
            <span className="text-carbon-600">&gt;&gt;</span> AGENTS.md
          </div>
        </Command>
        <div className="h-[15px]" />
        <div className="whitespace-pre-wrap [overflow-wrap:anywhere] text-carbon-700">
          {t.hero.panel.perSandbox}
        </div>
        <Command
          copyText={t.hero.copy}
          cmd={`ti fs mount --mount-path ~/workspace

cat  ~/workspace/TASK.md

echo "done: auth fix" >> ~/workspace/HANDOFF.md`}
        >
          <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="text-brand-red-light">ti</span> fs mount{' '}
            <span className="text-brand-blue-light">--mount-path</span> ~/workspace
          </div>
          <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="text-brand-red-light">cat</span>
            {'  '}~/workspace/TASK.md
          </div>
          <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="text-brand-red-light">echo</span>{' '}
            <span className="text-brand-teal-light">&quot;done: auth fix&quot;</span>{' '}
            <span className="text-carbon-600">&gt;&gt;</span> ~/workspace/HANDOFF.md
          </div>
        </Command>
      </div>
    </div>
  )
}

export function FilesystemView({ locale }: { locale: FilesystemLocale }) {
  const t = filesystemCopy(locale)
  const links = richTags(locale)
  const url = filesystemUrl(locale)

  const faqItems = Object.entries(t.faq.items).map(([value, { q, a }]) => ({
    value,
    q,
    answer: rich(a, links),
  }))

  const fitRows = (Object.keys(t.fit.rows) as (keyof typeof t.fit.rows)[]).map((key) => {
    const link = FIT_ROW_LINKS[key]
    return { ...t.fit.rows[key], href: link && navHref(locale, link) }
  })

  const schema = buildPageSchema({
    path: filesystemPath(locale),
    title: t.meta.title,
    description: t.meta.description,
    aboutId: PRODUCT_ID,
    breadcrumbs: [
      { name: t.breadcrumbs.home, path: navHref(locale, '/') },
      { name: 'TiDB', path: navHref(locale, '/tidb/') },
      { name: 'TiDB Cloud Filesystem', path: filesystemPath(locale) },
    ],
    extraSchemas: [
      {
        ...softwareApplicationSchema({
          name: 'TiDB Cloud Filesystem',
          description: t.meta.description,
          url,
          // No published price during the public preview — see the cost question
          // in the FAQ. null omits the Offer node entirely rather than asserting
          // price "0", which would read as "free" in rich results and contradict
          // the copy.
          price: null,
        }),
        // Stable identifier for the product. The pricing details page describes
        // the same product, and without a shared @id the two pages assert two
        // different entities with one name.
        '@id': PRODUCT_ID,
      },
      faqSchema(
        // Derived from the rendered items so the schema cannot drift from the copy.
        faqItems.map((item) => ({ question: item.q, answer: reactNodeToPlainText(item.answer) }))
      ),
    ],
  })

  return (
    <>
      <JsonLd data={schema} />
      <Header language={{ current: locale }} />

      {/* The root layout fixes <html lang="en">, so the page content declares its
          own language. Korean wraps between words, not syllables (keep-all), and
          its body text is regular weight: Moderat has no Hangul, and the system
          fallback at the default light weight is too thin to read. */}
      <main
        lang={locale}
        className={cn(
          'bg-bg-primary pt-[62px] lg:pt-20',
          locale === 'ko' &&
            'break-keep [&_.accordion-panel_*]:font-normal [&_p:not(.font-bold,.font-medium)]:font-normal'
        )}
      >
        {/* 01 Hero */}
        <section className="relative isolate overflow-hidden bg-bg-primary pb-24 pt-[72px]">
          <HeroShade />
          <div className="relative z-10 contain grid grid-cols-1 items-start gap-14 lg:grid-cols-2">
            <div data-shade-dim>
              {/* Phase label sits on its own line above the H1 — it is page
                  metadata, not part of the heading. */}
              <div className="mb-4">
                <Badge variant="secondary">{t.hero.badge}</Badge>
              </div>
              <h1 className="mb-6 max-w-[640px] text-pretty text-h1-mb font-bold leading-tight tracking-[-0.025em] md:text-h1">
                {/* The product name sits inside the H1 so it carries heading
                    weight instead of being an unranked span above it, but stays
                    at eyebrow scale so the hero reads the same. */}
                <span className="mb-7 block font-mono text-[13px] font-normal leading-none tracking-normal text-carbon-400">
                  TiDB Cloud Filesystem
                </span>
                {t.hero.headline}
              </h1>
              <p className="mb-9 max-w-[580px] text-pretty text-body-2xl text-carbon-400">
                {t.hero.subheadline}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <PrimaryButton href={DOCS_QUICKSTART}>{t.hero.primaryCta}</PrimaryButton>
                <SecondaryButton href={navHref(locale, 'https://www.pingcap.com/contact-us/')}>
                  {t.hero.secondaryCta}
                </SecondaryButton>
              </div>
            </div>
            {/* Drop the panel so its top edge lines up with the headline rather
                than the top of the column. 82px is what sits above the headline
                on the left: the badge (25) + mb-4 (16) + the product-name line
                (13) + mb-7 (28). Only applies once the grid is two columns. */}
            <div data-shade-block className="lg:mt-[82px]">
              <HeroCodePanel t={t} links={links} />
              <a
                href={DOCS_CLI_OVERVIEW}
                className="mt-4 inline-flex items-center gap-2 font-mono text-[13px] text-carbon-400 transition-colors duration-150 hover:text-carbon-200"
              >
                {t.hero.cliLink}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* 02 What makes it different */}
        <section id="different" className="bg-gradient-dark-top py-20">
          <div className="contain">
            <p className="mb-8 font-mono text-[15px] text-carbon-400">{t.different.eyebrow}</p>
            <h2 className="mb-5 max-w-[880px] text-pretty text-h2-mb font-bold leading-tight tracking-[-0.02em] md:text-h2-sm">
              {t.different.title}
            </h2>
            <p className="mb-14 max-w-[660px] text-body-lg text-carbon-400">
              {rich(t.different.intro, links)}
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Git-aware workspace */}
              <SlideIn direction="up">
                <div className="flex h-full flex-col gap-5 rounded-xl border border-white/10 bg-white/[0.04] px-[26px] pb-[26px] pt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-brand-red-primary">
                    {t.different.git.label}
                  </p>
                  <h3 className="text-h3-lg font-bold">{t.different.git.title}</h3>
                  <p className="flex-1 text-body-md text-carbon-400 [&_code]:font-mono">
                    {rich(t.different.git.body, links)}
                  </p>
                  <div className="flex min-h-[320px] flex-col gap-2.5 border-t border-white/10 pt-[22px]">
                    <p className="mb-1 font-mono text-[11px] tracking-[0.05em] text-carbon-700">
                      {t.different.git.savedLabel}
                    </p>
                    {gitBands.map((band, index) => (
                      <div
                        key={band.name}
                        className={`rounded-md border px-3.5 py-3 ${band.className}`}
                      >
                        <p className="font-mono text-[11px] text-white">
                          <span className="mr-2 text-carbon-700">{band.n}</span>
                          {band.name}
                        </p>
                        <p
                          className={`mt-1 font-mono text-[11px] ${
                            index === 0 ? 'text-carbon-700' : 'text-carbon-400'
                          }`}
                        >
                          {t.different.git.bands[band.caption]}
                        </p>
                      </div>
                    ))}
                    <p className="mt-auto pt-2 font-mono text-xs leading-[1.6] text-carbon-700">
                      <code>ti fs-git clone-git-workspace</code> ·{' '}
                      <code>hydrate-git-workspace</code> · <code>add-git-worktree</code>
                    </p>
                  </div>
                </div>
              </SlideIn>

              {/* Rebuildable vs persistent */}
              <SlideIn direction="up" delay={70}>
                <div className="flex h-full flex-col gap-5 rounded-xl border border-white/10 bg-white/[0.04] px-[26px] pb-[26px] pt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-brand-red-primary">
                    {t.different.split.label}
                  </p>
                  <h3 className="text-h3-lg font-bold">{t.different.split.title}</h3>
                  <p className="flex-1 text-body-md text-carbon-400 [&_code]:font-mono">
                    {rich(t.different.split.body, links)}
                  </p>
                  <div className="flex min-h-[320px] flex-col gap-2.5 border-t border-white/10 pt-[22px]">
                    <p className="mb-1 font-mono text-[11px] tracking-[0.05em] text-carbon-700">
                      {t.different.split.splitLabel}
                    </p>
                    <div className="grid grid-cols-2 gap-[18px]">
                      <div className="grid content-start gap-2">
                        <p className="mb-0.5 font-mono text-[11px] tracking-[0.05em] text-brand-red-primary">
                          {t.different.split.persisted}
                        </p>
                        {t.different.split.persistedFiles.map((file, i) => (
                          <span
                            key={file}
                            className="ti-keep border-l-2 border-brand-red-primary pl-[9px] font-mono text-[11px] text-white"
                            style={{ animationDelay: `${i * 0.12}s` }}
                          >
                            {file}
                          </span>
                        ))}
                      </div>
                      <div className="grid content-start gap-2">
                        <p className="mb-0.5 font-mono text-[11px] tracking-[0.05em] text-carbon-700">
                          {t.different.split.localOnly}
                        </p>
                        {localOnlyFiles.map((file, i) => (
                          <span
                            key={file}
                            className="ti-drop border-l-2 border-carbon-800 pl-[9px] font-mono text-[11px] text-carbon-400"
                            style={{ animationDelay: `${i * 0.12}s` }}
                          >
                            {file}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-auto pt-2 font-mono text-xs leading-[1.6] text-carbon-700">
                      {t.different.split.note}
                    </p>
                  </div>
                </div>
              </SlideIn>

              {/* Any file, any format */}
              <SlideIn direction="up" delay={140}>
                <div className="flex h-full flex-col gap-5 rounded-xl border border-white/10 bg-white/[0.04] px-[26px] pb-[26px] pt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-brand-red-primary">
                    {t.different.files.label}
                  </p>
                  <h3 className="text-h3-lg font-bold">{t.different.files.title}</h3>
                  <p className="flex-1 text-body-md text-carbon-400">{t.different.files.body}</p>
                  <div className="flex min-h-[320px] flex-col gap-2.5 border-t border-white/10 pt-[22px]">
                    <p className="mb-1 font-mono text-[11px] tracking-[0.05em] text-carbon-700">
                      {t.different.files.setLabel}
                    </p>
                    <div className="rounded-md border border-brand-red-primary/40 bg-brand-red-primary/[0.04] px-3.5 py-3">
                      <div className="flex flex-wrap gap-2">
                        {workingSetFiles.map((file, index) => (
                          <span
                            key={file}
                            className={`ti-gather-${index + 1} rounded border border-white/[0.14] px-2 py-1 font-mono text-[11px] text-carbon-200`}
                          >
                            {file}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-auto pt-2 font-mono text-xs leading-[1.6] text-carbon-700">
                      {t.different.files.note}
                    </p>
                  </div>
                </div>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* 03 Proof */}
        <section id="proof" className="relative isolate overflow-hidden bg-bg-primary py-20">
          <PrismBackground />
          <div className="relative z-10 contain">
            <p className="mb-8 font-mono text-[15px] text-carbon-400">{t.proof.eyebrow}</p>
            <KimiLogo className="mb-6 h-7 w-auto text-white" />
            <h2 className="mb-12 max-w-[820px] text-pretty text-h2-mb font-bold leading-tight tracking-[-0.02em] text-carbon-400 md:text-h2-sm">
              {t.proof.title}
            </h2>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-2">
              <div>
                <p className="text-[64px] font-bold leading-[0.92] tracking-[-0.04em] text-white md:text-[96px]">
                  <CountUp value="100,000+" />
                </p>
                <p className="mt-[14px] font-mono text-[13px] text-carbon-400">
                  {t.proof.statLabel}
                </p>
              </div>
              <div>
                {/* .prism-done lands on the section when the prism reveal
                    completes (see PrismBackground) — the gray morphs to white. */}
                <p className="max-w-[560px] text-pretty text-body-lg text-carbon-400 transition-colors duration-700 ease-out [.prism-done_&]:text-white">
                  {t.proof.body}
                </p>
                {KIMI_STORY_URL && (
                  <div className="mt-5">
                    <SecondaryButton href={KIMI_STORY_URL}>{t.proof.storyCta}</SecondaryButton>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 04 How it works */}
        <section id="how" className="bg-gradient-dark-bottom py-20">
          <div className="contain">
            <p className="mb-8 font-mono text-[15px] text-carbon-400">{t.how.eyebrow}</p>
            <h2 className="mb-5 max-w-[880px] text-pretty text-h2-mb font-bold leading-tight tracking-[-0.02em] md:text-h2-sm">
              {t.how.title}
            </h2>
            <p className="mb-12 max-w-[680px] text-body-lg text-carbon-400">{t.how.intro}</p>

            <DataPlaneDiagram copy={t.how.diagram} />

            <h3 className="mb-3 text-h3-lg font-bold">{t.how.loopTitle}</h3>
            <p className="mb-8 max-w-[660px] text-body-md text-carbon-400">{t.how.loopIntro}</p>

            <LoopStrip
              copy={t.how.steps}
              stepLabel={t.how.stepLabel}
              showMechanisms={SHOW_MECHANISMS}
            />
          </div>
        </section>

        {/* 05 Where it fits */}
        <section id="fit" className="bg-bg-primary py-20">
          <div className="contain">
            <p className="mb-8 font-mono text-[15px] text-carbon-400">{t.fit.eyebrow}</p>
            <h2 className="mb-12 max-w-[820px] text-pretty text-h2-mb font-bold leading-tight tracking-[-0.02em] md:text-h2-sm">
              {t.fit.title}
            </h2>
            <div className="mb-9 border-l-2 border-brand-red-primary pl-[18px]">
              <p className="text-h3-sm font-bold">{t.fit.lead}</p>
            </div>
            <FitScenarios copy={t.fit} />
            <div className="mt-[72px] border-t border-border-primary pt-11">
              <p className="mx-auto mb-7 max-w-[660px] text-center text-body-md text-carbon-400">
                {rich(t.fit.storageIntro, links)}
              </p>
              <div className="mx-auto grid max-w-[1000px] grid-cols-[1.4fr_1fr]">
                <p className="border-b border-border-primary px-6 py-3 font-mono text-[10px] tracking-[0.05em] text-carbon-700">
                  {t.fit.needLabel}
                </p>
                <p className="border-b border-border-primary px-6 py-3 font-mono text-[10px] tracking-[0.05em] text-carbon-700">
                  {t.fit.useLabel}
                </p>
                {fitRows.map(({ need, use, href }, index) => {
                  const divider = index < fitRows.length - 1 ? 'border-b border-border-primary' : ''
                  return (
                    <div key={use} className="contents">
                      <p className={`px-6 py-4 text-[15px] font-light text-carbon-400 ${divider}`}>
                        {need}
                      </p>
                      <p className={`px-6 py-4 text-[15px] font-regular text-white ${divider}`}>
                        {href ? (
                          <a
                            href={href}
                            className="underline underline-offset-4 transition-colors duration-150 hover:text-carbon-200"
                          >
                            {use}
                          </a>
                        ) : (
                          use
                        )}
                      </p>
                    </div>
                  )
                })}
                <p className="border-y border-brand-red-primary bg-brand-red-primary/[0.09] px-6 py-[26px] text-[19px] font-regular leading-[1.35] text-pretty text-white">
                  {t.fit.answer}
                </p>
                <p className="border-y border-brand-red-primary bg-brand-red-primary/[0.09] px-6 py-[26px] font-mono text-[17px] leading-[1.35] text-brand-red-primary">
                  TiDB Cloud Filesystem
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06 Hands-on lab */}
        <section id="hands-on-lab" className="bg-bg-primary pb-20">
          <div className="contain">
            <div className="relative grid gap-7 overflow-hidden border-y border-white/10 py-8 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-8 top-1/2 hidden h-36 w-36 -translate-y-1/2 text-white/[0.06] lg:block"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M15.9994 2V4H14.9994V7.24291C14.9994 8.40051 15.2506 9.54432 15.7357 10.5954L20.017 19.8714C20.3641 20.6236 20.0358 21.5148 19.2836 21.8619C19.0865 21.9529 18.8721 22 18.655 22H5.34375C4.51532 22 3.84375 21.3284 3.84375 20.5C3.84375 20.2829 3.89085 20.0685 3.98181 19.8714L8.26306 10.5954C8.74816 9.54432 8.99939 8.40051 8.99939 7.24291V4H7.99939V2H15.9994ZM13.3873 10.0012H10.6115C10.5072 10.3644 10.3823 10.7221 10.2371 11.0724L10.079 11.4335L6.12439 20H17.8734L13.9198 11.4335C13.7054 10.9691 13.5276 10.4902 13.3873 10.0012ZM10.9994 7.24291C10.9994 7.49626 10.9898 7.7491 10.9706 8.00087H13.0282C13.0189 7.87982 13.0119 7.75852 13.0072 7.63704L12.9994 7.24291V4H10.9994V7.24291Z" />
              </svg>
              <div className="relative z-10">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-red-primary">
                  {t.lab.eyebrow}
                </p>
                <h2 className="mb-3 text-h3-lg font-bold">{t.lab.title}</h2>
                <p className="max-w-[560px] text-body-md text-carbon-400">{t.lab.body}</p>
              </div>
              <div className="relative z-10">
                <SecondaryButton href="https://labs.tidb.io/labs/demo_901">
                  {t.lab.cta}
                </SecondaryButton>
              </div>
            </div>
          </div>
        </section>

        {/* 07 FAQ */}
        <section id="faq" className="bg-gradient-dark-top py-20">
          <div className="contain">
            <p className="mb-8 font-mono text-[15px] text-carbon-400">{t.faq.eyebrow}</p>
            <h2 className="mb-12 max-w-[820px] text-pretty text-h2-mb font-bold leading-tight tracking-[-0.02em] md:text-h2-sm">
              {t.faq.title}
            </h2>
            <div className="mx-auto max-w-[860px]">
              <Accordion type="single" defaultValue="what-is-it" collapsible>
                {faqItems.map((item) => (
                  <AccordionItem key={item.value} value={item.value}>
                    <AccordionTrigger className="py-5 text-lg text-white hover:text-white">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="max-w-[760px] text-carbon-400 [&_code]:font-mono">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* 08 Closing CTA */}
        <section className="bg-brand-red-bg py-16 text-white">
          <div className="contain">
            <p className="mb-4 text-center font-mono text-[15px] text-white/70">
              {t.closing.eyebrow}
            </p>
            <CtaSection
              title={t.closing.title}
              subtitle={t.closing.subtitle}
              primaryCta={{
                text: t.closing.primaryCta,
                href: DOCS_SANDBOX_HANDOFF,
              }}
              secondaryCta={{
                text: t.closing.secondaryCta,
                href: 'https://github.com/likidu/tidbcloud-fs-e2b-example',
              }}
            />
          </div>
        </section>
      </main>

      <Footer language={locale} />
    </>
  )
}
