# North Group — Technology & Strategy

Landing page estática da North Group, agora com um hero 3D em camadas construído em SVG/CSS e motion compositor-friendly. A implementação continua sem framework: Vite serve `public/` como raiz para preservar a configuração histórica da Vercel, enquanto `vercel.json` também permite o build padrão com output em `dist/`.

## Estrutura

- `public/index.html`: conteúdo existente, rotas, diagnóstico, serviços, contato via Instagram, SEO e rodapé.
- `public/styles/`: `tokens.css`, `base.css`, `nav.css`, `hero.css`, `fecho.css` e compatibilidade legada.
- `public/data/content.js`: textos multilíngues existentes e copy do hero/fecho.
- `public/sections/`: nav, hero e fechamento como módulos separados.
- `public/motion/`: camadas, palco, entrada GSAP, HUD, nav e grão de filme.
- `scripts/visual-check.mjs`: screenshots Playwright desktop/mobile, console, overflow e pontos de saída.
- `public/robots.txt`, `public/sitemap.xml` e `public/manus-routes.json`: mantidos.

## Desenvolvimento e validação

```bash
npm install
npm run dev
npm run build
node scripts/visual-check.mjs
```

O visual-check cobre 1456×840 e 390×844, espera a entrada de 5 segundos, captura os pontos 15/30/45/62/80% (desktop), 45% (mobile) e o fechamento, e falha visivelmente em erros de console ou overflow horizontal.

## Deploy na Vercel

O projeto pode continuar com `public` como Root Directory no projeto Vercel atual. Para uma configuração Vercel baseada na raiz do repositório, `vercel.json` usa `npm run build` e publica `dist/`. O preview é gerado automaticamente a partir da branch/PR.
