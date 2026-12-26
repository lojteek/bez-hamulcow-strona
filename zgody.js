/* Zgody na cookies i pomiar kliknięć „App Store” (Google Ads). Źródło: tools/zgody.js → site/zgody.js
   Ustawienia domyślne (wszystko odmówione) i sam tag Google są w <head> każdej podstrony: tools/site.ts → adsHead(). */
(function () {
  'use strict';
  var KEY = 'bh_zgody', MONTHS_6 = 182 * 864e5;
  var ads = window.bhAds || {};
  var gtag = window.gtag || function () {};

  // ---------- zapis wyboru ----------
  function read() {
    try {
      var z = JSON.parse(localStorage.getItem(KEY));
      return z && z.v === 1 && Date.now() - z.t < MONTHS_6 ? z : null;
    } catch (e) { return null; }
  }
  var memory = null; // gdy przeglądarka blokuje pamięć, wybór działa do zamknięcia strony
  function current() { return read() || memory; }
  function dropGoogleCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_gcl|_ga|_gac|_gid|FPGCL|FPID)/.test(n)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
    try {
      Object.keys(localStorage).forEach(function (k) { if (/^_gcl/.test(k)) localStorage.removeItem(k); });
      sessionStorage.removeItem('bh_konw');
    } catch (e) {}
  }
  function save(reklamy, statystyka) {
    memory = { v: 1, t: Date.now(), r: reklamy ? 1 : 0, s: statystyka ? 1 : 0 };
    try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) {}
    gtag('consent', 'update', {
      ad_storage: reklamy ? 'granted' : 'denied',
      ad_user_data: reklamy ? 'granted' : 'denied',
      ad_personalization: reklamy ? 'granted' : 'denied',
      analytics_storage: statystyka ? 'granted' : 'denied',
    });
    if (!reklamy || !statystyka) dropGoogleCookies();
    close();
  }

  // ---------- okno zgód ----------
  var T = {
    pl: { t: 'Pliki cookie i zgody', s: 'Zgoda na cookies Google do pomiaru i dopasowania reklam?', m: 'Więcej', u: '/prywatnosc/#cookies',
      f: 'Za twoją zgodą Google zapisze na tym urządzeniu pliki cookie, żebyśmy wiedzieli, czy nasze reklamy działają. Bez zgody strona działa tak samo. Wybór zmienisz w stopce: „Ustawienia cookies”.',
      n: 'Niezbędne', n2: 'Zapamiętanie tego wyboru. Zawsze włączone.', r: 'Reklamy', r2: 'Google Ads: pomiar skuteczności reklam i dopasowanie reklam do ciebie.', st: 'Statystyka', st2: 'Pliki cookie Google do liczenia odwiedzin.',
      no: 'Odrzuć', yes: 'Akceptuj', d: 'Szczegóły', z: 'Zapisz wybrane' },
    en: { t: 'Cookies and consent', s: 'Allow Google cookies to measure and personalise ads?', m: 'More', u: '/en/privacy/#cookies',
      f: 'With your consent, Google will store cookies on this device so we know whether our ads work. The site works the same without consent. You can change your choice in the footer: “Cookie settings”.',
      n: 'Necessary', n2: 'Remembers this choice. Always on.', r: 'Ads', r2: 'Google Ads: measuring how well ads work and tailoring ads to you.', st: 'Statistics', st2: 'Google cookies for counting visits.',
      no: 'Reject', yes: 'Accept', d: 'Details', z: 'Save selection' },
    de: { t: 'Cookies und Einwilligung', s: 'Google-Cookies zum Messen und Anpassen von Werbung erlauben?', m: 'Mehr', u: '/de/datenschutz/#cookies',
      f: 'Mit deiner Einwilligung speichert Google Cookies auf diesem Gerät, damit wir wissen, ob unsere Werbung wirkt. Ohne Einwilligung funktioniert die Seite genauso. Ändern kannst du das unten auf der Seite: „Cookie-Einstellungen“.',
      n: 'Notwendig', n2: 'Merkt sich diese Auswahl. Immer an.', r: 'Werbung', r2: 'Google Ads: misst den Erfolg von Anzeigen und passt Anzeigen an dich an.', st: 'Statistik', st2: 'Google-Cookies zum Zählen der Besuche.',
      no: 'Ablehnen', yes: 'Akzeptieren', d: 'Details', z: 'Auswahl speichern' },
    es: { t: 'Cookies y consentimiento', s: '¿Permites cookies de Google para medir y personalizar los anuncios?', m: 'Más', u: '/es/privacidad/#cookies',
      f: 'Con tu consentimiento, Google guardará cookies en este dispositivo para que sepamos si nuestros anuncios funcionan. Sin él, la web funciona igual. Puedes cambiar tu elección al final de la página: «Ajustes de cookies».',
      n: 'Necesarias', n2: 'Recordar esta elección. Siempre activadas.', r: 'Publicidad', r2: 'Google Ads: medir la eficacia de los anuncios y adaptarlos a ti.', st: 'Estadísticas', st2: 'Cookies de Google para contar las visitas.',
      no: 'Rechazar', yes: 'Aceptar', d: 'Detalles', z: 'Guardar selección' },
    pt: { t: 'Cookies e consentimento', s: 'Permites cookies da Google para medir e personalizar os anúncios?', m: 'Mais', u: '/pt/privacidade/#cookies',
      f: 'Com o teu consentimento, a Google guarda cookies neste dispositivo para sabermos se os nossos anúncios funcionam. Sem ele, o site funciona da mesma forma. Podes mudar a escolha no fundo da página: «Definições de cookies».',
      n: 'Necessários', n2: 'Lembrar esta escolha. Sempre ligados.', r: 'Publicidade', r2: 'Google Ads: medir a eficácia dos anúncios e adaptá-los a ti.', st: 'Estatísticas', st2: 'Cookies da Google para contar as visitas.',
      no: 'Rejeitar', yes: 'Aceitar', d: 'Detalhes', z: 'Guardar seleção' },
    fr: { t: 'Cookies et consentement', s: 'Autoriser les cookies Google pour mesurer et personnaliser les pubs\u00a0?', m: 'Plus', u: '/fr/confidentialite/#cookies',
      f: 'Avec ton accord, Google enregistre des cookies sur cet appareil pour que nous sachions si nos annonces fonctionnent. Sans accord, le site marche pareil. Tu peux changer d’avis en bas de page\u00a0: «\u00a0Réglages des cookies\u00a0».',
      n: 'Nécessaires', n2: 'Mémoriser ce choix. Toujours activés.', r: 'Publicité', r2: 'Google Ads\u00a0: mesurer l’efficacité des annonces et les adapter à toi.', st: 'Statistiques', st2: 'Cookies Google pour compter les visites.',
      no: 'Refuser', yes: 'Accepter', d: 'Détails', z: 'Enregistrer' },
  };
  var L = T[document.documentElement.lang] || T.pl;
  var box = null, opener = null;
  var css = '.zg{position:fixed;left:12px;right:12px;bottom:12px;z-index:100;max-width:560px;margin:0 auto;padding:18px;border-radius:22px;background:#1A1236;border:1px solid rgba(255,255,255,.18);box-shadow:0 16px 60px rgba(0,0,0,.6);color:#fff;font:500 14px/1.5 Inter,system-ui,sans-serif;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;padding-bottom:max(18px,env(safe-area-inset-bottom))}'
    + '.zg h2{font:800 16px/1.3 Unbounded,system-ui,sans-serif;margin:0 0 6px}.zg p{margin:0;color:#CFC6EA}.zg a{color:#fff}'
    + '.zg .bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}'
    + '.zg button{font:800 15px Inter,system-ui,sans-serif;color:#fff;border-radius:14px;cursor:pointer;min-height:46px;padding:10px 14px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3)}'
    + '.zg button:focus-visible,.zg input:focus-visible,.zg a:focus-visible{outline:3px solid #4CC9FF;outline-offset:2px}'
    + '.zg .more{grid-column:1/-1;background:none;border:0;min-height:44px;font-weight:700;font-size:14px;text-decoration:underline;padding:4px}'
    + '.zg label{display:flex;gap:12px;align-items:flex-start;padding:12px;margin-top:10px;border-radius:14px;background:rgba(255,255,255,.06);cursor:pointer}'
    + '.zg label b{display:block}.zg label span{color:#CFC6EA;font-size:13px}.zg input{flex:none;width:22px;height:22px;margin:1px 0 0;accent-color:#FF3BC8}'
    + '@media(max-width:360px),(max-height:620px){.zg{padding:14px;font-size:13px;line-height:1.4}.zg label{padding:8px 10px;margin-top:6px}.zg .bt{margin-top:10px;gap:6px}}'
    // wąski pasek, dopóki ktoś nie otworzy szczegółów
    + '.zg.mini{padding:10px 12px;border-radius:16px;font-size:13px;line-height:1.35;max-width:620px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}'
    + '.zg.mini p{flex:1 1 230px}.zg.mini .bt{display:flex;gap:8px;margin:0;flex:1 1 250px}.zg.mini button{flex:1;min-height:38px;padding:6px 10px;font-size:13px;border-radius:11px}'
    + '.zg.mini .more{flex:0 1 auto;font-size:12px;min-height:38px}'
    + '.zg.mini h2,.zg.mini .full,.zg:not(.mini) .short{display:none}'
    + '.zg [hidden]{display:none}';
  function close() {
    if (box) { box.remove(); box = null; }
    if (opener) { opener.focus(); opener = null; }
  }
  function open(details) {
    if (box) return;
    var z = current() || { r: 0, s: 0 };
    if (!document.getElementById('zg-css')) {
      var st = document.createElement('style'); st.id = 'zg-css'; st.textContent = css; document.head.appendChild(st);
    }
    box = document.createElement('section');
    box.className = 'zg mini'; box.tabIndex = -1;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', L.t);
    var more = ' <a href="' + L.u + '">' + L.m + '</a>';
    box.innerHTML = '<h2 id="zg-h">' + L.t + '</h2>'
      + '<p class="short">' + L.s + more + '</p>'
      + '<p class="full">' + L.f + more + '</p>'
      + '<div id="zg-d" hidden>'
      + '<label><input type="checkbox" checked disabled><div><b>' + L.n + '</b><span>' + L.n2 + '</span></div></label>'
      + '<label><input type="checkbox" id="zg-r"><div><b>' + L.r + '</b><span>' + L.r2 + '</span></div></label>'
      + '<label><input type="checkbox" id="zg-s"><div><b>' + L.st + '</b><span>' + L.st2 + '</span></div></label>'
      + '</div>'
      + '<div class="bt"><button type="button" id="zg-no">' + L.no + '</button><button type="button" id="zg-yes">' + L.yes + '</button>'
      + '<button type="button" class="more" id="zg-more" aria-expanded="false" aria-controls="zg-d">' + L.d + '</button></div>';
    document.body.appendChild(box);
    var $ = function (id) { return document.getElementById(id); };
    $('zg-r').checked = !!z.r; $('zg-s').checked = !!z.s;
    $('zg-no').onclick = function () { save(false, false); };
    $('zg-yes').onclick = function () { save(true, true); };
    function expand() {
      box.classList.remove('mini');
      $('zg-d').hidden = false;
      $('zg-more').setAttribute('aria-expanded', 'true');
      $('zg-more').textContent = L.z;
      $('zg-more').onclick = function () { save($('zg-r').checked, $('zg-s').checked); };
    }
    $('zg-more').onclick = expand;
    if (details) { expand(); box.focus(); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zgody]');
    if (b) { opener = b; open(true); }
  });
  // okno dopiero z gotowymi czcionkami (najdłużej 1,2 s), żeby nic nie skakało
  if (!current()) {
    var shown = false, show = function () { if (!shown) { shown = true; if (!current()) open(false); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(show);
    setTimeout(show, 1200);
  }

  // ---------- kliknięcia prowadzące do App Store ----------
  // Link otwiera się normalnie i niczego nie czekamy: pomiar nigdy nie blokuje przejścia do App Store.
  // Jedna konwersja na wizytę: drugi klik (także w inny przycisk) już się nie liczy.
  var sent = false;
  function already() {
    if (sent) return true;
    try { return sessionStorage.getItem('bh_konw') === '1'; } catch (e) { return false; }
  }
  function onStore(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // środkowy przycisk myszy też otwiera link
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !/(^|\.)apps\.apple\.com$/.test(a.hostname)) return;
    if (!ads.id || !ads.label || already()) return; // bez etykiety konwersji nic nie wysyłamy
    sent = true;
    var z = current();
    if (z && z.r) { try { sessionStorage.setItem('bh_konw', '1'); } catch (err) {} }
    try { gtag('event', 'conversion', { send_to: ads.id + '/' + ads.label, transport_type: 'beacon' }); if (window.bhTag) window.bhTag(); } catch (err) {}
  }
  document.addEventListener('click', onStore, true);
  document.addEventListener('auxclick', onStore, true);
})();
