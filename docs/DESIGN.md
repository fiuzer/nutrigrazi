# DESIGN.md — Graziela Cervilla Nutricionista (HTML/CSS/JS puro)

Especificação visual para refazer a landing page sem framework. O dev implementa seguindo este documento e `docs/TRACKING.md`. Textos, ordem das seções e identidade vêm do site Next.js atual; o que mudou está marcado e justificado (seção 15).

Idioma: `<html lang="pt-BR">`. Convenções: classes em português, estilo BEM simplificado (`.card`, `.card__titulo`, `.card--destaque`), um único CSS (`assets/css/site.css`) com o CSS crítico inline no `<head>` só se ficar abaixo de 14 KB; senão, uma folha única com `<link rel="stylesheet">`.

---

## 1. Público e princípios

- Mulheres de 28 a 50 anos, rotina corrida, chegando pelo celular via Google Ads, muitas vezes já em uso de caneta emagrecedora e com histórico de dietas frustradas. Precisam sentir acolhimento e credibilidade científica, sem estética de clínica fria nem de "fitness agressivo".
- Identidade mantida: verde sálvia + terracota + creme (natural, calmo, "comida de verdade"), serifada Lora nos títulos (humana, editorial) e Inter no texto (limpa, legível em tela pequena), formas orgânicas arredondadas nas fotos.
- Hierarquia: uma ação primária por tela (WhatsApp), uma secundária discreta (teste gratuito). Botão primário sempre sálvia escura, preenchido, em caixa alta; secundário é link sublinhado ou botão branco sobre fundo terracota.
- Mobile first: a maior parte do tráfego é celular de 360 a 412 px de largura. Projete a 360 px e expanda.

---

## 2. Tokens de cor

Contrastes calculados pela fórmula WCAG 2.1 (luminância relativa). Revalide com uma ferramenta antes de entregar. Meta: texto normal ≥ 4,5:1; texto grande (≥ 24 px, ou ≥ 18,66 px bold) e elementos de interface ≥ 3:1.

### 2.1 Variáveis

```css
:root {
  /* Superfícies */
  --cor-creme:      #fdfbf7; /* fundo da página */
  --cor-papel:      #f8f5ee; /* seções alternadas */
  --cor-branco:     #ffffff; /* cards, seções claras */
  --cor-areia:      #f5f1e8; /* chips, formas, citação */
  --cor-linha:      #e7dfd3; /* bordas decorativas (não carregam informação) */
  --cor-noite:      #1f1c19; /* rodapé */

  /* Sálvia (identidade) */
  --cor-sage:       #7a9b7a; /* SÓ decorativo: formas, anéis, bordas. NUNCA texto nem fundo de botão */
  --cor-sage-claro: #9cc09c; /* decorativo */
  --cor-sage-100:   #e8efe6; /* fundo de ícone, hover suave */
  --cor-sage-200:   #d5e2d0; /* decorativo */
  --cor-sage-600:   #567856; /* botão primário (texto branco), switch ligado */
  --cor-sage-700:   #4a684a; /* texto em verde, links, foco, hover do botão */
  --cor-sage-800:   #3d563d; /* botão pressionado */

  /* Terracota */
  --cor-terracota:        #9a5540; /* texto de destaque, fundo do banner do teste */
  --cor-terracota-claro:  #fbeee8; /* texto sobre terracota (parágrafos) */

  /* Texto */
  --cor-tinta:       #2d2d2d; /* títulos e texto principal */
  --cor-texto-suave: #55504a; /* parágrafos secundários */
  --cor-texto-mudo:  #6b655e; /* legendas, contexto dos depoimentos */
  --cor-rodape-texto:#c9c2b8; /* texto no rodapé escuro */

  /* Interação */
  --cor-foco:         #4a684a; /* outline em fundos claros */
  --cor-foco-inverso: #ffffff; /* outline em fundos escuros/terracota */
  --cor-whatsapp:     #128c7e; /* botão flutuante */
  --cor-whatsapp-hover: #0e7266;
}
```

### 2.2 Contrastes verificados

| Combinação | Razão | Uso | AA |
|---|---|---|---|
| tinta `#2d2d2d` sobre creme `#fdfbf7` | ≈ 13,3:1 | texto principal | sim (AAA) |
| texto-suave `#55504a` sobre creme / areia | ≈ 7,7 / 7,1:1 | parágrafos | sim |
| texto-mudo `#6b655e` sobre creme / branco / areia | ≈ 5,6 / 5,8 / 5,1:1 | legendas | sim |
| branco sobre sage-600 `#567856` | ≈ 5,0:1 | botão primário | sim |
| sage-600 sobre creme (botão contra o fundo) | ≈ 4,8:1 | borda/forma do botão (exige 3:1) | sim |
| branco sobre sage-700 `#4a684a` | ≈ 6,2:1 | hover do botão | sim |
| sage-700 sobre creme / areia / branco | ≈ 6,0 / 5,5 / 6,2:1 | links e texto verde | sim |
| terracota `#9a5540` sobre creme / branco / areia | ≈ 5,4 / 5,6 / 5,0:1 | rótulos (eyebrow), texto do botão branco | sim |
| branco sobre terracota | ≈ 5,6:1 | títulos do banner | sim |
| terracota-claro `#fbeee8` sobre terracota | ≈ 5,0:1 | parágrafo do banner | sim |
| rodape-texto `#c9c2b8` sobre noite `#1f1c19` | ≈ 9,6:1 | rodapé | sim |
| branco sobre whatsapp `#128c7e` | ≈ 4,1:1 | ícone (gráfico, exige 3:1) | sim |

Valores originais reprovados e como foram tratados:
- `#7a9b7a` com texto branco: ≈ 3,1:1, reprova. Passa a ser só decorativo (`--cor-sage`). Texto e botões usam `--cor-sage-600`/`--cor-sage-700`, mesma matiz, 25 a 30% mais escuros.
- `#b46c56` com texto branco: ≈ 4,0:1, reprova. Escurecido para `#9a5540` (mesma família, ainda terracota).
- `#25D366` (verde WhatsApp) com ícone branco: ≈ 2,0:1. Trocado por `#128c7e` (verde-azulado oficial secundário da marca WhatsApp).
- Textos `stone-400/500` do site atual (ex. contexto dos depoimentos) ficavam abaixo de 4,5:1; agora usam `--cor-texto-mudo`.

Regras: nunca use `--cor-sage` para texto. Nunca use opacidade para "escurecer" texto (`text-white/90` etc.); use o token sólido.

---

## 3. Tipografia

### 3.1 Famílias e carregamento

- Títulos, logotipo, citações, números das etapas: **Lora** (400–700, normal e itálico).
- Todo o resto: **Inter** (100–900, só normal). Não existe Inter itálico: **nunca use `font-style: italic` em texto Inter**. Onde havia itálico em Inter (depoimentos, subtítulo do método), usa-se **Lora itálico** (ver seções).
- Uso permitido de pesos: Lora 400 (títulos), 500 (logotipo), itálico 400. Inter 400 (texto), 500 (menu, perguntas do FAQ), 600 (rótulos), 700 (botões, chips, títulos de card).

```css
@font-face { font-family: "Lora";  src: url("/assets/fonts/lora-var.woff2") format("woff2");
  font-weight: 400 700; font-style: normal; font-display: swap; }
@font-face { font-family: "Lora";  src: url("/assets/fonts/lora-var-italic.woff2") format("woff2");
  font-weight: 400 700; font-style: italic; font-display: swap; }
@font-face { font-family: "Inter"; src: url("/assets/fonts/inter-var.woff2") format("woff2");
  font-weight: 100 900; font-style: normal; font-display: swap; }

/* Fallbacks ajustados para não gerar CLS na troca (valores aproximados; ver nota) */
@font-face { font-family: "Lora Fallback"; src: local("Georgia");
  size-adjust: 96%; ascent-override: 104.8%; descent-override: 28.5%; line-gap-override: 0%; }
@font-face { font-family: "Lora Fallback"; src: local("Georgia Italic"), local("Georgia-Italic"); font-style: italic;
  size-adjust: 96%; ascent-override: 104.8%; descent-override: 28.5%; line-gap-override: 0%; }
@font-face { font-family: "Inter Fallback"; src: local("Arial");
  size-adjust: 107.6%; ascent-override: 90%; descent-override: 22.4%; line-gap-override: 0%; }

:root {
  --fonte-serif: "Lora", "Lora Fallback", Georgia, "Times New Roman", serif;
  --fonte-sans:  "Inter", "Inter Fallback", Arial, "Helvetica Neue", sans-serif;
}
```

Nota sobre os fallbacks: Inter→Arial (107,6% / 90% / 22,4%) é o conjunto consagrado (métricas de Inter: ascent 0,96875, descent 0,2412, dividido pelo size-adjust). Lora→Georgia (96% / 104,8% / 28,5%) deriva das métricas verticais de Lora (ascent 1,006, descent 0,274) e de uma largura média ligeiramente menor que a do Georgia; é aproximado. O dev deve conferir no Chrome DevTools (Performance, "Layout shifts") e no PageSpeed que o CLS fica em 0; se o título do hero ainda mexer, ajustar `size-adjust` em passos de 1%.

Preload (apenas a fonte do LCP, que no mobile é o `<h1>` em Lora normal):
```html
<link rel="preload" href="/assets/fonts/lora-var.woff2" as="font" type="font/woff2" crossorigin>
```
Não pré-carregar Inter nem Lora itálico (a palavra em itálico do H1 troca depois, sem CLS graças ao fallback itálico). Inter carrega descoberta pelo CSS; `font-display: swap` garante texto visível.

### 3.2 Escala fluida

Base `html { font-size: 100% }`, `body { font: 400 var(--fs-corpo)/1.6 var(--fonte-sans); color: var(--cor-tinta); background: var(--cor-creme); -webkit-text-size-adjust: 100%; }`.

| Token | clamp() | ~360 px → 1280 px | line-height | Uso |
|---|---|---|---|---|
| `--fs-h1` | `clamp(2.125rem, 1.6rem + 3.2vw, 4.5rem)` | 37 → 67 px | 1.1 | H1 do hero (Lora 400, `letter-spacing:-0.01em`) |
| `--fs-h2-grande` | `clamp(2rem, 1.4rem + 2.8vw, 3.75rem)` | 36 → 60 px | 1.12 | H2 do CTA final |
| `--fs-h2` | `clamp(1.875rem, 1.4rem + 2vw, 3rem)` | 30 → 48 px | 1.15 | H2 das seções (Lora 400) |
| `--fs-h3` | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)` | 17 → 20 px | 1.3 | títulos de card (Inter 700) |
| `--fs-citacao` | `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)` | 18 → 22 px | 1.6 | citações (Lora itálico 400) |
| `--fs-lead` | `clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)` | 17 → 20 px | 1.6 | subtítulo do hero, parágrafos de abertura |
| `--fs-corpo` | `clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)` | 16 → 17 px | 1.65 | texto corrido |
| `--fs-pequeno` | `0.9375rem` | 15 px | 1.55 | descrição dos cards, rodapé |
| `--fs-mini` | `0.8125rem` | 13 px | 1.5 | contexto de depoimento, legendas |
| `--fs-rotulo` | `0.75rem` | 12 px | 1.3 | chips, eyebrow, caixa alta (nunca menor que 12 px) |
| `--fs-botao` | `0.8125rem` | 13 px | 1.25 | botões (grande: `0.875rem`) |

Tracking: caixa alta de rótulos/chips `0.14em` a `0.2em`; botões `0.12em`; menu `0.08em`; títulos Lora `0` (H1 `-0.01em`). Largura de leitura de parágrafos: máx. `65ch`; títulos com `text-wrap: balance`, parágrafos com `text-wrap: pretty`.

---

## 4. Espaçamento, raios, sombras, movimento

Escala de 4 px:
```css
:root {
  --esp-1: .25rem; --esp-2: .5rem;  --esp-3: .75rem; --esp-4: 1rem;
  --esp-5: 1.25rem; --esp-6: 1.5rem; --esp-8: 2rem;  --esp-10: 2.5rem;
  --esp-12: 3rem;  --esp-16: 4rem;  --esp-20: 5rem;  --esp-24: 6rem;

  --raio-sm: .5rem;  --raio-md: 1rem;  --raio-lg: 1.5rem;  --raio-pilula: 999px;
  --forma-blob:     60% 40% 30% 70% / 60% 30% 70% 40%; /* hero */
  --forma-retrato:  40% 60% 70% 30% / 40% 50% 60% 50%; /* sobre */

  --sombra-card:  0 1px 2px rgba(52,73,52,.06), 0 8px 24px rgba(52,73,52,.08);
  --sombra-foto:  0 12px 32px rgba(52,73,52,.16);
  --sombra-float: 0 8px 20px rgba(31,28,25,.28);

  --dur: 160ms; --ease: cubic-bezier(.2,.7,.2,1);
  --altura-header: 4rem; /* 5rem a partir de 1100px */
}
```

Espaço vertical das seções (`padding-block`): base `--esp-16` (64), ≥768 `--esp-20` (80), ≥1024 `--esp-24` (96). Hero: base `top 2rem / bottom 4rem`; ≥1024 `top 5rem / bottom 7rem`. Margem entre cabeçalho de seção e conteúdo: base 2.5rem, ≥1024 4rem. Dentro de cards: padding 1.5rem (base), 2rem (≥768).

Z-index: menu mobile 45, header 50, botão flutuante 40, banner de cookies 80, skip link 100.

---

## 5. Grid, container e breakpoints

- Container `.container`: `width: min(1280px, 100% - 3rem); margin-inline: auto;` e `100% - 4rem` a partir de 768 px. Variante estreita `.container--texto` (política): `max-width: 44rem`. FAQ: `max-width: 52rem`. Banner do teste: `max-width: 64rem`.
- Grid com CSS Grid, sem framework. Gaps: base 1.5rem, ≥768 2rem, hero ≥1024 3rem; método e "sobre" ≥1024 `4rem`.
- Breakpoints (min-width, mobile first): **base** (< 640), **640**, **768**, **1024**, e um quinto, **1100**, só para trocar hambúrguer por menu horizontal (com 5 links + CTA, o header não cabe em 1024; ver 7.1).
- `html { scroll-padding-top: 5rem; }` para âncoras não ficarem sob o header. `scroll-behavior: smooth` apenas dentro de `@media (prefers-reduced-motion: no-preference)`.
- Overflow: `html, body { overflow-x: clip }` (não usar `overflow:hidden` no body, quebra o sticky). Nenhum elemento decorativo pode gerar scroll horizontal em 320 px.

---

## 6. Componentes globais

### 6.1 Botões `.btn`

Base: `display:inline-flex; align-items:center; justify-content:center; gap:.625rem; min-height:3.25rem (52px); padding:0 1.75rem; border-radius:var(--raio-pilula); font:700 var(--fs-botao)/1.25 var(--fonte-sans); text-transform:uppercase; letter-spacing:.12em; text-align:center; text-decoration:none; border:2px solid transparent; cursor:pointer; transition: background-color, color, transform var(--dur) var(--ease);` Ícone opcional 20 px à esquerda (WhatsApp) com `flex-shrink:0`. Largura 100% na base em CTAs de bloco (`.btn--bloco`), automática a partir de 640 px.

| Variante | Repouso | Hover (`@media (hover:hover)`) | Active | Focus-visible |
|---|---|---|---|---|
| `.btn--primario` | fundo sage-600, texto branco | fundo sage-700, `transform: scale(1.02)` | fundo sage-800, `scale(.98)` | outline 3px `--cor-foco`, offset 3px |
| `.btn--branco` (sobre terracota) | fundo branco, texto terracota | fundo terracota-claro | `scale(.98)` | outline 3px `--cor-foco-inverso`, offset 3px |
| `.btn--grande` | `min-height:3.75rem; padding:0 2.5rem; font-size:.875rem` | idem | idem | idem |
| `.link-seta` (texto) | Inter 600 15px, sage-700, sublinhado 1px offset 4px, seta SVG 16px | cor `--cor-tinta`, sublinhado 2px | — | outline 3px, raio 4px |

Não há estado `disabled` na página. Animar só `transform`, `background-color`, `color`.

### 6.2 Foco, toque, movimento

```css
:focus-visible { outline: 3px solid var(--cor-foco); outline-offset: 3px; border-radius: 4px; }
.sobre-escuro :focus-visible { outline-color: var(--cor-foco-inverso); } /* rodapé, banner terracota, banner cookies não, ele é claro */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
Alvo de toque ≥ 44×44 px em todo link/botão (links de texto em listas: `min-height:44px; display:inline-flex; align-items:center`). `-webkit-tap-highlight-color: transparent` com feedback via `:active`.

### 6.3 Ícones (SVG inline, sem biblioteca)

Todos `aria-hidden="true" focusable="false"`, `width/height` explícitos, `fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round` em viewBox 24×24, exceto onde indicado. Definir uma única vez com `<symbol>` num `<svg hidden>` no topo do body e referenciar via `<use href="#i-nome">` (evita repetir o path do WhatsApp 6 vezes).

| id | Uso | Desenho (viewBox 24, stroke) |
|---|---|---|
| `i-whatsapp` | CTAs, botão flutuante, rodapé | **preenchido** (`fill:currentColor; stroke:none`), viewBox `0 0 32 32`, mesmo path do site atual (`WhatsAppIcon` em `landing-page.tsx`) |
| `i-instagram` | rodapé | `<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>` |
| `i-email` | rodapé | `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>` |
| `i-seta` | `.link-seta`, banner | `<path d="M5 12h14M13 6l6 6-6 6"/>` |
| `i-seta-diag` | decoração do método (desktop), 64 px, sage-200, `stroke-width:1` | `<path d="M6 6l12 12M18 8v10H8"/>` |
| `i-check` | switches de cookies | `<path d="m5 12.5 4.5 4.5L19 7.5"/>` |
| `i-mais` | FAQ (gira 45° quando aberto, vira "x") | `<path d="M12 5v14M5 12h14"/>` |
| `i-menu` / `i-fechar` | hambúrguer | `<path d="M4 7h16M4 12h16M4 17h16"/>` / `<path d="M6 6l12 12M18 6 6 18"/>` |
| `i-caneta` | card "canetas emagrecedoras" | `<g transform="rotate(-45 12 12)"><rect x="5" y="9.5" width="11" height="5" rx="1.5"/><path d="M16 12h5M2.5 12H5M9 9.5v5"/></g>` |
| `i-sanfona` | card "efeito sanfona" | `<path d="M3 16l4.5-8 4.5 8 4.5-8 4.5 8"/>` |
| `i-relogio` | card "rotina real" | `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>` |
| `i-maleta` | card "profissionais" | `<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>` |

Se algum desenho ficar estranho na renderização, o dev pode substituir por um equivalente do mesmo estilo (traço 1,75, 24 px), mantendo a semântica acima.

### 6.4 Links externos e WhatsApp

- Todo link rastreado: atributos de `TRACKING.md` (`data-track`, `data-location`, `data-destino`). Externos: `target="_blank" rel="noopener noreferrer"`, mais `<span class="so-leitor"> (abre em nova aba)</span>` dentro do link.
- URL do WhatsApp (única, usada em todos os CTAs):
  `https://wa.me/5511944336718?text=Ol%C3%A1!%20Vim%20atrav%C3%A9s%20do%20seu%20site%20e%20gostaria%20de%20agendar%20uma%20consulta.%20Quais%20s%C3%A3o%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F`
- URL do teste: `https://form.respondi.app/Q24DdzrD` (`data-track="externo" data-destino="teste_metabolismo"`).
- `.so-leitor { position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }`

---

## 7. Seções (ordem do documento)

Estrutura do `<body>`: skip link → `<svg hidden>` com símbolos → `<header>` → `<main id="conteudo" tabindex="-1">` → `<footer>` → botão flutuante → banner de cookies. Fundos das seções, na ordem: hero `creme`, para quem `papel`, sobre `branco`, banner do teste `branco`, método `papel`, depoimentos `branco`, FAQ `papel`, CTA final `branco`, rodapé `noite`.

### 7.0 Skip link
Primeiro elemento focável: `<a class="skip" href="#conteudo">Pular para o conteúdo</a>`. Escondido fora da tela; ao focar: `position:fixed; top:.5rem; left:.5rem; z-index:100; background:var(--cor-tinta); color:#fff; padding:.75rem 1.25rem; border-radius:.5rem; font:600 .9375rem var(--fonte-sans)`.

### 7.1 Header (sticky) e menu mobile

- `position: sticky; top: 0; z-index: 50;` fundo **sólido** `--cor-creme`, `border-bottom: 1px solid var(--cor-linha)`, sem `backdrop-filter`, sem sombra. Sticky (e não fixed) elimina o padding compensatório e o CLS.
- Altura: 4rem (64 px) base, 5rem (80 px) ≥1100. Interno: `.container` em flex, `justify-content: space-between; align-items:center; gap:1rem`.
- **Logotipo** (link para `#inicio` na home, `/` nas outras páginas): linha 1 "Graziela Cervilla" Lora 500, 1.125rem (base) / 1.25rem (≥768), sage-700, line-height 1; linha 2 "CRN-3 43973" Inter 600, 0.6875rem (11 px, exceção ao mínimo de 12 px por ser rótulo de marca repetido no rodapé em 12 px; se preferir, use 12 px), caixa alta, tracking .22em, `--cor-texto-mudo`, margin-top .25rem. Área de toque ≥ 44 px de altura.
- **Nav desktop** (≥1100): `<nav aria-label="Principal">`, links em Inter 500, 0.8125rem, caixa alta, tracking .08em, cor tinta, gap 1.75rem, cada link `min-height:44px` com `display:inline-flex; align-items:center`. Hover: cor sage-700 e sublinhado 2px offset 6px. Item da seção atual não é destacado (sem scrollspy, para não ter JS de scroll). Textos e destinos: **Sobre** `#sobre`; **Para quem é** `#para-quem`; **Como funciona** `#metodo`; **Depoimentos** `#depoimentos`; **Contato** `#contato`.
- **CTA do header** (`.btn--primario`, `min-height:2.75rem`, `padding:0 1.25rem`, ícone WhatsApp 18 px): texto **"Agende sua consulta"**, `data-track="whatsapp" data-location="header"`. **Oculto abaixo de 640 px** (um logotipo de 150 px + CTA + hambúrguer não cabem em 360 px; o CTA do hero está na primeira dobra, o botão flutuante está sempre visível e o menu abre com o CTA).
- **Hambúrguer** (visível até 1099 px): `<button type="button" class="menu-btn" aria-expanded="false" aria-controls="menu-mobile" aria-label="Abrir menu">`, 44×44, sem borda, ícone `i-menu` 24 px cor sage-700; aberto: ícone `i-fechar` e `aria-label="Fechar menu"`. Hover: fundo sage-100, raio 50%. Focus: outline padrão.
- **Painel `#menu-mobile`** (nav "Principal" fica dentro dele nos < 1100; o mesmo `<nav>` é reaproveitado, só muda o CSS): `position:absolute; top:100%; left:0; right:0; background:var(--cor-creme); border-bottom:1px solid var(--cor-linha); padding:.5rem 1.5rem 1.5rem; max-height:calc(100dvh - 4rem); overflow-y:auto;` Estado fechado: atributo `hidden`. Abertura: sem scrim, sem trava de scroll, animação opcional só `opacity 0→1` e `translateY(-8px→0)` em 160 ms (zerada com reduced-motion). Itens: lista vertical, cada link `min-height:3.5rem (56px); display:flex; align-items:center; font:500 1.0625rem Inter, sem caixa alta; border-bottom:1px solid var(--cor-linha)`; active: fundo sage-100. Ao final do painel, `.btn--primario .btn--bloco` com ícone: **"Agende sua consulta"**, `data-track="whatsapp" data-location="menu_mobile"`, margin-top 1.25rem.
- Comportamento JS (≈15 linhas): botão alterna `hidden`, `aria-expanded` e `aria-label`; fecha ao clicar em link do painel, ao pressionar `Esc` (devolve foco ao botão), ao clicar fora e ao redimensionar para ≥ 1100 px. Em ≥ 1100 o painel é exibido como nav horizontal por CSS (sobrescrevendo `hidden` com `display:flex !important` dentro da media query, ou removendo `hidden` no resize).
- Justificativa: o público chega pelo celular e precisa chegar a "Como funciona", "Depoimentos" e "Contato" sem rolar; o menu custa ~1 KB de JS e nenhum custo de renderização.

### 7.2 Hero `#inicio`

Texto, na ordem de leitura: chips → H1 → parágrafo → CTA → link secundário → imagem.

- **Chips** (`<ul>` de 2 itens, flex wrap, gap .5rem, margin-bottom 1.5rem): "CRN-3 43973" e "Método próprio". Estilo: fundo areia, borda 1px linha, texto tinta, Inter 700, 0.75rem, caixa alta, tracking .14em, padding .375rem .875rem, raio pílula.
- **H1** (Lora 400, `--fs-h1`, `text-wrap:balance`, cor tinta, máx. 18ch por linha efetiva, `max-width: 16em`): "Nutricionista em São Paulo especializada em <em>emagrecimento</em> com qualidade de vida". `<em>`: Lora itálico, cor sage-700 (6,0:1 no creme).
- **Parágrafo lead** (`--fs-lead`, texto-suave, `max-width: 38rem`, margin-top 1.5rem): "Emagreça de forma sustentável, com ou sem caneta emagrecedora, sem perder músculo, sem efeito sanfona e sem abrir mão da sua rotina real."
- **CTA primário** (`.btn--primario .btn--grande`, bloco 100% na base, auto ≥640, ícone WhatsApp, margin-top 2rem): **"Agende sua consulta"** → `data-track="whatsapp" data-location="hero"`.
- **Link secundário** (`.link-seta`, margin-top 1.25rem, display flex): **"Ou faça o teste gratuito do metabolismo"** → teste, `data-track="externo" data-destino="teste_metabolismo" data-location="hero"`.
- **Layout mobile**: coluna única, texto primeiro, imagem depois, margin-top 3rem. Padding-top 2rem. **Desktop ≥1024**: grid 12 colunas, texto `grid-column: 1 / span 7`, imagem `span 5`, `align-items:center`, gap 3rem.
- **Composição da imagem** (`.hero__arte`): caixa `aspect-ratio: 1/1; width:100%; max-width:28rem; margin-inline:auto; position:relative;`
  1. forma de fundo: `border-radius: var(--forma-blob)`, fundo areia, `inset:0`, **estática** (sem `animate-pulse`);
  2. anel: mesma forma, `inset:0; transform: rotate(12deg); border:1px solid rgba(122,155,122,.4)` (sage decorativo);
  3. foto: mesma forma, `position:absolute; inset:7%` (86%), `overflow:hidden; border:4px solid #fff; box-shadow: var(--sombra-foto)`, `<img>` com `width:100%; height:100%; object-fit:cover; object-position:50% 50%`;
  4. selo "Ciência & comportamento": `position:absolute; bottom:-.75rem; left:1.5rem`; fundo branco, texto sage-700, Inter 700 0.75rem caixa alta tracking .14em, padding .75rem 1.25rem, raio pílula, `box-shadow: var(--sombra-card)`. É conteúdo de marca (não decorativo): texto real, não aria-hidden. Formas 1 e 2 são `aria-hidden` (divs vazias).
- Imagem e LCP: ver seção 8.

### 7.3 Para quem é `#para-quem`

- Fundo papel. Cabeçalho centralizado: H2 "Este acompanhamento é para você que..." (`--fs-h2`), abaixo `<p>` rótulo "Entendendo sua realidade atual" (`--fs-rotulo`, caixa alta, tracking .2em, texto-mudo, margin-top 1rem).
- Grid: 1 coluna base, 2 colunas ≥768, 4 colunas ≥1024; gap 1.5rem. Em ≥1024 o 2º e o 4º card têm `margin-top: 2rem` (escalonamento da identidade); compensar com `padding-bottom: 2rem` no grid.
- **Card** `<article class="card">`: fundo branco, borda 1px linha, raio 1.5rem, padding 1.5rem (≥768: 2rem), `transition: border-color var(--dur)`. Hover (`hover:hover`): borda `--cor-sage`. Sem foco (não é interativo).
  - Ícone: caixa 3rem × 3rem, raio 1rem, fundo sage-100, ícone sage-700 24 px. **Substitui as letras "S/R/U/Z"**: letras arbitrárias não significavam nada, eram lidas por leitor de tela como ruído e pareciam placeholder; ícones literais (caneta, zigue-zague, relógio, maleta) comunicam o tema em meio segundo para quem lê no celular. Fundo claro com ícone escuro passa 3:1 e é menos pesado que o bloco sálvia sólido.
  - H3 (Inter 700, `--fs-h3`, margin-top 1.25rem), descrição (`--fs-pequeno`, texto-suave, margin-top .75rem).
- Conteúdo (ícone, título, descrição) exatamente como no site atual:
  1. `i-caneta` — "Usuários de canetas emagrecedoras" — "Usa canetas emagrecedoras ou outro medicamento agonista GLP-1 e quer reduzir risco de perda de cabelo, perda de massa magra e efeito rebote."
  2. `i-sanfona` — "Reféns do efeito sanfona" — "Já tentou de tudo e vive em ciclos de emagrece e engorda. Precisa de base sólida para manter hábitos no longo prazo."
  3. `i-relogio` — "Busca rotina real" — "Quer construir uma alimentação que respeite preferências, vida social e agenda corrida, sem restrições extremas."
  4. `i-maleta` — "Profissionais com rotina intensa" — "Já conquistou várias coisas, mas sente que saúde, energia e alimentação ficaram para depois."
- Sem CTA nesta seção.

### 7.4 Sobre `#sobre`

- Fundo branco. Grid 1 coluna base, 2 colunas iguais ≥1024, `align-items:center`, gap 3rem (≥1024: 4rem). Mobile: **foto primeiro**, texto depois.
- **Foto** (`.sobre__foto`): wrapper `position:relative; max-width:32rem` (base/≥640, centralizado) e `max-width:35rem` ≥1024. Caixa `aspect-ratio: 4/5; border-radius: var(--forma-retrato); overflow:hidden; border:4px solid #fff; background:var(--cor-areia); box-shadow: var(--sombra-foto)`. Anel decorativo: círculo 8rem (base) / 10rem (≥1024), `border:1px solid rgba(154,85,64,.3)`, `position:absolute; bottom:-1rem; right:-1rem` (base) e `-2rem` (≥1024), `aria-hidden`; seção com `overflow-x: clip` para não gerar scroll horizontal.
- **Texto**: eyebrow "Nutricionista & especialista" (terracota, Inter 700, 0.75rem, caixa alta, tracking .2em, margin-bottom 1rem); H2 "Abordagem prática, acolhedora e baseada em evidência." (`--fs-h2`); parágrafo 1 (margin-top 1.5rem, corpo, texto-suave): "Sou Graziela Cervilla, nutricionista com CRN-3 43973, focada em transformar a relação das pessoas com a comida por meio da ciência, do metabolismo e da construção de hábitos possíveis."
- **Citação** `<blockquote class="citacao">` (margin 2rem 0): fundo `rgba(245,241,232,.5)` → usar sólido `--cor-areia`, `border-left: 4px solid var(--cor-sage)`, raio 1.5rem, padding 1.5rem (≥768: 2rem). Texto Lora itálico `--fs-citacao`, cor sage-700 (6,0:1 em areia 5,5:1): "“Meu trabalho integra nutrição, metabolismo e comportamento alimentar para criar um processo que você consegue sustentar de verdade.”"
- Parágrafo 2: "No consultório na Vila Leopoldina ou via atendimento online, você encontra um espaço livre de julgamentos, com manejo alimentar para quem usa análogos de GLP-1 e deseja emagrecer sem cair no efeito sanfona."
- Sem CTA (o banner do teste vem logo depois).

### 7.5 Banner do teste gratuito

- Seção fundo branco, padding-block `--esp-12` (base) / `--esp-20` (≥768). Dentro: `.container--banner` (max 64rem).
- **Cartão**: fundo terracota `#9a5540`, texto branco, `border-radius: 1.75rem` (base) / `2.5rem` (≥768), `padding: 2.5rem 1.5rem` (base) / `4rem 3rem` (≥768) / `5rem 4rem` (≥1024), `text-align:center`, `position:relative; overflow:hidden; box-shadow: var(--sombra-card)`. Decoração: círculo 16rem, `rgba(255,255,255,.1)`, `top:0; right:0; transform: translate(50%,-50%)`, `aria-hidden`, estático.
- H2 (Lora 400, `--fs-h2`, branco): "Descubra como está seu metabolismo, de graça". Parágrafo (`--fs-lead`, cor terracota-claro, `max-width:40rem`, margin 1.5rem auto 0): "Um diagnóstico inicial online para identificar sinais que podem estar influenciando emagrecimento, energia, fome e constância antes mesmo da consulta."
- CTA `.btn--branco .btn--grande` (bloco 100% na base), margin-top 2.5rem, ícone `i-seta` à direita: **"Fazer o teste gratuito agora"** → `data-track="externo" data-destino="teste_metabolismo" data-location="banner_teste"`.
- Focus-visible dentro do cartão: outline branco.

### 7.6 Método `#metodo`

- Fundo papel. Cabeçalho: flex coluna base, linha ≥1024 (`justify-content:space-between; align-items:flex-end`), margin-bottom 3rem (≥1024: 4rem). Bloco de texto `max-width:36rem`: H2 "Um método em 4 etapas para resultados duradouros" e `<p>` **Lora itálico** (`--fs-lead`, texto-suave, margin-top 1.25rem): "Nada de planos de gaveta. Construção ativa de novos padrões." À direita (≥1024) `i-seta-diag` 64 px sage-200 `aria-hidden`, no lugar do caractere "↘" (que renderizava com fonte do sistema).
- Lista `<ol class="etapas">` (semântica de sequência), grid 1 coluna base, 2 ≥768, 4 ≥1024, gap 2.5rem 2rem. Em ≥1024 uma linha decorativa tracejada (`border-top:1px dashed var(--cor-sage)`, `aria-hidden`) passa pelo centro dos selos numéricos, atrás deles; selo tem fundo papel ao redor (box-shadow 0 0 0 6px papel) para "cortar" a linha.
- Cada `<li>`: selo numérico 3rem circular, fundo sage-600, texto branco, Lora 500 1.125rem ("01".."04"); H3 (Inter 700, `--fs-h3`, margin-top 1.25rem); descrição (`--fs-pequeno`, texto-suave). **O número fantasma grande (`text-7xl` sage/10) do site atual sai**: duplicava a informação, tinha contraste ~1,2:1 e dava ruído visual.
- Conteúdo:
  1. 01 — "Investigação metabólica" — "Mapeamos histórico, rotina, composição corporal, exames, sintomas e resposta ao emagrecimento para entender o que precisa ser ajustado."
  2. 02 — "Reprogramação alimentar" — "Construímos uma alimentação alinhada às suas preferências, aos seus hábitos e ao seu objetivo, sem depender de restrição extrema."
  3. 03 — "Rotina prática" — "Organizamos refeições, compras, escolhas fora de casa e estratégias de adesão para que o plano funcione na vida real."
  4. 04 — "Acompanhamento contínuo" — "Ajustamos o processo ao longo do caminho para preservar resultados, lidar com efeito sanfona e consolidar hábitos no longo prazo."
- Sem CTA. Sem estados interativos.

### 7.7 Depoimentos `#depoimentos`

- Fundo branco. Cabeçalho: flex coluna base / linha ≥768 (`align-items:baseline; justify-content:space-between`), margin-bottom 2.5rem (≥1024: 4rem). H2 "Histórias de transformação real"; `<p>` "Resultados com rotina, ciência e acompanhamento" (Inter 500, sage-700).
- Grid: 1 coluna até 1023, 3 colunas ≥1024; gap 1.5rem (≥768 2rem). Sem carrossel (sem JS, melhor leitura).
- `<figure class="depoimento">`: fundo branco, borda 1px `--cor-linha`, raio 1.5rem, padding 1.5rem (≥768: 2.5rem), `box-shadow: var(--sombra-card)`, flex coluna `justify-content:space-between`.
  - Aspas decorativas: caractere “ em Lora 400, 3.5rem, line-height .8, cor `--cor-sage-200`, `aria-hidden`, margin-bottom 1rem.
  - `<blockquote>`: **Lora itálico** `--fs-citacao`, cor texto-suave. (Antes era Inter com itálico sintético; Lora itálico é real, mais elegante e consistente com as outras citações.)
  - `<figcaption>`: `border-top:1px solid var(--cor-linha); padding-top:1.25rem; margin-top:1.5rem`. Autor Inter 700, 1rem, tinta; contexto Inter 400, `--fs-mini`, texto-mudo (≥5,6:1; antes `stone-400`, reprovava).
- Conteúdo (3 itens de `landing-content.ts`, exatamente: "Paciente, 34 anos" / "Acompanhamento em emagrecimento e efeito sanfona"; "Paciente, 29 anos" / "Processo de efeito sanfona e reconstrução de hábitos"; "Paciente, 41 anos" / "Reeducação alimentar com rotina prática"). Citações:
  1. "Pela primeira vez, eu parei de começar dieta toda segunda-feira. Hoje eu tenho estratégia e tranquilidade para seguir minha rotina."
  2. "Não foi sobre proibição. Foi sobre entender minha rotina e construir uma alimentação possível. Meu corpo respondeu junto com meus hábitos."
  3. "Eu achava que era falta de força de vontade. Descobri que era falta de método e acompanhamento. Me sinto no controle sem rigidez."
- Sem CTA.

### 7.8 FAQ `#duvidas`

- Fundo papel. `.container--faq` (max 52rem). H2 centralizado "Dúvidas frequentes", margin-bottom 2.5rem (≥1024: 4rem).
- 7 `<details class="faq">` empilhados, gap 1rem, perguntas e respostas **exatamente** como em `faqs` de `landing-content.ts` (as mesmas devem alimentar o JSON-LD FAQPage).
- Estilo: fundo branco, borda 1px linha, raio 1rem. `summary`: `display:flex; align-items:center; justify-content:space-between; gap:1.5rem; min-height:4rem; padding:1.125rem 1.25rem` (≥768: `1.25rem 1.5rem`); pergunta Inter 500, 1.0625rem (≥768: 1.125rem), line-height 1.4, tinta; `cursor:pointer; list-style:none;` e `summary::-webkit-details-marker{display:none}`. Ícone `i-mais` 24 px sage-700 dentro de círculo 2.25rem sage-100 (`flex-shrink:0`).
  - Hover (`hover:hover`): borda `--cor-sage`.
  - `:focus-visible` no summary: outline 3px foco, offset 2px, raio 1rem.
  - Aberto (`details[open]`): borda `--cor-sage`; ícone `transform: rotate(45deg)` (vira "x") com `transition: transform var(--dur)`; sem animação de altura (evita layout thrash/CLS).
  - Resposta: `<p>` padding `0 1.25rem 1.5rem` (≥768 `0 1.5rem 1.5rem`), `--fs-corpo`, texto-suave, `max-width:65ch`.
- Todas fechadas por padrão. Sem JS. O `<summary>` não leva `role`; não usar `<h3>` dentro dele.

### 7.9 CTA final `#contato`

- Fundo branco, centralizado, padding-block padrão. H2 (`--fs-h2-grande`, `max-width:20ch` auto): "Pronta para emagrecer de um jeito que dura?". Parágrafo (`--fs-lead`, texto-suave, `max-width:34rem`, margin-top 1.5rem): "Inicie sua jornada com um método que considera metabolismo, rotina e qualidade de vida."
- Pilha de ações (flex coluna, align center, gap 1.5rem, margin-top 2.5rem):
  1. `.btn--primario .btn--grande .btn--bloco` (≥640 auto), ícone WhatsApp: **"Agende sua consulta agora"** → `data-track="whatsapp" data-location="cta_final"`. Sombra `0 10px 24px rgba(74,104,74,.28)`.
  2. `.link-seta` (texto-suave, sublinhado): **"Ou faça o teste gratuito do metabolismo primeiro"** → `data-track="externo" data-destino="teste_metabolismo" data-location="cta_final"`.

### 7.10 Rodapé

- Fundo `--cor-noite`, texto `--cor-rodape-texto`, classe `sobre-escuro` (foco branco). Padding-block 4rem (≥1024: 5rem).
- **Grid de colunas** (borda inferior 1px `rgba(255,255,255,.12)`, padding-bottom 3rem): 1 coluna base, 2 ≥768, 4 ≥1024 (`1.4fr 1fr 1fr 1.2fr`), gap 2.5rem.
  1. **Marca**: "Graziela Cervilla" (Lora 500, 1.5rem, branco), "CRN-3 43973" (Inter 600, 0.75rem, caixa alta, tracking .22em, `--cor-rodape-texto`); texto (`--fs-pequeno`): "Nutricionista especializada em emagrecimento com qualidade de vida e saúde metabólica em São Paulo."
  2. **Localização** (`<h2>` com aparência de rótulo: Inter 700, 0.75rem, caixa alta, tracking .2em, branco, margin-bottom 1.25rem): "Vila Leopoldina, São Paulo - SP" / "Atendimento presencial & online".
  3. **Links rápidos** (lista, cada link 44px de altura): "Sobre mim" `#sobre`; "Meu método" `#metodo`; "Resultados" `#depoimentos`; "Dúvidas frequentes" `#duvidas`; "Teste metabólico" → teste (`data-track="externo" data-destino="teste_metabolismo" data-location="rodape"`).
  4. **Contato** (cada item com ícone 20 px à esquerda, 44px de altura): "contato@nutrigrazi.com.br" (`mailto:contato@nutrigrazi.com.br`, `data-track="externo" data-destino="email" data-location="rodape"`); "@nutrigrazi" (`https://www.instagram.com/nutrigrazi/`, nova aba, `data-destino="instagram" data-location="rodape"`); "Agendar pelo WhatsApp" (`data-track="whatsapp" data-location="rodape"`).
  - Links: cor `--cor-rodape-texto`, sublinhado `text-decoration-color: rgba(201,194,184,.4)`; hover: branco, sublinhado branco. Focus: outline branco.
- **Aviso legal** (parágrafo, `--fs-pequeno`, `max-width:48rem`, padding-block 2rem, texto-rodape): "As informações deste site têm caráter informativo e não substituem uma consulta individual. O uso de medicamentos deve ser prescrito e acompanhado por médico."
- **Barra final** (flex coluna base / linha ≥768 `justify-content:space-between`, gap 1rem, `--fs-mini`, **sem caixa alta** nem tracking exagerado, o site atual usava 10 px caixa alta, ilegível): à esquerda "© 2026 Graziela Cervilla. Todos os direitos reservados." (ano fixo, sem JS); à direita links em linha: **"Política de privacidade"** (`/politica-de-privacidade`), **"Preferências de cookies"** (`<button type="button" class="link-botao" data-abrir-cookies>`, estilizado como link: sem fundo, sublinhado, mesma cor), e o texto "Criado com foco em ciência & ética". Todos com 44px de altura de toque. Padding-bottom extra de 4.5rem em < 1024 para o botão flutuante não cobrir estes links.

### 7.11 Botão flutuante do WhatsApp

- `<a class="whatsapp-flutuante" href="[URL WhatsApp]" target="_blank" rel="noopener noreferrer" data-track="whatsapp" data-location="botao_flutuante" aria-label="Falar pelo WhatsApp (abre em nova aba)">` com `i-whatsapp` 28 px.
- 3.5rem × 3.5rem (56 px), círculo, fundo `--cor-whatsapp`, ícone branco, `box-shadow: var(--sombra-float)`. `position:fixed; right: calc(1rem + env(safe-area-inset-right)); bottom: calc(1rem + env(safe-area-inset-bottom)); z-index:40`. ≥1024: `right:2rem; bottom:2rem`.
- Hover (`hover:hover`): fundo `--cor-whatsapp-hover`, `transform: scale(1.08)`. Active: `scale(.96)`. Focus: outline 3px `--cor-foco`, offset 3px, e anel branco de 2px entre botão e outline (`box-shadow: 0 0 0 2px #fff, var(--sombra-float)`).
- Sem animação de entrada nem pulso. Aparece só na home; é coberto pelo banner de cookies enquanto este estiver aberto (z-index do banner maior).

### 7.12 Banner de cookies

Segue `TRACKING.md` seção 2. Aqui, só o design.

- Contêiner `<div id="cookie-banner" class="cookies" role="dialog" aria-modal="false" aria-labelledby="cookies-titulo" aria-describedby="cookies-texto" hidden>`. Revelado por JS (remove `hidden`) em `DOMContentLoaded` se não houver escolha válida. É `position:fixed`, portanto **0 CLS**.
- **Mobile** (base): `left:.75rem; right:.75rem; bottom: calc(.75rem + env(safe-area-inset-bottom));` fundo branco, borda 1px linha, raio 1.25rem, `box-shadow: 0 -4px 24px rgba(31,28,25,.18)`, padding 1.25rem, z-index 80. **Desktop** (≥768): `left:1.5rem; right:auto; bottom:1.5rem; width:min(36rem, calc(100% - 3rem))` (canto inferior esquerdo, não colide com o botão flutuante à direita).
- Conteúdo: `<h2 id="cookies-titulo">` "Sua privacidade" (Lora 500, 1.125rem, tinta, tabindex -1); `<p id="cookies-texto">` (`--fs-pequeno`, texto-suave, margin-top .5rem): "Usamos cookies para medir o desempenho do site e a eficácia dos nossos anúncios. Você escolhe o que permitir." seguido do link "Saiba mais na Política de privacidade." (`/politica-de-privacidade`, sage-700, sublinhado).
- **Botões de decisão** (flex, gap .75rem, margin-top 1rem): **"Recusar"** e **"Aceitar"** — **idênticos** em tamanho, cor e peso (ambos `.btn--primario`, `flex:1`, `min-height:3rem`, `font-size:.8125rem`), ordem: Recusar, Aceitar. Justificativa: LGPD exige que recusar seja tão fácil quanto aceitar; destacar só "Aceitar" seria padrão enganoso. Atributos: `data-consent="recusar"` e `data-consent="aceitar"`.
- **"Personalizar"**: terceiro controle, `.link-botao` (texto sage-700 sublinhado, `min-height:2.75rem`, largura total, centralizado), `aria-expanded="false" aria-controls="cookies-opcoes"`, `data-consent="personalizar"`. Expande `#cookies-opcoes` no próprio banner (sem modal): 
  - Item fixo (sem controle): "Essenciais: necessários para o site funcionar. Sempre ativos."
  - Dois switches (`<label>` + `<input type="checkbox" role="switch">`, ambos **desligados** por padrão): **"Medição"** — "Ajuda a entender como o site é usado." (`analytics`) e **"Publicidade"** — "Permite medir a eficácia dos anúncios e personalizá-los." (`ads`).
  - Switch: trilho 3rem × 1.75rem, raio pílula; desligado: fundo `--cor-texto-mudo` (contraste 5,8:1 com o branco); ligado: fundo sage-600; botão deslizante 1.375rem branco com `transform: translateX(1.25rem)` (transição só transform, 160 ms); ícone `i-check` 14 px sage-600 dentro do botão quando ligado (não depende só de cor). Área clicável é o `<label>` inteiro, `min-height:2.75rem`. Focus-visible no input: outline 3px no trilho.
  - Botão **"Salvar escolhas"** (`.btn--primario .btn--bloco`, `data-consent="salvar"`) aparece somente com o painel aberto e, nesse estado, **Aceitar/Recusar permanecem visíveis**.
- Foco: o banner não rouba foco ao carregar (não bloqueia). Quando reaberto pelo rodapé ("Preferências de cookies"), mover foco para `#cookies-titulo`; ao decidir, devolver foco ao botão do rodapé que o abriu. `Esc` fecha sem salvar só se já existir escolha prévia.
- Reduced motion: sem animação alguma; mesmo sem preferência, o banner aparece sem transição (evita que o primeiro quadro conte como LCP animado).

### 7.13 Página `/politica-de-privacidade`

- Mesmo header (nav horizontal substituída por um link "Voltar ao início" → `/`; logotipo aponta para `/`; CTA do header mantém `data-location="header"`) e mesmo rodapé (links âncora com prefixo `/#`). **Sem botão flutuante.** Mesmo banner de cookies. `<title>` "Política de privacidade | Graziela Cervilla Nutricionista".
- Fundo creme. `<main>` com `.container--texto` (max-width 44rem = 704 px ≈ 68 caracteres a 17 px), padding-block 3rem (≥768: 5rem).
- Topo: eyebrow "Documento legal" (rótulo terracota), H1 (Lora 400, `clamp(2rem, 1.5rem + 2.2vw, 3rem)`, 1.15), "Última atualização: [data]" (`--fs-mini`, texto-mudo, margin-top 1rem). Em seguida, índice "Nesta página": lista de âncoras em caixa areia (raio 1rem, padding 1.25rem 1.5rem), links sage-700.
- Corpo: parágrafos Inter 400, 1.0625rem/1.75, cor texto-suave → para texto longo usar tinta `#2d2d2d`; H2 (Lora 400, `clamp(1.5rem, 1.3rem + 1vw, 1.875rem)`, margin-top 3rem, margin-bottom 1rem, `scroll-margin-top:5.5rem`); H3 (Inter 600, 1.125rem, margin-top 2rem); listas `ul/ol` com padding-left 1.5rem, `li + li { margin-top:.5rem }`, marcador sage (`::marker{color:var(--cor-sage-700)}`); links sage-700 com sublinhado 1px offset 3px, hover tinta; foco padrão. Tabela de cookies/armazenamento em `<div class="tabela-rolavel" tabindex="0" role="region" aria-label="Tabela de cookies">` com `overflow-x:auto`; `th` Inter 600, fundo areia; células padding .75rem 1rem, borda 1px linha, `--fs-pequeno`, `min-width:36rem`.
- Estrutura de seções sugerida (texto jurídico deve ser revisado por advogado/DPO antes de publicar): 1. Quem somos e quem é o controlador (Graziela Cervilla, CRN-3 43973, contato `contato@nutrigrazi.com.br`). 2. Quais dados coletamos (navegação, cliques no WhatsApp/teste, dados trocados no WhatsApp, e-mail se enviar). 3. Para que usamos (medir desempenho, anúncios, atendimento). 4. Cookies e tecnologias (tabela: `ng_consent` em localStorage 12 meses, Google Tag Manager, Google Ads/Analytics sob consentimento, Consent Mode v2). 5. Bases legais (consentimento, legítimo interesse, execução de procedimentos preliminares). 6. Compartilhamento (Google, WhatsApp/Meta, Respondi). 7. Transferência internacional. 8. Por quanto tempo guardamos. 9. Seus direitos (LGPD art. 18) e como exercê-los. 10. Como alterar suas preferências de cookies (botão "Preferências de cookies" com `data-abrir-cookies`). 11. Alterações desta política.
- Final: link `.link-seta` "Voltar ao início" (`/`).

### 7.14 Página 404

- Header e rodapé simplificados: header só com logotipo (sem nav, sem CTA, sem hambúrguer) e rodapé compacto (marca, link "Política de privacidade", botão "Preferências de cookies", aviso legal, copyright). Todos os caminhos de assets e links **absolutos** (`/assets/...`, `/`) porque a página é servida em qualquer URL. `<meta name="robots" content="noindex">`.
- `<main>`: `min-height: calc(100dvh - 4rem - altura do rodapé)` (use flex: body `min-height:100dvh; display:flex; flex-direction:column`, main `flex:1`), conteúdo centralizado, `.container--texto`, padding-block 4rem.
- Composição: forma blob areia de 14rem (base) / 18rem (≥768) ao fundo com o texto "404" em Lora 400, `clamp(5rem, 4rem + 8vw, 9rem)`, cor `--cor-sage-200`, `aria-hidden="true"` (decorativo). Eyebrow "Erro 404" (rótulo terracota); H1 "Página não encontrada" (`--fs-h2`); texto (`--fs-lead`, texto-suave): "O endereço que você acessou não existe ou foi movido. Volte para o início e encontre o que procura."
- Ação: `.btn--primario .btn--grande` **"Voltar para o início"** → `/` (sem tracking). Abaixo, `.link-seta` "Ver como funciona o acompanhamento" → `/#metodo`. Não há link de WhatsApp/teste na 404 porque `TRACKING.md` não prevê `click_location` para esta página; se o cliente quiser, adicionar o valor `pagina_404` ao TRACKING antes.

---

## 8. Imagens

Todas com `width`/`height` atributos (proporção reservada, CLS 0), `decoding="async"`, `<picture>` com `<source type="image/avif">`, `<source type="image/webp">` e `<img>` JPEG de fallback. Qualidade sugerida: AVIF q50, WebP q75, JPEG q78 progressivo.

**Pré-cortes obrigatórios** (feitos pelo dev com Pillow a partir de `1.jpeg`/`2.jpeg`, 1066×1600). Cortar no servidor e não com `object-position` evita baixar pixels que ficam escondidos (a foto original é retrato 2:3 e as caixas são quadrada e 4:5).

| Arquivo-fonte | Uso | Caixa (box) de corte (esq, topo, dir, base) | Resultado |
|---|---|---|---|
| `2.jpeg` | Hero (LCP) | `(0, 230, 1066, 1296)` | 1066×1066 (1:1). Rosto em ~30–50% da altura, mãos e braço da poltrona visíveis |
| `1.jpeg` | Sobre | `(0, 200, 1066, 1532)` | 1066×1332 (4:5). Rosto em ~25–45%, mãos entrelaçadas incluídas |
| `1.jpeg` | Open Graph | `(0, 150, 1066, 1493)` | 1066×1343, redimensionada a 500×630 |

`object-fit: cover; object-position: 50% 50%` em todas (já cortadas na proporção da caixa; o `object-position` só serve de segurança).

| Imagem | Caixa de exibição | Tamanho renderizado | `srcset` (larguras) | `sizes` | Carregamento |
|---|---|---|---|---|---|
| **Hero (`2.jpeg`)** — **imagem do LCP em desktop; no mobile o LCP costuma ser o H1** | `aspect-ratio:1/1` dentro da forma blob, 86% do `.hero__arte` | base: ≈ 268 px (360 px de viewport), até 385 px em 640–1023; ≥1024: 385 px | 320w, 480w, 640w, 800w (nativa 1066 é o teto) | `(min-width: 640px) 385px, calc((100vw - 3rem) * 0.86)` | `fetchpriority="high"`, **sem `loading="lazy"`**, `decoding="async"`; `width="800" height="800"`; não usar `<link rel=preload>` da imagem (competiria com a fonte no 4G lento) |
| **Sobre (`1.jpeg`)** | `aspect-ratio:4/5`, forma retrato | base: viewport − 48 px (até 512 px em ≥640); ≥1024: 560 px | 360w, 480w, 640w, 800w, 1066w | `(min-width: 1024px) 560px, (min-width: 640px) 512px, calc(100vw - 3rem)` | `loading="lazy"`, `decoding="async"`; `width="800" height="1000"` |
| **Open Graph** | 1200×630 | — | arquivo único `assets/img/og-image.jpg`, JPEG q85, < 200 KB | — | meta tags `og:image`, `og:image:width/height`, `twitter:card=summary_large_image` |

Alt text: hero "Graziela Cervilla, nutricionista, sorrindo sentada em uma poltrona verde, em um ambiente com plantas" ; sobre "Retrato da nutricionista Graziela Cervilla sorrindo, sentada à mesa em seu consultório". Formas decorativas são `div` vazias `aria-hidden`.

Fundo de carregamento: caixas com `background: var(--cor-areia)` para não "piscar" branco antes da foto.

### 8.1 Imagem Open Graph (1200×630, Pillow)

Composição simples, sem sombras nem efeitos:
- Fundo `#fdfbf7`. Faixa vertical esquerda de 16 px, `#567856`, altura total.
- Foto: `1.jpeg` cortada conforme tabela, 500×630, colada em x=700..1200, y=0..630 (sangrada nas bordas).
- Texto à esquerda, âncora x=72:
  - y=96: "NUTRICIONISTA · CRN-3 43973", Inter 600, 26 px, tracking ≈ 3 px, `#4a684a`.
  - y=150 e y=250: "Graziela" / "Cervilla", Lora 500, 96 px, entrelinha 100 px, `#2d2d2d`.
  - y=400 e y=452: "Emagrecimento com" / "qualidade de vida", Lora itálico 400, 40 px, entrelinha 52 px, `#9a5540`.
  - y=550: "Vila Leopoldina · São Paulo · Online", Inter 500, 26 px, `#6b655e`.
- Observação técnica: Pillow só lê fontes variáveis em TTF e, para `.woff2`, precisa de brotli; o dev pode converter com `fontTools` (`TTFont('x.woff2').save('x.ttf')`) num diretório temporário e fixar o eixo com `font.set_variation_by_axes([500])`. Não commitar os TTF.
- Favicon (opcional, recomendado): `assets/img/favicon.svg`, círculo `#567856` com "G" em Lora branco; mais `apple-touch-icon.png` 180×180.

---

## 9. Regras de desempenho visual (obrigatórias)

1. **Proibido** `backdrop-filter` e `filter` em qualquer elemento (header incluso: fundo sólido `--cor-creme`).
2. **Proibido** o overlay de ruído `.bg-grain` (pseudo-elemento fixo em tela cheia, repinta a cada scroll). A textura sai; a sensação orgânica vem das formas blob e da paleta.
3. **Sem animações infinitas** (o `animate-pulse` do hero sai; o blob é estático). Nada de carrossel automático, parallax ou scroll-triggered reveal.
4. Animações/transições só em `transform` e `opacity` (e `background-color`/`color` em controles pequenos); duração 160 ms; sempre com a regra `prefers-reduced-motion` da seção 6.2.
5. Sombras: no máximo 2 camadas, blur ≤ 32 px; nunca em elementos que se movem em loop. Sem `shadow-2xl` pesado do site atual.
6. Sem bibliotecas de ícones nem webfonts extras; ícones em `<symbol>` SVG inline (≈ 2 KB no total).
7. Imagens: apenas as do hero (eager) e do sobre (lazy). Nada em CSS `background-image` acima da dobra.
8. `content-visibility:auto` **não** usar (causa saltos em âncoras e CLS).
9. Sem `@import` em CSS; sem JS bloqueante no `<head>` além do script de Consent Mode do TRACKING.md (pequeno, inline). Scripts do site com `defer`.
10. Cores de foco, hover e estado nunca dependem só de cor: sublinhado, rotação do ícone e check nos switches reforçam.

---

## 10. Acessibilidade (WCAG AA)

- **Skip link** (7.0) e `<main id="conteudo" tabindex="-1">`; ordem do DOM = ordem visual (hero: texto antes da imagem; sobre: foto antes do texto, pois assim aparece em mobile e desktop).
- **Landmarks**: `<header>`, `<nav aria-label="Principal">`, `<main>`, `<footer>`. Cada `<section>` com `aria-labelledby` apontando para seu H2 (exceto o hero, que usa o H1 `id="titulo-hero"`).
- **Headings**: um único H1 (hero), H2 por seção, H3 nos cards/etapas; o título do banner de cookies e os títulos do rodapé são H2 estilizados.
- **Foco**: `:focus-visible` 3 px, offset 3 px, contraste ≥ 3:1 com o fundo (sage-700 em claros, branco em escuros). Nunca `outline:none` sem substituto.
- **Alvos de toque** ≥ 44×44 px (botões a partir de 44 px de altura; links de texto em listas com `min-height:44px`; hambúrguer 44×44; botão flutuante 56×56; switches com label de 44 px).
- **ARIA necessário**: hambúrguer (`aria-expanded`, `aria-controls`, `aria-label` alternante); banner (`role="dialog"`, `aria-modal="false"`, `aria-labelledby`, `aria-describedby`); "Personalizar" (`aria-expanded`, `aria-controls`); switches (`role="switch"` em checkbox, o `<label>` dá o nome); ícones `aria-hidden="true"`; links que abrem nova aba com texto `.so-leitor`; tabela de cookies com `role="region"` focável; botão flutuante com `aria-label`. `<details>/<summary>` já expõem estado, sem ARIA extra.
- Texto: zoom até 200% sem perda; nenhum texto em imagem (OG é só meta). Parágrafos nunca justificados.
- Cores: contrastes da seção 2.2; informação nunca só por cor.
- Formulários: não há formulários próprios (teste e WhatsApp são externos).
- Dados estruturados: JSON-LD `MedicalBusiness` + `FAQPage` do site atual são mantidos (fora do escopo visual; usar `landing-content.ts` como fonte).

---

## 11. Tabela de rastreamento por elemento

| Elemento | Texto | `data-track` | `data-destino` | `data-location` |
|---|---|---|---|---|
| Header (≥640) | Agende sua consulta | `whatsapp` | — | `header` |
| Painel do menu mobile | Agende sua consulta | `whatsapp` | — | `menu_mobile` |
| Hero, botão | Agende sua consulta | `whatsapp` | — | `hero` |
| Hero, link | Ou faça o teste gratuito do metabolismo | `externo` | `teste_metabolismo` | `hero` |
| Banner do teste | Fazer o teste gratuito agora | `externo` | `teste_metabolismo` | `banner_teste` |
| CTA final, botão | Agende sua consulta agora | `whatsapp` | — | `cta_final` |
| CTA final, link | Ou faça o teste gratuito do metabolismo primeiro | `externo` | `teste_metabolismo` | `cta_final` |
| Botão flutuante | (ícone) | `whatsapp` | — | `botao_flutuante` |
| Rodapé, teste | Teste metabólico | `externo` | `teste_metabolismo` | `rodape` |
| Rodapé, e-mail | contato@nutrigrazi.com.br | `externo` | `email` | `rodape` |
| Rodapé, Instagram | @nutrigrazi | `externo` | `instagram` | `rodape` |
| Rodapé, WhatsApp | Agendar pelo WhatsApp | `whatsapp` | — | `rodape` |

Âncoras internas, política de privacidade, "Preferências de cookies" e links do banner não levam atributos de rastreamento.

---

## 12. Metadados e `<head>` (visual/desempenho)

`<meta name="viewport" content="width=device-width, initial-scale=1">`; `<meta name="theme-color" content="#fdfbf7">`; `color-scheme: light` (sem modo escuro nesta versão). Ordem: script de Consent Mode (TRACKING), preload da fonte Lora, CSS, `<title>`, metas OG/Twitter apontando para `og-image.jpg`.

---

## 13. Checklist de entrega (para o dev e para a revisão do design)

- [ ] Contrastes conferidos com a tabela 2.2; nenhum uso de `--cor-sage` como cor de texto.
- [ ] CLS 0 em 360 px com a fonte trocando (fallbacks ajustados).
- [ ] Sem `backdrop-filter`, sem grain, sem animação infinita.
- [ ] Foco visível em todos os controles; tab percorre skip link → header → hero → … → rodapé → banner.
- [ ] Menu mobile abre/fecha com toque, Esc e clique em link.
- [ ] Banner: Recusar e Aceitar idênticos; "Preferências de cookies" reabre.
- [ ] Todos os `data-track`/`data-location` da seção 11.
- [ ] Sem scroll horizontal em 320 px.

---

## 14. Resumo dos tokens por breakpoint

| Item | base (<640) | 640 | 768 | 1024 | 1100 |
|---|---|---|---|---|---|
| Gutter do container | 1.5rem | 1.5rem | 2rem | 2rem | 2rem |
| Header | logotipo + hambúrguer, 64 px | + CTA | idem | idem | nav horizontal, 80 px |
| Hero | 1 coluna | CTA auto | — | 7/5 colunas | — |
| Para quem | 1 col | 1 col | 2 col | 4 col | — |
| Sobre | 1 col | — | — | 2 col | — |
| Método | 1 col | 1 col | 2 col | 4 col + linha | — |
| Depoimentos | 1 col | 1 col | 1 col | 3 col | — |
| Rodapé | 1 col | 1 col | 2 col | 4 col | — |
| Banner de cookies | largura total − 1.5rem | idem | canto inferior esquerdo, 36rem | idem | — |

---

## 15. Mudanças em relação ao site atual

1. Paleta ajustada para AA (sálvia `#7a9b7a`→`#567856`/`#4a684a` em texto e botões; terracota `#b46c56`→`#9a5540`; WhatsApp `#25D366`→`#128c7e`). A sálvia original permanece só como decoração.
2. Header sticky sólido, sem `backdrop-filter` nem sombra; **menu mobile novo** (o atual não tinha) e CTA do header só a partir de 640 px.
3. Hero: sem `animate-pulse`, sem grain; selo "Ciência & comportamento" mantido; **novo link secundário** para o teste gratuito (apoia a meta secundária).
4. Letras "S/R/U/Z" trocadas por ícones SVG (caneta, zigue-zague, relógio, maleta).
5. Método: sem o número fantasma duplicado; lista ordenada semântica; seta "↘" vira SVG.
6. Itálico em Inter removido: depoimentos e subtítulo do método usam Lora itálico.
7. Textos de apoio mais legíveis: 15 px em vez de 14 px, contexto de depoimentos e legendas com contraste AA, rótulos nunca abaixo de 12 px, rodapé sem caixa alta de 10 px.
8. Rodapé com links de Política de privacidade, Preferências de cookies, e-mail (mailto), Instagram, WhatsApp e aviso legal; ano fixo 2026.
9. Novos: banner de cookies (Recusar/Aceitar equivalentes + Personalizar), página de política de privacidade, página 404, imagem OG, favicon.
10. Imagens pré-cortadas (1:1 e 4:5) em AVIF/WebP/JPEG; hero com `fetchpriority="high"`, sobre com `loading="lazy"`.
