import { HubView, hubMetadata } from './_views/HubView'

// Copy: _i18n/messages/en/hub.json. Japanese version: src/app/ja/developers/page.tsx.
export const metadata = hubMetadata('en')

export default function DeveloperHubPage() {
  return <HubView locale="en" />
}
