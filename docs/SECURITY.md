# Revisão de segurança — North Group

Data da revisão: 2026-11-29

## Escopo

Foram examinados todos os arquivos versionados do repositório (excluindo `node_modules/`, `dist/` e `.git/`), incluindo `index.html`, módulos JavaScript, CSS, arquivos de configuração, documentação e metadados SEO.

## Resultado

**Nenhuma credencial real exposta foi encontrada.** Não há chaves de API, tokens, senhas, `client_secret`, chaves privadas, arquivos `.env` versionados nem dados pessoais desnecessários no código.

### Verificações realizadas

| Verificação | Resultado |
| --- | --- |
| Padrões `api_key`, `secret`, `token`, `password`, `Bearer`, `ghp_`, `AIza`, `AKIA`, `private_key` | Nenhum valor sensível; apenas ocorrências em texto de marketing/CSS |
| Arquivos `.env*` versionados | Nenhum |
| Arquivos de backup/sobra (`.bak`, `.old`, `.tmp`, `.orig`, `Thumbs.db`, etc.) | Nenhum |
| Chaves de API no frontend | Nenhuma; único destino externo é `https://ig.me/m/<handle>` |
| Dados de localização enviados a terceiros | Não — a região é inferida somente pelo `Intl.DateTimeFormat().resolvedOptions().timeZone` |
| Abertura de links externos | Usa `window.open(..., '_blank', 'noopener,noreferrer')` |
| Arquivos sensíveis no Git | Nenhum identificado |
| Dependências | Versões fixadas em `package.json`/`package-lock.json`; ver item "Atenção" abaixo |

## Atenção

- **`public/vendor/gsap.min.js`** é uma cópia local do GSAP 3.13 distribuída com o site. É um arquivo público de biblioteca, sem segredos. Vale avaliar se ainda é necessário, pois o `site-bootstrap.js` o carrega sob demanda e `package.json` também declara `gsap` como dependência.
- **Dependências vulneráveis:** não foi executada uma auditoria automatizada (`npm audit`) nesta revisão. Recomenda-se rodar `npm audit --omit=dev` periodicamente e atualizar versões conforme necessário.
- **URL de deploy:** os metadados e arquivos SEO apontam para `https://northgroup.vercel.app/`, domínio de produção verificado na Vercel. Trata-se de uma URL pública, não uma credencial. Se o domínio mudar no futuro, atualizar `index.html`, `sitemap.xml`, `robots.txt`, `manus-routes.json`, `README.md` e este documento.

## Configuração de exemplo

O projeto não usa variáveis de ambiente. Ainda assim, um arquivo `.env.example` foi adicionado para documentar essa condição e orientar futuras versões: ele contém **apenas comentários**, sem valores secretos.

Nunca versionar um `.env` real. O padrão `.env*` está bloqueado no `.gitignore`.

## Se uma credencial real for encontrada no futuro

1. Revogar/impedir a credencial imediatamente na ferramenta de origem.
2. Gerar uma nova credencial e armazená-la apenas em variáveis de ambiente ou cofre de segredos.
3. Remover o valor do histórico do Git com uma ferramenta apropriada (por exemplo, `git filter-repo`) e avisar o proprietário.
4. Atualizar este documento com o que aconteceu, sem registrar o valor secreto.
