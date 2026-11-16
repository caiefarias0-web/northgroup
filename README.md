# North Group — Technology & Strategy

Landing page estática da North Group, construída com HTML, CSS e JavaScript modular, servida pelo Vite.

## Estrutura do projeto

- `public/index.html`: página principal e conteúdo estrutural.
- `public/site-bootstrap.js`: ponto de entrada que monta a página, idioma, diagnóstico e interações.
- `public/content/site-copy.js`: textos e conteúdo multilíngue.
- `public/components/`: blocos renderizados da interface (hero, navegação, fecho e ícones).
- `public/animations/`: camadas, entrada, palco, HUD, navegação e grão visual.
- `public/styles/`: tokens, base, navegação, hero, fecho, compatibilidade legada e efeitos imersivos.
- `public/assets/icons/`: ícones SVG usados pelos serviços.
- `public/fonts/`: fontes locais.
- `public/vendor/`: dependências JavaScript distribuídas diretamente com o site.
- `scripts/visual-check.mjs`: validação visual e de overflow com Playwright.
- `docs/`: documentação de manutenção e plano visual.

## Desenvolvimento e validação

```bash
npm install
npm run dev
npm run build
node scripts/visual-check.mjs
```

O site mantém a configuração atual da Vercel e as rotas/ficheiros SEO em `public/robots.txt`, `public/sitemap.xml` e `public/manus-routes.json`.
