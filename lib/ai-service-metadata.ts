import type { Metadata, ResolvingMetadata } from 'next'

// Next replaces nested social metadata when a page supplies its own title.
// Keep the site's configured share image alongside the service-specific copy.
export async function aiServiceMetadata(
  title: string,
  description: string,
  path: string,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const site = await parent
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'ARIOSETECH', title, description, url: path, images: site.openGraph?.images },
    twitter: { card: 'summary_large_image', title, description, images: site.twitter?.images },
  }
}
