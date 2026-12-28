import { LearnView, learnMetadata } from '../../../developers/_views/LearnView'

// Served publicly at https://pingcap.co.jp/developers/learn/ (the pingcap.co.jp nginx
// proxies /developers/* to /ja/developers/* here). Copy: developers/_i18n/messages/ja/learn.json.
export const metadata = learnMetadata('ja')

export default function LearnJaPage() {
  return <LearnView locale="ja" />
}
