import { BuildAiAppsView, buildAiAppsMetadata } from '../../../developers/_views/BuildAiAppsView'

// Served publicly at https://pingcap.co.jp/developers/build-ai-apps/ (the pingcap.co.jp
// nginx proxies /developers/* to /ja/developers/* here). Copy:
// developers/_i18n/messages/ja/build-ai-apps.json.
export const metadata = buildAiAppsMetadata('ja')

export default function BuildAiAppsJaPage() {
  return <BuildAiAppsView locale="ja" />
}
