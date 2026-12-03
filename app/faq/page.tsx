import type { Metadata } from 'next'
import { generateFaqMetadata, renderFaqRoute } from '@/lib/routes/FaqRoute'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return generateFaqMetadata('en')
}

export default async function FaqPage() {
  return renderFaqRoute('en')
}
