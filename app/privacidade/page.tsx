import type { Metadata } from 'next'
import { Casca } from '@/components/casca'
export const metadata: Metadata = { title: 'Privacidade', description: 'O que este site registra e o que ele não registra.', alternates: { canonical: '/privacidade' } }
export default function Pagina() {
  return <Casca><section className="capa"><div className="caixa"><h1>Privacidade <span>em poucas linhas</span></h1></div></section><div className="caixa" style={{ paddingBottom: 120 }}><div className="texto">
    <h2>O que é registrado</h2><p>O site conta visitas com um medidor próprio, que fica no servidor do Estevam. Ele guarda a página aberta, a origem do acesso e a região aproximada, sem nome e sem cookie de propaganda.</p>
    <h2>O que não existe aqui</h2><p>Não há cadastro, propaganda ou venda de informação. A busca acontece dentro da própria página.</p>
    <h2>Conversa do chat</h2><p>Se você escrever no chat, ficam guardados o texto, os arquivos que mandar e o e-mail, se você deixar. Serve para responder e retomar o assunto, e fica no servidor de atendimento do Estevam (Chatwoot, na Contabo). O seu navegador guarda só o código da conversa. Não mande senha nem documento.</p>
    <h2>Links para outros sistemas</h2><p>Ao abrir um sistema da lista, valem as regras daquele sistema. Links particulares, criados para uma pessoa ou empresa, não aparecem em buscadores.</p>
    <h2>Seus direitos</h2><p>Para perguntar ou pedir algo sobre os seus dados, como garante a LGPD, use o <a href="https://www.estevamsouza.com.br/#contact">contato do site pessoal</a>.</p>
  </div></div></Casca>
}
