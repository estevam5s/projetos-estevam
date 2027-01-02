'use client'
// Chat de atendimento: botão, janela e cores vêm do serviço central (portal-sistemas/chat); as mensagens caem no canal deste site no Chatwoot.
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
const SCRIPT = 'https://sistemas.estevamsouza.com.br/chat/projetos.js'
type Central = { mostrar: () => void; esconder: () => void }
const central = () => (window as unknown as { chatSistema?: Central }).chatSistema
export default function ChatSistema() {
  const aqui = !usePathname().startsWith('/v/') // link particular fica sem o botão
  useEffect(() => {
    if (!aqui) return
    const pronto = () => central()?.mostrar()
    if (central()) pronto()
    else {
      window.addEventListener('chat:pronto', pronto, { once: true })
      if (!document.querySelector(`script[src="${SCRIPT}"]`)) document.body.append(Object.assign(document.createElement('script'), { src: SCRIPT, async: true }))
    }
    return () => { window.removeEventListener('chat:pronto', pronto); central()?.esconder() }
  }, [aqui])
  return null
}
