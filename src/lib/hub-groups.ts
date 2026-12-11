/**
 * Hubs whose auto-listed pages are split across sections, keyed by the hub's
 * top-level path segment. Each `value` must match a featureGrid
 * `autoItemsGroup` on that hub's page.dsl.json; the first option is the hub's
 * first section, which also takes any page with no group set.
 *
 * Used by the publish drawer to offer a "Hub group" choice.
 */
export interface HubGroupOption {
  value: string
  label: string
}

export const HUB_GROUPS: Record<string, HubGroupOption[]> = {
  compare: [
    { value: 'head-to-head', label: 'Head-to-head comparison' },
    { value: 'guide', label: 'Guide or listicle' },
  ],
}

/** The group choices for a page at `slug` (e.g. "compare/mysql-vs-tidb"), if any. */
export function hubGroupsFor(slug: string): HubGroupOption[] | undefined {
  const [hub, child] = slug.replace(/^\/+/, '').split('/')
  return child ? HUB_GROUPS[hub] : undefined
}
