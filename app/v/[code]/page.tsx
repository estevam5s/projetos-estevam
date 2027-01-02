import type { Metadata } from 'next'
import { cache } from 'react'
import { headers } from 'next/headers'
import { Efeitos } from '@/components/efeitos'
import { Catalogo } from '@/components/catalogo'
import { Mosaico } from '@/components/secoes'
import { Logo } from '@/components/logo'
import { listaDoLink } from '@/lib/portal'
export const dynamic = 'force-dynamic'
type P = { params: Promise<{ code: string }>; searchParams: Promise<{ dono?: string }> }
// uma leitura por visita: o título da aba e a página usam a mesma resposta, e o Portal conta uma visita só
const buscar = cache(async (code: string, dono: boolean) => (/^[\w-]{16,40}$/.test(code) ? listaDoLink(code, dono ? '' : (await headers()).get('user-agent') ?? '') : null))
export async function generateMetadata({ params, searchParams }: P): Promise<Metadata> {
  const l = await buscar((await params).code, !!(await searchParams).dono), titulo = l?.titulo ?? 'Link indisponível', d = l ? l.recado || `${l.sistemas.length} sistemas feitos por Estevam Souza.` : 'Este link não está mais disponível.'
  return { title: { absolute: titulo }, description: d, robots: { index: false, follow: false }, alternates: { canonical: null }, openGraph: { title: titulo, description: d, locale: 'pt_BR', type: 'website' } }
}
export default async function Link({ params, searchParams }: P) {
  const l = await buscar((await params).code, !!(await searchParams).dono), fotos = l?.sistemas.flatMap((s) => (s.imagem ? [s.imagem] : [])) ?? []
  return <><Efeitos /><header className="topo"><div className="topo-dentro"><span className="logo"><Logo /></span><a className="entrar" style={{ display: 'inline-flex' }} href="https://www.estevamsouza.com.br">Estevam Souza</a></div></header>
    <main id="conteudo">{l ? <><section className="abertura" style={{ paddingTop: 80 }}><div className="brilho" /><div className="caixa abertura-txt"><h1 className="surge" style={{ fontSize: 'clamp(38px,7.4vw,118px)', textTransform: 'none' }}>{l.titulo}</h1>{l.recado && <p className="surge" style={{ maxWidth: 680, marginTop: 26, fontSize: 21, lineHeight: 1.55, whiteSpace: 'pre-line' }}>{l.recado}</p>}</div>
      {fotos.length > 5 && <div className="abertura-foto abre" style={{ height: 'min(44vw,520px)', marginTop: 70 }}><Mosaico fotos={fotos} /></div>}</section>
      <section className="secao"><div className="caixa">{l.sistemas.length ? <Catalogo sistemas={l.sistemas} /> : <p className="vazio">Nenhum sistema nesta página por enquanto.</p>}</div></section></>
      : <section className="capa" style={{ minHeight: '62vh' }}><div className="caixa"><h1>Este link <span>não está mais no ar</span></h1><p>Ele pode ter vencido ou sido desligado. Peça um novo a quem enviou para você.</p></div></section>}</main>
    <footer className="rodape rodape-base"><div className="caixa"><span className="logo"><Logo /></span><p>Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a></p></div></footer></>
}
