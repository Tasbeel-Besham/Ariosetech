import type { Metadata, ResolvingMetadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckSVG, ArrowSVG } from '@/components/ui/IconBox'
import InteractiveHeroSection from '@/components/sections/InteractiveHeroSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import FaqSection from '@/components/sections/FaqSection'
import CtaSection from '@/components/sections/CtaSection'
import { aiServices, aiServicesPath, type AiService } from '@/lib/ai-services'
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

/**
 * The site's capability layout — sticky claim on the left, check-marked rows on
 * the right — built from the same classes CapabilitiesSection uses.
 *
 * It is not that component because these rows are full sentences rather than
 * short labels, and that component sets its rows in --font-display, a caps-only
 * face. The rows here use .cap-item-body so a sentence stays readable.
 */
function Checklist({ eyebrow, headline, desc, ctaLabel, ctaHref, items }: {
  eyebrow: string; headline: string; desc: string; ctaLabel: string; ctaHref: string; items: string[]
}) {
  return (
    <section className="section section--dark cap-sec">
      <div className="container">
        <div className="cap-grid">
          <div className="cap-claim">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="cap-headline">{headline}</h2>
            <p className="cap-desc">{desc}</p>
            <Link href={ctaHref} className="btn btn-primary btn-lg cap-cta">
              {ctaLabel} <ArrowSVG size={15} />
            </Link>
          </div>
          <div className="cap-list">
            {items.map((item, i) => (
              <div key={i} className="cap-item">
                <span className="cap-check"><CheckSVG size={13} /></span>
                <p className="cap-item-body">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Hero code panel ──────────────────────────────────────────────
   The site hero types out a code panel. Rather than invent a snippet,
   it is built from this service's own stage names and its input and
   output labels, so the panel says something true about the service. */
type TokType = 'com' | 'kw' | 'fn' | 'attr' | 'str' | 'v'
const tok = (t: TokType, v: string) => ({ t, v })

function heroCode(service: AiService) {
  return [
    [tok('com', '// ' + service.title)],
    [],
    [tok('attr', '$stages'), tok('v', ' = [')],
    ...service.steps.map(step => [tok('v', '  '), tok('str', "'" + step.sub + "'"), tok('v', ',')]),
    [tok('v', '];')],
    [],
    [tok('com', '// ' + service.inputLabel + ' → ' + service.outputLabel)],
    [tok('kw', 'return'), tok('v', ' '), tok('str', "'" + service.price + "'"), tok('v', ';')],
  ]
}

/** Three hero tiles, all derived from this service's own record — no invented figures. */
function heroStats(service: AiService) {
  return [
    { value: service.price.replace(/^From\s+/, ''), label: 'Starting price' },
    { value: String(service.steps.length), label: 'Stages from brief to live' },
    service.delivered
      ? { value: 'Live', label: 'Running for clients' }
      : { value: 'New', label: 'Recently added service' },
  ]
}

/** The two services with a published case study link it from the hero. */
const CASE_STUDY: Record<string, { label: string; href: string }> = {
  'product-catalog-cleanup': { label: 'The Kapra’s fabric catalogue', href: '/portfolio/woocommerce/thekapra' },
  'customer-support': { label: 'The Kapra case study', href: '/portfolio/woocommerce/thekapra#store-chatbot' },
}

export default async function AiServicePage({ params }: Props) {
  const service = findService((await params).slug)
  const url = new URL(aiServicesPath + '/' + service.slug, process.env.NEXT_PUBLIC_SITE_URL || 'https://ariosetech.com').href
  const quoteHref = '/contact?service=' + service.slug + '#quote'
  const secondary = CASE_STUDY[service.slug] || { label: 'All AI services', href: aiServicesPath }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: service.title, description: service.desc, url })) }} />
      {/* One FAQPage per page. faqFromSections() handles CMS pages; these
          routes are code-driven, so the schema is built here from the same
          questions the page visibly renders. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }} />

      {/* The site hero, same component every other page uses. It owns the
          single h1, so every heading below it is an h2 or lower. */}
      <InteractiveHeroSection
        eyebrow="AI Services"
        headline={service.headline}
        subheadline={service.desc}
        /* Rendered only where the service has actually shipped. */
        desc={service.track}
        /* Features only. The hero splits `trust` on commas, so a price like
           "From $1,399" would render as two badges — the price is carried by
           the stat tile and the pricing copy instead. */
        trust={service.features}
        ctaPrimaryLabel={service.cta}
        ctaPrimaryHref={quoteHref}
        ctaSecondaryLabel={secondary.label}
        ctaSecondaryHref={secondary.href}
        liveSiteText={service.delivered ? 'Running for a live store' : 'Built to order'}
        codeFilename={'ariosetech / ' + service.slug + '.php'}
        codeLines={heroCode(service)}
        stats={heroStats(service)}
        marqueeItems={service.features}
      />

      <Checklist
        eyebrow="What you get"
        headline="What’s included"
        desc={service.scope}
        ctaLabel={service.cta}
        ctaHref={quoteHref}
        items={service.included}
      />

      <HowItWorksSection
        eyebrow="Process"
        headline="How it works"
        subheadline={`${service.steps.length} stages, and you see real output before the bulk of the work runs.`}
        items={service.steps.map((step, i) => ({
          n: String(i + 1).padStart(2, '0'),
          title: step.title,
          sub: step.sub,
          desc: step.desc,
        }))}
      />

      <Checklist
        eyebrow="Right fit"
        headline="Who it’s for"
        desc={service.priceNote}
        ctaLabel={service.cta}
        ctaHref={quoteHref}
        items={service.forWho}
      />

      {/* Short, and the items are phrases rather than sentences, so this one
          skips the sticky claim column for a different rhythm. */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Before we start</p>
          <h2 className="cap-headline mb-8">What we need from you</h2>
          <div className="cap-list">
            {service.needFromYou.map((item, i) => (
              <div key={i} className="cap-item">
                <span className="cap-check"><CheckSVG size={13} /></span>
                <p className="cap-item-body">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow="Questions"
        headline={'Common\nquestions'}
        subheadline={service.priceNote}
        ctaLabel="Ask us anything"
        ctaHref={quoteHref}
        items={service.faqs}
      />

      <CtaSection
        eyebrow="Get started"
        headline={'Start with a scoped\nconversation'}
        subheadline={service.scope}
        ctaPrimaryLabel={service.cta}
        ctaPrimaryHref={quoteHref}
        ctaSecondaryLabel="All AI services"
        ctaSecondaryHref={aiServicesPath}
      />
    </>
  )
}
