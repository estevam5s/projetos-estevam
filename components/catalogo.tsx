'use client'
import { useMemo, useState } from 'react'
import { dominio, porGrupo, type Sistema } from '@/lib/portal'
import { Seta } from './icones'
const limpo = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export function Catalogo({ sistemas, inicio = {} }: { sistemas: Sistema[]; inicio?: { q?: string; grupo?: string; area?: string } }) {
  const [q, setQ] = useState(inicio.q ?? ''), [g, setG] = useState(inicio.grupo ?? ''), [area, setArea] = useState(inicio.area ?? '')
  const grupos = useMemo(() => porGrupo(sistemas), [sistemas])
  const ver = porGrupo(sistemas.filter((s) => (!g || s.grupo === g) && (!area || s.area === area) && limpo(`${s.nome} ${s.descricao} ${s.grupo} ${s.area} ${dominio(s.url)}`).includes(limpo(q.trim()))))
  return <>
    <div className="filtros"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Buscar entre ${sistemas.length} sistemas`} aria-label="Buscar" />
      {area && <button aria-pressed="true" onClick={() => setArea('')}>{area} ×</button>}
      {grupos.length > 1 && [['', 0] as const, ...grupos.map(([n, l]) => [n, l.length] as const)].map(([n]) => <button key={n || 'todos'} aria-pressed={g === n} onClick={() => setG(n)}>{n || 'Todos'}</button>)}</div>
    <p className="so-leitor" role="status">{ver.reduce((n, [, l]) => n + l.length, 0)} sistemas</p>
    {ver.map(([n, l]) => <section className="grupo" key={n}><h2>{n}<small>{l.length}</small></h2><div className="grade">{l.map((s) => <a className="sis" key={s.id} href={s.url} target="_blank" rel="noopener noreferrer">
      <span className="tela">{s.imagem ? <img src={s.imagem} alt={`Página inicial de ${s.nome}`} loading="lazy" /> : s.icone ? <img className="so" src={s.icone} alt="" loading="lazy" /> : <b className="forte" style={{ fontSize: 60 }}>{s.nome[0]}</b>}</span>
      <span className="corpo"><h3>{s.icone && s.imagem && <img src={s.icone} alt="" loading="lazy" />}{s.nome}<Seta /></h3>{s.descricao && <p>{s.descricao}</p>}<small>{dominio(s.url)}{s.pede_senha && ', pede usuário e senha'}</small></span></a>)}</div></section>)}
    {!ver.length && <p className="vazio">Nada encontrado com essa busca.</p>}
  </>
}
