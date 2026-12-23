import type { Metadata } from 'next'
import { selfManagedMetadata } from '@/app/tidb/self-managed/_i18n'
import { SelfManagedView } from '@/app/tidb/self-managed/_views/SelfManagedView'

// Korean page, www.pingcap.com/ko/tidb/self-managed/. Copy: src/app/tidb/self-managed/_i18n/ko.json.
export const metadata: Metadata = selfManagedMetadata('ko')

export default function KoTiDBSelfManagedPage() {
  return <SelfManagedView locale="ko" />
}
