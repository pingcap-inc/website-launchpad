/**
 * Link props for the pingcap.co.jp chrome: pingcap.co.jp links open in place,
 * anything else (docs, GitHub, TiDB Cloud) in a new tab. The shared
 * `externalLinkProps` treats only www.pingcap.com as internal.
 */
export function jaLinkProps(href: string) {
  try {
    const { hostname } = new URL(href, 'https://pingcap.co.jp')
    return hostname === 'pingcap.co.jp' ? {} : { target: '_blank', rel: 'noopener noreferrer' }
  } catch {
    return {}
  }
}
