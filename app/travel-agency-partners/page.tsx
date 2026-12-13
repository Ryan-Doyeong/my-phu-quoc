import type { Metadata } from 'next'
import { generateTravelTradeMetadata, renderTravelTradeRoute } from '@/lib/routes/TravelTradeRoutes'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return generateTravelTradeMetadata('en')
}

export default async function TravelAgencyPartnersPage() {
  return renderTravelTradeRoute('en')
}
