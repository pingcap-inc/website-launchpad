import type { Metadata } from 'next'
import { pricingMetadata } from '@/app/pricing/_i18n'
import { PricingView } from '@/app/pricing/_views/PricingView'

// Korean Pricing page, www.pingcap.com/ko/pricing/. Copy: src/app/pricing/_i18n/ko.json.
export const metadata: Metadata = pricingMetadata('ko')

export default function KoPricingPage() {
  return <PricingView locale="ko" />
}
