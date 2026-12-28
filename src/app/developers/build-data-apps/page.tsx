import { BuildDataAppsView, buildDataAppsMetadata } from '../_views/BuildDataAppsView'

// Copy: _i18n/messages/en/build-data-apps.json. Japanese version:
// src/app/ja/developers/build-data-apps/page.tsx.
export const metadata = buildDataAppsMetadata('en')

export default function BuildDataApplicationsPage() {
  return <BuildDataAppsView locale="en" />
}
