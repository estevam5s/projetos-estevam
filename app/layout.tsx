import type { Metadata, Viewport } from 'next'
import '@fontsource/marcellus/latin-400.css'
import './globals.css'
import { PORTAL, SITE } from '@/lib/portal'
import Abertura from '@/components/abertura'
import ChatSistema from '@/components/chat-sistema'
const descricao = 'Sistemas, sites, aplicativos e ferramentas feitos por Estevam Souza: SaaS, restaurante, linguagem de programação e projetos acadêmicos, com o endereço de cada um.'
export const metadata: Metadata = { metadataBase: new URL(SITE), title: { default: 'Projetos de Estevam Souza', template: '%s | Projetos de Estevam Souza' }, description: descricao, alternates: { canonical: './' }, openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Projetos de Estevam Souza', title: 'Projetos de Estevam Souza', description: descricao }, twitter: { card: 'summary_large_image' } }
export const viewport: Viewport = { themeColor: '#151518' }
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Abertura />{children}<ChatSistema /><script src={`${PORTAL}/m.js`} data-s={new URL(SITE).host} async /></body></html>
}
