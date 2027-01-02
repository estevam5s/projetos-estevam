'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Baixo, Barras, Cima, Lupa, Pessoa, Seta, Xis } from './icones'

/** Animações de entrada, cursor, botão de subir e cortina de abertura. */
export function Efeitos() {
  const cursor = useRef<HTMLDivElement>(null), [sobe, setSobe] = useState(false), rota = usePathname()
  useEffect(() => {
    const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    const olhar = () => document.querySelectorAll('.surge:not(.visto),.abre:not(.visto)').forEach((e) => io.observe(e))
    olhar()
    const mo = new MutationObserver(olhar); mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [rota])
  useEffect(() => {
    const rolar = () => setSobe(scrollY > 400)
    addEventListener('scroll', rolar, { passive: true }); rolar()
    const c = cursor.current, fino = matchMedia('(pointer:fine)').matches
    const mover = (e: PointerEvent) => { if (!c) return; c.style.translate = `${e.clientX}px ${e.clientY}px`; c.classList.add('sim'); c.classList.toggle('grande', !!(e.target as Element).closest?.('a,button,summary')) }
    if (fino) addEventListener('pointermove', mover, { passive: true })
    return () => { removeEventListener('scroll', rolar); removeEventListener('pointermove', mover) }
  }, [])
  return <>
    <div className="carregando" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="cursor" ref={cursor} aria-hidden="true" />
    <button className={`subir${sobe ? ' sim' : ''}`} aria-label="Voltar ao topo" onClick={() => scrollTo({ top: 0 })}><Cima /></button>
  </>
}

export interface Elo { nome: string; href: string; sub?: Elo[] }
export function Cabecalho({ logo, menu, fora, busca, sobre }: { logo: React.ReactNode; menu: Elo[]; fora: Elo; busca: { rota: string; dica: string }; sobre: string }) {
  const gaveta = useRef<HTMLDialogElement>(null), caixa = useRef<HTMLDialogElement>(null), ir = useRouter()
  const fechar = () => gaveta.current?.close()
  const fundo = (e: React.MouseEvent<HTMLDialogElement>) => { if (e.target === e.currentTarget) e.currentTarget.close() }
  return <header className="topo">
    <div className="topo-dentro">
      <div className="topo-esq">
        <a href="/" className="logo">{logo}</a>
        <nav aria-label="Principal"><ul className="menu">{menu.map((m) => <li key={m.nome}>{m.sub
          ? <><button type="button" aria-haspopup="true">{m.nome}<Baixo /></button><div className="sub">{m.sub.map((s) => <a key={s.href} href={s.href}>{s.nome}</a>)}</div></>
          : <a href={m.href}>{m.nome}</a>}</li>)}</ul></nav>
      </div>
      <div className="topo-dir">
        <a className="entrar" href={fora.href}><Pessoa />{fora.nome}</a>
        <button className="icone-bt" aria-label="Buscar" onClick={() => caixa.current?.showModal()}><Lupa /></button>
        <button className="icone-bt" aria-label="Abrir menu" onClick={() => gaveta.current?.showModal()}><Barras /></button>
      </div>
    </div>
    <dialog className="gaveta" ref={gaveta} onClick={fundo} aria-label="Menu">
      <div className="linha"><span className="logo">{logo}</span><button className="fechar" aria-label="Fechar menu" onClick={fechar}><Xis /></button></div>
      <nav>{menu.flatMap((m) => m.sub ?? [m]).map((m) => <a key={m.href + m.nome} href={m.href} onClick={fechar}>{m.nome}<Seta /></a>)}</nav>
      <p>{sobre}</p>
      <a className="bt" style={{ width: '100%' }} href={fora.href}>{fora.nome}<Seta /></a>
    </dialog>
    <dialog className="busca" ref={caixa} onClick={fundo} aria-label="Busca">
      <form onSubmit={(e) => { e.preventDefault(); const q = String(new FormData(e.currentTarget).get('q') ?? '').trim(); caixa.current?.close(); ir.push(`${busca.rota}${q ? `?q=${encodeURIComponent(q)}` : ''}`) }}>
        <input name="q" type="search" placeholder={busca.dica} aria-label={busca.dica} autoFocus /><button className="icone-bt" aria-label="Buscar"><Lupa /></button>
      </form>
    </dialog>
  </header>
}

export interface Aba { nome: string; texto: string; itens: string[]; imagem: string; alt: string; href: string; botao: string }
export function Abas({ abas, visto }: { abas: Aba[]; visto: React.ReactNode }) {
  const [n, setN] = useState(Math.min(1, abas.length - 1)), a = abas[n]
  const tecla = (e: React.KeyboardEvent) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const k = (n + d + abas.length) % abas.length; setN(k); document.getElementById(`aba-${k}`)?.focus() } }
  return <div className="sobre-area surge">
    <div className="abas" role="tablist" onKeyDown={tecla}>{abas.map((x, i) => <button key={x.nome} id={`aba-${i}`} role="tab" aria-selected={i === n} aria-controls="aba-corpo" tabIndex={i === n ? 0 : -1} className="aba" onClick={() => setN(i)}>{x.nome}</button>)}</div>
    <div className="aba-corpo entra" id="aba-corpo" role="tabpanel" aria-labelledby={`aba-${n}`} key={n}>
      <div className="aba-txt"><p>{a.texto}</p><ul>{a.itens.map((i) => <li key={i}>{visto}<span>{i}</span></li>)}</ul><a className="bt" href={a.href}>{a.botao}<Seta /></a></div>
      <div className="aba-img"><img src={a.imagem} alt={a.alt} loading="lazy" /></div>
    </div>
  </div>
}

export function Conta({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    let q = 0
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(); const passo = (t: number) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = String(Math.round(valor * (1 - (1 - k) ** 3))); if (k < 1) q = requestAnimationFrame(passo) }; q = requestAnimationFrame(passo) })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(q); el.textContent = String(valor) }
  }, [valor])
  return <span ref={ref}>{valor}</span>
}

export interface Plano { nome: string; nota: string; numero: string; itens: string[]; href: string; botao: string }
export function Planos({ jeitos, titulo, icone, visto }: { jeitos: Array<{ nome: string; planos: Plano[] }>; titulo: React.ReactNode; icone: React.ReactNode; visto: React.ReactNode }) {
  const [j, setJ] = useState(0)
  return <>
    <div className="cab-planos">{titulo}<div className="chaves" role="group" aria-label="Como agrupar">{jeitos.map((x, i) => <button key={x.nome} aria-pressed={i === j} onClick={() => setJ(i)}>{x.nome}</button>)}</div></div>
    <div className="planos entra" key={j}>{jeitos[j].planos.map((p) => <article className="plano" key={p.nome}>
      <span className="ic">{icone}</span><h3>{p.nome}</h3><p>{p.nota}</p><p className="num">{p.numero}</p>
      <ul>{p.itens.map((i) => <li key={i}>{visto}<span>{i}</span></li>)}</ul><a className="bt" href={p.href}>{p.botao}<Seta /></a>
    </article>)}</div>
  </>
}
