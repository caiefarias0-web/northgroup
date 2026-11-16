# Northgroup — Immersive 3D Web Experience

## Direção

Modernizar a experiência visual do site estático existente sem reconstruir a marca, alterar textos comerciais ou remover funcionalidades. A direção escolhida é **premium technology signal field**: uma superfície escura, tipografia editorial, verde-lima como sinal de ação, camadas de profundidade e movimento contido inspirado em interfaces de produto tecnológico premium.

## Princípios de design

- Profundidade funcional: movimento e perspectiva reforçam hierarquia, não competem com a leitura.
- Tecnologia abstrata: nós, órbitas, fluxos e painéis, sem robôs ou imagens genéricas.
- Ritmo cinematográfico: entradas suaves, parallax curto e transições ligadas ao scroll.
- Resiliência: efeitos leves, sem dependências novas, e redução automática para mobile/reduced motion.

## Implementação

- `public/index.html`: canvas de partículas/conexões e objetos 3D decorativos no hero; atributos de profundidade nos elementos existentes.
- `public/styles/immersive-effects.css`: camadas 3D, materiais translúcidos, estados de entrada, tilt visual e media queries.
- `public/site-bootstrap.js`: campo de partículas em Canvas 2D, parallax de cursor/scroll, tilt nos cards de serviços, entrada cinemática e fallback `prefers-reduced-motion`.
- Não usar Three.js/GSAP nesta versão: o site não possui bundler e os efeitos pedidos podem ser implementados com menor custo em JavaScript nativo.

## Guardrails

Preservar header, rodapé, textos, serviços, links, diagnóstico, seletor de idiomas e abertura do Instagram. Nenhuma animação deve bloquear cliques ou a navegação. O mobile recebe uma versão simplificada e o utilizador que prefere menos movimento recebe um modo estático.
