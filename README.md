# kxkomega-alt.github.io

Static website for KXK Omega (Android apps). Served by GitHub Pages from the `main` branch root. No build step.

## Layout
- `/` home with the apps grid; `/apps/` app list (rendered from `apps/apps.json`, with a no-JavaScript fallback);
  `/apps/<app>/` one page per app (details, screenshots, download, version history);
  `/privacy/` site privacy page; `/privacy/<app>/` one policy per app; `404.html`; `/play/` is only a redirect to `/apps/`.
- `downloads/<app>/` direct APK downloads: `<App>-v<version>.apk`, its `.sha256`, `<App>-latest.apk` (stable link) and `latest.json`
  (version, size, checksum; the app page reads it).
- `assets/` shared CSS and scripts, `assets/<app>/` app images (icon, screenshots, social preview).
- `robots.txt`, `sitemap.xml`, `favicon.ico`, `apple-touch-icon.png`; every page has a canonical URL and Open Graph / Twitter tags.

## Adding or updating an app
1. Add an object to `apps/apps.json`:
   `{"name","status":"dev"|"apk"|"live","summary","icon","pageUrl","downloadUrl","playUrl","privacyUrl"}`.
   Use `"live"` only once the app is on Google Play; then set `playUrl`.
2. Create `apps/<app>/index.html` and `privacy/<app>/index.html` (copy the Chess ones) and add both to `sitemap.xml`.
3. For a new APK version: copy it to `downloads/<app>/`, replace `<App>-latest.apk`, write the `.sha256`, update `latest.json`, the version
   history and version numbers on the app page, and remove the previous versioned APK from the working tree (git history keeps it).
4. Verify the checksum of the published file against the release build.

## Rules
- Only Android projects are listed.
- No analytics, no cookies, no third-party scripts.
- Consent: `assets/consent.js` shows an Accept/Decline banner (equal buttons) and a footer "Cookie settings" link; choice in localStorage `kxk-consent`.
  Any optional script (analytics) must load only if `window.kxkConsent.allowed()` is true. The site sets no cookies today.
- Bump `?v=N` on the `style.css` and `consent.js` links on every page when either file changes (currently `v=3`).
- Public pages carry no personal details beyond the contact email.
