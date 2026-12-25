// Os dados vêm do Portal de sistemas, só leitura. O Portal entrega apenas nome, descrição, endereço, ícone e imagem.
export const PORTAL = process.env.PORTAL_URL || 'https://sistemas.estevamsouza.com.br'
export const SITE = process.env.NEXT_PUBLIC_SITE || 'https://projetos.sysresearch.com.br'
export interface Sistema { id: string; nome: string; url: string; categoria: string; grupo: string; area: string; descricao: string; pede_senha: boolean; icone: string | null; imagem: string | null }
export interface Lista { titulo: string; recado: string; sistemas: Sistema[] }

async function ler(codigo: string, init: RequestInit): Promise<Lista | null> {
  const r = await fetch(`${PORTAL}/publico/vitrine/${codigo}`, { ...init, signal: AbortSignal.timeout(9000) })
  if (r.status === 404) return null
  if (!r.ok) throw new Error(`O Portal respondeu ${r.status}`)
  const l = await r.json() as Lista
  const abs = (u: string | null) => u && PORTAL + u
  return { ...l, sistemas: l.sistemas.filter((s) => /^https?:\/\//.test(s.url)).map((s) => ({ ...s, icone: abs(s.icone), imagem: abs(s.imagem) })) }
}
/** Lista da página inicial: guardada por 5 minutos. Se o Portal cair, a última página pronta continua no ar. */
export async function listaDoSite(): Promise<Lista> {
  const l = await ler('site', { next: { revalidate: 300 } })
  if (!l) throw new Error('Nenhuma lista foi escolhida para o site no Portal')
  return l
}
export const listaDoLink = (codigo: string, visitante: string) => ler(codigo, { cache: 'no-store', headers: visitante ? { 'x-visitante': visitante.replace(/[^\x20-\x7e]/g, '').slice(0, 200) } : {} })
export const porGrupo = (l: Sistema[], campo: 'grupo' | 'area' = 'grupo') => { const m = new Map<string, Sistema[]>(); for (const s of l) { const k = s[campo] || 'Outros'; m.set(k, [...(m.get(k) ?? []), s]) } return [...m] }
export const dominio = (u: string) => new URL(u).host.replace(/^www\./, '')
