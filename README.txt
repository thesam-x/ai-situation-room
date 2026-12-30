AI Situation Room — data as of Nov 11, 2026
============================================
CANONICAL SOURCE (from v1.3): the root of this repository. Make all future edits here.

Styles: Tailwind CSS v4, built to a static style.css (no CDN, no runtime). From v1.7 the visual language is a
Ruixen-inspired restyle (frosted-glass panels, gradient background, pill tabs and chips, tighter mobile wrap).
Edit tools/tw/input.css, then:
  cd tools/tw && npm install && npm run build      # writes ../../style.css (minified)
  The build command is unchanged from v1.6.
Deploy: python3 tools/build-manifest.py --src . --out /tmp/asr-upload  (excludes tools/ and shots/, so no build tooling ships).

Open index.html in a browser (works from disk and offline; or serve with `python3 -m http.server`). No 3D, no external JS libraries.

Tabs:
- Dashboard: filter chips (Models, Benchmarks, Economics, Products, News, Compute), lab toggles, sort, activity strip (count of
  dated sourced items per lab per month), responsive lab-card grid (4 / 3 / 2 / 1 columns), cards expand for full details.
- Compare: side-by-side table.
- Model progression: Standalone (one lab's lineage with benchmark deltas) / Vs others (release swimlanes + benchmark step chart).
- Timeline: May 2026 -> Now -> hatched estimate months to Feb 2027 (ESTIMATE, not a fact).
- Beneath the Surface: narrative vs observed signal, gap meter = analytic judgment.
- Compute & chips: dataset items + coverage gaps + labelled World Situation Room cross-reference.
- Agent-Driven Delivery: weekly brief; edit data/delivery-brief.js each week (facts resolve from the dataset; missing ones show UNKNOWN).

Data: ../data.json from X Posts (never modified). build.py copies it into data/ai-data.js. When X Posts drops a posts file
(any *.json with "post" in its name next to data.json; a list, or {posts:[...]}), run `python3 build.py` again; the X posts
panel then appears (author, date, snippet, link — no embeds). It stays hidden while there are no posts.
hq.js: lab HQ cities/colours (public reference) and the 3-item WSR cross-reference (delete WSR_XREF to remove it).

URL params: ?v=dash|compare|prog|timeline|bts|compute|delivery (or #delivery) &exp=<lab>|all &cats=models,econ &labs=openai,xai &sort=release|activity|gap|name
&pm=solo|vs &plab=<lab> &range=all &bench=<name> &meth=1

Theme: header sun/moon toggle. Default follows prefers-color-scheme; choice is stored in localStorage (aisr-theme). Release notes are at release-notes.html.

License: AGPL-3.0, Copyright (C) 2026 Sam (see LICENSE).

Sign in with X (v1.6): api/auth/x/login, api/auth/x/callback, api/auth/me, api/auth/logout (OAuth 2.0 + PKCE, scopes users.read tweet.read).
Env vars (Vercel project settings, never in code): X_CLIENT_ID, X_CLIENT_SECRET, SESSION_SECRET (32+ random chars); optional X_REDIRECT_URI.
Markets is gated: /api/markets (snapshot) and /api/quotes (live) return 401 without a session; data/markets.js is not deployed
(it remains in the public GitHub repo). /api/markets-status is public and exposes only asOf (used by tools/daily-markets-deploy.sh).

v1.11 (Dec 11, 2026): lab link anchors (#openai, #anthropic, #google-deepmind, #xai, #meta, #mistral, #deepseek, #alibaba-qwen; a span at the top of each card, internal card ids stay card-<lab_id>),
"New (last 7 days)" toggle next to Expand all (?new=7d), card tabs (News default; Economics, Products & features, Compute & chips last),
4-step heatmap shading, tabular figures, and a relative header stamp ("Updated X ago") computed from data/site-meta.js updatedAt.
Styles for these live at the end of tools/tw/input.css.

v1.12 (preview, Dec 11, 2026): new files icons.js (Lucide icons, ISC), share.js (client-side share PNGs), brief.js + brief/index.html (/brief X draft). Color themes via data-color on <html> (localStorage aisr-color). Delivery issue history: optional window.DELIVERY_BRIEFS array (oldest first).
