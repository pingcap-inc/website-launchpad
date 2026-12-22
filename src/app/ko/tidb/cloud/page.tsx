import type { Metadata } from 'next'
import { cloudMetadata } from '@/app/tidb/cloud/_i18n'
import { TiDBCloudView } from '@/app/tidb/cloud/_views/TiDBCloudView'

// Korean TiDB Cloud page, www.pingcap.com/ko/tidb/cloud/. Copy: src/app/tidb/cloud/_i18n/ko.json.
export const metadata: Metadata = cloudMetadata('ko')

export default function KoTiDBCloudPage() {
  return <TiDBCloudView locale="ko" />
}
