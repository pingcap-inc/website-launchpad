import { LearnView, learnMetadata } from '../_views/LearnView'

// Copy: _i18n/messages/en/learn.json. Japanese version: src/app/ja/developers/learn/page.tsx.
export const metadata = learnMetadata('en')

export default function LearnPage() {
  return <LearnView locale="en" />
}
