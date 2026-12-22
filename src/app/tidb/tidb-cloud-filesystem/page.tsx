import type { Metadata } from 'next'
import { filesystemMetadata } from './_i18n'
import { FilesystemView } from './_views/FilesystemView'

// Copy: ./_i18n/en.json. The Korean page (/ko/tidb/tidb-cloud-filesystem/) shares this view.
export const metadata: Metadata = filesystemMetadata('en')

export default function TidbCloudFilesystemPage() {
  return <FilesystemView locale="en" />
}
