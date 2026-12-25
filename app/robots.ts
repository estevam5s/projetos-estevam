import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/portal'
export default (): MetadataRoute.Robots => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` })
