# kxkomega-alt.github.io

Static website for KXK Omega (Android apps). Served by GitHub Pages from the `main` branch root.

- `index.html` home, `play/` the Play section, `privacy/` the privacy page, `404.html`.
- To list an app: add an object to `play/apps.json`:
  `{"name":"App name","status":"dev"|"live","summary":"One sentence.","playUrl":"https://play.google.com/store/apps/details?id=...","privacyUrl":"/privacy/app-name/"}`.
- Only Android projects are listed in the Play section.
- No analytics, no cookies, no third-party scripts.
- Consent: `assets/consent.js` shows an Accept/Decline banner (equal buttons) and a footer "Cookie settings" link; choice in localStorage `kxk-consent`. Any optional script (analytics) must load only if `window.kxkConsent.allowed()` is true. The site sets no cookies today.
