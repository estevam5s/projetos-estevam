import type { Metadata } from 'next'
import { Casca } from '@/components/casca'
import { Catalogo } from '@/components/catalogo'
import { listaDoSite } from '@/lib/portal'
export const metadata: Metadata = { title: 'Todos os sistemas', description: 'A lista completa, com busca, categoria e o endereço de cada sistema.', alternates: { canonical: '/sistemas' } }
export default async function Pagina({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = await searchParams, um = (c: string) => (typeof p[c] === 'string' ? p[c].slice(0, 80) : undefined), { sistemas } = await listaDoSite()
  const ini = { q: um('q'), grupo: um('grupo'), area: um('area') }
  return <Casca><section className="capa"><div className="caixa"><h1>Todos <span>os sistemas</span></h1><p>Clique em um cartão para abrir o sistema em outra aba.</p></div></section><div className="caixa"><Catalogo key={JSON.stringify(ini)} sistemas={sistemas} inicio={ini} /></div></Casca>
}
