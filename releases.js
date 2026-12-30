// AI Situation Room release history.
// Add a new object at the top for a feature or editorial change.
window.AISR_RELEASES = [
  {
    version: "1.12",
    date: "2026-12-11",
    dateLabel: "Dec 11, 2026",
    title: "Readability fixes, a what-changed strip, color themes, tab icons, share images and an X post draft page.",
    changes: [
      "Beneath the Surface headers are easier to read, with the lab name as a bold pill. The xAI label on the Timeline is darker in light mode.",
      "Compute & chips merges same-day duplicates (the way the Dashboard counts them), adds filter pills (Silicon & Inference, Compute Rental, Chipmaker Equity), three key figures from the dataset and a \"+ Submit sourced link\" option that opens a prefilled post on X.",
      "Dates on Find my AI stack, Agent-Driven Delivery, Compare, Model progression and Timeline now come from the latest data instead of fixed text.",
      "Dashboard: a three-card strip (top signal in the last 7 days, latest capital or compute move, Epoch ECI leader), the top independent score in each benchmark row is highlighted across the labs shown, and the Gap badge explains the score.",
      "The Activity per lab per month table puts Total right after the current month, before the estimate columns.",
      "Find my AI stack: single-choice steps move on by themselves, number keys pick options, role subtitles, sample Developer and Executive stacks, independent ECI/GPQA scores for each model family, a stack image to copy and an optional save on this device after Sign in with X that shows price changes since you saved.",
      "Compare: the parity notes start collapsed, a Top model per lab (8 rows) view, and pinning 2–3 models to see their gap to #1 in each column.",
      "Model progression: generation-over-generation score changes, compact ECI and ARC-AGI-2 step charts for one lab or all labs, and Newest/Oldest plus Flagships only/All tiers toggles.",
      "Timeline opens on last month, now and the estimate window, with jump buttons and lab and type filters. Beneath the Surface has All, High divergence (6+) and By lab filters.",
      "Agent-Driven Delivery has an issue selector and a Copy Slack/Markdown brief button. Markets adds a Private unicorns view, top movers, collapsible tiers and a details panel for each company.",
      "Color themes (Sky, Ocean, Violet, Rose, Berry, Sunrise, Gold, Forest, Graphite) work with light or dark; light stays the default. Tabs have small icons.",
      "3-month estimates were re-checked on Dec 11: five that had already happened (for example Anthropic's Nasdaq listing on Nov 19 and the Gemini 4 price change on Nov 30) now show as RESOLVED with the outcome and a source link, the rest were updated, and the window now runs to Mar 11, 2027. A new check flags any estimate that passes its end date.",
      "Share buttons make 1200 × 675 light images of the activity table, top model per lab, model progression, each Beneath the Surface card and the top movers. /brief drafts an X post from the latest data (copy only)."
    ]
  },
  {
    version: "1.11",
    date: "2026-12-11",
    dateLabel: "Dec 11, 2026",
    title: "Lab link anchors, a New (last 7 days) filter, card tabs and a live \"Updated X ago\" stamp.",
    changes: [
      "Each lab card has a stable link anchor: #openai, #anthropic, #google-deepmind, #xai, #meta, #mistral, #deepseek, #alibaba-qwen. Opening the dashboard with one of these links scrolls to that card, and a small # control in the card header copies the link.",
      "A New (last 7 days) toggle next to Expand all shows only items dated in the last 7 days (ET) on every card. It can be linked with ?new=7d.",
      "Economics, Products & features, Latest news and Compute & chips now sit in tabs inside each lab card, with News open by default and item counts on the tabs. Latest models and the independent benchmark table stay above the tabs.",
      "The Activity per lab per month table uses a subtle 4-step shading by count, with hatched estimated future months.",
      "The Activity per lab per month table now follows today's date: the current month (December 2026) is marked NOW with real counts, and the hatched estimate columns are the next three months. The columns roll over automatically each month.",
      "The header stamp shows how long ago the data was last refreshed (for example \"Updated 4 days ago\"); hover to see the exact ET time."
    ]
  },
  {
    version: "1.10",
    date: "2026-11-14",
    dateLabel: "Nov 14, 2026",
    title: "Quiz now shows price-checked dates and re-checks the catalog daily.",
    changes: [
      "Quiz now shows price-checked dates and re-checks the catalog daily.",
      "Each recommended tool shows when its price was last checked on the vendor's site. If a published price changed in the last 14 days, a Price changed chip explains the old and new price.",
      "When the quiz recommends a model-family assistant (ChatGPT, Claude, Gemini, Grok, Le Chat and close siblings), the card also shows the latest model name and release date from the live lab dataset, so a new model on the dashboard is reflected in the quiz automatically.",
      "A Catalog updated line at the top of the quiz records the last catalog re-check and the number of tools."
    ]
  },
  {
    version: "1.9",
    date: "2026-11-13",
    dateLabel: "Nov 13, 2026",
    title: "New: Find my AI stack quiz",
    changes: [
      "New Find my AI stack tab: answer six quick questions (role, tasks, budget, apps you use, autonomy, privacy) and get a starter set of AI tools grouped by job, each with a one-line reason, the vendor's published starting price and a link to its official site.",
      "Catalog of 59 tools with prices checked on each vendor's own site in Nov 2026; tools without a public price say See vendor. Runs entirely in your browser with no sign-in, and answers are never sent or stored. Optional share link keeps answers in the URL after #."
    ]
  },
  {
    version: "1.8",
    date: "2026-11-13",
    dateLabel: "Nov 13, 2026",
    title: "Heatmap tooltip with breakdown, click/tap details popup, chart note now data-driven",
    changes: [
      "Heatmap tooltip with breakdown, click/tap details popup, chart note now data-driven"
    ]
  },
  {
    version: "1.7",
    date: "2026-11-11",
    dateLabel: "Nov 11, 2026",
    title: "Redesign: frosted-glass panels, gradient background, pill tabs and chips, better mobile layout",
    changes: [
      "Redesign: frosted-glass panels, gradient background, pill tabs and chips, better mobile layout"
    ]
  },
  {
    version: "1.6",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "Sign in with X, live prices, 7D–1Y changes, comparable benchmarks",
    changes: [
      "Markets table now shows price changes over 7 days, 1 month, 3 months, 6 months and 1 year, colored green or red like the existing columns.",
      "Each change compares the latest price with the daily close nearest to the lookback date; if a stock's history is too short, the cell shows a dash.",
      "Click any column header (Company, Day, Market cap or a period) to sort, and click again to reverse. On phones, a Period selector shows one change column at a time so the table stays narrow.",
      "Live prices: during US market hours (9:30 AM to 4 PM ET, weekdays) the Markets tab refreshes price and day change about once a minute from free, delayed Yahoo Finance quotes, and shows when it last updated. Outside those hours it shows the last close. If live quotes are unavailable, the daily snapshot is shown.",
      "Benchmarks are now apples to apples everywhere: every Dashboard lab card, the Compare table and Model progression show the same fixed set of independent benchmarks in the same order (GPQA Diamond, OTIS Mock AIME, FrontierMath Tiers 1–3 and Tier 4, SimpleQA Verified, ARC-AGI-2, WebDev Arena, Epoch ECI), naming each lab's best model and showing n/r when there is no score.",
      "Vendor-reported benchmark results moved into a collapsed 'Vendor-reported (not comparable)' section.",
      "Sign in with X: the Markets tab is now available to signed-in X users. Sign-in only reads your public profile (users.read, tweet.read) and never posts. Your handle and a sign-out link appear in the header.",
      "The project is now licensed under AGPL-3.0."
    ]
  },
  {
    version: "1.5",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "Markets tab",
    changes: [
      "New Markets tab: 111 publicly traded AI-related companies (US and major foreign listings) with price, day change, market cap, 1-year change and a quote link, grouped by market-cap tier (>$1T down to <$1B) or by segment.",
      "Segment and market-cap filters with All / None and solo (Alt/Option-click or double-click), plus sort and a ticker/name search. A separate table lists private AI unicorns with their latest reported valuation, date and source; they are not tradable.",
      "Numbers come from delayed public market data refreshed by a script; anything that could not be fetched shows a dash. Not investment advice.",
      "Compare tab: new apples-to-apples benchmark table. Every text model is a row and every benchmark a column, using one metric and harness per column (independent Epoch AI runs and public leaderboards), each model at its highest evaluated reasoning effort. Gaps show n/r, columns are sortable, and vendor self-reported Terminal-Bench numbers are marked and kept separate."
    ]
  },
  {
    version: "1.4",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "Quick All / None for filters",
    changes: [
      "Added All and None buttons next to the Show (sections) and Labs filter chips on the Dashboard, so you can select or clear a whole group in one click.",
      "Alt/Option-click or double-click a chip to show only that one (hover a chip for the hint). Keyboard: Tab to a chip, then Alt+Enter. Chips now announce their on/off state to screen readers.",
      "Added a one-line support note in the page footer."
    ]
  },
  {
    version: "1.3",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "Compact redesign with Tailwind CSS",
    changes: [
      "Restyled the whole site with Tailwind CSS in a compact, information-dense theme: tighter spacing, smaller type, denser cards and tables, so more fits on screen (pages are roughly 10-25% shorter).",
      "All tabs, filters, the light/dark toggle and the 390px mobile layout work as before. Month strips on lab cards now show 3-letter month names, and selected filter chips use the lab colour with readable contrast in both themes."
    ]
  },
  {
    version: "1.2",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "New tab: Agent-Driven Delivery",
    changes: [
      "Added the Agent-Driven Delivery tab, a weekly brief (week of Nov 10, 2026) for teams delivering software with AI agents: headline, model updates that affect delivery, agent capability watch, lifecycle impact, SDLC and governance (including compliance), cost and economics, Try / Watch / Ignore, and a 3-month outlook labeled as an estimate.",
      "Dates, prices, benchmark scores and source links in the brief are read from the same dataset as the rest of the site; items not in the dataset are marked unknown. Direct link: #delivery."
    ]
  },
  {
    version: "1.1",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "Light/dark theme toggle",
    changes: [
      "Added a header button to switch between light and dark themes. The site follows the system color scheme by default and remembers your choice."
    ]
  },
  {
    version: "1.0",
    date: "2026-11-10",
    dateLabel: "Nov 10, 2026",
    title: "Initial launch",
    changes: [
      "Lab dashboard in columns, with activity heat, sourced items, and filters for category and lab.",
      "Compare view across labs.",
      "Model progression, both as a standalone chart and versus other labs.",
      "Timeline with a three-month estimate window clearly labeled as an analytic estimate.",
      "Beneath the Surface, comparing official narratives with sourced signals and a gap score.",
      "Compute & chips, covering reported compute, chip supply, and export-control notes in the dataset."
    ]
  }
];
