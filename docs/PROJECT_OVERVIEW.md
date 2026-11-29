# Visão geral do projeto — North Group

Este documento resume o estado atual do repositório para consulta rápida de quem for mantê-lo ou apresentá-lo.

## Identidade

| Item | Valor |
| --- | --- |
| Nome | North Group — Technology & Strategy |
| Tipo | Landing page institucional estática |
| Domínio de demonstração | https://northgroup-jdt8vzvq.manus.space/ |
| Contato integrado | Instagram `@northgroup.tech` via `https://ig.me/m/northgroup.tech` |
| Repositório | https://github.com/caiefarias0-web/northgroup |
| Visibilidade | Privado (conforme decisão do proprietário) |

## Serviços apresentados no site

1. Automação de atendimento com IA
2. Excel inteligente e dashboards
3. Dashboards em Power BI
4. Landing pages e sites
5. Design para redes sociais
6. Google Meu Negócio
7. Formulários Google e links inteligentes

## Idiomas

O conteúdo existe em `pt-BR` (padrão), `pt-PT` e `es-ES`. A seleção pode vir da URL (`?lang=pt-PT`), de `localStorage` (`northgroup-language`) ou do padrão `pt-BR`.

## Fluxo principal

1. O visitante acessa a página e o `site-bootstrap.js` renderiza navegação, hero e fecho a partir dos módulos em `components/`.
2. Textos vêm de `content/site-copy.js` (versão legada) e `content/site-copy.js`/`sceneCopy` (versão imersiva).
3. O visitante marca itens no diagnóstico rápido ou clica em um serviço.
4. O clique monta uma mensagem contextual e abre o Instagram com texto pré-preenchido, copiando a mensagem para a área de transferência.
5. O idioma e a região inferida pelo fuso horário ajustam os textos exibidos.

## Tecnologias e versões

Conferidas em `package.json`:

- Vite `7.2.2`
- GSAP `3.13.0`
- `@fontsource-variable/archivo` `5.2.8`
- `@fontsource/ibm-plex-mono` `5.2.6`
- `@playwright/test` `1.65.1` (desenvolvimento)

## Observações de manutenção

- Não alterar textos comerciais nem a ordem dos serviços sem revisar `content/site-copy.js` **e** o HTML estático em `index.html`, que contém uma versão legada do conteúdo.
- A configuração de deploy na Vercel já existe; não foi modificada nesta organização.
- O `.gitignore` cobre `node_modules/`, `dist/`, `.env*`, logs e arquivos do sistema operacional.
