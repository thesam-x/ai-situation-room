# AI Situation Room

A one-page dashboard that tracks the frontier AI labs (OpenAI, Anthropic, Google DeepMind, xAI, Meta, Mistral, DeepSeek and Alibaba/Qwen): models, benchmarks, economics, products, news and compute, with every item dated and sourced.

**Live:** https://ai-situation-room.vercel.app · [Release notes](https://ai-situation-room.vercel.app/release-notes.html)

## Why
AI moves so fast that I wanted one place to see the labs, models, benchmarks and money at a glance.

![Dashboard](screenshots/live-v1.12-dashboard-light-1440x900.png)

## Views
- **Dashboard**: a card for each lab, with filter chips, lab toggles, sorting and a monthly activity heatmap. Three cards at the top show the top signal in the last 7 days, the latest capital or compute move and the Epoch ECI leader. Each lab card shows its latest models and independent benchmarks, with News, Economics, Products & features and Compute & chips in tabs. **New (last 7 days)** shows only recent items, and each lab has its own link (for example [`#openai`](https://ai-situation-room.vercel.app/#openai)). The header shows how long ago the data was updated.
- **Find my AI stack**: answer six quick questions (role, tasks, budget, apps you use, autonomy and privacy) to get a starter set of AI tools grouped by job. Recommendations come from a catalog of 59 tools, each with a reason, the vendor's published price, the date the price was checked and a link to the official site. You can also preview a sample Developer or Executive stack, copy a share link or copy the stack as an image. Answers stay in your browser and are saved only on your device if you choose to save them after signing in with X; a saved stack shows price changes since you saved it.
- **Compare**: a sortable benchmark matrix of every text model, with lab filters, a top-model-per-lab view and the option to pin 2–3 models to see their gap to #1 in each column. A separate table puts the labs side by side.
- **Model progression**: each lab's model lineage with generation-over-generation score changes and compact Epoch ECI and ARC-AGI-2 charts for one lab or all labs. Switch between newest and oldest, flagships only and all tiers, or open **Vs others** to see the labs' release timelines together.
- **Timeline**: sourced events from May 2026 to now, then clearly labelled estimates for the next three months. Jump between periods and filter by lab and type. Estimates that have since played out appear as resolved on the lab cards, with the outcome and a source.
- **Beneath the Surface**: what labs say compared with what the data shows, with filters for all items, high divergence (a gap of 6 or more) and by lab.
- **Compute & chips**: compute, chips, data centers and export controls, with key figures, filters for Silicon & Inference, Compute Rental and Chipmaker Equity, coverage gaps and an option to submit a sourced link.
- **Agent-Driven Delivery**: a weekly brief for teams delivering software with AI agents, covering model updates, agent capabilities, the development lifecycle, governance, costs and a 3-month outlook. Choose an issue or copy the brief as Slack or Markdown text.
- **Markets**: 112 publicly traded AI-related stocks by segment and collapsible market-cap tier, with 7-day, 1-month, 3-month, 6-month and 1-year change columns, top movers and a details panel for each company, plus private AI unicorns with sourced valuations. During US market hours, price and day change refresh about once a minute from free, delayed Yahoo Finance quotes; outside those hours the last close is shown. The Markets tab is available to people who Sign in with X (read-only `users.read` and `tweet.read`; nothing is posted).

![Find my AI stack](screenshots/live-v1.12-find-my-ai-stack-light-1440x900.png)

## Benchmarks
Every lab card, the Compare table and Model progression use the same fixed set of eight independent benchmarks, in the same order (GPQA Diamond, OTIS Mock AIME, FrontierMath Tiers 1–3 and Tier 4, SimpleQA Verified, ARC-AGI-2, WebDev Arena, Epoch ECI). The lab cards name each lab's best model and highlight the top score in each row across the labs shown. Missing scores show n/r. Vendor-reported results are kept separate and are not comparable; Compare has a separate, labelled self-reported Terminal-Bench column.

![Compare](screenshots/live-v1.12-compare-light-1440x900.png)

![Model progression](screenshots/live-v1.12-model-progression-light-1440x900.png)

## Timeline, analysis and delivery

![Timeline](screenshots/live-v1.12-timeline-light-1440x900.jpg)

![Beneath the Surface](screenshots/live-v1.12-beneath-the-surface-light-1440x900.png)

![Compute & chips](screenshots/live-v1.12-compute-chips-light-1440x900.png)

![Agent-Driven Delivery](screenshots/live-v1.12-agent-driven-delivery-light-1440x900.png)

## Markets
The screenshot below shows a local copy of the current snapshot. Opening `index.html` directly from disk shows the Markets snapshot included in this repo.

![Markets (local snapshot)](screenshots/live-v1.12-markets-light-1440x900.png)

On the live site, signed-out visitors see:

![Sign in with X](screenshots/live-v1.12-markets-signin-light-1440x900.png)

## Sharing, themes and mobile
- **Share images**: Share buttons create 1200 × 675 light images of the activity table, the top model per lab, model progression, each Beneath the Surface card and the Markets top movers. The images are generated in your browser and can be copied or downloaded.
- **Direct links**: open a view with `?v=`, for example [`?v=stack`](https://ai-situation-room.vercel.app/?v=stack) or [`#delivery`](https://ai-situation-room.vercel.app/#delivery), or recent items with [`?new=7d`](https://ai-situation-room.vercel.app/?new=7d).
- **X post draft**: [`/brief`](https://ai-situation-room.vercel.app/brief/) drafts an X post from the latest data and lists the source of each line. You can copy it; nothing is posted.
- **Themes**: light and dark mode, plus nine color themes (Sky, Ocean, Violet, Rose, Berry, Sunrise, Gold, Forest and Graphite). The site follows your system's light or dark setting until you choose one, and your choice is remembered in your browser. Add `?theme=light` or `?theme=dark` to pick one with a link.
- **Mobile**: the layout adapts to smaller screens.

![X post draft](screenshots/live-v1.12-x-post-draft-light-1440x900.png)

<img src="screenshots/live-v1.12-mobile-light-390x844.png" alt="Dashboard on mobile" width="320">

The hosted site collects cookieless, aggregate visit analytics.

## Run it
It's a plain static site with no build step and no external JavaScript libraries. The hosted site loads Vercel Analytics for aggregate visit counts. Open `index.html` in a browser, or run:

```
python3 -m http.server
```

Styles are Tailwind CSS v4, compiled to `style.css` from `tools/tw/input.css` (`cd tools/tw && npm install && npm run build`). The data lives in `data/`. Sign in with X and the live quote API run only when the site is deployed with the host's environment variables (those values are never committed).

## Markets data and refresh scripts
Market data comes from free, keyless, delayed Yahoo Finance endpoints. `python3 tools/refresh-markets.py` rewrites `data/markets.js` and the gated API snapshots under `api/` (tickers and unicorns are edited in `tools/markets-universe.json`). `python3 tools/build-bench-matrix.py` rebuilds the benchmark table from Epoch AI's public data (`tools/bench-models.json` maps the models). `tools/daily-markets-deploy.sh` refreshes the market data and deploys it (needs a `VERCEL_TOKEN` env var); `--no-deploy` refreshes without deploying, and `--verify-only` checks the public `/api/markets-status` endpoint. On the live site, `/api/markets` and `/api/quotes` require a signed-in session; `data/markets.js` stays in this repo as the source snapshot and is not served publicly. **Not investment advice.** Data is delayed and may be incomplete.

Other data maintenance:
- [tools/refresh-labs.md](tools/refresh-labs.md) describes how to update the lab data and the weekly delivery brief in `data/delivery-brief.js`.
- [tools/refresh-stack.md](tools/refresh-stack.md) describes how to re-check the tools catalog; `node tools/check-stack-data.js` validates it.
- `node tools/check-estimates.js --strict` flags estimates that have passed their end date.
- `python3 tools/stamp-updated-at.py` updates the header timestamp in `data/site-meta.js`.

## Contributing
Feel free to use it, fork or clone it, and open an issue or pull request with ideas. Collaboration is welcome.

## License
AGPL-3.0. Copyright (C) 2026 Sam. See [LICENSE](LICENSE). If you run a modified version as a public website, the AGPL requires you to share your source code with its users.
