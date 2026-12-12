/* Diana infosite: hulp voor bezoekers uit de ingebouwde browser van Facebook,
   Instagram en andere apps.

   Probleem: in zo'n ingebouwde browser ziet Diana de geïnstalleerde app niet
   (aparte opslag) en kan Diana er ook niet geïnstalleerd worden.
   Oplossing: herken die browser, toon onderaan een balk met uitleg en onderschep
   de knoppen "Open Diana" met een venster dat uitlegt hoe je in je echte browser
   komt. Geen cookies, geen opslag, geen tracking.

   Testen op een computer: voeg ?inapp=1 (of ?inapp=android, ?inapp=ios) aan de
   link toe. ?inapp=0 zet de hulp uit. */
(function () {
  'use strict';

  var APP = 'https://diana-onff.github.io';
  var ua = navigator.userAgent || '';
  var query = '';
  try { query = new URLSearchParams(location.search).get('inapp') || ''; } catch (e) { /* oude browser */ }

  var platform = /Android/i.test(ua) ? 'android'
    : (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) ? 'ios'
    : 'other';
  if (query === 'android' || query === 'ios') platform = query;

  var inApp = /FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger|LinkedInApp|Snapchat|TikTok|musical_ly|BytedanceWebview|MicroMessenger|Twitter/.test(ua)
    || /\bLine\//.test(ua)
    || (platform === 'android' && /; wv\)/.test(ua));
  if (query === '0') return;
  if (query === '1' || query === 'android' || query === 'ios') inApp = true;
  if (!inApp) return;

  var TEXT = {
    en: {
      title: 'You are viewing this in an app’s browser',
      text: 'Diana works best in your real browser. You can only install Diana there.',
      open: 'Open in browser', how: 'How?', copy: 'Copy link', copied: 'Link copied',
      cont: 'Continue here anyway', close: 'Close',
      appTitle: 'Open Diana in your real browser',
      appText: 'In the browser of Facebook or Instagram you cannot install Diana, and an app you already installed will not start. Open the link in your own browser first.',
      a: ['Tap the three dots ⋮ at the top right.', 'Choose Open in Chrome or Open in browser.', 'Already have Diana? Open it from its icon on your home screen. Not yet? In Chrome tap ⋮ and choose Install app.'],
      i: ['Tap the three dots ⋯ (Facebook: bottom right, Instagram: top right).', 'Choose Open in Safari.', 'Already have Diana? Open it from its icon on your home screen. Not yet? In Safari tap Share and choose Add to Home Screen.']
    },
    nl: {
      title: 'Je bekijkt deze pagina in de browser van een app',
      text: 'Diana werkt het best in je echte browser. Enkel daar kan je Diana installeren.',
      open: 'Openen in browser', how: 'Hoe?', copy: 'Link kopiëren', copied: 'Link gekopieerd',
      cont: 'Toch hier verdergaan', close: 'Sluiten',
      appTitle: 'Open Diana in je echte browser',
      appText: 'In de browser van Facebook of Instagram kan je Diana niet installeren, en een app die je al hebt gaat niet open. Open de link eerst in je eigen browser.',
      a: ['Tik rechtsboven op de drie puntjes ⋮.', 'Kies Openen in Chrome of Openen in browser.', 'Heb je Diana al? Open ze dan via het icoon op je startscherm. Nog niet? Tik in Chrome op ⋮ en kies App installeren.'],
      i: ['Tik op de drie puntjes ⋯ (Facebook: rechtsonder, Instagram: rechtsboven).', 'Kies Openen in Safari.', 'Heb je Diana al? Open ze dan via het icoon op je beginscherm. Nog niet? Tik in Safari op Deel en kies Zet op beginscherm.']
    },
    fr: {
      title: 'Vous consultez cette page dans le navigateur d’une application',
      text: 'Diana fonctionne mieux dans votre vrai navigateur. L’installation de Diana n’y est possible que là.',
      open: 'Ouvrir dans le navigateur', how: 'Comment ?', copy: 'Copier le lien', copied: 'Lien copié',
      cont: 'Continuer ici quand même', close: 'Fermer',
      appTitle: 'Ouvrez Diana dans votre vrai navigateur',
      appText: 'Dans le navigateur de Facebook ou d’Instagram, vous ne pouvez pas installer Diana, et une application déjà installée ne démarre pas. Ouvrez d’abord le lien dans votre propre navigateur.',
      a: ['Touchez les trois points ⋮ en haut à droite.', 'Choisissez Ouvrir dans Chrome ou Ouvrir dans le navigateur.', 'Vous avez déjà Diana ? Ouvrez-la avec son icône sur votre écran d’accueil. Pas encore ? Dans Chrome, touchez ⋮ puis Installer l’application.'],
      i: ['Touchez les trois points ⋯ (Facebook : en bas à droite, Instagram : en haut à droite).', 'Choisissez Ouvrir dans Safari.', 'Vous avez déjà Diana ? Ouvrez-la avec son icône sur votre écran d’accueil. Pas encore ? Dans Safari, touchez Partager puis Sur l’écran d’accueil.']
    },
    de: {
      title: 'Du siehst diese Seite im Browser einer App',
      text: 'Diana funktioniert am besten in deinem eigentlichen Browser. Nur dort lässt sich Diana installieren.',
      open: 'Im Browser öffnen', how: 'Wie?', copy: 'Link kopieren', copied: 'Link kopiert',
      cont: 'Trotzdem hier weiter', close: 'Schließen',
      appTitle: 'Öffne Diana in deinem eigentlichen Browser',
      appText: 'Im Browser von Facebook oder Instagram kannst du Diana nicht installieren, und eine bereits installierte App startet nicht. Öffne den Link zuerst in deinem eigenen Browser.',
      a: ['Tippe oben rechts auf die drei Punkte ⋮.', 'Wähle Im Chrome-Browser öffnen oder Im Browser öffnen.', 'Hast du Diana schon? Öffne sie über ihr Symbol auf dem Startbildschirm. Noch nicht? Tippe in Chrome auf ⋮ und wähle App installieren.'],
      i: ['Tippe auf die drei Punkte ⋯ (Facebook: unten rechts, Instagram: oben rechts).', 'Wähle In Safari öffnen.', 'Hast du Diana schon? Öffne sie über ihr Symbol auf dem Home-Bildschirm. Noch nicht? Tippe in Safari auf Teilen und wähle Zum Home-Bildschirm.']
    },
    da: {
      title: 'Du ser siden i en apps browser',
      text: 'Diana fungerer bedst i din rigtige browser. Du kan kun installere Diana der.',
      open: 'Åbn i browser', how: 'Hvordan?', copy: 'Kopiér link', copied: 'Link kopieret',
      cont: 'Fortsæt her alligevel', close: 'Luk',
      appTitle: 'Åbn Diana i din rigtige browser',
      appText: 'I Facebooks eller Instagrams browser kan du ikke installere Diana, og en app, du allerede har installeret, starter ikke. Åbn linket i din egen browser først.',
      a: ['Tryk på de tre prikker ⋮ øverst til højre.', 'Vælg Åbn i Chrome eller Åbn i browser.', 'Har du allerede Diana? Åbn Diana via ikonet på startskærmen. Ikke endnu? Tryk på ⋮ i Chrome og vælg Installer app.'],
      i: ['Tryk på de tre prikker ⋯ (Facebook: nederst til højre, Instagram: øverst til højre).', 'Vælg Åbn i Safari.', 'Har du allerede Diana? Åbn Diana via ikonet på hjemmeskærmen. Ikke endnu? Tryk på Del i Safari og vælg Føj til hjemmeskærm.']
    },
    it: {
      title: 'Stai vedendo questa pagina nel browser di un’app',
      text: 'Diana funziona meglio nel tuo browser vero e proprio. Solo lì puoi installare Diana.',
      open: 'Apri nel browser', how: 'Come?', copy: 'Copia link', copied: 'Link copiato',
      cont: 'Continua qui comunque', close: 'Chiudi',
      appTitle: 'Apri Diana nel tuo browser',
      appText: 'Nel browser di Facebook o Instagram non puoi installare Diana, e un’app già installata non si avvia. Apri prima il link nel tuo browser.',
      a: ['Tocca i tre puntini ⋮ in alto a destra.', 'Scegli Apri in Chrome o Apri nel browser.', 'Hai già Diana? Aprila dall’icona sulla schermata Home. Non ancora? In Chrome tocca ⋮ e scegli Installa app.'],
      i: ['Tocca i tre puntini ⋯ (Facebook: in basso a destra, Instagram: in alto a destra).', 'Scegli Apri in Safari.', 'Hai già Diana? Aprila dall’icona sulla schermata Home. Non ancora? In Safari tocca Condividi e scegli Aggiungi alla schermata Home.']
    },
    es: {
      title: 'Estás viendo esta página en el navegador de una aplicación',
      text: 'Diana funciona mejor en tu navegador de siempre. Solo allí puedes instalar Diana.',
      open: 'Abrir en el navegador', how: '¿Cómo?', copy: 'Copiar enlace', copied: 'Enlace copiado',
      cont: 'Continuar aquí de todos modos', close: 'Cerrar',
      appTitle: 'Abre Diana en tu navegador',
      appText: 'En el navegador de Facebook o Instagram no puedes instalar Diana, y una aplicación ya instalada no se inicia. Abre primero el enlace en tu propio navegador.',
      a: ['Toca los tres puntos ⋮ arriba a la derecha.', 'Elige Abrir en Chrome o Abrir en el navegador.', '¿Ya tienes Diana? Ábrela desde su icono en la pantalla de inicio. ¿Todavía no? En Chrome toca ⋮ y elige Instalar aplicación.'],
      i: ['Toca los tres puntos ⋯ (Facebook: abajo a la derecha, Instagram: arriba a la derecha).', 'Elige Abrir en Safari.', '¿Ya tienes Diana? Ábrela desde su icono en la pantalla de inicio. ¿Todavía no? En Safari toca Compartir y elige Añadir a pantalla de inicio.']
    },
    pt: {
      title: 'Estás a ver esta página no navegador de uma aplicação',
      text: 'Diana funciona melhor no teu navegador normal. Só aí podes instalar Diana.',
      open: 'Abrir no navegador', how: 'Como?', copy: 'Copiar ligação', copied: 'Ligação copiada',
      cont: 'Continuar aqui na mesma', close: 'Fechar',
      appTitle: 'Abre Diana no teu navegador',
      appText: 'No navegador do Facebook ou do Instagram não podes instalar Diana, e uma aplicação já instalada não arranca. Abre primeiro a ligação no teu próprio navegador.',
      a: ['Toca nos três pontos ⋮ em cima, à direita.', 'Escolhe Abrir no Chrome ou Abrir no navegador.', 'Já tens Diana? Abre-a pelo ícone no ecrã principal. Ainda não? No Chrome, toca em ⋮ e escolhe Instalar aplicação.'],
      i: ['Toca nos três pontos ⋯ (Facebook: em baixo, à direita; Instagram: em cima, à direita).', 'Escolhe Abrir no Safari.', 'Já tens Diana? Abre-a pelo ícone no ecrã principal. Ainda não? No Safari, toca em Partilhar e escolhe Adicionar ao ecrã principal.']
    }
  };

  var code = ((document.documentElement.getAttribute('lang') || 'en') + '').slice(0, 2).toLowerCase();
  var T = TEXT[code] || TEXT.en;

  // Android: een intent-link opent de pagina in de standaardbrowser. Lukt dat
  // niet, dan gaat de bezoeker naar de gewone link (browser_fallback_url).
  function androidIntent(url) {
    var u = url.split('#')[0];
    return 'intent://' + u.replace(/^https?:\/\//, '') +
      '#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=' +
      encodeURIComponent(u) + ';end';
  }

  var CSS = '' +
    '.dn-sheet{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;margin:0 auto;max-width:560px;box-sizing:border-box;' +
    'padding:16px 16px calc(16px + env(safe-area-inset-bottom));background:#1b4332;color:#fff;border-radius:16px 16px 0 0;' +
    'box-shadow:0 -6px 24px rgba(0,0,0,.28);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}' +
    '.dn-sheet *{box-sizing:border-box}' +
    '.dn-sheet h2{margin:0 36px 6px 0;padding:0;border:0;font-family:inherit;font-weight:700;font-size:16px;line-height:1.3;color:#fff;text-transform:none;letter-spacing:normal}' +
    '.dn-sheet p{margin:0 0 12px;color:#e7f3ec}' +
    '.dn-sheet ol{margin:0 0 14px;padding:0 0 0 22px;color:#e7f3ec}' +
    '.dn-sheet li{margin:0 0 6px}' +
    '.dn-row{display:flex;flex-wrap:wrap;gap:8px}' +
    '.dn-btn{appearance:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;' +
    'border-radius:999px;border:2px solid #52b788;background:transparent;color:#fff;font:600 15px/1 system-ui,sans-serif;text-decoration:none}' +
    '.dn-btn.dn-main{background:#52b788;color:#0b2a1e}' +
    '.dn-x{position:absolute;top:6px;right:6px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:#fff;font:400 26px/1 system-ui,sans-serif;cursor:pointer}' +
    '.dn-sheet [hidden]{display:none!important}';

  var sheet = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function copyText(s, done) {
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = s; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) done();
      } catch (e) { /* kopieerknop is een extraatje */ }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }

  // opts: title, text, url (de pagina die in de echte browser moet openen),
  //       expanded (uitleg meteen tonen), contHref (extra knop "toch hier")
  function show(opts) {
    if (!document.getElementById('dn-style')) {
      var st = el('style'); st.id = 'dn-style'; st.textContent = CSS; document.head.appendChild(st);
    }
    if (sheet) sheet.remove();
    sheet = el('div', 'dn-sheet');
    sheet.setAttribute('role', opts.expanded ? 'dialog' : 'region');
    sheet.setAttribute('aria-label', opts.title);

    var x = el('button', 'dn-x', '×'); x.type = 'button'; x.setAttribute('aria-label', T.close);
    x.addEventListener('click', function () { sheet.remove(); sheet = null; });
    sheet.appendChild(x);
    sheet.appendChild(el('h2', '', opts.title));
    sheet.appendChild(el('p', '', opts.text));

    var steps = el('ol');
    (platform === 'ios' ? T.i : T.a).forEach(function (s) { steps.appendChild(el('li', '', s)); });
    steps.hidden = !opts.expanded;
    sheet.appendChild(steps);

    var row = el('div', 'dn-row');
    var how = null;
    if (platform === 'android') {
      var go = el('a', 'dn-btn dn-main', T.open);
      go.href = androidIntent(opts.url);
      row.appendChild(go);
    }
    if (!opts.expanded) {
      how = el('button', 'dn-btn' + (platform === 'android' ? '' : ' dn-main'), T.how);
      how.type = 'button';
      how.addEventListener('click', function () { steps.hidden = false; how.hidden = true; });
      row.appendChild(how);
    }
    var cp = el('button', 'dn-btn', T.copy); cp.type = 'button';
    cp.addEventListener('click', function () {
      copyText(opts.url, function () { cp.textContent = T.copied; setTimeout(function () { cp.textContent = T.copy; }, 2500); });
    });
    row.appendChild(cp);
    if (opts.contHref) {
      var ct = el('a', 'dn-btn', T.cont); ct.href = opts.contHref; ct.rel = 'noopener';
      row.appendChild(ct);
    }
    sheet.appendChild(row);
    document.body.appendChild(sheet);
    if (opts.expanded) { try { x.focus(); } catch (e) { /* niets */ } }
  }

  function banner() {
    show({ title: T.title, text: T.text, url: location.href, expanded: false });
  }

  // Elke link naar de app wordt eerst uitgelegd.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.closest('.dn-sheet')) return;
    var href = a.href || '';
    if (href !== APP && href.indexOf(APP + '/') !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    show({ title: T.appTitle, text: T.appText, url: href, expanded: true, contHref: href });
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
  else banner();
})();
