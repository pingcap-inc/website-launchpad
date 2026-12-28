import {
  BuildDataAppsView,
  buildDataAppsMetadata,
} from '../../../developers/_views/BuildDataAppsView'

// Served publicly at https://pingcap.co.jp/developers/build-data-apps/ (the
// pingcap.co.jp nginx proxies /developers/* to /ja/developers/* here).
// Copy: developers/_i18n/messages/ja/build-data-apps.json.
export const metadata = buildDataAppsMetadata('ja')

export default function BuildDataApplicationsJaPage() {
  return <BuildDataAppsView locale="ja" />
}
