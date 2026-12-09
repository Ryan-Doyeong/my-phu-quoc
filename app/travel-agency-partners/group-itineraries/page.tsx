import type { Metadata } from 'next'
import { generateGroupItinerariesMetadata, renderGroupItinerariesRoute } from '@/lib/routes/GroupItinerariesRoutes'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return generateGroupItinerariesMetadata('en')
}

export default async function GroupItinerariesPage() {
  return renderGroupItinerariesRoute('en')
}
