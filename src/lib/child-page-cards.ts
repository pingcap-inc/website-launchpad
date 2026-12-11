/**
 * Build-time resolution of auto-listed hub cards.
 *
 * A featureGrid section with `autoItemsFrom: '/playbook/'` lists every child
 * page under src/app/playbook/ as a card, so publishing a new playbook adds it
 * to the hub without editing the hub. Each child describes its own card in its
 * page.dsl.json `meta.card` (see PageCard in dsl-schema.ts).
 *
 * featureCard sections can list children too (with the card's `icon`). A hub
 * can split its children across several sections (/compare/ has
 * "head-to-head" and "guide"): each section sets `autoItemsGroup`, and a child
 * goes to the section matching its `meta.card.group`. A child whose group
 * matches none of them lands in the first section listing that path, so a
 * newly published page always shows up somewhere.
 *
 * Server-only: reads the filesystem and git. Generated page.tsx files call
 * `resolveAutoItems(dsl)` before rendering; the admin preview never does, so
 * it shows only the hand-written items.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import type {
  FeatureCardItem,
  FeatureCardProps,
  FeatureGridItem,
  FeatureGridProps,
  HeroProps,
  IconName,
  PageDSL,
} from './dsl-schema'
import { ALL_ICON_NAMES } from './dsl-schema'

const APP_DIR = path.join(process.cwd(), 'src/app')
const SAFE_ROUTE = /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/

/** CTA label when the section sets no `autoItemsCtaText`. */
const DEFAULT_CTA_TEXT = 'Read more'

/** featureCard cards always show an icon; this one when the page picked none. */
const DEFAULT_CARD_ICON: IconName = 'Lightbulb'
const ICON_NAMES = new Set<string>(ALL_ICON_NAMES)

/** Section types that can list child pages automatically. */
const AUTO_TYPES = new Set(['featureGrid', 'featureCard'])
type AutoProps = FeatureGridProps | FeatureCardProps

interface ChildCard {
  item: FeatureGridItem
  group?: string
  icon?: IconName
  href: string
  published?: string
  slug: string
}

const cache = new Map<string, ChildCard[]>()

/** Pages published this recently get a "New" tag (as of the build). */
const NEW_FOR_DAYS = 30

const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

/** Publish date for the card's meta line, e.g. "Nov 24, 2026". */
function cardLabel(published: string | undefined): string | undefined {
  const time = Date.parse(published ?? '')
  return Number.isNaN(time) ? undefined : DATE_FORMAT.format(time)
}

function isNew(published: string | undefined): boolean {
  const time = Date.parse(published ?? '')
  return !Number.isNaN(time) && Date.now() - time < NEW_FOR_DAYS * 24 * 60 * 60 * 1000
}

/** Strip the production origin so absolute and relative links compare equal. */
function normalizeHref(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?pingcap\.com/, '')
}

/**
 * When the page was first published: the commit that added its page.tsx, or
 * the admin's createdAt stamp when git can't tell (no git, or the commit is
 * cut off by a shallow clone — the boundary commit would claim to add it).
 */
function publishedAt(relPageFile: string, createdAt?: string): string | undefined {
  try {
    const out = execFileSync(
      'git',
      ['log', '--diff-filter=A', '--format=%H %cI', '--', relPageFile],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    )
      .trim()
      .split('\n')
      .filter(Boolean)
    const [sha, date] = (out[out.length - 1] ?? '').split(' ')
    const shallowFile = execFileSync('git', ['rev-parse', '--git-path', 'shallow'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    const isBoundary =
      existsSync(shallowFile) && readFileSync(shallowFile, 'utf8').split('\n').includes(sha)
    if (sha && date && !isBoundary) return date
  } catch {
    // fall through
  }
  return createdAt
}

function readChildCards(route: string): ChildCard[] {
  const cached = cache.get(route)
  if (cached) return cached

  const dir = path.join(APP_DIR, route)
  if (!SAFE_ROUTE.test(route) || !existsSync(dir)) return []

  const cards: ChildCard[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_') || entry.name.startsWith('(')) continue
    const dslFile = path.join(dir, entry.name, 'page.dsl.json')
    if (!existsSync(dslFile) || !existsSync(path.join(dir, entry.name, 'page.tsx'))) continue

    let child: PageDSL
    try {
      child = JSON.parse(readFileSync(dslFile, 'utf8')) as PageDSL
    } catch {
      continue
    }
    const meta = child.meta ?? ({} as PageDSL['meta'])
    const card = meta.card ?? {}
    if (meta.unlisted || meta.noindex) continue

    const hero = child.sections?.find((s) => s.type === 'hero')
    const title =
      card.title?.trim() ||
      meta.breadcrumbName?.trim() ||
      (hero?.props as HeroProps | undefined)?.headline?.trim() ||
      child.pageName?.trim() ||
      entry.name
    const href = meta.canonical || `${route}${entry.name}/`
    const published = publishedAt(
      path.relative(process.cwd(), path.join(dir, entry.name, 'page.tsx')),
      meta.createdAt
    )

    cards.push({
      slug: entry.name,
      href,
      group: card.group?.trim() || undefined,
      // Only a known icon name; anything else falls back to the default.
      icon: card.icon && ICON_NAMES.has(card.icon) ? card.icon : undefined,
      published,
      item: {
        title,
        description: card.summary?.trim() || meta.description || '',
        label: cardLabel(published),
        ...(isNew(published) ? { badge: 'New' } : {}),
      },
    })
  }

  // Newest first; undated pages last, then alphabetical so the order is stable.
  cards.sort((a, b) => {
    if (a.published && b.published && a.published !== b.published) {
      return b.published.localeCompare(a.published)
    }
    if (!a.published !== !b.published) return a.published ? -1 : 1
    return a.slug.localeCompare(b.slug)
  })

  cache.set(route, cards)
  return cards
}

/** A child card in the item shape of the section it is listed in. */
function toItem(type: string, props: AutoProps, c: ChildCard): FeatureGridItem | FeatureCardItem {
  if (type === 'featureCard') {
    // The featureCard is itself the link and has no button or badge.
    return {
      icon: c.icon || DEFAULT_CARD_ICON,
      title: c.item.title,
      label: c.item.label,
      description: c.item.description,
      href: c.href,
    }
  }
  const ctaText = (props as FeatureGridProps).autoItemsCtaText || DEFAULT_CTA_TEXT
  return { ...c.item, cta: { text: ctaText, href: c.href } }
}

/** Every link a hand-written item makes, so a pinned card is never repeated. */
function pinnedHrefs(type: string, props: AutoProps): (string | undefined)[] {
  if (type === 'featureCard') return (props as FeatureCardProps).items?.map((i) => i.href) ?? []
  return (props as FeatureGridProps).items?.map((i) => i.cta?.href) ?? []
}

/**
 * Expand every featureGrid / featureCard `autoItemsFrom` into cards:
 * hand-written `items` first (pinned), then each child page in the section's
 * group that no hand-written item on the page already links to.
 */
export function resolveAutoItems(dsl: PageDSL): PageDSL {
  const listing = dsl.sections.filter((s) => AUTO_TYPES.has(s.type))
  const autoProps = listing.map((s) => s.props as AutoProps).filter((p) => p.autoItemsFrom)

  const linked = new Set(
    listing.flatMap((s) =>
      pinnedHrefs(s.type, s.props as AutoProps).map((h) => h && normalizeHref(h))
    )
  )

  return {
    ...dsl,
    sections: dsl.sections.map((section) => {
      if (!AUTO_TYPES.has(section.type)) return section
      const props = section.props as AutoProps
      const route = props.autoItemsFrom
      if (!route) return section

      const sameRoute = autoProps.filter((p) => p.autoItemsFrom === route)
      const knownGroups = new Set(sameRoute.map((p) => p.autoItemsGroup).filter(Boolean))
      const isFirst = sameRoute[0] === props

      const auto = readChildCards(route)
        .filter((c) => !linked.has(normalizeHref(c.href)))
        .filter(
          (c) =>
            !props.autoItemsGroup ||
            c.group === props.autoItemsGroup ||
            (isFirst && !knownGroups.has(c.group))
        )
        .map((c) => toItem(section.type, props, c))

      return {
        ...section,
        props: { ...props, items: [...(props.items ?? []), ...auto] },
      } as typeof section
    }),
  }
}
