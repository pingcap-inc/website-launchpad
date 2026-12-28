import { GetStartedView, getStartedMetadata } from '../../../developers/_views/GetStartedView'

// Served publicly at https://pingcap.co.jp/developers/get-started/ (the pingcap.co.jp
// nginx proxies /developers/* to /ja/developers/* here).
// Copy: developers/_i18n/messages/ja/get-started.json.
export const metadata = getStartedMetadata('ja')

export default function GetStartedJaPage() {
  return <GetStartedView locale="ja" />
}
