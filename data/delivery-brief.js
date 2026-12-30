// Agent-Driven Delivery — weekly brief. Update this file each week.
// Rules: facts (dates, prices, scores, sources) are pulled live from data/ai-data.js by lab + model name;
// text here is editorial interpretation. Never type a figure here that is not in the dataset.
window.DELIVERY_BRIEF = {
  week: "2026-11-10",
  weekLabel: "Week of Nov 10, 2026",
  asOf: "Nov 10, 2026",

  headline: "Two frontier agentic-coding models reached general availability within two days — Claude Fable 5.2 (Nov 9) and Gemini 4 Carbon (Nov 10, with /swarm multi-agent orchestration in Antigravity) — so model and agent version pinning plus re-validation is this week's main delivery task.",
  headlineSources: [
    {lab: "anthropic", model: "Claude Fable 5.2"},
    {lab: "google_deepmind", model: "Gemini 4 Carbon"}
  ],

  // 2. Model updates. Release date + source come from the dataset (model.release_date) unless `src` points at a news item.
  modelUpdates: [
    {lab: "anthropic", model: "Claude Fable 5.2",
     shipped: "Generally available frontier model for hard, open-ended work; effort settings (Medium default, High, Xhigh, Max) trade intelligence against cost.",
     effect: "New top tier for long-horizon agent tasks. Effort settings make per-task cost/quality a configuration decision, so pin both model id and effort level, and re-run your own acceptance suite before switching from Opus 5.5.",
     confidence: "High", why: "Official release post; benchmarks are company-reported."},
    {lab: "anthropic", model: "Claude Mythos 5.2",
     shipped: "Same underlying model as Fable 5.2 with reduced cyber and biology safeguards, restricted to vetted organizations via Cyber and Life Sciences Verification Programs.",
     effect: "Relevant to security and life-sciences teams only through program enrolment. Reduced safeguards raise the bar for access control, usage logging and approval gates.",
     confidence: "High", why: "Official release post; access terms beyond the post are unknown."},
    {lab: "google_deepmind", model: "Gemini 4 Carbon",
     shipped: "Generally available to developers and enterprises; /swarm in Google Antigravity turns one prompt into a coordinated team of agents. Introductory pricing until Nov 30, 2026.",
     effect: "Multi-agent orchestration inside the IDE shifts review load from single diffs to agent-team output. Budget pilots for the post–Nov 30 price.",
     confidence: "High", why: "Official Google post; price schedule is in the dataset."},
    {lab: "mistral", model: "Mistral Large 4",
     shipped: "Open weights released Oct 29 (preview Oct 6) under the Mistral Ecosystem Open-Weight license; self-hosting via vLLM, SGLang, NVIDIA NIM. Terminal-Bench 4.0 moved from 28.3% (preview) to 41% (open weights), +12.7 pts, company-reported.",
     effect: "Self-hostable frontier-class option for data-residency or validation-constrained teams: weights can be frozen, hashed and re-run reproducibly. Check the license (commercial license needed for model-as-a-service).",
     confidence: "Medium", why: "Release is official; scores are company-reported and still trail closed models on Terminal-Bench in this dataset."},
    {lab: "openai", model: "GPT-6.1 Sol",
     shipped: "Recent context (Sep 29): near-Astra positioning for coding and computer use at one-fifth of Astra's standard prices.",
     effect: "Cost lever for high-volume coding agents; keep Astra for the hardest tasks and route the rest.",
     confidence: "Medium", why: "Company-positioned; no Sol-specific benchmark in the dataset."},
    {lab: "deepseek", model: "DeepSeek-V4.1-Flash",
     shipped: "Recent context: 1M-token context, thinking/non-thinking modes, OpenAI- and Anthropic-compatible APIs, peak/off-peak pricing.",
     effect: "Drop-in for tooling that already speaks those APIs. Treat as a new vendor: qualification and data-handling review before any sensitive or regulated data.",
     confidence: "Medium", why: "Official docs; company-summary benchmarks only (no numeric scores in the dataset)."},
    {lab: "alibaba_qwen", model: "Qwen4", src: {kind: "news", match: "Qwen4"},
     shipped: "Previewed in four tiers per coverage (reported); no public release date, API name or pricing.",
     effect: "Nothing to adopt yet. Keep on the watch list.",
     confidence: "Low", why: "Single press report; release date, API and pricing unknown."}
  ],

  // 3. Benchmarks to watch (rendered from the dataset; only numeric % scores are compared).
  capabilityWatch: ["Terminal-Bench 4.0", "DeepSWE v1.1", "CursorBench 4.0", "AutomationBench"],
  capabilityNotes: {
    "AutomationBench": "Gemini 4 Carbon has 53.9% under a separately labelled entry, 'AutomationBench (Anthropic comparison table)'. It is not merged here because the dataset labels it differently."
  },
  capabilityCaveat: "Benchmarks are mostly company-reported, run with different harnesses and effort settings, and measure isolated tasks. They do not measure delivery outcomes such as defect escape rate, review effort or cycle time in your codebase; validate on your own task suite before changing tools.",

  // 4. Delivery lifecycle (qualitative; no numbers).
  lifecycle: [
    {stage: "Planning", note: "Plan around specific model versions, not vendors. Two GA releases this week mean any in-flight evaluation needs a re-baseline. Factor the Nov 30 Gemini price change into pilot budgets."},
    {stage: "Build", note: "Agent-team features (/swarm) and long-horizon agents produce larger change sets. Keep tasks small and well-specified; Anthropic says over 90% of changes merged into its own core codebase are written by Claude with human guidance (company-reported)."},
    {stage: "Review", note: "Review load moves from line edits to whole features. Require agent-authored changes to be labelled and reviewed by a human who did not prompt them; reject unexplained diffs."},
    {stage: "Test", note: "Benchmark gains are not test evidence. Re-run your regression and acceptance suites on every model or effort-setting change; pin seeds/configs where the API allows."},
    {stage: "Release", note: "Record model id, version and agent configuration in release notes. Treat a model swap as a change that needs approval and a rollback path."}
  ],

  // 5. SDLC & governance (guidance; not sourced data).
  governance: [
    {area: "Requirements & design", items: [
      "State which tasks agents may perform, with acceptance criteria written before agent use.",
      "Record data classification for every input an agent can read (code, tickets, logs, documents).",
      "Design for model substitution: keep prompts, tools and evaluation sets in version control."]},
    {area: "Development", items: [
      "Coding standards apply equally to agent-written code; linters and static analysis stay mandatory.",
      "Pin model and agent versions (model id, effort/reasoning setting, tool versions) per repository or pipeline.",
      "Label agent-authored code (commit trailer or PR label) so it can be traced and audited."]},
    {area: "Verification", items: [
      "Coverage thresholds unchanged for agent code; no merging on agent-generated tests alone.",
      "Human review gate on every agent change, by someone other than the prompter.",
      "Reproducibility: store prompts, configuration and model version with test results; prefer pinned or self-hosted weights where re-runs must match."]},
    {area: "Release & change control", items: [
      "Model or agent version changes go through change requests like any dependency upgrade.",
      "Release documentation lists models, versions and agent roles used to produce the release.",
      "Keep an audit trail of agent actions (commands run, files touched, approvals) retained with the release record."]},
    {area: "Compliance", items: [
      "Validation evidence: treat agent tooling as computerised systems; document intended use, risk assessment and test evidence, and re-assess on model version change.",
      "Vendor qualification: assess each model provider (security, data processing terms, change-notification practice, licence terms such as Mistral's open-weight licence).",
      "Data handling: no regulated or personal data to external endpoints without approved agreements; consider self-hosted open weights for restricted data.",
      "Regulated vs non-regulated environments: pilot new models in non-regulated environments first; promote to regulated environments only with validation evidence and pinned versions."]},
    {area: "Operate & monitor", items: [
      "Monitor drift: re-run a fixed evaluation set on a schedule and on every provider model update.",
      "Incident process covers agent-caused defects and unexpected agent actions.",
      "Rollback plan: keep the previous pinned model version available; watch provider deprecations (e.g. OpenAI retired Sora's API and the standalone Atlas browser this year)."]}
  ],

  // 6. Cost & economics: prices rendered from the dataset; unknowns stay unknown.
  costModels: [
    {lab: "anthropic", model: "Claude Fable 5.2"},
    {lab: "anthropic", model: "Claude Mythos 5.2"},
    {lab: "anthropic", model: "Claude Opus 5.5"},
    {lab: "anthropic", model: "Claude Sonnet 5.5"},
    {lab: "openai", model: "GPT-6 Astra"},
    {lab: "openai", model: "GPT-6.1 Sol"},
    {lab: "openai", model: "GPT-6 Luna"},
    {lab: "google_deepmind", model: "Gemini 4 Carbon"},
    {lab: "google_deepmind", model: "Gemini 3.8 Flash"},
    {lab: "xai", model: "Grok 4.7"},
    {lab: "mistral", model: "Mistral Large 4"},
    {lab: "deepseek", model: "DeepSeek-V4.1-Flash"},
    {lab: "meta", model: "Muse Wonder"},
    {lab: "alibaba_qwen", model: "Qwen3.8-Max"}
  ],
  costNotes: [
    "Per-token list prices are not delivery cost: total cost depends on tokens per task, retries, review time and infrastructure, none of which are in the dataset (unknown).",
    "Self-hosting cost for Mistral Large 4 open weights (hardware, operations) is unknown in the dataset."
  ],

  extraUnknowns: [
    "Total delivery cost per task, retries, review time and ROI (not in dataset)",
    "Self-hosting cost for Mistral Large 4 open weights (not in dataset)",
    "Claude Mythos 5.2 access terms beyond the release post",
    "Measured effect of agents on cycle time or defect rates (not in dataset)"
  ],

  // 7. Try / Watch / Ignore
  tryList: [
    "Run Claude Fable 5.2 against Opus 5.5 on your own agent task suite, comparing effort settings (non-regulated sandbox).",
    "Pilot Gemini 4 Carbon /swarm on a contained feature during introductory pricing (to Nov 30), with human review of the combined output.",
    "Stand up Mistral Large 4 open weights in a sandbox to test the self-hosted path for data-residency or validation-constrained work."
  ],
  watchList: [
    "Gemini 4 Argon/Carbon price step-up after Nov 30, 2026.",
    "Qwen4: previewed, release date / API / pricing unknown.",
    "Grok 5: in training, release date unknown.",
    "DeepSeek-V4.1-Pro: announced, not confirmed shipped.",
    "Claude Sonnet 5.5 / Haiku 5.5: launch dates and pricing not confirmed in the dataset.",
    "Mistral specialised models built on Large 4 (company signalled)."
  ],
  ignoreList: [
    "Leaderboard claims without numbers (e.g. 'says #1 on all three'): not usable for tool selection until reproduced.",
    "Funding and valuation headlines (OpenAI's reported $1.25T round, Anthropic's IPO range): no direct delivery effect this week.",
    "Discontinued surfaces (Sora, standalone ChatGPT Atlas): do not build on them."
  ],

  // 8. 3-month outlook: dataset forecast items (ESTIMATE) + delivery implication (also estimate).
  outlook: [
    {lab: "google_deepmind", title: "Argon and Carbon introductory prices end on November 30", implication: "Re-check pilot budgets in December."},
    {lab: "anthropic", title: "Post-IPO cadence stays on 5.x / Fable-Mythos increments", implication: "Expect point releases; keep re-validation lightweight and repeatable."},
    {lab: "openai", title: "Another GPT-6.x efficiency model, not a full GPT-7, is the more likely near-term ship", implication: "Cost per task may fall further; routing rules may need updating."},
    {lab: "google_deepmind", title: "Antigravity /swarm becomes a main enterprise hook", implication: "Governance for multi-agent output becomes a near-term need."},
    {lab: "mistral", title: "Specialized models built on Large 4 start to appear", implication: "More self-hostable options for constrained environments."},
    {lab: "deepseek", title: "V4.1-Pro is the most clearly signaled model drop", implication: "Another low-cost option to qualify, if it ships."},
    {lab: "xai", title: "Grok 5 may still miss this 3-month window", implication: "No planning dependency on Grok 5."}
  ]
};

// ---- Issue #2: Week of Dec 7, 2026 (published Dec 11, 2026). Issue #1 (Week of Nov 10, 2026) is kept above as window.DELIVERY_BRIEF.
// Same rules: dates, prices, scores and sources are pulled live from data/ai-data.js; text here is editorial interpretation.
window.DELIVERY_BRIEFS = [window.DELIVERY_BRIEF, {
  week: "2026-12-07",
  weekLabel: "Week of Dec 7, 2026",
  asOf: "Dec 11, 2026",

  headline: "No new frontier coding model shipped this week; the delivery-relevant news was about agents moving deeper into the pipeline and the workplace — Meta's updated small model Muse Ember 1.1 (Dec 8), Anthropic's centralized management for Claude Enterprise reaching general availability (Dec 8), Google bringing its Gemini agent into Workspace with specialized coworker agents called 'minis' in preview (Dec 9), and coding agents helping find a critical .NET vulnerability chain in Exchange and SharePoint (Dec 8) — so this week's main delivery tasks are governing agent access across organizations and deciding where review and security agents fit.",
  headlineSources: [
    {lab: "meta", kind: "news", match: "Muse Ember 1.1", label: "Muse Ember 1.1"},
    {lab: "anthropic", kind: "news", match: "Centralized management for Claude Enterprise", label: "Claude Enterprise centralized management"},
    {lab: "google_deepmind", kind: "news", match: "minis", label: "Gemini agent in Workspace, 'minis' preview"},
    {lab: "openai", kind: "news", match: "NemesIS", label: "Vulnerability response with coding agents"}
  ],

  // 2. Model updates. Release date + source come from the dataset (model.release_date) unless `src` points at a news item.
  modelUpdates: [
    {lab: "meta", model: "Muse Ember", src: {kind: "news", match: "Muse Ember 1.1"},
     shipped: "Muse Ember 1.1, an updated small model Meta says is smarter across agents, coding and multimodal work at about half the cost per task, with lower per-token prices than Ember 1.0 and free use through Dec 15 (Meta-reported).",
     effect: "A cheaper small-model tier for repeated agent work such as routing, extraction and tool calls. If you use Ember, pin the 1.1 version explicitly, compare it with 1.0 on your own task suite, and re-check cost after the free period ends.",
     confidence: "Medium", why: "Official Meta post; capability and cost claims are Meta-reported. The dataset's Ember price row still shows the Ember 1.0 launch price."},
    {lab: "anthropic", model: "Claude Enterprise (centralized management)", src: {kind: "news", match: "Centralized management for Claude Enterprise"},
     shipped: "Centralized management for Claude Enterprise became generally available: a parent organization can manage domains, single sign-on and directory sync across organizations, with support for more than one identity provider per company.",
     effect: "Multi-organization companies can govern Claude access from one place. Map which organizations, domains and identity providers are in scope before enabling agents on shared code or documents.",
     confidence: "High", why: "Official Claude changelog."},
    {lab: "anthropic", model: "Claude Opus 5.5 / Fable 5.2 / Mythos 5.2 (safeguards)", src: {kind: "news", match: "cyber safeguards"},
     shipped: "Anthropic updated its Usage Policy to prohibit using Claude to develop novel or improved methods to break widely used cryptography, and expanded cyber safeguards on Opus 5.5, Fable 5.2 and Mythos 5.2, including for Cyber Verification Program users; Anthropic expects less than 0.006% of Opus sessions to be affected.",
     effect: "Security teams that use Claude for vulnerability research or code review may see more refusals on cryptography-related tasks. Check that legitimate security workflows still complete, and record the policy change in vendor notes.",
     confidence: "High", why: "Official Anthropic changelog; the affected-session share is Anthropic's estimate."},
    {lab: "google_deepmind", model: "Gemini agent for businesses / 'minis'", src: {kind: "news", match: "minis"},
     shipped: "Google expanded the Gemini agent for businesses globally on web and mobile, brought it into Google Workspace including Gmail's AI Inbox, and introduced specialized coworker agents called 'minis' in preview.",
     effect: "Agents now act inside everyday work tools such as email. Treat preview agents as pilots: limit which mailboxes and documents they can reach, and require approval before an agent sends or shares anything.",
     confidence: "Medium", why: "Official Google post; preview availability and admin controls are not detailed in the dataset."},
    {lab: "openai", model: "Codex / Daybreak (vulnerability research)", src: {kind: "news", match: "NemesIS"},
     shipped: "OpenAI described coordinating vulnerability response, including NemesIS, a chain of logic flaws in .NET shared by Microsoft Exchange Server and SharePoint Server found by Searchlight Cyber with Codex and Daybreak models; OpenAI and Searchlight Cyber reported it to Microsoft and CISA.",
     effect: "Coding agents are increasingly used to find vulnerabilities in widely deployed software. Keep dependencies and servers patched promptly, and route agent-found issues through your normal coordinated-disclosure and triage process.",
     confidence: "Medium", why: "OpenAI's own account; the dataset has no independent measurement of agent-found vulnerability rates."},
    {lab: "xai", model: "Grok Build (agentic coding)", src: {kind: "news", match: "IDC MarketScape"},
     shipped: "SpaceXSI says it was named a Leader in the IDC MarketScape for Agentic Coding and Software Engineering, which evaluates 12 vendors.",
     effect: "Analyst placements can inform a shortlist, but they are not test evidence. Validate any candidate tool on your own tasks before adopting it.",
     confidence: "Low", why: "Company announcement of an analyst ranking; no benchmark scores in the dataset."},
    {lab: "anthropic", model: "Claude Ship", src: {kind: "news", match: "Claude Ship"},
     shipped: "Recent context (Nov 23): Claude Ship launched in beta for Team and Enterprise, with PR Steward and Claude Approvals agents that review pull requests, fix failing CI and merge conflicts, and approve routine changes under team policy (reported by The Verge).",
     effect: "Review and merge agents can approve changes themselves. If you pilot them, restrict auto-approval to low-risk change types, keep a human approver for protected branches, and log every agent approval.",
     confidence: "Medium", why: "Reported by The Verge; beta terms are not in the dataset."}
  ],

  // 3. Benchmarks to watch (rendered from the dataset; only numeric % scores are compared).
  capabilityWatch: ["Terminal-Bench 4.0", "DeepSWE v1.1", "CursorBench 4.0", "AutomationBench"],
  capabilityNotes: {
    "AutomationBench": "Gemini 4 Carbon has 53.9% under a separately labelled entry, 'AutomationBench (Anthropic comparison table)'. It is not merged here because the dataset labels it differently."
  },
  capabilityCaveat: "Benchmarks are mostly company-reported, run with different harnesses and effort settings, and measure isolated tasks. They do not measure delivery outcomes such as defect escape rate, review effort or cycle time in your codebase; validate on your own task suite before changing tools.",

  // 4. Delivery lifecycle (qualitative; no numbers).
  lifecycle: [
    {stage: "Planning", note: "No new frontier coding model this week, so in-flight evaluations do not need a re-baseline. Plan instead for agent administration: decide which organizations, identity providers and Workspace data agents may use."},
    {stage: "Build", note: "Smaller, cheaper models such as Muse Ember 1.1 target repeated agent steps. Route routine steps to small models and keep frontier models for hard tasks, recording which model handled which step."},
    {stage: "Review", note: "Review agents (for example Claude Ship's PR Steward and Claude Approvals, in beta) can review and approve changes. An agent approval should not replace a human reviewer on protected branches."},
    {stage: "Test", note: "Re-run your regression and acceptance suites when a model version changes, including point updates such as Ember 1.0 to 1.1. Watch for new refusals after provider safeguard changes."},
    {stage: "Release", note: "Record model id, version and agent configuration in release notes. Patch promptly: agent-assisted research is finding critical flaws in widely used server software."}
  ],

  // 5. SDLC & governance (guidance; not sourced data).
  governance: [
    {area: "Requirements & design", items: [
      "State which tasks agents may perform, with acceptance criteria written before agent use.",
      "Record data classification for every input an agent can read (code, tickets, logs, documents, email).",
      "Design for model substitution: keep prompts, tools and evaluation sets in version control."]},
    {area: "Development", items: [
      "Coding standards apply equally to agent-written code; linters and static analysis stay mandatory.",
      "Pin model and agent versions (model id, effort/reasoning setting, tool versions) per repository or pipeline.",
      "Label agent-authored code (commit trailer or PR label) so it can be traced and audited."]},
    {area: "Verification", items: [
      "Coverage thresholds unchanged for agent code; no merging on agent-generated tests alone.",
      "Human review gate on every agent change, by someone other than the prompter; agent approvals do not count as that gate.",
      "Reproducibility: store prompts, configuration and model version with test results; prefer pinned or self-hosted weights where re-runs must match."]},
    {area: "Release & change control", items: [
      "Model or agent version changes go through change requests like any dependency upgrade.",
      "Release documentation lists models, versions and agent roles used to produce the release.",
      "Keep an audit trail of agent actions (commands run, files touched, approvals) retained with the release record."]},
    {area: "Compliance", items: [
      "Validation evidence: treat agent tooling as computerised systems; document intended use, risk assessment and test evidence, and re-assess on model version change.",
      "Vendor qualification: assess each model provider (security, data processing terms, change-notification practice, usage-policy changes such as Anthropic's Dec 8 update).",
      "Data handling: no regulated or personal data to external endpoints without approved agreements; consider self-hosted open weights for restricted data.",
      "Identity and access: manage agent access centrally (domains, single sign-on, directory sync) and review it when organizations or identity providers change."]},
    {area: "Operate & monitor", items: [
      "Monitor drift: re-run a fixed evaluation set on a schedule and on every provider model update.",
      "Incident process covers agent-caused defects and unexpected agent actions.",
      "Rollback plan: keep the previous pinned model version available; watch provider deprecations and model retirements (for example, Gemini 4 Argon requests moving to Carbon on Dec 15)."]}
  ],

  // 6. Cost & economics: prices rendered from the dataset; unknowns stay unknown.
  costModels: [
    {lab: "anthropic", model: "Claude Fable 5.2"},
    {lab: "anthropic", model: "Claude Mythos 5.2"},
    {lab: "anthropic", model: "Claude Opus 5.5"},
    {lab: "anthropic", model: "Claude Sonnet 5.5"},
    {lab: "openai", model: "GPT-6.2 Astra"},
    {lab: "openai", model: "GPT-6.2 Sol"},
    {lab: "openai", model: "GPT-6 Astra"},
    {lab: "google_deepmind", model: "Gemini 4 Carbon"},
    {lab: "google_deepmind", model: "Gemini 3.8 Flash"},
    {lab: "xai", model: "Grok 4.7"},
    {lab: "mistral", model: "Mistral Large 4"},
    {lab: "deepseek", model: "DeepSeek-V4.1-Flash"},
    {lab: "meta", model: "Muse Wonder"},
    {lab: "meta", model: "Muse Ember"},
    {lab: "alibaba_qwen", model: "Qwen3.8-Max"}
  ],
  costNotes: [
    "Per-token list prices are not delivery cost: total cost depends on tokens per task, retries, review time and infrastructure, none of which are in the dataset (unknown).",
    "The Muse Ember row shows the Ember 1.0 launch price stored in the dataset; Meta's Ember 1.1 prices (Dec 8) are in the Model updates source above.",
    "GPT-6.2 Astra and Sol replace GPT-6.1 Sol and GPT-6 Luna from the Nov 10 issue in this table; those older rows remain in issue #1."
  ],

  extraUnknowns: [
    "Total delivery cost per task, retries, review time and ROI (not in dataset)",
    "Measured effect of agents on cycle time or defect rates (not in dataset)",
    "Admin controls and availability terms for Google's 'minis' preview",
    "Claude Ship beta terms and approval policies beyond the reported description"
  ],

  // 7. Try / Watch / Ignore
  tryList: [
    "Compare Muse Ember 1.1 with Ember 1.0 on repeated agent steps (routing, extraction, tool calls) in a non-regulated sandbox, while free use lasts through Dec 15.",
    "Review Claude Enterprise centralized management settings (domains, single sign-on, directory sync) across organizations before widening agent access.",
    "Pilot a review agent on low-risk pull requests only, with a human approver kept on protected branches."
  ],
  watchList: [
    "Gemini 4 Argon requests move to Carbon on Dec 15, 2026: check pinned model ids.",
    "Muse Ember 1.1 free use ends Dec 15, 2026.",
    "DeepSeek-V4.1-Pro: still not confirmed shipped.",
    "Grok 5: in training, release date unknown.",
    "More Qwen4 models: likely, but no dates announced.",
    "Mistral Crash Dynamics open weights: planned for January 2027 (early preview now)."
  ],
  ignoreList: [
    "IPO and valuation headlines (DeepSeek's reported IPO plans, Mistral IPO preparation): no direct delivery effect this week.",
    "Consumer agent launches (Muse in Messenger and the EU, Grok Bot on Apple Watch): not delivery tooling.",
    "Leaderboard or analyst-ranking claims without reproducible numbers: not usable for tool selection on their own."
  ],

  // 8. 3-month outlook: dataset forecast items (ESTIMATE) + delivery implication (also estimate).
  outlook: [
    {lab: "google_deepmind", title: "Gemini 4 Argon requests move to Carbon on December 15", implication: "Check pinned model ids and re-run acceptance suites after the switch."},
    {lab: "anthropic", title: "Verification programs and Claude Security become a bigger paid enterprise surface", implication: "Security teams should track program terms and safeguard changes."},
    {lab: "anthropic", title: "Post-IPO cadence stays on 5.x / Fable-Mythos increments", implication: "Expect point releases; keep re-validation lightweight and repeatable."},
    {lab: "openai", title: "A GPT-6.x point release is likelier than GPT-7 before mid-March", implication: "Plan for point-release re-validation rather than a new model generation."},
    {lab: "meta", title: "More Muse updates than a Llama 5 launch", implication: "Expect more Muse model iterations, such as Ember 1.1; pin versions."},
    {lab: "deepseek", title: "V4.1-Pro is the most clearly signaled model drop", implication: "Another low-cost option to qualify, if it ships."},
    {lab: "xai", title: "Grok 5 may still miss this 3-month window", implication: "No planning dependency on Grok 5."}
  ]
}];
window.DELIVERY_BRIEF = window.DELIVERY_BRIEFS[window.DELIVERY_BRIEFS.length - 1];
