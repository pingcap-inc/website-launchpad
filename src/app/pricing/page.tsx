import type { Metadata } from 'next'
import { pricingMetadata } from './_i18n'
import { PricingView } from './_views/PricingView'

// Copy: ./_i18n/en.json. The Korean page (/ko/pricing/) shares this view.
export const metadata: Metadata = pricingMetadata('en')

export default function PricingPage() {
  return <PricingView locale="en" />
}
