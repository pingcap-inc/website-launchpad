import type { DevLocale } from './locale'
import enCommon from './messages/en/common.json'
import jaCommon from './messages/ja/common.json'

export * from './locale'

/**
 * Copy for the Developer Hub, one JSON file per page per locale under
 * ./messages/<locale>/. The English file defines the shape; each Japanese file
 * is type-checked against it, so a missing or renamed key fails `pnpm
 * type-check` (and the build) instead of rendering a blank.
 *
 * Shared copy (subnav, breadcrumbs, card labels) is loaded here; each page's own
 * copy is imported by its view in ../_views/. See README.md for editing rules.
 */

export type CommonCopy = typeof enCommon

const common: Record<DevLocale, CommonCopy> = {
  en: enCommon,
  ja: jaCommon satisfies CommonCopy,
}

export function getCommonCopy(locale: DevLocale): CommonCopy {
  return common[locale]
}
