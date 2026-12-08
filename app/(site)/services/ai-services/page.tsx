import type { Metadata } from 'next'
import ServicesOverviewSection from '@/components/sections/ServicesOverviewSection'
import { aiServiceCards, aiServicesPath } from '@/lib/ai-services'

const title = 'AI Services for Online Stores & WordPress'
const description = 'Explore AI services for product catalogs, customer support, warehouse monitoring and lead qualification.'
export const metadata: Metadata = {
  title, description, alternates: { canonical: aiServicesPath },
  openGraph: { title, description, url: aiServicesPath },
  twitter: { title, description },
}

export default function AiServicesPage() {
  return <ServicesOverviewSection headingTag="h1" eyebrow="Services" headline={title} intro={description} items={aiServiceCards} />
}
