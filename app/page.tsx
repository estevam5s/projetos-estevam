import { Casca } from '@/components/casca'
import { Abertura, Cartelas, Larga, Mensagem, Mosaico, Perguntas, Selecionados, Servicos, Sobre, Titulo, type Item } from '@/components/secoes'
import { Marca } from '@/components/logo'
import { dominio, listaDoSite, porGrupo, SITE, type Sistema } from '@/lib/portal'
export const revalidate = 300

const TEXTOS: Record<string, string> = {
  'Sistemas na nuvem': 'Produtos que rodam no navegador e cuidam de um trabalho do começo ao fim: vendas, finanças, estudos, atendimento e carreira.',
  'Pedacinho do Céu': 'O restaurante da família em Florianópolis usa estes sistemas no dia a dia: cardápio, reservas, estoque, equipe e vendas.',
  Ferramentas: 'Programas menores, feitos para resolver uma tarefa específica no computador, na TV ou no editor de código.',
  'Linguagem de programação': 'Uma linguagem própria, com documentação, exercícios e um lugar para testar no navegador.',
  IDE: 'Um editor de código para o computador, com uma equipe de agentes de IA que trabalha no projeto junto com você.',
  'Prefeitura de Florianópolis': 'Sistemas feitos no trabalho com tecnologia na prefeitura.',
  Acadêmicos: 'Projetos que nasceram na faculdade e continuam no ar.',
  Pessoais: 'Sites pessoais e experiências de desenho e animação.',
  'Feitos para clientes': 'Sites e painéis sob medida para quem atende o público.',
}
const texto = (g: string) => TEXTOS[g] ?? 'Outros sistemas desta lista, com o endereço de cada um.'
const rota = (g: string) => `/sistemas?grupo=${encodeURIComponent(g)}`

export default async function Inicio() {
  const { sistemas } = await listaDoSite()
  const com = sistemas.filter((s) => s.imagem), grupos = porGrupo(sistemas), fotos = com.map((s) => s.imagem!)
  const achar = (...nomes: string[]) => nomes.map((n) => com.find((s) => s.nome === n)).filter((s): s is Sistema => !!s)
  const item = (s: Sistema): Item => ({ nome: s.nome, texto: s.descricao || `Aberto em ${dominio(s.url)}.`, imagem: s.imagem!, alt: s.nome, href: s.url, elo: 'Abrir o sistema', selo: s.grupo })
  const completar = (l: Sistema[], n: number, fora: Sistema[] = []) => [...l, ...com.filter((s) => !l.includes(s) && !fora.includes(s))].slice(0, n)
  const destaques = completar(achar('Tempero PDV', 'Aft', 'PyTrack'), 3), servicos = completar(achar('ZapFunnel', 'FinFlow', 'Encaixe', 'ConcursoWeb'), 4, destaques)
  const comFoto = grupos.filter(([, l]) => l.some((s) => s.imagem)), abas = ['Pedacinho do Céu', 'Sistemas na nuvem', 'Ferramentas'].map((g) => comFoto.find(([n]) => n === g)).filter((g) => !!g)
  const cartelas = (campo: 'grupo' | 'area') => porGrupo(sistemas, campo).sort((a, b) => b[1].length - a[1].length).slice(0, 4).map(([g, l]) => ({ nome: g, nota: l.length === 1 ? 'Sistema nesta lista' : 'Sistemas nesta lista', numero: String(l.length), itens: l.slice(0, 4).map((s) => s.nome), href: campo === 'grupo' ? rota(g) : `/sistemas?area=${encodeURIComponent(g)}`, botao: 'Ver a lista' }))
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Projetos de Estevam Souza', url: SITE, inLanguage: 'pt-BR', author: { '@type': 'Person', name: 'Estevam Souza', url: 'https://www.estevamsouza.com.br' }, mainEntity: { '@type': 'ItemList', numberOfItems: sistemas.length, itemListElement: sistemas.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.nome, url: s.url })) } }
  return <Casca>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    <Abertura sobre="Estevam Souza" um="Sistemas" pilula={fotos[0]} forte="No ar" fina="agora" fundo={<Mosaico fotos={fotos} />} />
    <Sobre titulo={<Titulo recuo rotulo="O que tem aqui" um="Do restaurante ao código" dois={<>tudo com <b>endereço</b> para abrir</>} />}
      abas={abas.map(([g, l]) => ({ nome: g === 'Sistemas na nuvem' ? 'Na nuvem' : g === 'Pedacinho do Céu' ? 'Restaurante' : g, texto: texto(g), itens: l.slice(0, 3).map((s) => s.nome), imagem: l.find((s) => s.imagem)!.imagem!, alt: `Tela de ${l.find((s) => s.imagem)!.nome}`, href: rota(g), botao: 'Ver todos' }))}
      contas={[{ n: sistemas.length, nome: 'Sistemas na lista' }, { n: grupos.length, nome: 'Categorias' }, { n: new Set(sistemas.map((s) => dominio(s.url))).size, nome: 'Endereços próprios' }]} />
    <Servicos titulo={<Titulo centro rotulo="Para começar" um="Quatro que resolvem" dois={<>um <b>trabalho</b> inteiro</>} />} itens={servicos.map(item)} />
    <Selecionados um="Projetos" dois="em destaque" itens={destaques.map(item)} />
    <Perguntas titulo={<Titulo rotulo="Antes de abrir" um="Dúvidas de quem" dois={<><b>chega</b> pela primeira vez</>} />} fotos={[fotos[8] ?? fotos[0], fotos[5] ?? fotos[0]]} itens={[
      { p: 'Preciso criar uma conta?', r: 'Para ver os sites, não. Vários sistemas pedem conta para usar o painel, e parte deles está com o cadastro fechado: nesses, a entrada é por convite.' },
      { p: 'Os sistemas funcionam de verdade?', r: 'Sim. Cada cartão leva ao endereço em que o sistema roda. Os que pedem usuário e senha logo na abertura têm um aviso no cartão.' },
      { p: 'De onde vem esta lista?', r: 'Do portal onde o Estevam cuida dos sistemas. Ele escolhe o que aparece aqui, e a página se atualiza sozinha em até cinco minutos.' },
    ]} />
    <Larga><Mosaico fotos={[...fotos].reverse()} linhas={2} /></Larga>
    <Cartelas icone={<Marca />} titulo={<Titulo recuo rotulo="Por onde ir" um="Escolha pelo assunto" dois={<>ou pelo <b>tipo</b> de projeto</>} />} jeitos={[{ nome: 'Tipo', planos: cartelas('area') }, { nome: 'Assunto', planos: cartelas('grupo') }].reverse()} />
    <Mensagem um="Quer um assim" dois="mande sua" forte="mensagem" botao="Conversar" href="https://www.estevamsouza.com.br/#contact" texto="Conte o que você precisa resolver e em que prazo. O contato é direto com quem escreve o código, pelo site pessoal do Estevam." marcas={sistemas.filter((s) => s.icone).slice(0, 18)} />
  </Casca>
}
