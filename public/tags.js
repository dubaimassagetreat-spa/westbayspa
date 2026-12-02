// Analytics and advertising tags for westbayspa.ae.
// Google Tag Manager container GTM-M7Z869C carries GA4, Google Ads conversions and the
// Facebook pixel. Google Ads tag AW-759495496 is injected by Cloudflare (Google tag gateway)
// at the edge, so it is intentionally not configured here.
// To keep the first paint fast, the tags start on the first user interaction,
// or 5 seconds after the page has loaded, whichever comes first.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var started = false;
  var events = ['pointerdown', 'touchstart', 'keydown', 'scroll', 'mousemove'];
  function start() {
    if (started) return;
    started = true;
    events.forEach(function (e) { window.removeEventListener(e, start); });
    gtag('js', new Date());
    gtag('config', 'GT-K5M9FT6');
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    [
      'https://www.googletagmanager.com/gtag/js?id=GT-K5M9FT6',
      'https://www.googletagmanager.com/gtm.js?id=GTM-M7Z869C',
    ].forEach(function (src) {
      var s = document.createElement('script');
      s.async = true;
      s.src = src;
      document.head.appendChild(s);
    });
  }
  events.forEach(function (e) { window.addEventListener(e, start, { passive: true }); });
  function later() { setTimeout(start, 5000); }
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
