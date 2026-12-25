# Projetos

Site público de https://sistemas.estevamsouza.com.br: mostra os sistemas de Estevam Souza e abre os links que o Portal cria.

| Endereço | O que é |
|---|---|
| `/` | página inicial, com a lista marcada como "No site" no Portal |
| `/sistemas` | lista completa, com busca e filtro (`?q=`, `?grupo=`, `?area=`) |
| `/v/<código>` | link particular criado em Compartilhar, no Portal; fora dos buscadores |

- Next.js 16, sem banco. Os dados vêm de `PORTAL_URL/publico/vitrine/<código>` (padrão: o portal de produção), que entrega só nome, descrição, endereço, ícone e imagem.
- A página inicial se refaz a cada 5 minutos. Se o Portal cair, a última versão continua no ar.
- Desenho: modelo "AIForge" (`pagecloner_aiforge_baseecom_com_1798233291610 2`), reescrito aqui. Medidas e cores em `app/globals.css`; seções em `components/secoes.tsx`. A galeria da faculdade usa a mesma base.
- Publicar: `vercel --prod` de uma cópia limpa, projeto `projetos-estevam` no time `sistemas-c993`.
