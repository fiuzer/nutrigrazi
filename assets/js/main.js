/*
 * Graziela Cervilla - JS do site (carregado com defer).
 * Módulos (IIFEs simples, sem build): armazenamento, GTM, rastreamento, menu, cookies.
 * Spec: docs/TRACKING.md e docs/DESIGN.md (7.1 e 7.12).
 * O snippet de Consent Mode (default 'denied') fica inline no <head> e define window.gtag/dataLayer.
 */
(function () {
  'use strict';

  var GTM_ID = 'GTM-WN4WW9QQ';
  var CHAVE = 'ng_consent';
  var VALIDADE_MS = 365 * 24 * 60 * 60 * 1000; // 12 meses

  window.dataLayer = window.dataLayer || [];
  var gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  /* ---------- Armazenamento (localStorage pode não existir: modo privado, bloqueio) ---------- */
  function lerEscolha() {
    try {
      var c = JSON.parse(window.localStorage.getItem(CHAVE));
      if (c && c.v === 1 && typeof c.ts === 'number' && Date.now() - c.ts < VALIDADE_MS) return c;
    } catch (e) { /* JSON inválido ou storage indisponível: trata como sem escolha */ }
    return null;
  }
  function gravarEscolha(ads, analytics) {
    var c = { v: 1, ads: !!ads, analytics: !!analytics, ts: Date.now() };
    try { window.localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) { /* segue sem persistir */ }
    return c;
  }

  /* ---------- Carregador do GTM (adiado) ---------- */
  var gtmCarregado = false;
  function carregarGTM() {
    if (gtmCarregado) return;
    gtmCarregado = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }
  (function agendarGTM() {
    // primeira interação do usuário
    ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (ev) {
      window.addEventListener(ev, carregarGTM, { once: true, passive: true });
    });
    // ou load + 3500 ms (em tempo ocioso quando possível)
    function depoisDoLoad() {
      setTimeout(function () {
        if ('requestIdleCallback' in window) window.requestIdleCallback(carregarGTM);
        else carregarGTM();
      }, 3500);
    }
    if (document.readyState === 'complete') depoisDoLoad();
    else window.addEventListener('load', depoisDoLoad, { once: true });
  })();

  /* ---------- Rastreamento de cliques (listener delegado, fase de captura) ---------- */
  function aoClicar(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // só botão do meio (botão direito não é clique real)
    var el = e.target && e.target.closest ? e.target.closest('a[data-track]') : null;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var local = el.getAttribute('data-location') || '';
    if (el.getAttribute('data-track') === 'whatsapp') {
      window.dataLayer.push({ event: 'whatsapp_click', click_location: local, whatsapp_location: local, link_url: href });
    } else {
      window.dataLayer.push({
        event: 'link_externo_click', click_location: local,
        link_destino: el.getAttribute('data-destino') || '', link_url: href
      });
    }
    carregarGTM(); // clique em link rastreado carrega o GTM na hora
  }
  document.addEventListener('click', aoClicar, true);
  document.addEventListener('auxclick', aoClicar, true); // clique com botão do meio

  /* ---------- Menu mobile ---------- */
  (function menu() {
    var btn = document.querySelector('.menu-btn');
    var painel = document.getElementById('menu-mobile');
    if (!btn || !painel) return;

    function definir(aberto, devolverFoco) {
      painel.hidden = !aberto;
      btn.setAttribute('aria-expanded', String(aberto));
      btn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      if (!aberto && devolverFoco) btn.focus();
    }
    btn.addEventListener('click', function () { definir(painel.hidden, false); });
    // clicar em link do painel fecha (o navegador rola até a âncora)
    painel.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) definir(false, false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !painel.hidden) definir(false, true);
    });
    // clique fora
    document.addEventListener('click', function (e) {
      if (!painel.hidden && !painel.contains(e.target) && !btn.contains(e.target)) definir(false, false);
    });
    // ao ampliar para o layout horizontal, o CSS exibe o menu; zera o estado
    var mq = window.matchMedia('(min-width:1100px)');
    var aoMudar = function (m) { if (m.matches) definir(false, false); };
    if (mq.addEventListener) mq.addEventListener('change', aoMudar);
    else if (mq.addListener) mq.addListener(aoMudar);
  })();

  /* ---------- Banner de cookies / Consent Mode v2 ---------- */
  (function cookies() {
    var banner = document.getElementById('cookie-banner');
    if (!banner) return;
    var titulo = document.getElementById('cookies-titulo');
    var opcoes = document.getElementById('cookies-opcoes');
    var btnPers = banner.querySelector('[data-consent="personalizar"]');
    var chkAnalytics = document.getElementById('cc-analytics');
    var chkAds = document.getElementById('cc-ads');
    var abridor = null; // botão do rodapé que reabriu o banner (para devolver o foco)

    function mostrarOpcoes(mostrar) {
      opcoes.hidden = !mostrar;
      btnPers.setAttribute('aria-expanded', String(mostrar));
    }
    function abrir(origem) {
      var c = lerEscolha();
      chkAnalytics.checked = !!(c && c.analytics);
      chkAds.checked = !!(c && c.ads);
      mostrarOpcoes(false);
      banner.hidden = false;
      if (origem) { abridor = origem; titulo.focus(); } // só rouba foco quando o usuário pediu
    }
    function fechar() {
      banner.hidden = true;
      if (abridor) { abridor.focus(); abridor = null; }
    }
    function decidir(ads, analytics) {
      gravarEscolha(ads, analytics);
      gtag('consent', 'update', {
        ad_storage: ads ? 'granted' : 'denied',
        ad_user_data: ads ? 'granted' : 'denied',
        ad_personalization: ads ? 'granted' : 'denied',
        analytics_storage: analytics ? 'granted' : 'denied'
      });
      window.dataLayer.push({ event: 'consent_update' });
      fechar();
    }

    banner.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-consent]') : null;
      if (!b) return;
      switch (b.getAttribute('data-consent')) {
        case 'aceitar': decidir(true, true); break;
        case 'recusar': decidir(false, false); break;
        case 'salvar': decidir(chkAds.checked, chkAnalytics.checked); break;
        case 'personalizar': mostrarOpcoes(opcoes.hidden); break;
      }
    });
    // Esc fecha sem salvar apenas se já existe escolha prévia
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !banner.hidden && lerEscolha()) fechar();
    });
    // links "Preferências de cookies" (rodapé)
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-abrir-cookies]') : null;
      if (a) abrir(a);
    });

    if (!lerEscolha()) abrir(null); // sem escolha válida (ou expirada): mostra sem roubar foco
  })();
})();
