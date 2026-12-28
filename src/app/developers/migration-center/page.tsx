import { MigrationCenterView, migrationCenterMetadata } from '../_views/MigrationCenterView'

// Copy: _i18n/messages/en/migration-center.json. Japanese version:
// src/app/ja/developers/migration-center/page.tsx.
export const metadata = migrationCenterMetadata('en')

export default function MigrationCenterPage() {
  return <MigrationCenterView locale="en" />
}
