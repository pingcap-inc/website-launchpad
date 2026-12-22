import type { Metadata } from 'next'
import { selfManagedMetadata } from './_i18n'
import { SelfManagedView } from './_views/SelfManagedView'

// Copy: ./_i18n/en.json. The Korean page (/ko/tidb/self-managed/) shares this view.
export const metadata: Metadata = selfManagedMetadata('en')

export default function TiDBSelfManagedPage() {
  return <SelfManagedView locale="en" />
}
