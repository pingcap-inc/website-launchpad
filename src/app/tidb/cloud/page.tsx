import type { Metadata } from 'next'
import { cloudMetadata } from './_i18n'
import { TiDBCloudView } from './_views/TiDBCloudView'

// Copy: ./_i18n/en.json. The Korean page (/ko/tidb/cloud/) shares this view.
export const metadata: Metadata = cloudMetadata('en')

export default function TiDBCloudPage() {
  return <TiDBCloudView locale="en" />
}
