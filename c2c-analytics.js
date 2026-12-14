/* Coast to Coast Marine Service - site analytics
   Google Analytics 4: visitors, pages, time on site, traffic sources, leads
   Microsoft Clarity: session recordings + heatmaps
   Leads tracked as GA4 events: generate_lead (form sent / thank-you page),
   phone_click, email_click. Mark them as "Key events" in GA4 Admin. */
(function () {
  var GA_ID = 'G-72GVCJ1ZGP';      // Google Analytics 4 measurement ID
  var CLARITY_ID = 'zt0wjsqrbz';   // Microsoft Clarity project ID

  // Skip local testing
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

  // --- Google Analytics 4 ---
  if (GA_ID.indexOf('XXXX') === -1) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);

  function track(name, params) {
    try { gtag('event', name, params || {}); } catch (e) {}
  }

  // --- Microsoft Clarity ---
  if (CLARITY_ID.indexOf('XXXX') === -1) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var page = location.pathname.replace(/\.html$/, '') || '/';

    // Phone / email taps
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var h = a.getAttribute('href');
      if (h.indexOf('tel:') === 0) track('phone_click', { page: page, link_url: h });
      else if (h.indexOf('mailto:') === 0) track('email_click', { page: page, link_url: h });
    }, true);

    // Form submits
    document.querySelectorAll('form[data-c2c-form]').forEach(function (f) {
      f.addEventListener('submit', function () {
        var svc = f.querySelector('[name=service]');
        var soon = f.querySelector('[name=how_soon]');
        track('form_submit_click', {
          page: page,
          service: svc ? svc.value : '',
          how_soon: soon ? soon.value : ''
        });
      });
    });

    // Confirmed lead: Web3Forms redirects here after a successful send
    if (/\/thank-you(\.html)?$/.test(location.pathname)) {
      track('generate_lead', { currency: 'USD', value: 1 });
    }
  });
})();
