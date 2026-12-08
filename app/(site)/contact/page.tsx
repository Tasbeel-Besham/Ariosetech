import type { Metadata } from 'next'
import { aiServices } from '@/lib/ai-services'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  alternates: { canonical: 'https://ariosetech.com/contact' },
  title: 'Contact ARIOSETECH, Get a Free Quote',
  description: 'Get in touch for a free project quote. Email info@ariosetech.com or WhatsApp +92 300 9484 739. Response within 24 hours.',
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams
  const initialService = aiServices.find(item => item.slug === service)?.title || ''
  return <ContactClient key={initialService} initialService={initialService} />
}
