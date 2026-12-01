# Chapada Diamantina Oficial — site

Site institucional da **Chapada Diamantina Oficial** (@chapada_diamantina_oficial), do guia **Wendell Junior**.
Desenvolvido pela **TS Digital** (Seabra/BA).

Site estático, mobile-first, sem dependências de front-end. Os botões de reserva montam a mensagem e abrem o WhatsApp do guia.

## Estrutura

```
index.html                      home
quem-e-wendell.html             biografia e galeria da família
encante-se.html                 galeria de 34 fotos + "Quem viajou com a gente"
roteiros/
  chapada-completa.html
  vale-do-pati-3-dias.html
  vale-do-pati-5-dias.html
  chapada-classica-4-dias.html
  rotas-cristais-3-dias.html
  rotas-das-cachoeiras-2-dias.html
  passeios-leves-4-dias.html
  lencois-vale-do-capao-4-dias.html
  roteiro-vip-4-dias.html
  passeios-1-dia.html
assets/
  css/style.css                 design system e componentes
  js/roteiros-data.js           fonte única de dados (roteiros, passeios, cidades)
  js/main.js                    filtros, carrosséis, modal, lightbox, FAQ
  img/                          fotos otimizadas (webp + jpg de perfil)
tools/
  build-pages.js                gera as 10 páginas de roteiro a partir dos dados
  check-site.js                 links, imagens, IDs, JSON-LD e acessibilidade
  runtime-check.js              auditoria em Chrome headless (overflow, alvos, imagens)
  interaction-check.js          testes de filtro, menu, modal, review, FAQ, lightbox
  shot.js                       captura de tela por viewport
```

## Design plan (10 linhas)

1. Verde profundo como base institucional, teal para links e apoio, laranja quente só em CTA e preço.
2. Tipografia editorial: Fraunces nos títulos, Archivo no texto; escala fluida com `clamp()`.
3. Mobile-first a partir de 360 px, com gutter de 1 rem e alvos de toque de no mínimo 44 px.
4. Cards de roteiro com carrossel de fotos, nome, 3 chips, preço em destaque e 4–5 inclusos visíveis.
5. Conteúdo longo vira título + apoio curto + acordeões nativos `<details>/<summary>`.
6. Superfícies claras contínuas, bordas de 1 px e sombra apenas nos cards de roteiro e reserva.
7. Home na ordem: hero, números, Wendell, bases, roteiros, passeios de 1 dia, diferenciais, avaliações, FAQ e CTA.
8. Páginas de roteiro com hero estático, dia a dia, inclusos, bom saber e reserva sticky no desktop.
9. Interações em JS puro com scroll-snap, teclado, foco visível, ARIA e respeito a `prefers-reduced-motion`.
10. SEO com title/description, Open Graph, canonical, JSON-LD de negócio e Product por roteiro.

## Conteúdo e manutenção

- **Fonte única:** edite `assets/js/roteiros-data.js` (textos, preços, fotos, cidades, passeios de 1 dia).
- **Páginas de roteiro:** depois de alterar os dados, rode `node tools/build-pages.js` para regerar as 10 páginas.
- **Home:** os cards de roteiro e a lista de passeios são renderizados por `assets/js/main.js`; o restante é HTML estático para SEO.
- **WhatsApp:** número e mensagens ficam em `SITE`/`waLink()` no arquivo de dados.
- **Deploy:** importar o repositório na Vercel. O site não precisa de build; publique a raiz do projeto.
- **Domínio:** `https://chapadadiamantinaoficial.com.br` (canonical e JSON-LD).

## Verificações

```bash
node tools/check-site.js
node tools/runtime-check.js 360 800
node tools/runtime-check.js 768 900
node tools/runtime-check.js 1280 900
node tools/interaction-check.js
```

As capturas ficam em `tools/screens/` (ignorado pelo Git).

## Histórico

- **v0.1–v0.4 (16/11/2026):** prévias da home, ajustes de cor, foto real do guia, WhatsApp e remoção da seção de pousadas.
- **v1.0 (01/12/2026):** reconstrução multi-página. Conteúdo integral preservado, 9 roteiros + 10ª página de passeios de 1 dia, galerias, SEO, acessibilidade e auditorias em 360/768/1280 px.
