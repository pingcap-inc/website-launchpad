import type { Metadata } from 'next'
import { filesystemMetadata } from '@/app/tidb/tidb-cloud-filesystem/_i18n'
import { FilesystemView } from '@/app/tidb/tidb-cloud-filesystem/_views/FilesystemView'

// Korean page, www.pingcap.com/ko/tidb/tidb-cloud-filesystem/.
// Copy: src/app/tidb/tidb-cloud-filesystem/_i18n/ko.json.
export const metadata: Metadata = filesystemMetadata('ko')

export default function KoTidbCloudFilesystemPage() {
  return <FilesystemView locale="ko" />
}
