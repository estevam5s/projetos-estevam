import type { ReactNode } from 'react'
import { Asterisco, Brilho, Certo, GitHub, Globo, LinkedIn, Onda, Seta, Visto } from './icones'
import { Abas, Conta, Planos, type Aba, type Elo, type Plano } from './efeitos'

export function Titulo({ rotulo, um, dois, centro, recuo }: { rotulo: string; um: string; dois: ReactNode; centro?: boolean; recuo?: boolean }) {
  return <div className={`titulo surge${centro ? ' centro' : ''}${recuo ? ' recuo' : ''}`}><p className="rotulo"><Brilho />{rotulo}</p><h2>{um}<span className="fina">{dois}</span></h2></div>
}
export function Abertura({ sobre, um, pilula, forte, fina, fundo }: { sobre: string; um: string; pilula: string; forte: string; fina: string; fundo: ReactNode }) {
  return <section className="abertura"><div className="brilho" /><div className="caixa abertura-txt"><p className="sobre surge">{sobre}</p>
    <h1 className="abre">{um}<img className="pilula" src={pilula} alt="" /><span className="l2"><b>{forte}</b> <i>{fina}</i></span></h1></div>
    <div className="abertura-foto abre">{fundo}</div></section>
}
export function Mosaico({ fotos, linhas = 3 }: { fotos: string[]; linhas?: number }) {
  return <div className="mosaico" aria-hidden="true">{Array.from({ length: linhas }, (_, i) => { const l = fotos.filter((_, k) => k % linhas === i); return <div className="trilho" key={i}>{[...l, ...l].map((f, k) => <img key={k} src={f} alt="" loading="lazy" decoding="async" />)}</div> })}</div>
}
export function Sobre({ titulo, abas, contas }: { titulo: ReactNode; abas: Aba[]; contas: Array<{ n: number; nome: string }> }) {
  return <section className="secao clara" id="sobre">
    <div className="brilho" style={{ right: -120, top: -40, width: 460, height: 560, background: 'linear-gradient(200deg,#8f2e2b 10%,#3c4a2c 90%)' }} /><div className="brilho" style={{ left: -140, top: 330, width: 380, height: 360, background: 'linear-gradient(70deg,#3d6f8a,#4f8a35 65%)' }} />
    <div className="caixa" style={{ position: 'relative' }}>{titulo}<Abas abas={abas} visto={<Certo />} />
      <dl className="contas">{contas.map((c) => <div className="conta surge" key={c.nome}><span className="quarto"><svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path fill="currentColor" d="M22 2c1 11 9 19 20 20-11 1-19 9-20 20-1-11-9-19-20-20C13 21 21 13 22 2z" /></svg></span><div className="n"><dt>{c.nome}</dt><dd><Conta valor={c.n} /></dd></div></div>)}</dl>
    </div></section>
}
export interface Item { nome: string; texto: string; imagem: string; alt: string; href: string; elo: string; selo?: string }
const novo = (h: string) => (/^https?:/.test(h) ? { target: '_blank', rel: 'noopener noreferrer' } : {})
export function Servicos({ titulo, itens }: { titulo: ReactNode; itens: Item[] }) {
  return <section className="secao"><div className="caixa">{titulo}<div className="servicos">{itens.map((s) => <article className="servico surge" key={s.nome}><a className="img" href={s.href} {...novo(s.href)} tabIndex={-1} aria-hidden="true"><img src={s.imagem} alt="" loading="lazy" /></a><div className="txt"><h3>{s.nome}</h3><p>{s.texto}</p><a className="elo" href={s.href} {...novo(s.href)}>{s.elo}<Seta /></a></div></article>)}</div></div></section>
}
export function Selecionados({ um, dois, itens }: { um: string; dois: string; itens: Item[] }) {
  return <section className="secao clara" id="destaques"><div className="brilho" style={{ right: 60, top: 0, width: 460, height: 420, background: 'linear-gradient(200deg,#a0332d,#5b5a2a)' }} /><div className="faixa-proj" style={{ position: 'relative' }}>
    <h2 className="proj-titulo surge">{um}<span><Asterisco />{dois}</span></h2>
    {itens.map((p) => <article className="proj" key={p.nome}><a className="img surge" href={p.href} {...novo(p.href)} tabIndex={-1} aria-hidden="true"><img src={p.imagem} alt="" loading="lazy" /></a><div className="txt surge">{p.selo && <span className="selo">{p.selo}</span>}<h3><a href={p.href} {...novo(p.href)}>{p.nome}</a></h3><p>{p.texto}</p><a className="bt" href={p.href} {...novo(p.href)}>{p.elo}<Seta /></a></div></article>)}
  </div></section>
}
export function Perguntas({ titulo, fotos, itens }: { titulo: ReactNode; fotos: [string, string]; itens: Array<{ p: string; r: string }> }) {
  return <section className="secao" id="perguntas"><div className="brilho" style={{ left: 200, top: -120, width: 360, height: 300, background: 'linear-gradient(90deg,#2b5a4c,#5a8a2f)' }} /><div className="caixa perguntas" style={{ position: 'relative' }}>
    <div className="duplas surge"><img src={fotos[0]} alt="" loading="lazy" /><img src={fotos[1]} alt="" loading="lazy" /></div>
    <div>{titulo}{itens.map((i, k) => <details className="dobra surge" key={i.p} name="perguntas" open={k === 1}><summary>{i.p}</summary><p>{i.r}</p></details>)}</div></div></section>
}
export const Larga = ({ children }: { children: ReactNode }) => <div className="larga"><div className="larga-foto">{children}</div></div>
export function Cartelas({ titulo, jeitos, icone }: { titulo: ReactNode; jeitos: Array<{ nome: string; planos: Plano[] }>; icone: ReactNode }) {
  return <section className="secao" style={{ paddingTop: 0 }} id="categorias"><div className="caixa"><Planos titulo={titulo} jeitos={jeitos} icone={icone} visto={<Visto />} /></div></section>
}
export function Mensagem({ um, dois, forte, botao, href, texto, marcas }: { um: string; dois: string; forte: string; botao: string; href: string; texto: string; marcas: Array<{ nome: string; icone?: string | null }> }) {
  return <section className="secao clara mensagem" id="contato"><div className="brilho" /><div className="caixa"><h2 className="surge">{um}<span>{dois} <b>{forte}</b></span></h2>
    <div className="conversa surge"><a className="medalha" href={href}><Onda /><Seta width="22" height="22" />{botao}</a><p>{texto}</p></div>
    {marcas.length > 0 && <div className="marcas" aria-hidden="true"><div>{[...marcas, ...marcas].map((m, i) => <span key={i}>{m.icone && <img src={m.icone} alt="" loading="lazy" />}{m.nome}</span>)}</div></div>}</div></section>
}
export function Rodape({ logo, titulo, campo, colunas, fotos, tituloFotos }: { logo: ReactNode; titulo: string; campo: { rota: string; dica: string; texto: string }; colunas: Array<{ nome: string; elos: Elo[] }>; tituloFotos: string; fotos: Array<{ src: string; href: string; alt: string }> }) {
  return <footer className="rodape"><div className="caixa"><div className="rodape-topo">
    <div className="surge"><h2>{titulo}</h2><form className="campo" action={campo.rota}><input name="q" type="search" placeholder={campo.dica} aria-label={campo.dica} /><button aria-label="Buscar"><Seta /></button></form><p style={{ marginTop: 22, maxWidth: 460 }}>{campo.texto}</p></div>
    {colunas.map((c) => <div key={c.nome} className="surge"><h3>{c.nome}</h3><ul>{c.elos.map((e) => <li key={e.href + e.nome}><a href={e.href}>{e.nome}</a></li>)}</ul></div>)}
    <div className="surge"><h3>{tituloFotos}</h3><div className="quatro">{fotos.map((f) => <a key={f.src} href={f.href}><img src={f.src} alt={f.alt} loading="lazy" /></a>)}</div></div>
  </div></div>
  <div className="rodape-base"><div className="caixa"><a className="logo" href="/">{logo}</a><p>{new Date().getFullYear()}, feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a></p><div className="redes"><a href="https://github.com/estevam5s" aria-label="GitHub"><GitHub /></a><a href="https://www.linkedin.com/in/estevam-souza" aria-label="LinkedIn"><LinkedIn /></a><a href="https://www.estevamsouza.com.br" aria-label="Site pessoal"><Globo /></a></div></div></div></footer>
}
