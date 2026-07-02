import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

const BASE_URL = 'https://medericsouccar.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/listings`, changeFrequency: 'daily', priority: 0.9 },
  ]

  try {
    const supabase = await createClient()
    const { data: listings } = await supabase
      .from('listings')
      .select('id, created_at')
      .neq('status', 'retiré')

    const listingPages: MetadataRoute.Sitemap = (listings ?? []).map((l) => ({
      url: `${BASE_URL}/listings/${l.id}`,
      lastModified: new Date(l.created_at),
      changeFrequency: 'weekly',
      priority: 0.7,
    }))

    return [...staticPages, ...listingPages]
  } catch {
    return staticPages
  }
}
