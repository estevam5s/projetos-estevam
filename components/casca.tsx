import type { ReactNode } from 'react'
import { Cabecalho, Efeitos } from './efeitos'
import { Rodape } from './secoes'
import { Logo } from './logo'
import { listaDoSite, porGrupo } from '@/lib/portal'

export async function Casca({ children }: { children: ReactNode }) {
  const { sistemas } = await listaDoSite(), grupos = porGrupo(sistemas), fotos = sistemas.filter((s) => s.imagem)
  const rota = (g: string) => `/sistemas?grupo=${encodeURIComponent(g)}`
  return <><a className="pular" href="#conteudo">Ir para o conteúdo</a><Efeitos />
    <Cabecalho logo={<Logo />} fora={{ nome: 'Área do dono', href: 'https://sistemas.estevamsouza.com.br' }} busca={{ rota: '/sistemas', dica: 'Buscar um sistema' }}
      sobre="Sistemas, sites e ferramentas feitos por Estevam Souza, em Florianópolis."
      menu={[{ nome: 'Início', href: '/' }, { nome: 'Sobre', href: '/#sobre' }, { nome: 'Sistemas', href: '/sistemas', sub: [{ nome: 'Todos', href: '/sistemas' }, ...grupos.map(([g]) => ({ nome: g, href: rota(g) }))] }, { nome: 'Perguntas', href: '/#perguntas' }, { nome: 'Contato', href: '/#contato' }]} />
    <main id="conteudo">{children}</main>
    <Rodape logo={<Logo />} titulo="Procure um sistema" campo={{ rota: '/sistemas', dica: 'Nome ou assunto', texto: 'A lista vem direto do portal onde os sistemas são cuidados. O que muda lá aparece aqui em até cinco minutos.' }}
      colunas={[{ nome: 'Site', elos: [{ nome: 'Início', href: '/' }, { nome: 'Todos os sistemas', href: '/sistemas' }, { nome: 'Perguntas', href: '/#perguntas' }, { nome: 'Privacidade', href: '/privacidade' }] }, { nome: 'Categorias', elos: grupos.slice(0, 5).map(([g]) => ({ nome: g, href: rota(g) })) }]}
      tituloFotos="Alguns deles" fotos={fotos.slice(3, 7).map((s) => ({ src: s.imagem!, href: s.url, alt: s.nome }))} /></>
}
