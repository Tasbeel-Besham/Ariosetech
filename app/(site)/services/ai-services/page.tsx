import type { Metadata, ResolvingMetadata } from 'next'
import InteractiveHeroSection from '@/components/sections/InteractiveHeroSection'
import ServicesOverviewSection from '@/components/sections/ServicesOverviewSection'
import CtaSection from '@/components/sections/CtaSection'
import { aiServices, aiServiceCards, aiServicesPath } from '@/lib/ai-services'

import { aiServiceMetadata } from '@/lib/ai-service-metadata'
import { itemListSchema } from '@/lib/schema'

const title = 'AI Services for Online Stores & WordPress'
const description = 'Explore AI services for product catalogs, customer support, warehouse monitoring and lead qualification.'
export function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return aiServiceMetadata(title, description, aiServicesPath, parent)
}

const priceValue = (price: string) => Number(price.replace(/[^0-9]/g, ''))
const lowestPrice = aiServices.reduce((low, s) => (priceValue(s.price) < priceValue(low.price) ? s : low), aiServices[0]).price
const deliveredCount = aiServices.filter(s => s.delivered).length

type TokType = 'com' | 'kw' | 'fn' | 'attr' | 'str' | 'v'
const tok = (t: TokType, v: string) => ({ t, v })

/* Built from the live service list, so the hero panel cannot drift out of
   date when a service is added or renamed. */
const heroCode = [
  [tok('com', '// ARIOSETECH AI services')],
  [],
  [tok('attr', '$services'), tok('v', ' = [')],
  ...aiServices.map(s => [tok('v', '  '), tok('str', "'" + s.slug + "'"), tok('v', ',')]),
  [tok('v', '];')],
  [],
  [tok('com', '// Scoped and priced before any work starts')],
  [tok('kw', 'return'), tok('v', ' '), tok('str', "'" + lowestPrice + "'"), tok('v', ';')],
]

export default function AiServicesPage() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://ariosetech.com'
  const list = itemListSchema({
    name: title,
    url: new URL(aiServicesPath, origin).href,
    items: aiServiceCards.map(card => ({ name: card.title, description: card.desc, url: new URL(card.href, origin).href })),
  })
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />

    {/* The directory had no hero and so did not match the rest of the site.
        This is the same hero component every other page uses, and it owns the
        single h1 — the overview section below it is demoted to h2. */}
    <InteractiveHeroSection
      eyebrow="AI Services"
      headline={'AI services for online stores\nand WordPress'}
      subheadline={description}
      desc="Each service is scoped and priced before any work starts, and three of them are already running for live stores."
      /* No price here: the hero splits `trust` on commas, so a four-figure
         price would render as two badges. It is carried by the stat tile. */
      trust={'Shopify · WooCommerce · WordPress,Scoped before you commit,' + deliveredCount + ' already live'}
      ctaPrimaryLabel="Get a quote"
      ctaPrimaryHref="/contact#quote"
      ctaSecondaryLabel="See our work"
      ctaSecondaryHref="/portfolio"
      liveSiteText="Running for live stores"
      codeFilename="ariosetech / ai-services.php"
      codeLines={heroCode}
      stats={[
        { value: String(aiServices.length), label: 'AI services' },
        { value: lowestPrice.replace(/^From\s+/, ''), label: 'Lowest starting price' },
        { value: String(deliveredCount), label: 'Already live for clients' },
      ]}
      marqueeItems={aiServices.map(s => s.title)}
    />

    {/* The hero already carries `title` and `description` as the h1 and its
        subheadline, so this section says something different rather than
        repeating both a few hundred pixels further down the page. */}
    <ServicesOverviewSection
      headingTag="h2"
      eyebrow="Services"
      headline={`${aiServices.length} services, priced separately`}
      intro={`Each one is scoped on its own and starts from ${lowestPrice.replace(/^From\s+/, '')}. Pick the single problem that is costing you most — they do not have to be bought together.`}
      items={aiServiceCards}
    />

    <CtaSection
      eyebrow="Get started"
      headline={'Not sure which one\nyou need?'}
      subheadline="Describe what is slowing your store down and we will tell you which of these actually applies — or that none of them does."
      ctaPrimaryLabel="Describe your problem"
      ctaPrimaryHref="/contact#quote"
      ctaSecondaryLabel="See our work"
      ctaSecondaryHref="/portfolio"
    />
  </>
}
