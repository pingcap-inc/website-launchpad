'use client'

import Image from 'next/image'
import { ChevronRight, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DEFAULT_LANGUAGE, SITE_LANGUAGES, type LanguageControl } from '@/lib/languages'
import { localizeNav, navText, type NavLocale } from '@/lib/site-nav-i18n'
import {
  type IconProps,
  CloudTIcon,
  StackTIcon,
  DollarTIcon,
  GearIcon,
  SlidersIcon,
  StarIcon,
  ChartDownTIcon,
  AiTIcon,
  WalletTIcon,
  BagT1Icon,
  DesktopTIcon,
  FileTIcon,
  BookTIcon,
  VideoIcon,
  CalendarTIcon,
  CommentsTIcon,
  CodeTIcon,
  BookmarkTIcon,
  EducationIcon,
  AppWindowIcon,
  AwardIcon,
  NewspaperIcon,
  BuildingsIcon,
  BriefcaseIcon,
  HandshakeIcon,
  AtIcon,
  CashIcon,
  MenuIcon,
  ArchiveIcon,
  BoltTIcon,
  SlidersTIcon,
} from './header-icons'
import { ArrowUpRightIcon, PrimaryButton } from './PrimaryButton'
import {
  useHeaderSite,
  useSiteLinkProps,
  type DropdownItem,
  type DropdownSection,
  type MenuCta,
  type NavDropdown,
  type ProductMenu,
} from './header-site'

/** The www.pingcap.com menus. Another site passes its own via `HeaderSite.dropdowns`. */
const WWW_DROPDOWNS: NavDropdown[] = [
  {
    label: 'AI',
    translateX: '-translate-x-[12%]',
    panelWidth: 'min-w-[420px]',
    sections: [
      {
        title: 'TiDB for Agentic AI',
        items: [
          {
            label: 'Database for Agentic AI',
            href: 'https://www.pingcap.com/ai/agentic-ai/',
            icon: 'https://static.pingcap.com/files/2026/04/14001529/Database-for-Agentic-Al.svg',
            description: 'Purpose-built for agent memory, state, and multi-hop reasoning',
          },
          {
            label: 'Persistent Context for AI Agents',
            href: 'https://www.pingcap.com/solutions/ai-agent-context/',
            icon: 'https://static.pingcap.com/files/2026/04/14001529/Quick-Start.svg',
            description: 'Persistent, queryable memory for AI agents with per-agent isolation',
          },
          {
            label: 'Build AI Applications',
            href: 'https://www.pingcap.com/developers/build-ai-apps/',
            icon: 'https://static.pingcap.com/files/2026/04/14001528/Build-AI-Applications.svg',
            description: 'SDKs, guides, and templates for shipping AI apps fast',
          },
          {
            label: 'Vector Search & RAG',
            href: 'https://www.pingcap.com/ai/vector-search/',
            icon: 'https://static.pingcap.com/files/2026/04/14001530/Vector-Search-RAG.svg',
            description: 'Native vector indexing and retrieval-augmented generation pipelines',
          },
          {
            label: 'AI Startup Program',
            href: 'https://www.pingcap.com/tidb-ai-startup-program/',
            icon: 'https://static.pingcap.com/files/2026/08/13000834/Al-Startup-Program.svg',
            description: 'Scale faster without letting infrastructure become the bottleneck',
            badges: 'PROGRAM',
          },
        ],
      },
    ],
  },
  {
    label: 'Product',
    translateX: '-translate-x-[24%]',
    product: {
      panels: [
        {
          wide: true,
          title: 'TiDB',
          subtitle: 'Distributed SQL database',
          description:
            'Power transactional and AI applications with an open-source distributed SQL database.',
          cta: { label: 'Product Overview', href: '/tidb/' },
          cardsLabel: 'Deployment Options',
          cards: [
            {
              label: 'TiDB Cloud',
              href: 'https://www.pingcap.com/tidb/cloud/',
              description: 'Fully managed service',
              icon: CloudTIcon,
            },
            {
              label: 'TiDB Self-Managed',
              href: 'https://www.pingcap.com/tidb/self-managed/',
              description: 'Deploy on your own infrastructure',
              icon: StackTIcon,
            },
          ],
        },
        {
          title: 'TiDB Cloud Lake',
          badge: 'Public Preview',
          subtitle: 'Managed analytics and search',
          description:
            'Analyze data with SQL, full-text search, and vector search in a managed warehouse.',
          cta: { label: 'Explore TiDB Cloud Lake', href: '/tidb-cloud-lake/' },
        },
      ],
      links: {
        title: 'Ecosystem',
        items: [
          { label: 'Integrations', href: 'https://www.pingcap.com/integrations/', icon: GearIcon },
          { label: 'TiKV', href: 'https://github.com/tikv/tikv', icon: SlidersIcon },
          { label: 'mem9', href: 'https://mem9.ai/', icon: CashIcon },
          {
            label: 'TiDB Cloud Filesystem',
            href: 'https://www.pingcap.com/tidb/tidb-cloud-filesystem/',
            icon: WalletTIcon,
          },
          { label: 'TiDB Cloud Zero', href: 'https://zero.tidbcloud.com/', icon: BoltTIcon },
        ],
      },
      banner: {
        icon: DollarTIcon,
        title: 'Pricing',
        description: 'Compare plans and pricing for TiDB and TiDB Cloud Lake',
        cta: { label: 'View Pricing', href: 'https://www.pingcap.com/pricing/' },
      },
    },
  },
  {
    label: 'Solutions',
    translateX: '-translate-x-[34%]',
    sections: [
      {
        title: 'By Use Case',
        items: [
          {
            label: 'Lower Infrastructure Costs',
            href: 'https://www.pingcap.com/solutions/lower-infrastructure-costs/',
            icon: ChartDownTIcon,
          },
          {
            label: 'Enable Operational Intelligence',
            href: 'https://www.pingcap.com/solutions/enable-operational-intelligence/',
            icon: StarIcon,
          },
          {
            label: 'Modernize MySQL Workloads',
            href: 'https://www.pingcap.com/solutions/modernize-mysql-workloads/',
            icon: CloudTIcon,
          },
          { label: 'Build GenAI Applications', href: 'https://www.pingcap.com/ai/', icon: AiTIcon },
          {
            label: 'Build Persistent Context for AI Agents',
            href: 'https://www.pingcap.com/solutions/ai-agent-context/',
            icon: AiTIcon,
          },
        ],
      },
      {
        title: 'By Industry',
        items: [
          { label: 'AI', href: 'https://www.pingcap.com/ai/', icon: AiTIcon },
          {
            label: 'Fintech',
            href: 'https://www.pingcap.com/solutions/fintech/',
            icon: WalletTIcon,
          },
          {
            label: 'eCommerce',
            href: 'https://www.pingcap.com/solutions/e-commerce/',
            icon: BagT1Icon,
          },
          { label: 'SaaS', href: 'https://www.pingcap.com/solutions/saas/', icon: DesktopTIcon },
          {
            label: 'Logistics & Supply Chain',
            href: 'https://www.pingcap.com/solutions/logistics-supply-chain/',
            icon: ArchiveIcon,
          },
          { label: 'Web3', href: 'https://www.pingcap.com/solutions/web3/', icon: SlidersTIcon },
        ],
      },
      {
        title: 'Customer Stories',
        titleHref: 'https://www.pingcap.com/customers/',
        description: 'Trusted and verified by innovation leaders around the world.',
        items: [],
      },
    ],
  },
  {
    label: 'Resources',
    sections: [
      {
        title: 'Learn',
        items: [
          { label: 'Blog', href: 'https://www.pingcap.com/blog/', icon: FileTIcon },
          {
            label: 'eBooks & Whitepapers',
            href: 'https://www.pingcap.com/ebook-whitepaper/',
            icon: BookTIcon,
          },
          {
            label: 'Webinars and Videos',
            href: 'https://www.pingcap.com/webinars-videos/',
            icon: VideoIcon,
          },
          {
            label: 'Compare Databases',
            href: 'https://www.pingcap.com/compare/',
            icon: MenuIcon,
          },
          { label: 'Playbooks', href: 'https://www.pingcap.com/playbook/', icon: StackTIcon },
        ],
      },
      {
        title: 'Engage',
        items: [
          { label: 'Events', href: 'https://www.pingcap.com/event/', icon: CalendarTIcon },
          {
            label: 'Discord Community',
            href: 'https://discord.com/invite/vYU9h56kAX',
            icon: CommentsTIcon,
          },
          { label: 'Developer Hub', href: 'https://www.pingcap.com/developers/', icon: CodeTIcon },
          {
            label: 'TiDB SCaiLE',
            href: 'https://www.pingcap.com/tidb-scaile-summit/',
            icon: BookmarkTIcon,
          },
        ],
      },
      {
        title: 'PingCAP University',
        items: [
          { label: 'Courses', href: 'https://www.pingcap.com/education/', icon: EducationIcon },
          { label: 'Hands-on Labs', href: 'https://labs.tidb.io/', icon: AppWindowIcon },
          {
            label: 'Certifications',
            href: 'https://www.pingcap.com/education/certification/',
            icon: AwardIcon,
          },
        ],
      },
    ],
  },
  {
    label: 'Company',
    sections: [
      {
        title: 'About',
        items: [
          {
            label: 'Press Releases & News',
            href: 'https://www.pingcap.com/press-releases-news/',
            icon: NewspaperIcon,
          },
          { label: 'About Us', href: 'https://www.pingcap.com/about-us/', icon: BuildingsIcon },
          { label: 'Careers', href: 'https://www.pingcap.com/careers/', icon: BriefcaseIcon },
          { label: 'Partners', href: 'https://www.pingcap.com/partners/', icon: HandshakeIcon },
          { label: 'Contact Us', href: 'https://www.pingcap.com/contact-us/', icon: AtIcon },
        ],
      },
      {
        title: 'Trust Hub',
        titleHref: 'https://www.pingcap.com/trust-hub/',
        description: 'Explore how TiDB ensures the confidentiality and availability of your data.',
        items: [],
      },
    ],
  },
]

/** A section that is only a linked title and a description (e.g. Trust Hub). */
function isFeatureSection(section: DropdownSection): boolean {
  return !!section.titleHref && section.items.length === 0
}

/**
 * Desktop columns: each section gets its own column, except that consecutive
 * feature sections stack in one column (pingcap.co.jp's 会社概要 menu puts
 * 規約類 and Trust Hub one above the other).
 */
function groupColumns(sections: DropdownSection[]): DropdownSection[][] {
  const columns: DropdownSection[][] = []
  for (const section of sections) {
    const last = columns[columns.length - 1]
    if (last && isFeatureSection(section) && isFeatureSection(last[last.length - 1])) {
      last.push(section)
    } else {
      columns.push([section])
    }
  }
  return columns
}

function useDropdown(label: string): NavDropdown | undefined {
  const site = useHeaderSite()
  return (site.dropdowns ?? WWW_DROPDOWNS).find((item) => item.label === label)
}

function MegaMenu({ item }: { item: NavDropdown }) {
  const { dropdownClassName, columnsClassName } = useHeaderSite()
  const lp = useSiteLinkProps()
  const sections = item.sections ?? []
  const sectionCount = sections.length
  const hasFeatured = !!item.featured
  const translateX = item.translateX ?? '-translate-x-1/2'

  const panelMinWidth =
    item.panelWidth ??
    (hasFeatured
      ? 'min-w-[828px]'
      : sectionCount === 1
        ? 'min-w-[260px]'
        : sectionCount === 2
          ? 'min-w-[500px]'
          : 'min-w-[660px]')

  return (
    <div className={cn('absolute top-full left-1/2 pt-3 block z-50', translateX)}>
      <div
        className={cn(
          'bg-bg-primary border border-carbon-800 shadow-card p-5 overflow-hidden',
          panelMinWidth,
          dropdownClassName,
          columnsClassName
        )}
      >
        <div className={hasFeatured ? 'grid grid-cols-[408px_1fr]' : ''}>
          {item.featured && (
            <div className="flex flex-col pr-12 mr-12 border-r border-carbon-800">
              <Image
                src="https://static.pingcap.com/files/2026/02/12215103/logo-TiDB.svg"
                alt="TiDB"
                width={60}
                height={25}
                className="block"
              />
              <p className="text-[15px] text-carbon-400 my-4 leading-relaxed font-light">
                {item.featured.description}
              </p>
              <a
                href={item.featured.cta.href}
                className="group/cta inline-flex items-center gap-2 text-body-md text-text-inverse font-medium"
                {...lp(item.featured.cta.href)}
              >
                {item.featured.cta.label}
                <span aria-hidden="true" className="inline-flex items-center">
                  <span className="block h-px bg-current w-3 transition-[width] duration-200 group-hover/cta:w-5" />
                  <span className="inline-block w-2 h-2 border-r border-t border-current rotate-45 -ml-2" />
                </span>
              </a>
            </div>
          )}

          <div className="flex space-x-12">
            {groupColumns(sections).map((column, i) => (
              <div
                key={column[0].title ?? i}
                className={cn(
                  'space-y-8',
                  i !== 0 && 'pl-12 border-l border-carbon-800',
                  column[0].titleHref && 'header-link-column min-w-[388px]'
                )}
              >
                {column.map((section, j) => (
                  <div key={section.title ?? j} className="space-y-4">
                    {section.title &&
                      (section.titleHref ? (
                        <a
                          href={section.titleHref}
                          className="group/col inline-flex items-center gap-2 text-base text-text-inverse font-medium"
                          {...lp(section.titleHref)}
                        >
                          {section.title}
                          <span aria-hidden="true" className="inline-flex items-center">
                            <span className="block h-px bg-current w-3 transition-[width] duration-200 group-hover/col:w-5" />
                            <span className="inline-block w-2 h-2 border-r border-t border-current rotate-45 -ml-2" />
                          </span>
                        </a>
                      ) : (
                        <p className="text-base text-text-inverse font-medium whitespace-nowrap">
                          {section.title}
                        </p>
                      ))}
                    {section.description && section.items.length === 0 && (
                      <p className="text-base text-carbon-400 leading-relaxed font-light">
                        {section.description}
                      </p>
                    )}
                    {section.items.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="flex items-center gap-3 text-carbon-400 hover:text-carbon-800 group/item font-medium"
                        {...lp(sub.href)}
                      >
                        {sub.icon && <sub.icon size={18} className="shrink-0" />}
                        <span>
                          <span className="block text-body-md whitespace-nowrap">{sub.label}</span>
                          {sub.description && (
                            <span className="block text-[11px] text-text-inverse/40 mt-0.5 leading-snug whitespace-normal">
                              {sub.description}
                            </span>
                          )}
                        </span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: NavDropdown
  isOpen: boolean
  onToggle: () => void
}) {
  const lp = useSiteLinkProps()
  const sections = item.sections ?? []
  const mobileSections = [
    ...sections.filter((section) => !section.mobileLast),
    ...sections.filter((section) => section.mobileLast),
  ]
  return (
    <li className="py-1">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex items-center justify-between w-full py-3 text-lg font-medium text-text-inverse"
      >
        <span>{item.label}</span>
        <ChevronRight
          size={16}
          className={cn('text-carbon-400 transition-transform duration-200', isOpen && 'rotate-90')}
        />
      </button>

      <div
        className={cn(
          'overflow-hidden transition-[max-height] duration-300 ease-in-out',
          isOpen ? (item.product ? 'max-h-[2400px]' : 'max-h-[800px]') : 'max-h-0'
        )}
      >
        {item.product ? (
          <ProductPanels product={item.product} />
        ) : (
          <div className="divide-y divide-carbon-800">
            {item.featured && (
              <div className="pb-4 space-y-3">
                <Image
                  src="https://static.pingcap.com/files/2026/02/12215103/logo-TiDB.svg"
                  alt="TiDB"
                  width={60}
                  height={25}
                  className="block"
                />
                <p className="text-base text-carbon-400 leading-relaxed">
                  {item.featured.description}
                </p>
                <a
                  href={item.featured.cta.href}
                  className="inline-flex items-center gap-1 text-base font-medium text-text-inverse"
                  {...lp(item.featured.cta.href)}
                >
                  {item.featured.cta.label} →
                </a>
              </div>
            )}

            {mobileSections.map((section, i) => (
              <div key={section.title ?? i} className="py-4 space-y-3">
                {section.title &&
                  (section.titleHref ? (
                    <a
                      href={section.titleHref}
                      className="block text-base font-medium text-text-inverse"
                      {...lp(section.titleHref)}
                    >
                      {section.title} →
                    </a>
                  ) : (
                    <p className="text-base font-medium text-text-inverse">{section.title}</p>
                  ))}
                {section.description && section.items.length === 0 && (
                  <p className="text-base text-carbon-400 leading-relaxed font-light">
                    {section.description}
                  </p>
                )}
                {section.items.length > 0 && (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                    {section.items.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="flex items-center gap-2 text-base text-carbon-400 font-medium"
                        {...lp(sub.href)}
                      >
                        {sub.icon && typeof sub.icon !== 'string' && (
                          <sub.icon size={14} className="shrink-0" />
                        )}
                        {sub.label}
                        {sub.badges && (
                          <span className="ml-auto rounded-xs bg-brand-red-primary px-2 py-0 text-xs font-bold uppercase tracking-wider text-text-inverse">
                            {sub.badges}
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

// The "AI" menu uses a dedicated single-column layout (large icon + title +
// description per row), distinct from the generic columns MegaMenu.
function AiMegaMenu({ item }: { item: NavDropdown }) {
  const lp = useSiteLinkProps()
  const translateX = '-translate-x-1/2'
  const section = item.sections?.[0]
  if (!section) return null

  return (
    <div className={cn('absolute top-full left-1/2 pt-6 block z-50', translateX)}>
      <div className="w-[440px] overflow-hidden border border-carbon-800 bg-bg-primary px-6 pb-3 pt-6 shadow-card">
        {section.title && (
          <p className="text-label font-bold uppercase tracking-wider text-white/30">
            {section.title}
          </p>
        )}
        <div className="mt-2 flex flex-col divide-y divide-[#53555e4d]">
          {section.items.map((sub) => (
            <a
              key={sub.label}
              href={sub.href}
              className="group/item flex items-start gap-3 py-3"
              {...lp(sub.href)}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center">
                {typeof sub.icon === 'string' && (
                  <Image src={sub.icon} alt="" width={36} height={36} />
                )}
              </span>
              <span className="flex flex-col">
                <span className="flex items-center gap-2">
                  <span className="text-body-md font-medium text-text-inverse">{sub.label}</span>
                  {sub.badges && (
                    <span className="rounded-sm bg-brand-red-primary px-1.5 py-0 text-xs font-bold uppercase tracking-wider text-text-inverse">
                      {sub.badges}
                    </span>
                  )}
                </span>
                {sub.description && (
                  <span className="mt-0.5 text-sm leading-snug text-text-secondary font-light">
                    {sub.description}
                  </span>
                )}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

// Shared CTA treatments for the Product menu: a bordered button (panel + banner)
// and the inline text link used inside the narrow panels.
function ProductCtaButton({ cta, className }: { cta: MenuCta; className?: string }) {
  const lp = useSiteLinkProps()
  return (
    <a
      href={cta.href}
      className={cn(
        // Metrics match PrimaryButton: h-10, px-4, gap-4, text-base.
        'group/cta inline-flex h-10 w-full shrink-0 items-center justify-center gap-4 border border-white/40 px-4',
        'sm:w-auto sm:justify-start',
        'text-base font-medium leading-none text-text-inverse',
        'transition-colors duration-200 hover:border-white hover:bg-white/[0.16]',
        className
      )}
      {...lp(cta.href)}
    >
      {cta.label}
      <ArrowUpRightIcon className="shrink-0" />
    </a>
  )
}

function ProductCtaLink({ cta }: { cta: MenuCta }) {
  const lp = useSiteLinkProps()
  return (
    <a
      href={cta.href}
      className="group/cta mt-auto inline-flex items-center gap-2 text-body-md font-medium text-text-inverse"
      {...lp(cta.href)}
    >
      {cta.label}
      <span aria-hidden="true" className="inline-flex items-center">
        <span className="block h-px w-3 bg-current transition-[width] duration-200 group-hover/cta:w-5" />
        <span className="-ml-2 inline-block h-2 w-2 rotate-45 border-r border-t border-current" />
      </span>
    </a>
  )
}

function ProductPanelCard({ card }: { card: DropdownItem }) {
  const lp = useSiteLinkProps()
  return (
    <a
      href={card.href}
      className="flex flex-col gap-1.5 border border-carbon-800/70 p-4 transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.16]"
      {...lp(card.href)}
    >
      <span className="flex items-center gap-2.5 text-body-md font-medium leading-snug text-text-inverse">
        {card.icon && typeof card.icon !== 'string' && <card.icon size={18} className="shrink-0" />}
        {card.label}
      </span>
      {card.description && (
        <span className="text-[13px] font-light leading-normal text-text-secondary">
          {card.description}
        </span>
      )}
    </a>
  )
}

/**
 * The Product menu's panel layout, shared by the desktop dropdown and the
 * mobile accordion (the main site renders it in both).
 *
 * Breakpoints follow the main site's: phone (<640) stacks everything and puts
 * the Ecosystem column last, tablet (640-1023) is a two-column grid, desktop
 * (1024+) is the four-column row, and 1280+ restores the full spacing.
 */
function ProductPanels({ product }: { product: ProductMenu }) {
  const lp = useSiteLinkProps()
  return (
    <div className="flex flex-col gap-4 px-0 pb-6 pt-0 lg:p-5">
      <div className="contents sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {product.panels.map((panel) => (
          <div
            key={panel.title}
            className={cn(
              'relative flex min-w-0 flex-col border border-carbon-800/70 p-4 sm:p-5 xl:p-6',
              panel.wide && 'sm:col-span-2 bg-white/[0.08]'
            )}
          >
            {panel.wide && (
              <span
                aria-hidden="true"
                className="absolute -left-px -right-px -top-px h-0.5 bg-brand-red-primary"
              />
            )}
            <div className="flex flex-row flex-wrap items-center gap-x-3 gap-y-2 lg:flex-col lg:items-start lg:gap-2">
              <span
                className={cn(
                  'product-panel-title font-medium leading-tight text-text-inverse',
                  panel.wide ? 'text-[32px] xl:text-[40px]' : 'text-[24px]'
                )}
              >
                {panel.title}
              </span>
              {panel.badge && (
                <span className="inline-flex items-center rounded-pill border border-white/40 px-2.5 py-0.5 text-xs font-medium text-text-inverse">
                  {panel.badge}
                </span>
              )}
              <span className="basis-full text-lg font-medium leading-snug text-text-inverse lg:basis-auto">
                {panel.subtitle}
              </span>
            </div>

            <div
              className={cn(
                'mt-4 flex gap-4',
                panel.wide
                  ? 'flex-col items-start xl:flex-row xl:items-center xl:justify-between xl:gap-8'
                  : 'flex-1 flex-col items-start justify-between'
              )}
            >
              <p className="text-sm font-light leading-relaxed text-text-secondary">
                {panel.description}
              </p>
              {panel.wide ? (
                <ProductCtaButton cta={panel.cta} />
              ) : (
                <ProductCtaLink cta={panel.cta} />
              )}
            </div>

            {panel.cards && panel.cards.length > 0 && (
              <div className="mt-6 border-t border-carbon-800/70 pt-6">
                {panel.cardsLabel && (
                  <span className="mb-3 block text-sm text-text-secondary">{panel.cardsLabel}</span>
                )}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {panel.cards.map((card) => (
                    <ProductPanelCard key={card.label} card={card} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="order-1 flex min-w-0 flex-col gap-4 border-l-0 pl-0 sm:order-none sm:border-l sm:border-carbon-800/70 sm:pl-5">
          {product.links.title && (
            <span className="text-body-md text-text-inverse">{product.links.title}</span>
          )}
          {product.links.items.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center text-body-md font-light leading-snug text-text-secondary transition-colors duration-200 hover:text-text-inverse"
              {...lp(link.href)}
            >
              {link.icon && typeof link.icon !== 'string' && (
                <link.icon size={18} className="mr-3 shrink-0" />
              )}
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[auto_1fr] items-center gap-y-4 border border-carbon-800/70 bg-white/[0.08] p-4 sm:grid-cols-[auto_1fr_auto] sm:gap-y-1 sm:px-5 sm:py-4 lg:grid-cols-[auto_auto_auto] lg:justify-start xl:px-6 xl:py-5">
        <span className="col-start-1 row-start-1 mr-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-carbon-800/70 text-text-inverse sm:row-span-2 sm:mr-5">
          <product.banner.icon size={20} />
        </span>
        <span className="col-start-2 row-start-1 text-[22px] font-medium leading-tight text-text-inverse">
          {product.banner.title}
        </span>
        <span className="col-span-full row-start-2 text-sm font-light leading-normal text-text-secondary sm:col-span-1 sm:col-start-2">
          {product.banner.description}
        </span>
        <ProductCtaButton
          cta={product.banner.cta}
          className="col-span-full row-start-3 sm:col-span-1 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:ml-6 xl:ml-10"
        />
      </div>
    </div>
  )
}

/**
 * Desktop Product dropdown. It spans the full container width, so it is
 * positioned against the <header> rather than its nav item — `top-full` keeps
 * it below the nav whether or not the hello bar is still on screen.
 *
 * `-mt-5` pulls it back up to the nav item's bottom edge (the 40px item sits
 * centred in the 80px bar, 20px above the header's bottom), and `pt-3` then
 * leaves the same 12px gap — and hover bridge — as the other dropdowns.
 */
function ProductMegaMenu({ item }: { item: NavDropdown }) {
  const { dropdownClassName } = useHeaderSite()
  if (!item.product) return null

  return (
    <div className="absolute left-1/2 top-full z-50 -mt-5 -translate-x-1/2 pt-3">
      <div
        className={cn(
          'w-[var(--container-max-width)] max-w-[calc(100vw-var(--container-margin)*2)] border border-carbon-800 bg-bg-primary shadow-card',
          dropdownClassName
        )}
      >
        <ProductPanels product={item.product} />
      </div>
    </div>
  )
}

export function HeaderMegaMenu({ label, locale = 'en' }: { label: string; locale?: NavLocale }) {
  // Looked up by the untranslated label; only what is shown is translated.
  const dropdown = useDropdown(label)
  if (!dropdown) return null
  const item = localizeNav(locale, dropdown)
  if (label === 'AI') return <AiMegaMenu item={item} />
  if (item.product) return <ProductMegaMenu item={item} />
  return <MegaMenu item={item} />
}

export function HeaderMobileMenu({
  isOpen,
  openAccordion,
  onToggleAccordion,
  language,
}: {
  isOpen: boolean
  openAccordion: string | null
  onToggleAccordion: (label: string) => void
  language?: LanguageControl
}) {
  const site = useHeaderSite()
  const lp = useSiteLinkProps()
  const currentLanguage = language?.current ?? DEFAULT_LANGUAGE
  const locale: NavLocale = currentLanguage === 'ko' ? 'ko' : 'en'
  const navItems = localizeNav(locale, site.navItems)
  const dropdowns = localizeNav(locale, site.dropdowns ?? WWW_DROPDOWNS)

  return (
    <div
      className={cn(
        'lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out',
        isOpen ? 'max-h-screen' : 'max-h-0'
      )}
    >
      <div className="bg-bg-primary h-[calc(100vh-62px)] overflow-y-auto">
        <div className="max-w-container mx-auto px-4 md:px-8">
          <ul className={cn('py-2 divide-y divide-carbon-800', site.mobileClassName)}>
            {navItems.map((nav) => {
              const item =
                nav.kind === 'dropdown' ? dropdowns.find((d) => d.label === nav.label) : undefined
              return item ? (
                <MobileAccordionItem
                  key={item.label}
                  item={item}
                  isOpen={openAccordion === item.label}
                  onToggle={() => onToggleAccordion(item.label)}
                />
              ) : nav.kind === 'link' ? (
                <li key={nav.label} className="py-1">
                  <a
                    href={nav.href}
                    {...(nav.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : lp(nav.href))}
                    className="flex items-center py-3 text-base font-medium text-text-inverse"
                  >
                    {nav.label}
                  </a>
                </li>
              ) : null
            })}
            {site.showMobileSignIn && (
              <li className="py-1">
                <a
                  href={site.signIn.href}
                  className="flex items-center py-3 text-base font-medium text-text-inverse"
                  {...lp(site.signIn.href)}
                >
                  {navText(locale, site.signIn.label)}
                </a>
              </li>
            )}
          </ul>
          {site.showLanguageSwitcher && (
            <>
              {/* Same languages as the desktop selector. The links wrap beside the
            globe rather than under it, and are padded to a comfortable tap
            height. */}
              <nav
                aria-label={navText(locale, 'Language')}
                className="flex items-start gap-3 border-t border-carbon-800 pt-3 pb-4"
              >
                {/* Lined up with the first row of languages, not the whole block. */}
                <Globe
                  size={20}
                  strokeWidth={1.25}
                  className="mt-[10px] shrink-0 text-text-inverse"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap gap-x-5">
                  {SITE_LANGUAGES.map((item) => {
                    const isCurrent = item.code === currentLanguage
                    return (
                      <a
                        key={item.code}
                        href={item.href}
                        lang={item.code}
                        hrefLang={item.code}
                        aria-current={isCurrent ? 'true' : undefined}
                        {...lp(item.href)}
                        onClick={(event) => {
                          if (language?.onSelect?.(item.code)) event.preventDefault()
                        }}
                        className={cn(
                          'py-2 text-base transition-colors duration-150',
                          isCurrent
                            ? 'font-semibold text-text-inverse'
                            : 'font-normal text-carbon-400'
                        )}
                      >
                        {item.label}
                      </a>
                    )
                  })}
                </div>
              </nav>
            </>
          )}
          <div className="py-4 flex justify-center">
            <PrimaryButton
              href={site.startFree.href}
              className="w-full max-w-[230px] justify-center"
            >
              {navText(locale, site.startFree.label)}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  )
}
