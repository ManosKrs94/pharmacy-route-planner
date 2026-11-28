# Pharmacy Route Planner

A private, installable web app (PWA) that plans daily pharmacy-visit routes
across Cyprus — interactive map of all districts and municipalities, 704
pharmacies from the 2026–2027 duty rosters, visit logging, a "most visited"
view, and one-tap "Open route in Google Maps" starting from your current
location. Bilingual (English / Ελληνικά). All data is stored on the device;
there is no server and no account. Works offline once installed.

## Project structure
```
index.html             The whole app (self-contained: UI, data, logic)
manifest.webmanifest   App name, icons, standalone display
sw.js                  Service worker (offline app shell)
icons/                 Home-screen / install icons
.nojekyll              Tells GitHub Pages to serve files as-is
LICENSE                Proprietary — all rights reserved
```

## Put it online with GitHub

1. On github.com → **New repository** → name it `pharmacy-route-planner`,
   set it **Private**, create it.
2. Upload these files: either **Add file → Upload files** (drag everything in,
   keeping the `icons` folder), or with git:
   ```
   git init
   git add .
   git commit -m "Initial version"
   git branch -M main
   git remote add origin https://github.com/<your-user>/pharmacy-route-planner.git
   git push -u origin main
   ```
3. Go live — pick one:
   - **GitHub Pages:** Settings → Pages → Source: *Deploy from branch* →
     `main` / `/ (root)` → Save. Your app appears at
     `https://<your-user>.github.io/pharmacy-route-planner/` within a minute.
   - **Netlify (nicer URL, instant):** app.netlify.com → *Add new site →
     Import from Git* → pick this repo → deploy. Every future `git push`
     redeploys automatically.

## Install on the phone
- **Android (Chrome):** open the live link → menu (⋮) → **Install app**.
- **iPhone (Safari):** open the link → Share → **Add to Home Screen**.

Launch from the icon: full screen, own icon, no browser bar, no prompts.
Allow **location** when asked so routes start from where she is.

## Updating later
Replace the changed files (usually `index.html`) and push again — the host
redeploys. Bump the `CACHE` name in `sw.js` (e.g. `...-v20`) when you change
`index.html`, so phones pick up the new version instead of the cached one.

## Data & backup
Pharmacies, visits and plans live in the phone's local storage. To move to a
new phone: **Data** tab → *Save backup* (a `.json` file) → *Restore* it on the
other phone. Clearing the browser's site data erases it, so keep a backup.
