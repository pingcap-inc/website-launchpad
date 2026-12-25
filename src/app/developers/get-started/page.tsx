import { GetStartedView, getStartedMetadata } from '../_views/GetStartedView'

// Copy: _i18n/messages/en/get-started.json. Japanese version: src/app/ja/developers/get-started/page.tsx.
export const metadata = getStartedMetadata('en')

export default function GetStartedPage() {
  return <GetStartedView locale="en" />
}
