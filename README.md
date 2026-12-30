# Still — PWA package

Still as an installable web app (PWA) for personal use: the same reader as the
standalone `Still.html` — Bill's exact 255-reading 2027 plan, the complete KJV
and NET for offline reading, themes, verse/heading toggles, auto-scroll, and
end-gated, reversible completion — plus a manifest, icons, and a service
worker so it can live on an iPhone home screen and work offline after the
first load. No accounts, no build step, nothing to pay for.

The Bible texts live in separate data files (split Dec 30, 2026) so the app
shell is small, updates are small, and no single file is large enough to
trouble Netlify Drop or GitHub's browser upload. The standalone `Still.html`
intentionally remains one portable file with the texts embedded; the Muse
Space serves chapters from its own storage. Behavior, options, and defaults
match across all three forms; only the packaging differs.

## What's in here

- `index.html` — the reader app shell (about 34 KB; loads data on demand)
- `data/plan.json` — the 255-reading 2027 plan (about 72 KB)
- `data/kjv-ot.json` / `data/kjv-nt.json` — KJV text by testament
  (about 6.1 MB / 1.5 MB)
- `data/net-ot.json` / `data/net-nt.json` — NET text by testament
  (about 7.9 MB / 2.4 MB)
- `manifest.webmanifest` — app name, icons, standalone display
- `sw.js` — service worker: precaches the shell and all data files so
  reading works fully offline after the first load
- `icons/` — 192 and 512 PNG icons plus the 180 Apple touch icon
- `netlify.toml` — cache headers so updates are picked up promptly
  (Netlify only; not needed on GitHub Pages)
- `.nojekyll` — tells GitHub Pages to serve files as-is (GitHub only)

Keep the folder structure intact when uploading — `data/` and `icons/` must
stay folders beside `index.html`. All paths are relative, so the app works
at a domain root (Netlify) and under a subpath (GitHub Pages project site).

## Put it online (pick one)

### Option A: GitHub Pages
1. Create a public repository (free accounts need public for Pages) and
   upload these files to it, keeping `data/` and `icons/` as folders.
   Every file is under GitHub's 25 MiB browser-upload limit.
2. In the repo, open Settings → Pages, choose "Deploy from a branch",
   pick the branch and `/ (root)`, and save.
3. Your URL will be `https://<username>.github.io/<repo>/`.

### Option B: Netlify Drop
1. Go to <https://app.netlify.com/drop> and sign in (free account).
2. Drag this whole folder (or `still-pwa.zip`) onto the page.
3. Netlify gives you a URL like `https://something-random.netlify.app`.
   You can rename the site in Site settings to something nicer.

Either way, the page must be served over HTTPS for the service worker and
home-screen install to work — both GitHub Pages and Netlify do that for you.

## Add it to your iPhone home screen

1. Open your Still URL in **Safari** on the iPhone (not Chrome — iOS only
   allows home-screen installs from Safari).
2. Let it load once fully; that first load downloads the shell and data
   files and the service worker caches everything for offline use.
3. Tap the **Share** button, then **Add to Home Screen**, then **Add**.
4. Still now opens full-screen from its own icon, and reading works with no
   connection. NET translator notes (the † markers) and the optional ESV
   lookup still need internet (fetched notes may be from an earlier NET
   edition); your API key stays only in that browser on that phone.

## How updates work

Replace the changed files at the same URL (push to GitHub, or drag the
folder onto Netlify again). Most fixes now touch only the small
`index.html` shell; the multi-megabyte data files only change if the plan
or a translation text changes. The page itself is fetched network-first and
the service worker cache is versioned, so the next time you open Still while
online you get the new version and the old cache is cleaned up
automatically. You won't get stuck on a stale version. Keep using the same
URL — changing the URL means a fresh install with fresh progress.

## One thing to know about progress

Progress, preferences, and your place are stored on the device, inside that
specific browser/app origin. The home-screen app, Safari on the same phone,
the standalone file, and the Muse Space each keep their own separate
progress — they don't sync with each other. Whichever one you read in is the
one that remembers. If you delete the home-screen app or clear Safari website
data, that copy's progress goes with it.
