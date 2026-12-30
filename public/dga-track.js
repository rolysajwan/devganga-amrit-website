/* DevGanga Amrit visitor tracking. Silent: any failure is ignored. */
(function () {
  try {
    var URL_ = 'https://admin.devgangaamrit.com/api/collect';
    if (!/(^|\.)devgangaamrit\.com$|github\.io$/.test(location.hostname)) return;
    var id = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); };
    var vid = localStorage.getItem('dga_v'), isNew = 0;
    if (!vid) { vid = id(); localStorage.setItem('dga_v', vid); sessionStorage.setItem('dga_n', '1'); }
    if (sessionStorage.getItem('dga_n')) isNew = 1;
    var sid = sessionStorage.getItem('dga_s'), ref = sessionStorage.getItem('dga_r');
    if (!sid) {
      sid = id(); sessionStorage.setItem('dga_s', sid);
      ref = new URLSearchParams(location.search).get('utm_source') || document.referrer;
      sessionStorage.setItem('dga_r', ref);
    }
    var q = new URLSearchParams(location.search).get('page');
    var founder = location.pathname.indexOf('/founder') > -1;
    var page = founder ? 'Founder' : q === 'privacy-policy' ? 'Privacy Policy' : q === 'terms' ? 'Terms' : 'Home';
    var send = function (type, name, target, value) {
      try {
        navigator.sendBeacon(URL_, JSON.stringify({ t: type, v: vid, s: sid, n: isNew, r: ref, p: page,
          u: location.pathname + location.search, name: name || '', target: target || '', value: value || 0 }));
      } catch (e) {}
    };
    var sections = { home: 'Home', story: 'Our Story', devprayag: 'Devprayag', product: 'Product', contact: 'Contact', about: 'About Rahul', brand: 'The Brand', main: 'Main Content' };
    var label = function (el) {
      var custom = el.getAttribute('data-track');
      if (custom) return custom;
      var c = ' ' + el.getAttribute('class') + ' ', h = el.getAttribute('href') || '', text = (el.textContent || '').replace(/[←→↓↗+×]/g, '').trim();
      var m = c.match(/mp-btn--(\w+)/);
      if (m) return 'Buy on ' + m[1][0].toUpperCase() + m[1].slice(1);
      if (c.indexOf('header-shop-button') > -1 || /^shop now$/i.test(text)) return 'Shop Now';
      if (/wa\.me|whatsapp/i.test(h)) return c.indexOf('floating') > -1 ? 'WhatsApp Chat (Floating)' : 'WhatsApp Chat';
      if (/^tel:/.test(h)) return 'Call Now';
      if (/^mailto:/.test(h)) return 'Email';
      if (/instagram\.com/.test(h)) return 'Instagram';
      if (/facebook\.com/.test(h)) return 'Facebook';
      if (/order/i.test(text)) return 'Order';
      if (/founder\/?$/.test(h)) return 'Meet the Founder';
      if (/privacy-policy/.test(h)) return 'Privacy Policy Link';
      if (/page=terms/.test(h)) return 'Terms Link';
      if (/close/.test(c)) return 'Close Popup';
      if (/menu/.test(c)) return 'Menu';
      if (el.closest('[class*="lang"]')) return 'Language Selector';
      var s = sections[h.split('#')[1]];
      if (s) return 'Go to ' + s;
      return /^[\x20-\x7e]{2,40}$/.test(text) ? text : 'Other Button';
    };
    addEventListener('click', function (e) {
      try {
        var el = e.target.closest('a,button,[role="button"]');
        if (!el) return;
        var name = label(el), out = el.href && (/^(tel|mailto):/.test(el.href) || (el.host && el.host !== location.host));
        send('click', founder && name.indexOf('shop_') !== 0 ? 'Founder Page - ' + name : name, out ? el.href.split('?')[0] : '');
      } catch (x) {}
    }, true);
    addEventListener('submit', function (e) {
      if (e.target.hasAttribute('data-manual-track')) return;
      send('lead', (founder ? 'Founder Page - ' : '') + (e.target.getAttribute('name') || e.target.id || 'Website Form'));
    }, true);
    var seen = {}, waiting = false;
    addEventListener('scroll', function () {
      if (waiting) return;
      waiting = true;
      setTimeout(function () {
        waiting = false;
        var pct = (scrollY + innerHeight) / document.documentElement.scrollHeight * 100;
        [25, 50, 75, 100].forEach(function (m) { if (pct >= m - 1 && !seen[m]) { seen[m] = 1; send('scroll', '', '', m); } });
      }, 400);
    }, { passive: true });
    var start = document.hidden ? 0 : Date.now();
    var flush = function () { if (start) { send('time', '', '', Math.min(1800, Math.round((Date.now() - start) / 1000))); start = 0; } };
    document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); else { start = Date.now(); send('ping'); } });
    addEventListener('pagehide', flush);
    window.dgaTrack = send;
    send('view');
    setInterval(function () { if (!document.hidden) send('ping'); }, 30000);
  } catch (e) {}
})();
