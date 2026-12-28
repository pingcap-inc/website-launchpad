import { HubView, hubMetadata } from '../../developers/_views/HubView'

// Served publicly at https://pingcap.co.jp/developers/ (the pingcap.co.jp nginx
// proxies /developers/* to /ja/developers/* here). Copy: developers/_i18n/messages/ja/hub.json.
export const metadata = hubMetadata('ja')

export default function DeveloperHubJaPage() {
  return <HubView locale="ja" />
}
