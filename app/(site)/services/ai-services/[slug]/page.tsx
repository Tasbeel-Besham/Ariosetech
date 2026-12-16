import type { Metadata, ResolvingMetadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from '@/components/ui/Icons'
import { aiServices, aiServicesPath } from '@/lib/ai-services'
import { aiServiceMetadata } from '@/lib/ai-service-metadata'
import { serviceSchema, faqSchema } from '@/lib/schema'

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

/** Bulleted list used by the "included", "who it's for" and "what we need" blocks. */
function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3 list-none m-0 p-0">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 items-start text-[14.5px] leading-[1.7] text-text-2">
          <span aria-hidden="true" className="mt-[9px] w-[5px] h-[5px] rounded-full bg-primary shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default async function AiServicePage({ params }: Props) {
  const service = findService((await params).slug)
  const url = new URL(aiServicesPath + '/' + service.slug, process.env.NEXT_PUBLIC_SITE_URL || 'https://ariosetech.com').href
  const quoteHref = '/contact?service=' + service.slug + '#quote'

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: service.title, description: service.desc, url })) }} />
      {/* One FAQPage per page. faqFromSections() handles CMS pages; these
          routes are code-driven, so the schema is built here from the same
          questions the page visibly renders. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }} />

      <section className="tool-hero">
        <div className="tool-hero-glow" aria-hidden="true" />
        <div className="container relative z-1">
          <div className="tool-hero-grid">
            <div className="tool-hero-copy">
              <Link className="tool-hero-badge" href={aiServicesPath}>AI Services</Link>
              <h1 className="tool-hero-title">{service.headline}</h1>
              <p className="tool-hero-sub">{service.desc}</p>

              {/* The note is a full sentence, so it is set in body type.
                  Uppercase mono is the site's label style and becomes hard to
                  read past about four words. */}
              <div className="mb-6">
                <p className="font-display text-[22px] font-extrabold text-primary leading-none mb-2">{service.price}</p>
                <p className="text-[13px] leading-[1.6] text-text-3 max-w-[46ch] m-0">{service.priceNote}</p>
              </div>

              <Link className="btn btn-primary btn-lg tool-hero-cta" href={quoteHref}>
                {service.cta} <ArrowRight size={16} />
              </Link>
            </div>

            <div className="glass-card">
              {/* Only the customer-support panel describes a named client
                  project (The Kapra). The others show an illustrative example
                  even where the service has shipped — the track-record line
                  below carries that claim instead. */}
              <p className="eyebrow">{service.slug === 'customer-support' ? 'Client project' : 'Example'}</p>
              <h2 className="glass-label">{service.inputLabel}</h2>
              <p className="glass-desc">{service.input}</p>
              <h2 className="glass-label">{service.outputLabel}</h2>
              <p className="glass-desc">{service.output}</p>
              {/* The Kapra runs on WooCommerce and was not migrated to Shopify.
                  The anchor describes what that case study actually shows. */}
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

      {/* Track record — rendered only where the service has actually shipped. */}
      {service.track && (
        <section className="section section--no-border pt-0 pb-0">
          <div className="container">
            <p className="max-w-[62ch] text-[15px] leading-[1.72] text-text-2 border-l-2 border-primary pl-5">
              {service.track}
            </p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
            <div>
              <p className="eyebrow">What you get</p>
              <h2 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.025em] text-heading mb-6 text-balance">
                What’s included
              </h2>
              <Bullets items={service.included} />
            </div>
            <div>
              <p className="eyebrow">Right fit</p>
              <h2 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.025em] text-heading mb-6 text-balance">
                Who it’s for
              </h2>
              <Bullets items={service.forWho} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Process</p>
          <h2 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.025em] text-heading mb-8 text-balance">
            How it works
          </h2>
          <ol className="grid md:grid-cols-2 gap-5 list-none m-0 p-0">
            {service.steps.map((step, i) => (
              <li key={i} className="bg-bg-2 border border-border rounded-2xl p-6">
                <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[16px] font-bold text-heading mt-2 mb-2 tracking-[-0.01em]">{step.title}</h3>
                <p className="text-[14px] leading-[1.7] text-text-2 m-0">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
            <div>
              <p className="eyebrow">Before we start</p>
              <h2 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.025em] text-heading mb-6 text-balance">
                What we need from you
              </h2>
              <Bullets items={service.needFromYou} />
            </div>
            <div className="bg-bg-2 border border-border rounded-2xl p-7">
              <p className="eyebrow">Pricing</p>
              <p className="font-display text-[30px] font-extrabold text-primary leading-none mb-3">{service.price}</p>
              <p className="text-[14px] leading-[1.7] text-text-2 mb-6">{service.priceNote}</p>
              <Link className="btn btn-primary btn-md" href={quoteHref}>
                {service.cta} <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Questions rendered in full, not behind a toggle, so crawlers and
          answer engines see every answer without running JavaScript. */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Questions</p>
          <h2 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.025em] text-heading mb-8 text-balance">
            Common questions
          </h2>
          <div className="flex flex-col gap-4 max-w-[860px]">
            {service.faqs.map((faq, i) => (
              <div key={i} className="bg-bg-2 border border-border rounded-2xl p-6">
                <h3 className="font-display text-[15.5px] font-bold text-heading mb-2.5">{faq.q}</h3>
                <p className="text-[14px] leading-[1.75] text-text-2 m-0">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
