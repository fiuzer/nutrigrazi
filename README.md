# nutrigrazi-html

Landing page estática (HTML, CSS e JS puros, sem build) da nutricionista Graziela Cervilla. Destino: Vercel, `https://www.nutrigrazi.com.br`.

## Estrutura
- `index.html`, `politica-de-privacidade.html`, `404.html`: páginas (header, rodapé e banner de cookies são repetidos em cada uma).
- `assets/css/site.css`: folha única. `assets/js/main.js`: menu, rastreamento (dataLayer), banner de cookies e carregamento adiado do GTM.
- `assets/img/`: imagens geradas (AVIF/WebP/JPEG) e `og-image.jpg`. `assets/fonts/`: Inter e Lora (woff2).
- `tools/gerar_imagens.py`: gera imagens, og-image, `favicon.svg` e `apple-touch-icon.png`.
- `vercel.json`: headers de segurança, CSP, cache. `docs/DESIGN.md` e `docs/TRACKING.md`: especificações.

## Rodar localmente
```
python -m http.server 8080
```
Abra http://localhost:8080 (o servidor do Python não aplica `cleanUrls`: a política abre em `/politica-de-privacidade.html`; na Vercel, em `/politica-de-privacidade`; os links do site usam a versão sem `.html`, então localmente esse link dará 404).

## Trocar textos e imagens
- Textos: edite o HTML direto. As perguntas do FAQ existem duas vezes em `index.html` (lista visível e JSON-LD `FAQPage`); altere as duas.
- Imagens: substitua `1.jpeg`/`2.jpeg` (1066x1600) e rode o script (abaixo). Ajuste as caixas de corte no topo do script se o enquadramento mudar.
- **Cache imutável**: tudo em `/assets/*` é cacheado por 1 ano. Ao alterar `site.css` ou `main.js`, incremente `?v=1` para `?v=2` nos três HTMLs. Imagens novas devem ter nome novo.

## Regenerar imagens
```
pip install pillow fonttools brotli
python tools/gerar_imagens.py [pasta_com_1.jpeg_e_2.jpeg]
```
Sem argumento, usa `../nutrigrazi-main/public/images`.

## Publicar na Vercel
Sem framework e sem build: importe a pasta `nutrigrazi-html` como projeto (Framework Preset "Other", Output Directory vazio/raiz) ou rode `vercel --prod` dentro dela. Aponte o domínio `www.nutrigrazi.com.br` para o projeto.
