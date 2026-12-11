# Rastreamento, conversões e consentimento (LGPD)

Contêiner GTM: `GTM-WN4WW9QQ` (configurado pelo dono da conta, não pelo site).
O site **não** carrega gtag/AW direto: só empurra eventos para o `dataLayer`; as tags de conversão do Google Ads ficam no GTM.

## 1. Eventos de clique (dataLayer)

Todo link rastreado leva atributos no HTML; um único listener delegado (em `document`, fase de captura) lê os atributos e faz o push. Nada de `onclick` inline.

```html
<a href="https://wa.me/..." data-track="whatsapp" data-location="hero">…</a>
<a href="https://form.respondi.app/..." data-track="externo" data-destino="teste_metabolismo" data-location="banner_teste">…</a>
```

| Evento | Quando | Parâmetros |
|---|---|---|
| `whatsapp_click` | qualquer link que abre o WhatsApp | `click_location`, `whatsapp_location` (mesmo valor, mantido por compatibilidade com o GTM antigo), `link_url` |
| `link_externo_click` | qualquer outro link que sai do site (teste do metabolismo, Instagram, e-mail) | `click_location`, `link_destino`, `link_url` |

Valores de `click_location` (snake_case, fixos): `header`, `menu_mobile`, `hero`, `banner_teste`, `cta_final`, `botao_flutuante`, `rodape`, `pagina_404`, `pagina_politica`. (`pagina_politica` só no botão do topo da política; o rodapé de qualquer página usa `rodape`.)
Valores de `link_destino`: `teste_metabolismo`, `instagram`, `email`.

Push exato:
```js
window.dataLayer.push({ event: 'whatsapp_click', click_location: 'hero', whatsapp_location: 'hero', link_url: href });
window.dataLayer.push({ event: 'link_externo_click', click_location: 'cta_final', link_destino: 'teste_metabolismo', link_url: href });
```

Links externos abrem em nova aba (`target="_blank" rel="noopener noreferrer"`), então a página continua viva e o GTM processa o evento mesmo que ainda esteja carregando.

## 2. Consent Mode v2 (modo avançado)

No `<head>`, **antes** de qualquer outro script, um script inline pequeno:

1. cria `window.dataLayer` e `function gtag(){dataLayer.push(arguments);}`;
2. `gtag('consent','default',{ ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied', functionality_storage:'granted', security_storage:'granted', wait_for_update:500 })`;
3. `gtag('set','ads_data_redaction',true)` e `gtag('set','url_passthrough',true)` (preserva o gclid sem cookie enquanto não houver consentimento);
4. se existir escolha salva em `localStorage['ng_consent']` (JSON `{v:1, ads:bool, analytics:bool, ts:number}`), já faz `gtag('consent','update',…)` com ela.

Banner de cookies (não bloqueia a página, fixo no rodapé, sem layout shift: `position:fixed`):
- Texto curto + link para `/politica-de-privacidade`.
- Botões com o mesmo peso visual: **Aceitar** e **Recusar** (LGPD: recusar tem que ser tão fácil quanto aceitar). Opcional: "Personalizar" com dois toggles (Medição / Publicidade).
- Ao escolher: salva no localStorage, chama `gtag('consent','update',…)`, faz `dataLayer.push({event:'consent_update'})` e esconde o banner.
- Link "Preferências de cookies" no rodapé reabre o banner.
- Escolha expira em 12 meses (comparar `ts`) e mostra o banner de novo.

## 3. Carregamento do GTM (desempenho)

O GTM **não** entra no HTML inicial. Um script carrega `https://www.googletagmanager.com/gtm.js?id=GTM-WN4WW9QQ` (async) no que acontecer primeiro:
- primeira interação do usuário (`pointerdown`, `keydown`, `touchstart`, `scroll`, todos `{once:true, passive:true}`);
- clique em link rastreado (carrega na hora);
- `load` + 3500 ms (via `setTimeout`, dentro de `requestIdleCallback` quando houver).

Carrega uma vez só (flag). O `dataLayer.push({'gtm.start': Date.now(), event:'gtm.js'})` é feito no momento da injeção.
Incluir o `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WN4WW9QQ" …>` logo após `<body>`.

## 4. O que configurar no GTM / Google Ads (feito pelo dono da conta)

- Ads: duas ações de conversão: **"Clique WhatsApp"** e **"Clique link externo"** (ou só teste do metabolismo).
- GTM: Vinculador de conversões (todas as páginas); acionadores de evento personalizado `whatsapp_click` e `link_externo_click`; variáveis de camada de dados `click_location`, `link_destino`.
- GTM: ativar a verificação de consentimento nas tags (as tags do Google já respeitam o Consent Mode).
