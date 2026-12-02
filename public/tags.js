// Analytics and advertising tags for westbayspa.ae.
// Google Tag Manager container GTM-M7Z869C carries GA4, Google Ads conversions and the
// Facebook pixel. Google Ads tag AW-759495496 is injected by Cloudflare (Google tag gateway)
// at the edge, so it is intentionally not configured here.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'GT-K5M9FT6');
dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
(function (srcs) {
  srcs.forEach(function (src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  });
})([
  'https://www.googletagmanager.com/gtag/js?id=GT-K5M9FT6',
  'https://www.googletagmanager.com/gtm.js?id=GTM-M7Z869C',
]);
