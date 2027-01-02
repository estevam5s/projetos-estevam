import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/portal'
export default (): MetadataRoute.Sitemap => ['', '/sistemas', '/privacidade'].map((r) => ({ url: SITE + (r || '/') }))
