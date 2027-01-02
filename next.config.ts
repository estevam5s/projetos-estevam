import type { NextConfig } from 'next'
const portal = process.env.PORTAL_URL || 'https://sistemas.estevamsouza.com.br'
const csp = ["default-src 'self'", `img-src 'self' data: ${portal}`, "style-src 'self' 'unsafe-inline'", `script-src 'self' 'unsafe-inline' ${portal}${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`, `connect-src 'self' ${portal}`, "font-src 'self'", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'"].join('; ')
export default {
  output: 'standalone',
  poweredByHeader: false,
  headers: async () => [
    { source: '/:p*', headers: [{ key: 'Content-Security-Policy', value: csp }, { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] },
    { source: '/v/:p*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Referrer-Policy', value: 'no-referrer' }] },
  ],
} satisfies NextConfig
