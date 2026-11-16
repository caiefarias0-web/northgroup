# Northgroup — Immersive 3D Web Experience

## Resultados

- [x] Hero com campo visual tecnológico 3D leve, objetos flutuantes, profundidade e entrada animada.
- [x] Parallax de cursor e scroll aplicado aos objetos, órbitas e cartões decorativos selecionados.
- [x] Animações de scroll distribuídas pelo hero, diagnóstico, serviços, manifesto e CTA final através do reveal existente e do novo campo imersivo.
- [x] Tipografia cinética subtil com entrada palavra a palavra, sem alterar o texto comercial nem prejudicar a legibilidade.
- [x] Serviços preservados e enriquecidos com microinterações de perspectiva/tilt sem substituir funcionalidades.
- [x] Responsividade completa, fallback mobile, carregamento sem dependências novas e respeito por `prefers-reduced-motion`.
- [x] Validação de sintaxe, servidor estático, manifesto de rota, assets e links/fallback do Instagram.

## Estratégia técnica

A implementação usa Canvas 2D, CSS 3D e JavaScript nativo em vez de adicionar Three.js ou GSAP ao site estático. O campo de partículas pausa quando o hero sai do viewport, usa menos partículas em mobile e é reduzido quando o visitante prefere menos movimento.
