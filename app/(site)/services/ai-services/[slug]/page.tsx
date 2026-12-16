import type { Metadata, ResolvingMetadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from '@/components/ui/Icons'
import { aiServices, aiServicesPath } from '@/lib/ai-services'
import { aiServiceMetadata } from '@/lib/ai-service-metadata'
import { serviceSchema } from '@/lib/schema'

type Props = { params: Promise<{ slug: string }> }

function findService(slug: string) {
  const service = aiServices.find(item => item.slug === slug)
  if (!service) notFound()
  return service
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const service = findService((await params).slug)
  const url = aiServicesPath + '/' + service.slug
  return aiServiceMetadata(service.title, service.desc, url, parent)
}

export default async function AiServicePage({ params }: Props) {
  const service = findService((await params).slug)
  const url = new URL(aiServicesPath + '/' + service.slug, process.env.NEXT_PUBLIC_SITE_URL || 'https://ariosetech.com').href
  return (
    <section className="tool-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: service.title, description: service.desc, url })) }} />
      <div className="tool-hero-glow" aria-hidden="true" />
      <div className="container relative z-1">
        <div className="tool-hero-grid">
          <div className="tool-hero-copy">
            <Link className="tool-hero-badge" href={aiServicesPath}>AI Services</Link>
            <h1 className="tool-hero-title">{service.headline}</h1>
            <p className="tool-hero-sub">{service.desc}</p>
            <Link className="btn btn-primary btn-lg tool-hero-cta" href={'/contact?service=' + service.slug + '#quote'}>
              {service.cta} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="glass-card">
            <p className="eyebrow">{service.slug === 'customer-support' ? 'Client project' : 'Example'}</p>
            <h2 className="glass-label">{service.inputLabel}</h2>
            <p className="glass-desc">{service.input}</p>
            <h2 className="glass-label">{service.outputLabel}</h2>
            <p className="glass-desc">{service.output}</p>
            {/* The Kapra runs on WooCommerce and was not migrated to Shopify.
                An earlier draft of this link claimed a WooCommerce-to-Shopify
                migration the case study does not document. The anchor now
                describes what that page actually shows: a large fabric
                catalogue on WooCommerce, which is the relevant precedent for
                catalogue work. */}
            {service.slug === 'product-catalog-cleanup' && (
              <Link href="/portfolio/woocommerce/thekapra" className="btn btn-outline btn-md mb-16">The Kapra’s WooCommerce fabric catalogue</Link>
            )}
            {service.slug === 'customer-support' && (
              <Link href="/portfolio/woocommerce/thekapra#store-chatbot" className="btn btn-outline btn-md mb-16">The Kapra case study</Link>
            )}
            <h2 className="glass-label">What we deliver</h2>
            <p className="glass-desc">{service.scope}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
