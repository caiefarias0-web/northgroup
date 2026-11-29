# North Group — Technology & Strategy

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.13-0AE048?logo=greensock&logoColor=white)

Landing page institucional da **North Group**, uma empresa de tecnologia e estratégia que oferece automação com IA, dashboards, Excel inteligente, presença digital e design para redes sociais.

> **Demonstração online:** https://northgroup-jdt8vzvq.manus.space/

---

## Índice

- [Sobre o projeto](#sobre-o-projeto)
- [Objetivo e problema resolvido](#objetivo-e-problema-resolvido)
- [Principais funcionalidades](#principais-funcionalidades)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Capturas de tela](#capturas-de-tela)
- [Instalação](#instalação)
- [Execução](#execução)
- [Validação visual](#validação-visual)
- [Desenvolvimento e melhorias futuras](#desenvolvimento-e-melhorias-futuras)
- [Segurança](#segurança)
- [Licença](#licença)

---

## Sobre o projeto

Trata-se de um site estático de apresentação comercial, com foco em performance, acessibilidade e uma experiência visual imersiva. O conteúdo é multilíngue (**português do Brasil, português de Portugal e espanhol**) e a interface se adapta ao idioma selecionado pelo visitante.

A página foi construída com HTML semântico, CSS modular e JavaScript nativo organizado em módulos (componentes de interface, textos e camadas de animação). O Vite é usado apenas como servidor de desenvolvimento e ferramenta de build; não há framework ou backend.

## Objetivo e problema resolvido

Muitas empresas pequenas perdem tempo e oportunidades por dependerem de processos manuais, planilhas desorganizadas e ausência de indicadores claros. A North Group atua exatamente nesse ponto: identificar gargalos operacionais e propor sistemas simples de automação e visualização de dados.

O site foi criado para:

- Apresentar os serviços da empresa de forma clara e profissional.
- Qualificar visitantes por meio de um **diagnóstico rápido interativo** (4 perguntas sobre dores comuns do negócio).
- Direcionar o visitante ao Instagram da empresa com uma mensagem pré-preenchida, que varia conforme o serviço ou as dores selecionadas.
- Oferecer a mesma experiência em três idiomas e em dispositivos móveis.

## Principais funcionalidades

- **Seletor de idioma** com detecção por query string (`?lang=`), persistência em `localStorage` e fallback para `pt-BR`.
- **Diagnóstico rápido**: o visitante marca os problemas que reconhece e recebe uma leitura inicial personalizada.
- **CTA contextuais**: cada serviço e o diagnóstico abrem o Instagram com uma mensagem específica, copiando o texto para a área de transferência.
- **Bússola/norte local**: o cabeçalho exibe a região inferida a partir do fuso horário do dispositivo, sem solicitar permissão de localização e sem enviar dados a terceiros.
- **Experiência imersiva**: campo de partículas em Canvas 2D, parallax de cursor/scroll, tilt nos cartões, entradas cinematográficas e grão visual.
- **Acessibilidade e resiliência**: respeito a `prefers-reduced-motion`, versão simplificada no mobile e animações que não bloqueiam cliques ou navegação.
- **SEO**: `robots.txt`, `sitemap.xml`, `manus-routes.json`, metadados Open Graph/Twitter e tags `hreflang`.

> Os serviços anunciados no site são: automação de atendimento com IA, Excel inteligente e dashboards, dashboards em Power BI, landing pages e sites, design para redes sociais, Google Meu Negócio e formulários/links inteligentes.

## Tecnologias utilizadas

| Camada | Tecnologia | Uso |
| --- | --- | --- |
| Estrutura | HTML5 | Página semântica e conteúdo estático |
| Estilo | CSS3 (tokens, base, nav, hero, fecho, effects) | Design system, responsividade e animações 3D em CSS |
| Lógica | JavaScript (ES Modules) | Componentes, idioma, diagnóstico, integração com Instagram |
| Animação | GSAP 3.13 (distribuído localmente em `public/vendor/`) | Suporte a animações da interface |
| Build/dev | Vite 7.2 | Servidor local e geração de `dist/` |
| Fontes | Archivo Variable e IBM Plex Mono (`@fontsource`) | Tipografia editorial e monospace |
| Validação | Playwright (`@playwright/test`) | Verificação visual e de overflow |
| Deploy | Vercel (configuração existente no repositório) | Publicação do site |

Não há backend, banco de dados, autenticação ou chamadas a APIs pagas. O único destino externo é o Instagram da empresa (`https://ig.me/m/northgroup.tech`).

## Estrutura do projeto

```text
northgroup/
├── public/                      # Raiz do site (Vite root)
│   ├── index.html               # Página principal e metadados SEO
│   ├── site-bootstrap.js        # Entry point: idioma, diagnóstico, interações
│   ├── visitor-north.js         # Inferência de região pelo fuso horário
│   ├── components/              # Blocos renderizados (nav, hero, fecho, ícones)
│   ├── content/                 # Textos e conteúdo multilíngue
│   ├── animations/              # Camadas, palco, entrada, HUD, navegação, grão
│   ├── styles/                  # Tokens, base, nav, hero, fecho, legado, efeitos
│   ├── assets/icons/            # Ícones SVG (Excel, Power BI, Google Maps, redes)
│   ├── fonts/                   # Fontes locais (.woff2)
│   ├── vendor/                  # GSAP distribuído com o site
│   ├── robots.txt
│   ├── sitemap.xml
│   └── manus-routes.json
├── scripts/
│   └── visual-check.mjs         # Validação visual com Playwright
├── docs/                        # Documentação de manutenção, design e segurança
├── vite.config.js               # root: public, outDir: dist
├── package.json
└── package-lock.json
```

## Capturas de tela

Ainda não há capturas de tela versionadas neste repositório. Quando forem adicionadas, devem ficar em `screenshots/` e ser referenciadas aqui. Enquanto isso, use a demonstração online: https://northgroup-jdt8vzvq.manus.space/

## Instalação

Pré-requisitos: **Node.js 20+** e npm.

```bash
git clone https://github.com/caiefarias0-web/northgroup.git
cd northgroup
npm install
```

> O projeto não usa variáveis de ambiente. Não é necessário criar um `.env` para executá-lo.

## Execução

```bash
npm run dev       # servidor de desenvolvimento em http://localhost:4173
npm run build     # gera a pasta dist/
npm run preview   # serve o build gerado em http://localhost:4173
```

O Vite está configurado com `root: 'public'` e `publicDir: false`; os arquivos da raiz `public/` são servidos diretamente e o build é gravado em `dist/`.

## Validação visual

```bash
node scripts/visual-check.mjs
```

O script usa Playwright para conferir a renderização e possíveis overflows. Se os navegadores do Playwright não estiverem instalados, execute `npx playwright install chromium` antes.

## Desenvolvimento e melhorias futuras

Documentação de manutenção e direção visual:

- [`docs/design-plan.md`](docs/design-plan.md) — direção estética e princípios de implementação.
- [`docs/maintenance-checklist.md`](docs/maintenance-checklist.md) — checklist de validação.
- [`docs/SECURITY.md`](docs/SECURITY.md) — revisão de segurança e boas práticas.

Melhorias sugeridas (não implementadas nesta versão):

1. Adicionar capturas de tela reais ao repositório e exibi-las neste README.
2. Substituir o link de deploy provisório (`*.manus.space`) por domínio definitivo no `index.html`, `sitemap.xml`, `robots.txt`, metadados OG/Twitter e `manus-routes.json`.
3. Adicionar testes automatizados de idioma e do fluxo de diagnóstico.
4. Configurar um fluxo de CI para build e verificação visual a cada push.
5. Avaliar a necessidade do arquivo `public/vendor/gsap.min.js`, hoje distribuído localmente mas não referenciado diretamente pelo HTML (o bootstrap o carrega sob demanda).

## Segurança

Este é um site estático sem credenciais, backend ou variáveis secretas. A revisão de segurança não encontrou chaves de API, tokens, senhas ou arquivos `.env` versionados. O CTA externo usa `window.open(..., 'noopener,noreferrer')`. Detalhes em [`docs/SECURITY.md`](docs/SECURITY.md).

## Licença

Não foi definida uma licença de código aberto para este projeto. Todos os direitos reservados à North Group.
