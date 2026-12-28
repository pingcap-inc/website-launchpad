import {
  MigrationCenterView,
  migrationCenterMetadata,
} from '../../../developers/_views/MigrationCenterView'

// Served publicly at https://pingcap.co.jp/developers/migration-center/ (the
// pingcap.co.jp nginx proxies /developers/* to /ja/developers/* here).
// Copy: developers/_i18n/messages/ja/migration-center.json.
export const metadata = migrationCenterMetadata('ja')

export default function MigrationCenterJaPage() {
  return <MigrationCenterView locale="ja" />
}
