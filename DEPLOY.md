# Deploying chrisvaneron.com + Redirecting christophervaneron.com

This site is 100% static HTML, CSS, and vanilla JavaScript with zero build steps.

## 1. Host `chrisvaneron.com` (Recommended: GitHub Pages or Cloudflare Pages)

### Option A: GitHub Pages (matches `compati-site`, `postbud-site`, `ourstops-site`)
1. Push this folder to a GitHub repo (for example `chrisvaneron/chrisvaneron-site`).
2. In **Settings > Pages**, set Source to **Deploy from a branch** (`main`, `/ (root)`).
3. The included `CNAME` file already sets `chrisvaneron.com`.
4. At your DNS provider (Cloudflare DNS recommended):
   - Add four `A` records for `@` pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add a `CNAME` record for `www` pointing to `chrisvaneron.github.io`.
5. Enable **Enforce HTTPS** in GitHub Pages settings.

### Option B: Cloudflare Pages (easiest if you buy both domains on Cloudflare Registrar)
1. Connect the repo (or drag-and-drop this folder) in **Cloudflare Dashboard > Workers & Pages > Create > Pages**.
2. Leave Build command empty and set Output directory to `.`.
3. Under **Custom domains**, add `chrisvaneron.com` and `www.chrisvaneron.com`.

---

## 2. Redirect `christophervaneron.com` to `chrisvaneron.com` (301 Permanent)

If you manage DNS for `christophervaneron.com` in **Cloudflare** (free plan):
1. Add `christophervaneron.com` to Cloudflare.
2. In **DNS > Records**, add two proxied (orange cloud) dummy records so Cloudflare handles HTTPS requests:
   - `A` record for `@` -> `192.0.2.1` (Proxied)
   - `A` record for `www` -> `192.0.2.1` (Proxied)
3. Go to **Rules > Redirect Rules > Create rule**:
   - **Rule name**: `Redirect christophervaneron.com to chrisvaneron.com`
   - **When incoming requests match**: All incoming requests
   - **Type**: Dynamic
   - **Expression**: `concat("https://chrisvaneron.com", http.request.uri.path)`
   - **Status code**: `301`
   - Check **Preserve query string**.

This preserves deep links too (for example `christophervaneron.com/#app=postbud` forwards cleanly to `chrisvaneron.com`).

---

## 3. Updating App Store Links Once Pending Apps Approve

When **Pocket Deck**, **Up-Set**, or **OurStops** go live on the App Store, open `app.js` and update each app's entry:
- Change `status: 'soon'` to `status: 'live'`
- Change `statusLabel` to `'Live on App Store'`
- Replace `{ label: 'App Store Review Pending', pending: true }` with `{ label: 'App Store', url: 'https://apps.apple.com/app/id...', primary: true, icon: 'apple' }`
- Also update the hero counter in `index.html` (`05` Live / `03` Launching Soon) and filter pill labels (`Live on App Store (5)` / `Coming Soon (3)`).
- When OurStops v3 screenshots are ready, drop them into `assets/screens/` and switch `ourstops`'s `frameMode` from `'interactive'` to `'phone'` (or keep the interactive preview as a bonus tab!).
