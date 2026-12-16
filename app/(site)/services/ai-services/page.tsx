import type { Metadata, ResolvingMetadata } from 'next'
import ServicesOverviewSection from '@/components/sections/ServicesOverviewSection'
import { aiServiceCards, aiServicesPath } from '@/lib/ai-services'

import { aiServiceMetadata } from '@/lib/ai-service-metadata'
import { itemListSchema } from '@/lib/schema'

const title = 'AI Services for Online Stores & WordPress'
const description = 'Explore AI services for product catalogs, customer support, warehouse monitoring and lead qualification.'
export function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return aiServiceMetadata(title, description, aiServicesPath, parent)
}

export default function AiServicesPage() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://ariosetech.com'
  const list = itemListSchema({
    name: title,
    url: new URL(aiServicesPath, origin).href,
    items: aiServiceCards.map(card => ({ name: card.title, description: card.desc, url: new URL(card.href, origin).href })),
  })
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
    <ServicesOverviewSection headingTag="h1" eyebrow="Services" headline={title} intro={description} items={aiServiceCards} />
  </>
}
