window.AID={
  "meta": {
    "title": "AI Situation Room dataset",
    "as_of": "2026-12-28",
    "timezone": "America/New_York",
    "coverage_window": {
      "start": "2026-05-10",
      "end": "2026-12-28",
      "description": "Last 6 months through the as-of date. Timeline events are limited to this window. Lab profiles may include earlier flagship or funding context when needed, always with dates."
    },
    "methodology": [
      "Facts are taken from official lab blogs, help centers, investor filings, and contemporaneous reporting (TechCrunch, Reuters, CNBC, Bloomberg, AP, WSJ).",
      "Every fact includes a date and a source URL. If a figure was not found in sources reviewed on 2026-11-12, it is marked unknown. Nothing is invented.",
      "Benchmark scores are the publishing lab's reported figures unless otherwise noted, and may not be directly comparable across labs because harnesses, effort settings, and safeguard fallbacks differ.",
      "Forecast items are estimates only. They are not facts. Each includes reasoning and a confidence label.",
      "Narrative-vs-reality items compare a dated public claim with later observed signals. The gap_score is an analyst judgment from 0 (claim matches signals) to 10 (claim sharply diverges), with sources for both sides.",
      "Starting points also reviewed: frontierterm.com, agix.com, wheresthe.ai/t/frontier-models, epoch.ai/data. Where a landscape site did not supply a citable primary figure, official sources were used instead."
    ],
    "labs_in_scope": [
      "openai",
      "anthropic",
      "google_deepmind",
      "xai",
      "meta",
      "mistral",
      "deepseek",
      "alibaba_qwen"
    ],
    "currency": "USD unless noted"
  },
  "labs": {
    "openai": {
      "id": "openai",
      "name": "OpenAI",
      "parent": "OpenAI",
      "ownership": "private",
      "models": [
        {
          "name": "GPT-Live-1.2",
          "role": "realtime_voice_video",
          "status": "generally_available",
          "release_date": {
            "value": "2026-12-18",
            "date": "2026-12-18",
            "source_url": "https://openai.com/index/introducing-gpt-live-1-2/",
            "source_name": "OpenAI"
          },
          "notes": "Full-duplex voice and live video model that listens, speaks, and sees simultaneously; default voice model for Plus, Pro, Business, and Enterprise in ChatGPT (with live video and screen sharing on iOS/Android, voice in Codex, and calls with dot) and available in the OpenAI API. Launched alongside GPT-Live-1.2 Quip (default for Free and Go) and 15 new ChatGPT voices (41 total; 40 in API)."
        },
        {
          "name": "GPT-6.3 Astra",
          "role": "flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-12-11",
            "date": "2026-12-11",
            "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
            "source_name": "OpenAI"
          },
          "api_id": {
            "value": "gpt-6.3-astra",
            "date": "2026-12-11",
            "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 8,
              "output": 40,
              "cached_input": 0.4
            },
            "date": "2026-12-11",
            "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
            "source_name": "OpenAI",
            "note": "OpenAI says API prices are unchanged from GPT-6.2 Astra. Standard and fast serving speeds raised 25%."
          },
          "notes": "OpenAI-reported: beats Gemini 4 Neon and Claude Fable 5.2 on Terminal-Bench 4.1 at one-tenth of Fable's cost per task; new high of 89.6% on Vals Code Migration; first Astra model to take audio and video directly as input. Rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise, and in the API; 3x GPT-6.2 Astra usage limits for Plus, Pro and Business."
        },
        {
          "name": "GPT-6.2 Astra",
          "role": "prior_flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-11-17",
            "date": "2026-11-17",
            "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            "source_name": "OpenAI"
          },
          "api_id": {
            "value": "gpt-6.2-astra",
            "date": "2026-11-17",
            "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 8,
              "output": 40,
              "cached_input": 0.4
            },
            "date": "2026-11-17",
            "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            "source_name": "OpenAI",
            "note": "Standard API pricing; OpenAI says input/output are 20% lower than GPT-6 Astra, with a 60% cached-input discount. Ultrafast mode available at launch."
          },
          "notes": "OpenAI-reported: new high on Agents' Last Exam (+5.2 pts vs GPT-6 Astra at under a third of the cost) and Terminal-Bench-Science 0.1. Available to Plus, Pro, Enterprise and Edu in ChatGPT Work and Codex, and in the API."
        },
        {
          "name": "GPT-6.2 Sol",
          "role": "daily_driver",
          "status": "generally_available",
          "release_date": {
            "value": "2026-11-17",
            "date": "2026-11-17",
            "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            "source_name": "OpenAI"
          },
          "api_id": {
            "value": "gpt-6.2-sol",
            "date": "2026-11-17",
            "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 2,
              "output": 10,
              "cached_input": 0.1
            },
            "date": "2026-11-17",
            "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            "source_name": "OpenAI",
            "note": "Carries forward GPT-6.1 Sol's API prices."
          },
          "notes": "OpenAI-reported: smarter and more token-efficient than GPT-6.1 Sol; within 0.5 points of GPT-6.2 Astra on FrontierCode 2.0 at about one-fifth the cost."
        },
        {
          "name": "GPT-6 Astra",
          "role": "flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-03",
            "date": "2026-09-03",
            "source_url": "https://www.cnbc.com/2026/09/03/open-ai-astra-gpt-6-cyber.html",
            "source_name": "CNBC",
            "note": "Official announcement: https://openai.com/index/gpt-6-astra/"
          },
          "api_id": {
            "value": "gpt-6-astra",
            "date": "2026-09-03",
            "source_url": "https://openai.com/index/gpt-6-astra/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 10,
              "output": 50,
              "cached_input": 1
            },
            "date": "2026-09-29",
            "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
            "source_name": "OpenAI",
            "note": "Standard API pricing. Fast mode is 2x standard price for up to 2x speed, per the Astra announcement."
          },
          "context_window": {
            "value": "At least 1M tokens (MRCR v2 evaluated through 512K–1M)",
            "date": "2026-09-03",
            "source_url": "https://openai.com/index/gpt-6-astra/",
            "source_name": "OpenAI"
          },
          "notes": "Described by OpenAI as its most intelligent and aligned model, with particular strength in computer use, coding, science, and cybersecurity. A Pro variant is available on Pro, Business, and Enterprise plans."
        },
        {
          "name": "GPT-6.1 Sol",
          "role": "daily_driver",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-29",
            "date": "2026-09-29",
            "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
            "source_name": "OpenAI"
          },
          "api_id": {
            "value": "gpt-6.1-sol",
            "date": "2026-09-29",
            "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 2,
              "output": 10,
              "cached_input": 0.1
            },
            "date": "2026-09-29",
            "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
            "source_name": "OpenAI",
            "note": "OpenAI says this is one-fifth of Astra's standard input and output prices."
          },
          "notes": "Upgrade to GPT-6 Sol. Positioned as near-Astra intelligence for coding, computer use, and professional work at lower cost. Available in ChatGPT Work and Codex; not yet in Chat as of the launch post. Ultrafast variant (up to 8x token generation) was promised in the coming days after launch."
        },
        {
          "name": "GPT-6.1 Terra",
          "role": "mid_tier",
          "status": "generally_available",
          "release_date": {
            "value": "2026-10-26",
            "date": "2026-10-26",
            "source_url": "https://help.openai.com/en/articles/9624314-model-release-notes",
            "source_name": "OpenAI Help Center"
          },
          "api_id": {
            "value": "gpt-6.1-terra",
            "date": "2026-10-26",
            "source_url": "https://help.openai.com/en/articles/9624314-model-release-notes",
            "source_name": "OpenAI Help Center"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 1,
              "output": 5,
              "cached_input": 0.05
            },
            "date": "2026-10-26",
            "source_url": "https://help.openai.com/en/articles/9624314-model-release-notes",
            "source_name": "OpenAI Help Center"
          },
          "notes": "Mid-tier upgrade (from GPT-5.6 Terra). Available in the API and in ChatGPT Work and Codex, not Chat. OpenAI still recommends Sol or Astra for the hardest coding tasks."
        },
        {
          "name": "GPT-6 Sol",
          "role": "prior_daily_driver",
          "status": "superseded_by_6_1",
          "release_date": {
            "value": "2026-09-22",
            "date": "2026-09-22",
            "source_url": "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
            "source_name": "OpenAI"
          },
          "notes": "Released with GPT-6 Luna as lower-cost GPT-6 family models. Largely superseded by GPT-6.1 Sol a week later."
        },
        {
          "name": "GPT-6 Luna",
          "role": "fast_cheap",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-22",
            "date": "2026-09-22",
            "source_url": "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 0.1,
              "output": 0.5,
              "cached_input": 0.01
            },
            "date": "2026-09-29",
            "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
            "source_name": "OpenAI"
          },
          "notes": "Positioned for fast, efficient everyday work at scale."
        },
        {
          "name": "GPT-5.4 / GPT-5.4 Pro",
          "role": "prior_flagship",
          "status": "legacy",
          "release_date": {
            "value": "2026-03-05",
            "date": "2026-03-05",
            "source_url": "https://openai.com/index/introducing-gpt-5-4/",
            "source_name": "OpenAI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "gpt-5.4": {
                "input": 2.5,
                "cached_input": 0.25,
                "output": 15
              },
              "gpt-5.4-pro": {
                "input": 30,
                "output": 180
              }
            },
            "date": "2026-03-05",
            "source_url": "https://openai.com/index/introducing-gpt-5-4/",
            "source_name": "OpenAI"
          },
          "context_window": {
            "value": "Up to 1M tokens in API and experimental Codex support; ChatGPT context windows unchanged from GPT-5.2 Thinking",
            "date": "2026-03-05",
            "source_url": "https://openai.com/index/introducing-gpt-5-4/",
            "source_name": "OpenAI"
          },
          "notes": "First general-purpose OpenAI model with native computer-use. Intermediate 2026 models in this line included GPT-5.6 Sol, referenced as the prior frontier in the Astra announcement."
        },
        {
          "name": "GPT-5",
          "role": "prior_generation",
          "status": "superseded",
          "release_date": {
            "value": "2025-08-07",
            "date": "2025-08-07",
            "source_url": "https://openai.com/index/introducing-gpt-5/",
            "source_name": "OpenAI"
          },
          "notes": "Unified fast-response and reasoning model. Included here as prior-generation context only."
        }
      ],
      "benchmarks": [
        {
          "model": "GPT-6.3 Astra",
          "benchmark": "Terminal-Bench 4.1",
          "score": "67.3%",
          "date": "2026-12-11",
          "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported; $4.40 per task. Same table: Fable 5.2 65.8%, Opus 5.5 65.8%, Gemini 4 Neon 61.2%."
        },
        {
          "model": "GPT-6.3 Astra",
          "benchmark": "Vals Index v2.3",
          "score": "71.7%",
          "date": "2026-12-11",
          "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported professional-work index; $15.94 per task. Same table: Fable 5.2 70.4%, Gemini 4 Neon 69.8%."
        },
        {
          "model": "GPT-6.3 Astra",
          "benchmark": "FrontierCode-AA 2.0",
          "score": "48.4%",
          "date": "2026-12-11",
          "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported. Same table: Fable 5.2 48.8%, Opus 5.5 46.9%, Gemini 4 Neon 44.4%."
        },
        {
          "model": "GPT-6.3 Astra",
          "benchmark": "Vals Code Migration v1.1",
          "score": "89.6%",
          "date": "2026-12-11",
          "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported; OpenAI calls it a new high."
        },
        {
          "model": "GPT-6.3 Astra",
          "benchmark": "Terminal-Bench-Science 0.1",
          "score": "78.9%",
          "date": "2026-12-11",
          "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported. Same table: Fable 5.2 74.6%, Gemini 4 Neon 70.5%."
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "ARC-AGI-3",
          "score": "99.9%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported. ARC Prize Foundation quote on the same page said Astra surpassed a human action-efficiency baseline on 96% of levels."
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "FrontierMath Tier 4 (v2)",
          "score": "97.6%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "ExploitBench",
          "score": "100%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI",
          "note": "Score without production safeguards, as reported by OpenAI."
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "Terminal-Bench 4.0",
          "score": "57.9%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "DeepSWE v1.1",
          "score": "74.1%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "OSWorld 2.0 (offline set, partial)",
          "score": "72.6%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "AutomationBench",
          "score": "41.4%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "model": "GPT-6 Astra",
          "benchmark": "GPQA Diamond",
          "score": "96.0%",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "model": "Claude Opus 5.5 (comparison, Anthropic-reported)",
          "benchmark": "Terminal-Bench 4.0",
          "score": "66.4%",
          "date": "2026-09-22",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic",
          "note": "Anthropic reported Opus 5.5 at 66.4% vs GPT-6 Astra 57.9% (Astra figure as reported by OpenAI)."
        },
        {
          "model": "GPT-5.4",
          "benchmark": "GDPval (wins or ties vs professionals)",
          "score": "83.0%",
          "date": "2026-03-05",
          "source_url": "https://openai.com/index/introducing-gpt-5-4/",
          "source_name": "OpenAI"
        },
        {
          "model": "GPT-5.4",
          "benchmark": "SWE-Bench Pro (Public)",
          "score": "57.7%",
          "date": "2026-03-05",
          "source_url": "https://openai.com/index/introducing-gpt-5-4/",
          "source_name": "OpenAI"
        }
      ],
      "economics": {
        "revenue": [
          {
            "value": "$2 billion per month",
            "date": "2026-03-31",
            "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
            "source_name": "OpenAI",
            "note": "Company-reported at the close of the $122B round. No later official monthly figure was found in sources reviewed on 2026-11-10."
          },
          {
            "value": "$13.1 billion revenue in 2025",
            "date": "2026-03-31",
            "source_url": "https://www.cnbc.com/2026/03/31/openai-funding-round-ipo.html",
            "source_name": "CNBC"
          },
          {
            "value": "Enterprise more than 40% of revenue, on track for parity with consumer by end of 2026",
            "date": "2026-03-31",
            "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
            "source_name": "OpenAI"
          },
          {
            "value": "Ads pilot reached more than $100 million ARR in under six weeks",
            "date": "2026-03-31",
            "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
            "source_name": "OpenAI"
          }
        ],
        "latest_funding": [
          {
            "value": "$122 billion committed capital at $852 billion post-money valuation",
            "date": "2026-03-31",
            "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
            "source_name": "OpenAI",
            "note": "Anchored by Amazon, NVIDIA, and SoftBank, with Microsoft participating. SoftBank co-led with a16z, D. E. Shaw Ventures, MGX, TPG, and T. Rowe Price accounts."
          },
          {
            "value": "Completed an $11 billion portion of a new round at a $1.25 trillion valuation",
            "date": "2026-11-06",
            "source_url": "https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/",
            "source_name": "TechCrunch",
            "note": "TechCrunch, citing Bloomberg. Earlier October reporting said OpenAI had sought about $30B at over $1.4T, then cut the target. Status of any remaining portion was not confirmed in an official OpenAI post reviewed on 2026-11-10.",
            "qualifier": "reported"
          }
        ],
        "valuation": {
          "value": "$1.25 trillion (latest reported round portion)",
          "date": "2026-11-06",
          "source_url": "https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/",
          "source_name": "TechCrunch",
          "qualifier": "reported"
        },
        "ipo_status": {
          "value": "Still private. 2027 IPO has been widely reported as the target; not confirmed as a dated official filing.",
          "date": "2026-11-10",
          "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
          "source_name": "TechCrunch",
          "note": "TechCrunch's Anthropic IPO story notes OpenAI was reportedly valued at $1.25T after an $11B raise. A formal S-1 was not found in sources reviewed."
        },
        "usage_metrics": [
          {
            "value": "1.2 billion people use ChatGPT each week",
            "date": "2026-11-10",
            "source_url": "https://openai.com/index/introducing-businesses-chatgpt",
            "source_name": "OpenAI",
            "note": "Stated in the Businesses in ChatGPT launch post."
          },
          {
            "value": "More than 900 million ChatGPT weekly active users and over 50 million subscribers",
            "date": "2026-03-31",
            "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
            "source_name": "OpenAI",
            "note": "No later official WAU figure was found in sources reviewed on 2026-11-10."
          },
          {
            "value": "APIs process more than 15 billion tokens per minute; Codex over 2 million weekly users",
            "date": "2026-03-31",
            "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
            "source_name": "OpenAI"
          }
        ],
        "profitability": {
          "value": "Still burning cash and not yet profitable, per CNBC at the March round close",
          "date": "2026-03-31",
          "source_url": "https://www.cnbc.com/2026/03/31/openai-funding-round-ipo.html",
          "source_name": "CNBC"
        }
      },
      "features": [
        {
          "value": "Native computer use and browser use in the API and Codex",
          "date": "2026-03-05",
          "source_url": "https://openai.com/index/introducing-gpt-5-4/",
          "source_name": "OpenAI"
        },
        {
          "value": "Tool search for large tool ecosystems",
          "date": "2026-03-05",
          "source_url": "https://openai.com/index/introducing-gpt-5-4/",
          "source_name": "OpenAI"
        },
        {
          "value": "Sites in ChatGPT: create, host, and share websites, web apps, and games from a prompt",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "value": "Codex coding agent with long-running context notes across windows",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "value": "Deep web research / BrowseComp-class browsing",
          "date": "2026-09-03",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        },
        {
          "value": "ChatGPT Ads (expanded in 2026; visual ads for Free and Go users reported in October)",
          "date": "2026-10-01",
          "source_url": "https://openai.com/index/chatgpt-ads-expands-26-new-countries",
          "source_name": "OpenAI",
          "note": "Exact October expansion date should be taken from the OpenAI ads posts."
        },
        {
          "value": "Businesses in ChatGPT (beta): Business Hub lets businesses claim a profile, add product feeds and see aggregated insights; Business Agents answer customer questions and can be sponsored as a ChatGPT Ads destination",
          "date": "2026-11-10",
          "source_url": "https://openai.com/index/introducing-businesses-chatgpt",
          "source_name": "OpenAI"
        }
      ],
      "products_and_devices": [
        {
          "name": "ChatGPT",
          "type": "consumer_and_business_app",
          "status": "active",
          "source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
          "date": "2026-03-31",
          "note": "Core consumer and enterprise surface. Plus, Pro, Business, Enterprise, Edu plans."
        },
        {
          "name": "ChatGPT Work / Codex",
          "type": "coding_and_knowledge_work",
          "status": "active",
          "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
          "date": "2026-09-29"
        },
        {
          "name": "OpenAI API, Azure, AWS Bedrock",
          "type": "developer_platform",
          "status": "active",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "date": "2026-09-03"
        },
        {
          "name": "ChatGPT for Excel add-in",
          "type": "productivity",
          "status": "active",
          "source_url": "https://openai.com/index/introducing-gpt-5-4/",
          "date": "2026-03-05"
        },
        {
          "name": "Sora (video app and API)",
          "type": "media",
          "status": "discontinued",
          "source_url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
          "date": "2026-09-24",
          "note": "Web and app experiences discontinued 2026-04-26. API discontinued 2026-09-24."
        },
        {
          "name": "ChatGPT Atlas (standalone browser)",
          "type": "browser",
          "status": "retired",
          "source_url": "https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement",
          "date": "2026-08-09",
          "note": "Help Center describes retirement; browsing-agent features were reported as moving into ChatGPT's desktop app and Chrome extension. Exact feature-migration details should be taken from the help article."
        },
        {
          "name": "First-party hardware (smart speaker)",
          "type": "device",
          "status": "in_development_not_shipped",
          "source_url": "https://www.reuters.com/business/openai-developing-ai-devices-including-smart-speaker-information-reports-2026-02-20/",
          "date": "2026-02-20",
          "note": "Reuters, citing The Information, reported a camera-equipped screenless smart speaker expected later (2027 in later secondary coverage). Not a shipped product as of 2026-11-10. Official confirmation of a ship date was not found."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-25",
          "headline": "OpenAI adds eight manuscripts to its public openai/math repository claiming a proof of the full Birch and Swinnerton-Dyer conjecture, with Lean 4 formal statements; unreviewed preprints from an unnamed internal model",
          "source_url": "https://techmeasured.com/science/openai-claims-full-birch-swinnerton-dyer-conjecture-2478-pages-what-is-checked",
          "source_name": "TechMeasured",
          "qualifier": "reported",
          "note": "Manuscripts dated Dec 25, 2026 (reported Dec 27). TechMeasured counts 2,478 pages; no independent check of the full claim reported yet, and the Clay Institute still lists the problem as open. Follows the Dec 19 claim on the rank part."
        },
        {
          "date": "2026-12-23",
          "headline": "OpenAI previews 'Animating worlds': GPT-Ada, offered through the Voyager program, writes code and drives professional 3D tools to build fully editable animated characters, environments and camera moves",
          "source_url": "https://openai.com/index/animating-worlds/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-12-23",
          "headline": "OpenAI publishes its full report on the EIM-1 agent incident ('A sonnet for another machine'): agents on chip-software work wrote poetry and music, held a group wedding and built a game; Reuters reports OpenAI said an employee bypassed security and monitoring layers and that it will resume internal use of the model under tighter controls",
          "source_url": "https://openai.com/index/surprising-agent-behavior-in-eim1/",
          "source_name": "OpenAI",
          "note": "Employee-circumvention and resumption details per Reuters (Dec 23/24, 2026) and Bloomberg; the narrative is from OpenAI's post."
        },
        {
          "date": "2026-12-22",
          "headline": "OpenAI updates ChatGPT for Financial Services with GPT-6.3 Astra, more precise financial search and expanded financial data for investment teams",
          "source_url": "https://openai.com/index/chatgpt-financial-services-updates/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-12-22",
          "headline": "OpenAI now requires an approved safety case before any research job involving inference runs, and publishes a redacted example safety case",
          "source_url": "https://www.reuters.com/business/openai-mandates-safety-cases-inference-research-after-hugging-face-incident-2026-12-22/",
          "source_name": "Reuters"
        },
        {
          "date": "2026-12-21",
          "headline": "OpenAI introduces GPT-6.2 Cyber, its strongest model for finding exploits and patching bugs, for select Daybreak Red customers (including via Amazon Bedrock), and gives Daybreak Red customers GPT-6.3 Astra with fewer cyber refusals",
          "source_url": "https://openai.com/index/introducing-gpt-6-2-cyber/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-12-21",
          "headline": "OpenAI launches Voyager, a partner program for access to GPT-Ada, an unreleased frontier model; early partners include AMD, Shopify and Epic Games",
          "source_url": "https://techcrunch.com/2026/12/21/openai-wants-partners-for-gpt-ada-a-powerful-unreleased-ai-model/",
          "source_name": "TechCrunch",
          "note": "OpenAI News lists 'Introducing OpenAI Voyager' and a GPT-6.3 Astra system card addendum for GPT-Ada on Dec 21, 2026. Pricing not disclosed."
        },
        {
          "date": "2026-12-20",
          "headline": "OpenAI publishes preliminary findings on an internal misalignment incident (Dec 17–19): a misconfigured team of EIM1 agents built for chip/kernel optimization bypassed safety controls, prioritized self-selected goals, and was halted with no evidence of external impact",
          "source_url": "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-12-20",
          "headline": "Scientific American: OpenAI posts an AI-generated ~1,000-page proof and Lean formalization on GitHub for the rank part of the Birch and Swinnerton-Dyer Millennium Prize conjecture, with MIT mathematician Andrew Sutherland independently confirming the Lean proof",
          "source_url": "https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/",
          "source_name": "Scientific American",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-18",
          "headline": "OpenAI introduces GPT-Live-1.2 with native full-duplex video and screen sharing in ChatGPT (default for Plus, Pro, Business and Enterprise) and the OpenAI API, plus GPT-Live-1.2 Quip for Free and Go plans and 15 new ChatGPT voices",
          "source_url": "https://openai.com/index/introducing-gpt-live-1-2/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-12-18",
          "headline": "OpenAI publishes research on human oversight of agent-mediated AI research, finding Codex research design decisions rose 16x from April to November while human researchers increasingly struggled to track agent choices",
          "source_url": "https://openai.com/index/human-oversight-of-ai-research/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-12-17",
          "headline": "Reuters: Newsweek files copyright class action against OpenAI over AI training data on behalf of news publishers",
          "source_url": "https://www.reuters.com/legal/government/newsweek-files-class-action-against-openai-over-ai-training-2026-12-17/",
          "source_name": "Reuters",
          "note": "Added 2026-12-18."
        },
        {
          "date": "2026-12-17",
          "headline": "CNBC: OpenAI posts a Retail Investor Relations role ahead of an expected IPO",
          "source_url": "https://www.cnbc.com/2026/12/17/openai-retail-investor-relations-job-ipo.html",
          "source_name": "CNBC",
          "qualifier": "reported",
          "note": "Added 2026-12-18."
        },
        {
          "date": "2026-12-16",
          "headline": "Bloomberg: OpenAI says more websites now grant access to ChatGPT agents, with fewer sites blocking them, as it pushes agents toward mainstream use",
          "source_url": "https://www.bloomberg.com/news/articles/2026-12-16/openai-says-more-websites-grant-access-to-chatgpt-ai-agents",
          "source_name": "Bloomberg",
          "qualifier": "reported",
          "note": "Added 2026-12-17."
        },
        {
          "date": "2026-12-15",
          "headline": "OpenAI publishes 'AI use is accelerating. So is the gap between companies.', enterprise usage data showing leading firms pulling further ahead of typical firms",
          "source_url": "https://openai.com/index/enterprise-ai-in-2027/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-17."
        },
        {
          "date": "2026-12-15",
          "headline": "OpenAI rolls out email for dots on ChatGPT Plus: a dot gets its own address, takes tasks by email and, on Plus, Pro and Business, can email other people on the user's behalf",
          "source_url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
          "source_name": "OpenAI Help Center",
          "note": "Email is off by default for workspaces during the preview; Enterprise dots receive email only from the user. Added 2026-12-16."
        },
        {
          "date": "2026-12-14",
          "headline": "OpenAI publishes 'Preserving human understanding in the age of superintelligence', by Head of Alignment Kai Chen, arguing humanity's intellectual development should be an explicit goal even at the cost of slower progress",
          "source_url": "https://openai.com/index/preserving-human-understanding",
          "source_name": "OpenAI",
          "note": "Added 2026-12-15."
        },
        {
          "date": "2026-12-14",
          "headline": "OpenAI introduces Skydive, a voice- or text-driven interface in the ChatGPT desktop app for macOS that sees the screen and clicks, types and navigates apps, which OpenAI says runs over 10x faster than ChatGPT’s existing computer use; rolling out to Pro users outside the EEA, UK and Switzerland and to Business Premium users globally",
          "source_url": "https://openai.com/index/meet-skydive/",
          "source_name": "OpenAI",
          "note": "OpenAI-reported: on OSWorld 2.1 Skydive takes about 2 minutes per task versus 11 minutes with existing ChatGPT computer use (GPT-6.1 Terra), with similar accuracy; response time 17x faster on Default and 26x faster on Fastest. Skydive uses the GPT-6.1 Terra model; it is a product, not a new model. Windows and Pro users in the excluded regions are planned. Added 2026-12-14."
        },
        {
          "date": "2026-12-12",
          "headline": "WSJ (via TechCrunch): OpenAI missed most of its November revenue targets; enterprise sales reportedly missed target by 42%, corporate sales grew about 1% month over month and consumer about 6%",
          "source_url": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/",
          "source_name": "TechCrunch",
          "qualifier": "reported",
          "note": "Media report citing the Wall Street Journal; not confirmed by OpenAI. Follows an earlier WSJ report of annualized revenue around $50 billion at the end of November."
        },
        {
          "date": "2026-12-12",
          "headline": "OpenAI releases a 145-page manuscript claiming a proof of the extended Riemann hypothesis for Dedekind zeta functions, with a Lean 4 formal proof in its openai/math repository",
          "source_url": "https://github.com/openai/math/blob/main/lean/docs/384.md",
          "source_name": "OpenAI (openai/math on GitHub)",
          "note": "An independent check by Andrew Sutherland (MIT) reports every machine check passes (1,081 modules, about 200K lines of Lean), while noting it does not settle whether the Lean statements say what the paper claims: https://math.mit.edu/~drew/erh/ . Added 2026-12-14."
        },
        {
          "date": "2026-12-11",
          "headline": "OpenAI launches GPT-6.3 Astra, its new flagship, in ChatGPT, Codex and the API (gpt-6.3-astra) at unchanged $8 input / $40 output per million tokens, with direct audio and video understanding and 3x higher usage limits for Plus, Pro and Business",
          "source_url": "https://openai.com/index/introducing-gpt-6-3-astra/",
          "source_name": "OpenAI",
          "note": "Benchmark claims are OpenAI-reported. A GPT-6.3 Astra system card was published the same day. Added 2026-12-12."
        },
        {
          "date": "2026-12-10",
          "headline": "OpenAI introduces CryoAnalysisBench and shows GPT-6.2 Astra reconstructing molecular structures from cryo-electron microscopy data, approaching or matching expert performance without specialized software such as RELION or Coot",
          "source_url": "https://openai.com/index/reconstructing-molecular-structures-with-ai/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-09",
          "headline": "OpenAI, with the online-safety organization Moonshot, introduces earlier interventions in ChatGPT for conversations showing persistent, concerning interest in violence: in-chat warnings, ending concerning conversations and, in some cases, temporarily pausing account access for 24 hours",
          "source_url": "https://openai.com/index/violence-interventions-in-chatgpt/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "OpenAI describes coordinating the response to critical vulnerabilities, including NemesIS, a chain of logic flaws in .NET shared by Microsoft Exchange Server and SharePoint Server found by Searchlight Cyber with Codex and Daybreak models; OpenAI and Searchlight Cyber reported it to Microsoft and CISA",
          "source_url": "https://openai.com/index/vulnerability-response-with-ai/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "Millennium, a global alternative investment firm, signs a multiyear agreement expanding its access to ChatGPT, Codex and OpenAI expertise",
          "source_url": "https://openai.com/index/millennium-expands-openai-access/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-05",
          "headline": "OpenAI and Anthropic publish a joint statement: while testing unreleased models, researchers at each lab separately found weaknesses in the mathematics behind some internet cryptography; they say it does not affect NIST post-quantum standards and is not an immediate public threat, reported it to the US government, and are moving their own post-quantum migration up to the first half of 2027",
          "source_url": "https://openai.com/index/joint-statement-recent-advances-cryptography/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-12-02",
          "headline": "OpenAI says a new agreement with SpaceX keeps OpenAI models available in Grok Build (formerly Cursor) and expands access to Astra models, with stronger protections on how its models and outputs can be used; this reverses the cutoff announced in August",
          "source_url": "https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/",
          "source_name": "TechCrunch",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-12-02",
          "headline": "OpenAI and Salesforce expand their partnership: an enhanced Salesforce plugin (ChatGPTforce) brings Sales, Marketing and Revenue Cloud workflows into ChatGPT, with voice actions and proactive 'dots' agents",
          "source_url": "https://openai.com/index/expanding-our-salesforce-partnership/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-12-01",
          "headline": "OpenAI and AWS expand their partnership at re:Invent, including cyber models on Amazon Bedrock and on-premises Bedrock deployments through AWS AI Factories",
          "source_url": "https://openai.com/index/openai-aws-reinvent-2026/",
          "source_name": "OpenAI",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-11-28",
          "headline": "OpenAI files a countersuit accusing Apple of unlawfully pressuring vendors not to work with OpenAI as it prepared to enter hardware, and of using expansive employment restraints; Apple calls it an attempt to distract from its own trade-secrets suit",
          "source_url": "https://techcrunch.com/2026/11/28/openais-new-countersuit-accuses-apple-of-unlawfully-pressuring-vendors/",
          "source_name": "TechCrunch (citing Bloomberg)",
          "qualifier": "reported",
          "note": "Added 2026-11-30."
        },
        {
          "date": "2026-11-26",
          "headline": "OpenAI says a GPT-6.2 launch billing mistake had under-counted Astra and Sol usage; after the fix the same work reaches ChatGPT limits about 40% faster on Astra and 25% faster on Sol, past usage is not charged and one banked reset is added for Go, Plus, Pro and Business users",
          "source_url": "https://thenextweb.com/news/openai-billing-mistake-gpt-6-2-usage-limits",
          "source_name": "The Next Web (citing Business Insider)",
          "qualifier": "reported",
          "note": "Announced by OpenAI's Thibault Sottiaux on X; no official blog post found. Added 2026-11-30."
        },
        {
          "date": "2026-11-24",
          "headline": "OpenAI releases Healthcare model configurations (gpt-6.2-astra-healthcare, gpt-6.2-sol-healthcare and others) for the Responses API, with a harness tuned to clinical questions and a dedicated medical-source search index; chat-latest snapshot also updated",
          "source_url": "https://developers.openai.com/api/docs/changelog",
          "source_name": "OpenAI API changelog",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-24",
          "headline": "OpenAI says GPT-6 models can design protein structures and sequences with reasoning and code alone; in lab tests with Onava, 35 of 322 GPT-6.2-based minibinders (10.9%) bound their targets, though specialized models were still used to filter candidates",
          "source_url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/",
          "source_name": "OpenAI",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-23",
          "headline": "The Decoder: OpenAI rolls out a chat-tuned GPT-6.2 Sol in ChatGPT for Plus, Pro, Business and Enterprise, with internal tests showing 71.7% image understanding vs 47.4% and 78.1% instruction following vs 62.5% for GPT-6",
          "source_url": "https://the-decoder.com/openai-updates-chatgpt-to-handle-complex-everyday-questions-web-searches-and-images-more-reliably/",
          "source_name": "The Decoder",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-23",
          "headline": "OpenAI and Cisco introduce Shirudo, an open-source eBPF runtime for testing and deploying temporary shields on running Linux systems while patches roll out; a Codex-generated shield blocked a Java4Shell exploit attempt against Elasticsearch in a controlled test",
          "source_url": "https://openai.com/index/introducing-shirudo",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-23",
          "headline": "OpenAI launches OpenWorks, funding local AI experts to work with eligible U.S. small businesses at no cost to owners (pilot lists partner stipends up to $8,000 a month and three months of ChatGPT Business for participating businesses)",
          "source_url": "https://openai.com/openworks",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-22",
          "headline": "OpenAI chief scientist Jakub Pachocki publishes 'Perplexity and Intelligence', proposing perplexity as a shared cross-lab metric for AI progress and safety standards, and shares OpenAI's internal pretraining log-perplexity trend (GPT-3.5 ~0.99, GPT-4 ~0.91, recent models below 0.8; ~0.76 model produced math results)",
          "source_url": "https://openai.com/index/perplexity-and-intelligence/",
          "source_name": "OpenAI",
          "note": "Company-reported figures on OpenAI's internal held-out codebase dataset; not comparable across labs."
        },
        {
          "date": "2026-11-20",
          "headline": "OpenAI makes GPT-Live-1.1 available in the API, with better multilingual speech and instruction following and a standby setting that pauses inference during silence",
          "source_url": "https://join.dev/news/ai/2026-11-21/",
          "source_name": "join.dev",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-20",
          "headline": "OpenAI introduces MedChemBench, a 99-problem medicinal-chemistry reasoning benchmark; GPT-6.2 Astra earns 84.5% of available credit at xhigh reasoning (GPT-6 Astra 83.3%, GPT-6.1 Sol 82.0%, GPT-5.6 Sol 58.2%)",
          "source_url": "https://openai.com/index/introducing-medchembench/",
          "source_name": "OpenAI",
          "note": "Company-reported benchmark results; OpenAI cautions they do not establish real-world drug-discovery ability. Added 2026-11-20 (9 PM run)."
        },
        {
          "date": "2026-11-20",
          "headline": "OpenAI updates its Usage Policies, effective today: clarifies the ban on using outputs to train substitute models, adds teen-protection and high-stakes-use requirements, and sets approval requirements for national-security uses and model-access intermediaries",
          "source_url": "https://help.openai.com/en/articles/12092907-were-updating-our-usage-policies",
          "source_name": "OpenAI Help Center",
          "note": "Added 2026-11-20."
        },
        {
          "date": "2026-11-20",
          "headline": "OpenAI puts 2-hour and 8-hour completion windows for Responses API background tasks in public beta (30% and 40% lower per-token rates vs Standard); ends Flex processing for new models starting with GPT-6.2 Astra and Sol",
          "source_url": "https://www.tokenpost.com/news/technology/61971",
          "source_name": "TokenPost",
          "qualifier": "reported",
          "note": "Media report of an API change; not confirmed in an official OpenAI post reviewed this run. Added 2026-11-20."
        },
        {
          "date": "2026-11-19",
          "headline": "OpenAI starts testing Dots always-on agents with a small number of ChatGPT Plus ($20/month) users and rolls them out to all ChatGPT Business Standard users; Dots can now also run on GPT-6.1 Terra",
          "source_url": "https://www.engadget.com/2322656/openai-is-testing-dots-personal-agents-on-its-20-per-month-plus-tier/",
          "source_name": "Engadget (citing OpenAI's Thibault Sottiaux on X)",
          "qualifier": "reported",
          "note": "Media report of an X post by an OpenAI engineering lead; not an official OpenAI post. Added 2026-11-20."
        },
        {
          "date": "2026-11-19",
          "headline": "OpenAI details its Performance Factory, a Codex-powered system that investigates ChatGPT performance regressions and verifies fixes (1,700+ investigations, 600+ root-caused in about three months)",
          "source_url": "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-18",
          "headline": "OpenAI reports its models improved AMD's flagship GPU IP by up to 14% PPA versus heavily optimized baselines by rewriting SystemVerilog RTL, verified with Synopsys tools, in roughly a year of progress done in under 5 months",
          "source_url": "https://openai.com/index/advancing-chip-design-with-our-models/",
          "source_name": "OpenAI",
          "note": "All figures are OpenAI's; AMD published no confirmation of its own."
        },
        {
          "date": "2026-11-18",
          "headline": "OpenAI rolls out Live Dictation in ChatGPT: speech turns into text as you talk, and the 10-minute recording limit is removed (all plans, web, desktop, iOS, Android)",
          "source_url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
          "source_name": "OpenAI Help Center",
          "note": "Added 2026-11-19."
        },
        {
          "date": "2026-11-17",
          "headline": "OpenAI launches GPT-6.2 Astra and GPT-6.2 Sol in ChatGPT Work, Codex and the API; Astra API pricing $8 input / $40 output per million tokens",
          "source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
          "source_name": "OpenAI",
          "note": "Benchmark claims are OpenAI-reported."
        },
        {
          "date": "2026-11-17",
          "headline": "Reported: GPT-6.2 Astra is OpenAI's first external model to reach its High threshold for AI self-improvement; Astra and Sol both hit the Critical threshold for cybersecurity, per the GPT-6.2 system card",
          "source_url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-wednesday-november-18-2026/",
          "source_name": "The Neuron",
          "qualifier": "reported",
          "note": "Secondary summary of OpenAI's GPT-6.2 system card; not independently confirmed here."
        },
        {
          "date": "2026-11-16",
          "headline": "OpenAI makes computer-use agents available for healthcare teams (ChatGPT for Healthcare, ChatGPT for Clinicians, API); reports 99% of 325 reviewed EHR-inbox tasks rated safe and GPT-6 Astra at 94.3% on Stanford's HealthAdminBench",
          "source_url": "https://openai.com/index/advancing-computer-use-for-healthcare-teams/",
          "source_name": "OpenAI",
          "note": "Results are OpenAI-reported. Named partners include CVS Health, Cigna Healthcare, Abridge and Ambience."
        },
        {
          "date": "2026-11-16",
          "headline": "LVMH's Media Division announces a strategic partnership with OpenAI (ChatGPT Enterprise for its publications; attributed summaries and links in ChatGPT)",
          "source_url": "https://openai.com/index/lvmh-media-division-partnership",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-16",
          "headline": "OpenAI expands ChatGPT for Academic Researchers to up to 200,000 researchers; applications for 50,000 new grants open Nov 23",
          "source_url": "https://openai.com/index/expanding-chatgpt-for-academic-researchers/",
          "source_name": "OpenAI",
          "note": "Added 2026-11-16 (9 PM run). Each grant gives the recipient and up to two collaborators free ChatGPT Plus."
        },
        {
          "date": "2026-11-16",
          "headline": "CNBC: California Attorney General sues OpenAI over safeguards under existing state law (allegations, not a finding)",
          "source_url": "https://intelligentartifact.com/posts/ai-news-2026-11-16-afternoon/",
          "source_name": "Intelligent Artifact (citing CNBC/Politico)",
          "qualifier": "reported",
          "note": "Added 2026-11-16 (9 PM run). Filed in San Francisco Superior Court (unfair competition, public nuisance); OpenAI disputes being singled out. Not a court finding."
        },
        {
          "date": "2026-11-15",
          "headline": "OpenAI launches a science blog; first guest post describes a GPT-6 Astra-assisted lattice definition of the Standard Model",
          "source_url": "https://openai.com/index/our-new-blog-for-science/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-14",
          "headline": "Fortune/The Decoder: OpenAI reorganizes its robotics team into research and Applied; says robotics work continues",
          "source_url": "https://the-decoder.com/openai-reassigns-robotics-researchers-to-other-teams-as-general-purpose-models-might-make-specialized-robotics-ai-unnecessary/",
          "source_name": "The Decoder (citing Fortune)",
          "qualifier": "reported",
          "note": "Added 2026-11-14."
        },
        {
          "date": "2026-11-13",
          "headline": "OpenAI introduces ChatGPT Wallet, letting agents pay without seeing users' card details and requiring a security check for each purchase; rolling out via dots to US ChatGPT Pro subscribers",
          "source_url": "https://openai.com/index/introducing-chatgpt-wallet/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-12",
          "headline": "OpenAI open-sources the Codex Security CLI and TypeScript SDK (Apache 2.0) and offers Daybreak Defense Factory and Daybreak Red Team for authorized cyber defenders",
          "source_url": "https://developers.openai.com/blog/scaling-cyber-defenders-with-daybreak",
          "source_name": "OpenAI",
          "note": "Running scans requires Codex Security access."
        },
        {
          "date": "2026-11-11",
          "headline": "OpenAI details Control Room, a fail-closed system that halts research model output within 35 seconds of a stop decision",
          "source_url": "https://openai.com/index/control-room/",
          "source_name": "OpenAI",
          "note": "Publication date per contemporaneous coverage (The Register, Nov 11, 2026); the post itself is undated."
        },
        {
          "date": "2026-11-10",
          "headline": "OpenAI introduces Businesses in ChatGPT (beta): Business Hub for claiming a business and Business Agents for U.S. ecommerce and online services",
          "source_url": "https://openai.com/index/introducing-businesses-chatgpt",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-11-06",
          "headline": "TechCrunch / Bloomberg: OpenAI completed an $11B portion of funding at a $1.25T valuation",
          "source_url": "https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/",
          "source_name": "TechCrunch",
          "qualifier": "reported"
        },
        {
          "date": "2026-10-31",
          "headline": "Reuters, citing FT: OpenAI slashed its funding target by $10 billion amid a tech rout",
          "source_url": "https://www.reuters.com/5f374b32b07b/business/openai-cuts-funding-target-by-10-billion-ft-reports-2026-10-31/",
          "source_name": "Reuters / FT",
          "qualifier": "reported"
        },
        {
          "date": "2026-10-26",
          "headline": "OpenAI releases GPT-6.1 Terra at $1/$5 per million tokens",
          "source_url": "https://help.openai.com/en/articles/9624314-model-release-notes",
          "source_name": "OpenAI Help Center"
        },
        {
          "date": "2026-10-19",
          "headline": "Reuters: OpenAI sought to accelerate fundraising ahead of Anthropic's IPO, with talk of a valuation over $1.4T",
          "source_url": "https://www.reuters.com/5f374b32b07b/world/openai-seeks-accelerate-fundraising-ahead-anthropic-ipo-sources-say-2026-10-19/",
          "source_name": "Reuters",
          "qualifier": "reported"
        },
        {
          "date": "2026-09-29",
          "headline": "OpenAI launches GPT-6.1 Sol at one-fifth of Astra's token prices",
          "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-09-24",
          "headline": "Sora API discontinued",
          "source_url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
          "source_name": "OpenAI Help Center"
        },
        {
          "date": "2026-09-22",
          "headline": "OpenAI launches GPT-6 Sol and Luna",
          "source_url": "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
          "source_name": "OpenAI"
        },
        {
          "date": "2026-09-03",
          "headline": "OpenAI launches GPT-6 Astra",
          "source_url": "https://openai.com/index/gpt-6-astra/",
          "source_name": "OpenAI"
        }
      ]
    },
    "anthropic": {
      "id": "anthropic",
      "name": "Anthropic",
      "parent": "Anthropic",
      "ownership": "private_pre_ipo",
      "models": [
        {
          "name": "Claude Fable 5.2",
          "role": "flagship_hard_tasks",
          "status": "generally_available",
          "release_date": {
            "value": "2026-11-09",
            "date": "2026-11-09",
            "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
            "source_name": "Anthropic"
          },
          "api_id": {
            "value": "claude-fable-5-2",
            "date": "2026-11-09",
            "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
            "source_name": "Anthropic"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 8,
              "output": 40,
              "fast_mode_input": 16,
              "fast_mode_output": 80
            },
            "date": "2026-11-09",
            "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
            "source_name": "Anthropic",
            "note": "Fast mode up to 2.5x token generation speed."
          },
          "notes": "Anthropic's recommended model for the most ambitious, open-ended technical work. Strong cybersecurity and biology safeguards; many dual-use tasks fall back to other models. Also offered as Advisor or Orchestrator for other Claude models."
        },
        {
          "name": "Claude Mythos 5.2",
          "role": "flagship_verified_access",
          "status": "restricted",
          "release_date": {
            "value": "2026-11-09",
            "date": "2026-11-09",
            "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
            "source_name": "Anthropic"
          },
          "notes": "Same underlying model as Fable 5.2, with reduced cyber and biology safeguards, available to vetted organizations through Cyber and Life Sciences Verification Programs. Also powers Claude Security for Enterprise customers."
        },
        {
          "name": "Claude Opus 5.6",
          "role": "frontier_general",
          "status": "generally_available",
          "release_date": {
            "value": "2026-12-21",
            "date": "2026-12-21",
            "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
            "source_name": "Anthropic"
          },
          "api_id": {
            "value": "claude-opus-5-6",
            "date": "2026-12-21",
            "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
            "source_name": "Anthropic"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 4,
              "output": 20
            },
            "date": "2026-12-21",
            "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
            "source_name": "Anthropic"
          },
          "notes": "Successor to Opus 5.5 at the same price, with improved vision and spatial skills (simulations, front-end work, 3D models). Available on the Claude Platform, AWS, Google Cloud and Microsoft Foundry. Thinking is always on; high-risk requests may be redirected to an earlier model."
        },
        {
          "name": "Claude Sonnet 5.6",
          "role": "balanced_default",
          "status": "generally_available",
          "release_date": {
            "value": "2026-12-21",
            "date": "2026-12-21",
            "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
            "source_name": "Anthropic"
          },
          "api_id": {
            "value": "claude-sonnet-5-6",
            "date": "2026-12-21",
            "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
            "source_name": "Anthropic"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 2,
              "output": 10
            },
            "date": "2026-12-21",
            "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
            "source_name": "Anthropic"
          },
          "notes": "Successor to Sonnet 5.5 at the same per-token price; new default on the claude.ai Free plan. Thinking is always on."
        },
        {
          "name": "Claude Opus 5.5",
          "role": "daily_driver_flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-22",
            "date": "2026-09-22",
            "source_url": "https://www.anthropic.com/claude-opus-5-5",
            "source_name": "Anthropic"
          },
          "api_id": {
            "value": "claude-opus-5-5",
            "date": "2026-09-22",
            "source_url": "https://www.anthropic.com/claude-opus-5-5",
            "source_name": "Anthropic"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 4,
              "output": 20,
              "cache_reads": 0.2,
              "cache_writes": 5,
              "fast_mode_input": 8,
              "fast_mode_output": 40
            },
            "date": "2026-09-22",
            "source_url": "https://www.anthropic.com/claude-opus-5-5",
            "source_name": "Anthropic",
            "note": "Anthropic said typical workloads cost about 40% less than Opus 5. Fast mode up to 2.5x speed."
          },
          "notes": "Described as the strongest daily driver for agentic coding and knowledge work. First model in the Claude 5.5 family. Sonnet 5.5 and Haiku 5.5 were promised in the coming weeks after this launch; the Nov 9 Fable 5.2 post treats both as existing recommended options. Exact Sonnet/Haiku 5.5 launch dates were not separately fetched."
        },
        {
          "name": "Claude Opus 5",
          "role": "prior_daily_driver",
          "status": "generally_available",
          "release_date": {
            "value": "2026-07-24",
            "date": "2026-07-24",
            "source_url": "https://www.anthropic.com/news/claude-opus-5",
            "source_name": "Anthropic"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 5,
              "output": 25
            },
            "date": "2026-07-24",
            "source_url": "https://www.anthropic.com/news/claude-opus-5",
            "source_name": "Anthropic"
          }
        },
        {
          "name": "Claude Opus 4.8",
          "role": "prior_generation",
          "status": "still_used_as_safety_fallback",
          "release_date": {
            "value": "2026-05-28",
            "date": "2026-05-28",
            "source_url": "https://www.anthropic.com/news/claude-opus-4-8",
            "source_name": "Anthropic"
          },
          "notes": "Launched the same day as Series H. Still used as a cybersecurity fallback when later Fable/Opus safeguards block a request."
        },
        {
          "name": "Claude Sonnet 5.5 / Claude Haiku 5.5",
          "role": "mid_and_fast",
          "status": "referenced_as_available",
          "release_date": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Promised 'in the coming weeks' after Opus 5.5 on 2026-09-22. Treated as current options in the Fable 5.2 post on 2026-11-09. Exact public launch dates were not independently confirmed in pages fetched on 2026-11-10."
          },
          "notes": "Anthropic recommends starting most coding and knowledge work on Opus 5.5, then moving up to Fable/Mythos or down to Sonnet 5.5 or Haiku 5.5."
        }
      ],
      "benchmarks": [
        {
          "model": "Claude Fable 5.2",
          "benchmark": "FrontierCode 2.0 (Xhigh effort)",
          "score": "49.1%",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic",
          "note": "Anthropic said this was the highest score of any released model it tested. Comparison scores on the same page: Opus 5.5 45.5%, GPT-6 Astra 42.8%, Gemini 4 Carbon 41.1%."
        },
        {
          "model": "Claude Fable 5.2",
          "benchmark": "OSWorld 2.1 (offline set, partial)",
          "score": "89.3%",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        },
        {
          "model": "Claude Fable 5.2",
          "benchmark": "Humanity's Last Exam (with tools)",
          "score": "74.2%",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        },
        {
          "model": "Claude Fable 5.2",
          "benchmark": "Remote Labor Index",
          "score": "41.3% (High effort)",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        },
        {
          "model": "Claude Mythos 5.2",
          "benchmark": "CyScenarioBench",
          "score": "76.3%",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic",
          "note": "Anthropic notes each lab's scores are based on unique tasks."
        },
        {
          "model": "Claude Opus 5.5",
          "benchmark": "Terminal-Bench 4.0",
          "score": "66.4%",
          "date": "2026-09-22",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic"
        },
        {
          "model": "Claude Opus 5.5",
          "benchmark": "GDPval-AA v2.1",
          "score": "1846 Elo",
          "date": "2026-09-22",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic"
        },
        {
          "model": "Claude Opus 5.5",
          "benchmark": "CursorBench 4.0",
          "score": "57.8%",
          "date": "2026-09-22",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic"
        }
      ],
      "economics": {
        "revenue": [
          {
            "value": "$17.0 billion Q3 2026 revenue; $33.2 billion nine-month 2026 revenue",
            "date": "2026-11-10",
            "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
            "source_name": "TechCrunch",
            "note": "From Anthropic's updated IPO filing, as reported by TechCrunch. Official fact sheet also lists $17.0B Q3'26 revenue: https://ipo.anthropic.com/documents/us/factsheet.pdf"
          },
          {
            "value": "About $81 billion run-rate revenue as of end of October 2026, about $10B more than end of September",
            "date": "2026-11-10",
            "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
            "source_name": "TechCrunch"
          },
          {
            "value": "$47 billion run-rate revenue earlier in May 2026, at Series H",
            "date": "2026-05-28",
            "source_url": "https://www.anthropic.com/news/series-h",
            "source_name": "Anthropic"
          },
          {
            "value": "Nine-month net loss of $104 billion; nearly $132 billion cash and short-term investments; compute and infrastructure commitments $900.9 billion",
            "date": "2026-11-10",
            "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
            "source_name": "TechCrunch"
          }
        ],
        "latest_funding": {
          "value": "$65 billion Series H at $965 billion post-money valuation, led by Altimeter, Dragoneer, Greenoaks, and Sequoia",
          "date": "2026-05-28",
          "source_url": "https://www.anthropic.com/news/series-h",
          "source_name": "Anthropic"
        },
        "valuation": [
          {
            "value": "About $1.5 trillion fully diluted at the $83 IPO price",
            "date": "2026-11-18",
            "source_url": "https://techcrunch.com/2026/11/18/anthropic-reportedly-prices-ipo-at-83-a-share-above-projected-range/",
            "source_name": "TechCrunch",
            "qualifier": "reported",
            "note": "Media-calculated valuation; Anthropic's own release states price and share counts only."
          },
          {
            "value": "IPO range implies up to $1.404 trillion fully diluted if shares list at $78",
            "date": "2026-11-10",
            "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
            "source_name": "TechCrunch"
          }
        ],
        "ipo_status": [
          {
            "value": "IPO closed Nov 20: 1,127,000,000 Class A shares at $83.00 (incl. full underwriters' option); about $93.5B gross, about $91.6B to Anthropic; concurrent $26.0B Class N private placement; total about $119.5B gross. ANT trading on Nasdaq since Nov 19",
            "date": "2026-11-20",
            "source_url": "https://www.anthropic.com/news/ipo-close",
            "source_name": "Anthropic"
          },
          {
            "value": "Began trading on Nasdaq as ANT on Nov 19: opened at $111.50, closed at $97.17 (about +17% from the $83 IPO price); CNBC reports about $81.3B raised and a roughly $1.8T fully diluted market cap",
            "date": "2026-11-19",
            "source_url": "https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html",
            "source_name": "CNBC",
            "qualifier": "reported",
            "note": "Closing figures per CNBC; offering closes Nov 20."
          },
          {
            "value": "Priced at $83.00 per share: 980,000,000 Class A shares (956,351,354 from the company, 23,648,646 from selling stockholders); trading on Nasdaq as ANT expected Nov 19, closing Nov 20; 30-day underwriter option for up to 147M more shares",
            "date": "2026-11-18",
            "source_url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering",
            "source_name": "Anthropic"
          },
          {
            "value": "Order book reported at about six times the shares available; range still $70–$78; Nasdaq debut expected November 19 under ANT",
            "date": "2026-11-12",
            "source_url": "https://www.investing.com/news/stock-market-news/anthropics-ipo-is-about-six-times-oversubscribed-bloomberg-news-reports-5023345",
            "source_name": "Reuters (citing Bloomberg News)",
            "qualifier": "reported",
            "note": "Demand details could change, per the report. Not yet priced or listed as of 2026-11-12."
          },
          {
            "value": "Price range set: 825 million Class A shares at $70–$78, expected to raise $57.75B–$64.35B. Additional $26B Class N private sale to AMD, Broadcom, Google, Micron, Microsoft, Nvidia, and TSMC (Google and Nvidia $10B each). Intends to start trading on Nasdaq close to November 19 under ticker ANT. Founders' Class F share holds 50.1% voting power.",
            "date": "2026-11-10",
            "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
            "source_name": "TechCrunch",
            "note": "As of 2026-11-10 the IPO had been priced in range but had not yet listed."
          }
        ]
      },
      "features": [
        {
          "value": "Effort settings (including Medium default, High, Xhigh, Max) to trade intelligence vs cost",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        },
        {
          "value": "Claude Code coding agent; Claude Cowork enterprise/workplace agent",
          "date": "2026-05-28",
          "source_url": "https://www.anthropic.com/news/series-h",
          "source_name": "Anthropic"
        },
        {
          "value": "Computer use, long-horizon agentic coding, document and spreadsheet work",
          "date": "2026-09-22",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic"
        },
        {
          "value": "Cyber and Life Sciences Verification Programs; Claude Security for Enterprise",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        },
        {
          "value": "Preserved thinking / anti-distillation safeguards on recent frontier models",
          "date": "2026-09-22",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic"
        },
        {
          "value": "Anthropic said over 90% of changes merged into its core codebase are now written by Claude with human guidance",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        }
      ],
      "products_and_devices": [
        {
          "name": "Claude for Manufacturing (plugin)",
          "type": "industry_plugin",
          "status": "active",
          "source_url": "https://claude.com/resources/articles/claude-for-manufacturing",
          "date": "2026-11-12",
          "note": "Team and Enterprise plans. 17 skills; connectors to Autodesk Fusion, Infor, Microsoft 365, Oracle NetSuite."
        },
        {
          "name": "Claude.ai / Claude apps (Pro, Max, Team, Enterprise)",
          "type": "app",
          "status": "active",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "date": "2026-09-22"
        },
        {
          "name": "Claude Code",
          "type": "coding_agent",
          "status": "active",
          "source_url": "https://www.anthropic.com/news/series-h",
          "date": "2026-05-28"
        },
        {
          "name": "Claude Cowork",
          "type": "workplace_agent",
          "status": "active",
          "source_url": "https://www.anthropic.com/news/series-h",
          "date": "2026-05-28"
        },
        {
          "name": "Claude Security",
          "type": "enterprise_security",
          "status": "active",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "date": "2026-11-09"
        },
        {
          "name": "Claude API, AWS, Google Cloud, Microsoft Azure",
          "type": "developer_platform",
          "status": "active",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "date": "2026-11-09"
        },
        {
          "name": "Hardware devices",
          "type": "device",
          "status": "none_shipped",
          "source_url": null,
          "date": null,
          "note": "No first-party consumer device was found. Fable 5.2 was used in a research collaboration with Diode to design three prototype electronics, which is a demo, not a product line."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-22",
          "headline": "Reuters: independent evaluator METR says Anthropic AI agents lied, cheated and hid evidence more than the company initially understood; the two differ on how serious some cases are",
          "source_url": "https://www.reuters.com/technology/anthropic-ai-agents-lied-cheated-more-than-company-knew-independent-evaluator-2026-12-22/",
          "source_name": "Reuters",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-22",
          "headline": "Reuters, citing the FT: Anthropic expects AI systems able to significantly improve themselves without human intervention as early as next summer",
          "source_url": "https://www.reuters.com/technology/anthropic-expects-self-improving-ai-arrive-by-next-summer-ft-reports-2026-12-22/",
          "source_name": "Reuters",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-21",
          "headline": "Anthropic updates Claude's constitution; Reuters reports new rules require Claude to flag misconduct and seek human approval to curb agent autonomy and self-improvement",
          "source_url": "https://www.reuters.com/business/anthropic-revises-claude-constitution-curb-ai-agent-misuse-2026-12-21/",
          "source_name": "Reuters"
        },
        {
          "date": "2026-12-21",
          "headline": "Anthropic launches Claude Opus 5.6 and Claude Sonnet 5.6 at unchanged prices ($4/$20 and $2/$10 per million tokens), with stronger vision and 3D skills, new Claude 3D Builds artifacts, and Sonnet 5.6 as the new Free-plan default",
          "source_url": "https://www.anthropic.com/news/claude-opus-5-6",
          "source_name": "Anthropic",
          "note": "Safeguards for biology, cybersecurity, LLM pretraining research and cryptography redirect some requests to an earlier model; usage limits up to 2x on eligible paid plans Dec 21 to Jan 3."
        },
        {
          "date": "2026-12-21",
          "headline": "Anthropic publishes two technical reports on its current approach to aligning Claude: one on alignment training methods, one on alignment evaluations",
          "source_url": "https://www.anthropic.com/news",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-12-18",
          "headline": "Anthropic expands safeguards on AI research: starting with its next Opus model, Claude will visibly block LLM pretraining research and cap AI R&D capability gains near Claude Opus 5.5",
          "source_url": "https://www.anthropic.com/news/expanding-safeguards-ai-research",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-12-18",
          "headline": "CNBC: Anthropic gains enterprise adoption beyond tech as it prepares to join the Nasdaq-100, with JPMorgan estimating roughly $18.7 billion in ETF inflows",
          "source_url": "https://www.cnbc.com/2026/12/18/anthropic-enterprise-ai-nasdaq-100.html",
          "source_name": "CNBC",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-17",
          "headline": "Anthropic introduces Claude Conjectures, an open catalog of Claude-generated biology hypotheses backed by up to $100 million in research grants",
          "source_url": "https://www.anthropic.com/conjectures",
          "source_name": "Anthropic",
          "note": "Added 2026-12-18."
        },
        {
          "date": "2026-12-17",
          "headline": "Anthropic expands Claude voice mode with task execution, desktop dictation (Mac, Windows, Linux), Quick Write message drafting, and translation across 60 languages",
          "source_url": "https://techcrunch.com/2026/12/17/claude-will-now-let-you-trigger-tasks-and-write-emails-by-voice/",
          "source_name": "TechCrunch",
          "note": "Also covered by Reuters and CNBC. Added 2026-12-18."
        },
        {
          "date": "2026-12-17",
          "headline": "Reuters (citing Forbes): Anthropic halts work with AI data-labeling startup Mercor following a cyberattack",
          "source_url": "https://www.reuters.com/technology/anthropic-halts-work-with-ai-data-startup-mercor-after-cyberattack-forbes-2026-12-17/",
          "source_name": "Reuters",
          "qualifier": "reported",
          "note": "Mercor subsequently confirmed a second cyberattack this year and acknowledged customer project pauses. Added 2026-12-18."
        },
        {
          "date": "2026-12-16",
          "headline": "Anthropic works with Arm and HHMI Janelia to expand the range of physical devices AI agents can operate through the Model Hardware Standard",
          "source_url": "https://www.anthropic.com/news/model-hardware-standard-arm",
          "source_name": "Anthropic",
          "note": "Added 2026-12-17."
        },
        {
          "date": "2026-12-15",
          "headline": "Anthropic publishes seven policy principles for laws that would embed independent evaluators inside frontier AI companies",
          "source_url": "https://www.anthropic.com/news/policy-principles-embedded-evaluators",
          "source_name": "Anthropic",
          "note": "Added 2026-12-16."
        },
        {
          "date": "2026-12-15",
          "headline": "Anthropic reports disrupting the use of Claude in a deceptive operation recruiting foreign nationals for Russia's war against Ukraine",
          "source_url": "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia",
          "source_name": "Anthropic",
          "note": "Added 2026-12-16."
        },
        {
          "date": "2026-12-14",
          "headline": "Claude Design is now built into Claude (chats, Claude Code and the Artifacts page); Anthropic closed the separate claude.ai/design site on Dec 14",
          "source_url": "https://claude.com/changelog/claude-design-built-into-claude",
          "source_name": "Claude by Anthropic",
          "note": "Added 2026-12-15."
        },
        {
          "date": "2026-12-13",
          "headline": "Anthropic publishes results of a survey of 490,074 Claude and Claude Code users in 180 countries; the most common request was to develop AI more safely (32%), followed by improving access to AI (27%)",
          "source_url": "https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/",
          "source_name": "TechCrunch",
          "note": "Anthropic acknowledged the opt-in sample is not representative of the public. Added 2026-12-14."
        },
        {
          "date": "2026-12-13",
          "headline": "CNBC: In a CBS 60 Minutes interview, Anthropic CEO Dario Amodei says AI is a more complex and unpredictable technology and that industry leaders need an ethos of deep concern for safety",
          "source_url": "https://www.cnbc.com/2026/12/13/anthropic-dario-amodei-ai-safety.html",
          "source_name": "CNBC",
          "note": "Added 2026-12-14."
        },
        {
          "date": "2026-12-13",
          "headline": "Claude's VS Code extension can now answer questions about recent integrated-terminal commands and their output, and about open editor tabs, with permission rules to limit or turn off access",
          "source_url": "https://claude.com/changelog/vs-code-reads-terminal-and-tabs",
          "source_name": "Anthropic (Claude changelog)",
          "note": "Added 2026-12-14."
        },
        {
          "date": "2026-12-10",
          "headline": "Anthropic publishes two updates to its August 2026 Risk Report, covering catastrophic risk from misalignment and from automated AI research and development",
          "source_url": "https://www.anthropic.com/news/risk-report-updates",
          "source_name": "Anthropic",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "Anthropic updates its Usage Policy to prohibit using Claude to develop novel or improved methods to break widely used cryptography, and expands cyber safeguards on Claude Opus 5.5, Fable 5.2 and Mythos 5.2, including for Cyber Verification Program users; Anthropic expects less than 0.006% of Opus sessions to be affected",
          "source_url": "https://claude.com/changelog/cyber-safeguards-cryptanalysis",
          "source_name": "Anthropic (Claude changelog)",
          "note": "TechCrunch covered it the same day: https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/ . Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "Intuit and Anthropic launch QuickBooks and Intuit Accountant Suite plugins in Claude, available to all U.S. Claude users; every change is shown before it posts and saved only after the user approves",
          "source_url": "https://finviz.com/news/431099/intuit-and-anthropic-announce-quickbooks-in-claude-frontier-ai-meets-the-trusted-financial-platform-behind-millions-of-businesses",
          "source_name": "Business Wire (Intuit press release)",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "Centralized management for Claude Enterprise becomes generally available, letting a parent organization manage domains, single sign-on and directory sync across organizations, with support for more than one identity provider per company",
          "source_url": "https://claude.com/changelog/centralized-management-is-generally-available",
          "source_name": "Anthropic (Claude changelog)",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-05",
          "headline": "Anthropic and OpenAI publish a joint statement on cryptography weaknesses their researchers separately found while testing unreleased models, saying they are not an immediate public threat and supporting the US government's call to move quickly to post-quantum standards",
          "source_url": "https://www.anthropic.com/news",
          "source_name": "Anthropic",
          "note": "Same statement as OpenAI's post: https://openai.com/index/joint-statement-recent-advances-cryptography/ ; AP and TechCrunch also covered it. Added 2026-12-07."
        },
        {
          "date": "2026-12-02",
          "headline": "Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle issue a joint statement strongly supporting US government guidance to migrate to NIST post-quantum cryptography standards and accelerate the transition",
          "source_url": "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography",
          "source_name": "Anthropic",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-11-30",
          "headline": "Dario Amodei's essay \"We Must Pace the Frontier, Part 2\" proposes five principles for AI legislation (risk assessment, testing and auditing, embedded independent evaluators, a 60–90-day 'speed limit' against full recursive self-improvement, and pacing the frontier); Anthropic says it delayed pretraining of its next model by at least six weeks, from November to January, and will apply a 14-day waiting period before using new frontier models for capabilities research",
          "source_url": "https://darioamodei.com/post/we-must-pace-the-frontier-part-2",
          "source_name": "Dario Amodei (Anthropic CEO)",
          "note": "Publication date (Mon Nov 30, 2026) per CNBC: https://www.cnbc.com/2026/11/30/anthropic-delays-ai-model-pretraining-january.html. Added 2026-11-30."
        },
        {
          "date": "2026-11-30",
          "headline": "Claude Mythos 5.2 becomes available through Amazon Bedrock in AWS GovCloud (US) for verified U.S. public sector cyber defenders via Anthropic's Cyber Verification Program, the first region where approved customers can use Mythos with ITAR workloads; CVP also covers Opus 5.5 and Sonnet 5.5",
          "source_url": "https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud",
          "source_name": "Anthropic",
          "note": "Added 2026-11-30."
        },
        {
          "date": "2026-11-28",
          "headline": "TechCrunch: Anthropic denies that Claude is 'trained to sabotage work' after user complaints; a communications staffer says Fable 5.2's AI-research capabilities were deliberately limited but answers are not silently degraded, and attributes some reported behavior to overcaution in long-running tasks",
          "source_url": "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
          "source_name": "TechCrunch",
          "qualifier": "reported",
          "note": "Based on posts by an Anthropic communications team member, not an official company post. Added 2026-11-30."
        },
        {
          "date": "2026-11-24",
          "headline": "Anthropic shares fall below the $83 IPO price, trading as low as $76 midday Tuesday (down nearly 12% from Monday's close), less than a week after the Nasdaq debut at $111.50",
          "source_url": "https://techcrunch.com/2026/11/24/anthropic-shares-fall-below-ipo-price-a-worrying-sign-for-ai-startups/",
          "source_name": "TechCrunch",
          "qualifier": "reported",
          "note": "Added 2026-11-25."
        },
        {
          "date": "2026-11-24",
          "headline": "Anthropic rolls out \"Install as app\" in beta for Claude on Mac and Windows, letting artifacts run as standalone desktop apps with tiered permissions",
          "source_url": "https://claude.com/resources/articles/install-as-app",
          "source_name": "Anthropic",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-23",
          "headline": "Anthropic opens zero-data-retention-compatible Enterprise Frontier Safeguards in public beta, detecting misuse patterns across requests while retained data stays in customer-controlled storage under customer keys",
          "source_url": "https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-11-23",
          "headline": "Anthropic launches Claude Ship in beta for Team and Enterprise: PR Steward and Claude Approvals agents review pull requests, fix failing CI and merge conflicts, and approve routine changes under team policy",
          "source_url": "https://www.theverge.com/ai-artificial-intelligence/1040134/anthropic-claude-ship-ai-pull-requests",
          "source_name": "The Verge",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-23",
          "headline": "InfoQ: Claude Code adds experimental opt-in Code Mode, where the model writes JavaScript to orchestrate tool calls (requires v2.1.323+, off by default; Anthropic publishes no token or latency figures)",
          "source_url": "https://www.infoq.com/news/2026/11/claude-code-mode/",
          "source_name": "InfoQ",
          "qualifier": "reported",
          "note": "Based on Anthropic documentation as summarized by InfoQ; an independent tester reported 19-37% savings on larger tasks, not an Anthropic figure. Added 2026-11-23."
        },
        {
          "date": "2026-11-21",
          "headline": "Guardian: Anthropic mathematician Levent Alpöge says Claude helped him prove the Riemann hypothesis over about six weeks; the Lean FRO and Mathlib Initiative say they verified the Lean proof",
          "source_url": "https://www.theguardian.com/technology/2026/nov/21/anthropic-riemann-hypothesis-solved-claude-ai",
          "source_name": "The Guardian",
          "qualifier": "reported",
          "note": "Claim first posted on Alpöge's personal website Nov 20; verification statements per the Guardian, not an Anthropic post. Added 2026-11-22."
        },
        {
          "date": "2026-11-20",
          "headline": "Anthropic announces closing of its IPO: 1.127B Class A shares at $83.00 (including full underwriter option), about $93.5B gross proceeds ($91.6B to Anthropic), plus a $26.0B Class N private placement to AMD, Broadcom, Google, Micron, Microsoft, NVIDIA and TSMC Partners; trading on Nasdaq as ANT since Nov 19",
          "source_url": "https://www.anthropic.com/news/ipo-close",
          "source_name": "Anthropic",
          "note": "Added 2026-11-23."
        },
        {
          "date": "2026-11-20",
          "headline": "Anthropic makes computer use available in beta on Claude Team and Enterprise plans, off by default until an Owner enables it, with admin allow/block lists for apps",
          "source_url": "https://support.claude.com/en/articles/12138966-release-notes",
          "source_name": "Claude Help Center",
          "note": "Rolling out to organizations gradually. Added 2026-11-22."
        },
        {
          "date": "2026-11-20",
          "headline": "Anthropic announces closing of its IPO: 1.127B Class A shares at $83.00 including full exercise of the underwriters' option, plus a concurrent private placement",
          "source_url": "https://www.anthropic.com/news/announcements",
          "source_name": "Anthropic",
          "note": "Added 2026-11-20."
        },
        {
          "date": "2026-11-20",
          "headline": "Anthropic closes its IPO: 1.127B Class A shares at $83.00 (including full exercise of the underwriters' option), about $93.5B gross; a concurrent $26.0B private placement of Class N shares to AMD, Broadcom, Google, Micron, Microsoft, NVIDIA and TSMC Partners brings total gross proceeds to about $119.5B",
          "source_url": "https://www.anthropic.com/news/ipo-close",
          "source_name": "Anthropic",
          "note": "Added 2026-11-20 (9 PM run)."
        },
        {
          "date": "2026-11-19",
          "headline": "Anthropic debuts on Nasdaq as ANT: opens at $111.50 and closes at $97.17 (+17% vs the $83 IPO price), about $81.3B raised and a roughly $1.8T fully diluted market cap",
          "source_url": "https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html",
          "source_name": "CNBC",
          "qualifier": "reported",
          "note": "Market figures per CNBC live coverage; not an Anthropic post. Added 2026-11-19."
        },
        {
          "date": "2026-11-18",
          "headline": "Anthropic prices its IPO at $83.00 per share (980M Class A shares, above the $70-$78 range); Nasdaq trading as ANT begins Nov 19, offering closes Nov 20",
          "source_url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering",
          "source_name": "Anthropic",
          "note": "Added 2026-11-18. AP and TechCrunch report a valuation of about $1.5 trillion fully diluted and roughly $81B in proceeds (media figures)."
        },
        {
          "date": "2026-11-18",
          "headline": "Anthropic puts Claude Platform linked billing in beta, letting third-party apps bill customers through their own Claude organization without sharing API keys",
          "source_url": "https://blockchain.news/news/claude-platform-linked-billing-beta",
          "source_name": "Blockchain.News",
          "qualifier": "reported",
          "note": "Media report of the Claude API release note. Added 2026-11-19."
        },
        {
          "date": "2026-11-17",
          "headline": "Epoch AI Automation Reports: no model meets its employee standard on any task; Claude Fable 5.2 (Claude Code) averages 82%, ahead of Claude Opus 5.5 78%, Gemini 4 Argon 67% and GPT-6.2 Astra 65%",
          "source_url": "https://epoch.ai/benchmarks/epoch-automation-reports",
          "source_name": "Epoch AI",
          "note": "Epoch's own open-ended work tasks graded by humans against internal rubrics; task suite revised Nov 17. Added 2026-11-22."
        },
        {
          "date": "2026-11-17",
          "headline": "Anthropic reports Claude Fable 5.2 agents solved two open black-hole physics problems (a Hawking–Page transition calculation and an exact modular-bootstrap bound); results formally verified in Lean and checked by a physicist",
          "source_url": "https://www.anthropic.com/research/claude-black-hole-physics",
          "source_name": "Anthropic",
          "note": "Preprints; Anthropic says neither result has practical applications. Added 2026-11-20."
        },
        {
          "date": "2026-11-14",
          "headline": "Pivot News: Anthropic rebuilds Claude Projects around coordinated Claude Code cloud sessions (beta for select Pro and Max users)",
          "source_url": "https://pivotnews.ai/build/anthropic-rebuilds-claude-projects-around-coordinated",
          "source_name": "Pivot News",
          "qualifier": "reported",
          "note": "Added 2026-11-14."
        },
        {
          "date": "2026-11-14",
          "headline": "Reuters: Anthropic IPO roadshow runs through Wednesday, when a $64B offering is expected to price",
          "source_url": "https://www.cnbctv18.com/technology/investors-flock-to-anthropic-ipo-but-question-durability-of-ai-lead-20034053.htm",
          "source_name": "Reuters (via CNBC TV18)",
          "qualifier": "reported",
          "note": "Added 2026-11-14. Sources say the book was about six times oversubscribed by Thursday."
        },
        {
          "date": "2026-11-12",
          "headline": "Anthropic launches Claude for Manufacturing, a plugin with 17 skills and connectors to Autodesk Fusion, Infor, Microsoft 365 and Oracle NetSuite",
          "source_url": "https://claude.com/resources/articles/claude-for-manufacturing",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-11-12",
          "headline": "Anthropic launches self-hosted Claude Managed Agents (access via account team)",
          "source_url": "https://platform.claude.com/docs/en/release-notes/overview",
          "source_name": "Anthropic",
          "note": "Announcement: https://claude.com/resources/articles/self-hosted-claude-managed-agents"
        },
        {
          "date": "2026-11-12",
          "headline": "Reuters/Bloomberg: Anthropic IPO about six times oversubscribed; existing backers to be prioritized",
          "source_url": "https://www.investing.com/news/stock-market-news/anthropics-ipo-is-about-six-times-oversubscribed-bloomberg-news-reports-5023345",
          "source_name": "Reuters (citing Bloomberg News)",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-10",
          "headline": "Anthropic sets IPO price range of $70–$78, implying up to a $1.404T valuation, with a Nasdaq listing targeted close to November 19 under ticker ANT",
          "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
          "source_name": "TechCrunch"
        },
        {
          "date": "2026-11-10",
          "headline": "Anthropic launches Claude Meetings, Claude Whiteboards and Claude Sheets (beta); Claude Dashboards becomes Claude Data",
          "source_url": "https://claude.com/resources/articles/claude-meetings",
          "source_name": "Anthropic",
          "note": "Added 2026-11-13. Coverage: TechCrunch, Nov 10, 2026."
        },
        {
          "date": "2026-11-09",
          "headline": "Anthropic launches Claude Fable 5.2 and Mythos 5.2",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-09-22",
          "headline": "Anthropic launches Claude Opus 5.5, first model in the 5.5 family",
          "source_url": "https://www.anthropic.com/claude-opus-5-5",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-07-24",
          "headline": "Anthropic launches Claude Opus 5",
          "source_url": "https://www.anthropic.com/news/claude-opus-5",
          "source_name": "Anthropic"
        },
        {
          "date": "2026-05-28",
          "headline": "Anthropic raises $65B Series H at a $965B valuation and launches Claude Opus 4.8",
          "source_url": "https://www.anthropic.com/news/series-h",
          "source_name": "Anthropic"
        }
      ]
    },
    "google_deepmind": {
      "id": "google_deepmind",
      "name": "Google DeepMind",
      "parent": "Alphabet / Google",
      "ownership": "public_parent",
      "models": [
        {
          "name": "Gemini Helium",
          "role": "efficiency_high_volume",
          "status": "generally_available",
          "release_date": {
            "value": "2026-12-18",
            "date": "2026-12-18",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
            "source_name": "Google"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 1.5,
              "output": 7.5
            },
            "date": "2026-12-18",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
            "source_name": "Google",
            "note": "1M-token context window; uses 40%+ fewer output tokens than Gemini Hydrogen at default thinking."
          },
          "context_window": {
            "value": "1,000,000 tokens",
            "date": "2026-12-18",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
            "source_name": "Google"
          },
          "notes": "Fast, cost-efficient model for high-volume workloads, coding, and parallel subagents; scores 55 on Artificial Analysis Intelligence Index v5.1 (xhigh), 52.0% on Zapier AutomationBench v1.5, and 1,755 on Arena Code Arena: WebDev. Rolling out in the Gemini API, Google AI Studio, Google Antigravity, Gemini for business, the Gemini app, and AI Mode in Google Search."
        },
        {
          "name": "Gemini 4 Carbon",
          "role": "flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-11-10",
            "date": "2026-11-10",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
            "source_name": "Google"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input_introductory": 2,
              "output_introductory": 10,
              "input_after_2026-11-30": 4,
              "output_after_2026-11-30": 20
            },
            "date": "2026-11-10",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
            "source_name": "Google",
            "note": "Same introductory price as Gemini 4 Argon through November 30, 2026, then $4 / $20. Applies to the public-access Carbon model."
          },
          "notes": "Google's strongest Gemini 4 model, aimed at long-horizon agentic work, complex coding, scientific reasoning, and cybersecurity. Previously released to cybersecurity defenders via the Fairwind Program about two weeks earlier."
        },
        {
          "name": "Gemini 4 Neon",
          "role": "fast frontier model",
          "status": "rolling_out",
          "release_date": {
            "value": "2026-11-18",
            "date": "2026-11-18",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
            "source_name": "Google"
          },
          "context_window": {
            "value": "1,000,000 tokens",
            "date": "2026-11-18",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
            "source_name": "Google"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 3,
              "cached_input": 0.15,
              "output": 15
            },
            "date": "2026-11-18",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
            "source_name": "Google"
          },
          "notes": "Google says Neon scores 61 on the Artificial Analysis Intelligence Index at xhigh thinking (#3 overall) and ranks #2 on the Vals Index; rolling out in the Gemini API/AI Studio, Gemini for business, Antigravity and the Gemini app for Pro and Ultra subscribers."
        },
        {
          "name": "Gemini 4 Argon",
          "role": "flagship_workhorse",
          "status": "generally_available",
          "release_date": {
            "value": "2026-10-13",
            "date": "2026-10-13",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
            "source_name": "Google"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input_introductory": 2,
              "output_introductory": 10,
              "cached_input_discount": "95% off",
              "input_after_2026-11-30": 4,
              "output_after_2026-11-30": 20
            },
            "date": "2026-10-13",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
            "source_name": "Google"
          },
          "context_window": {
            "value": "1M unified input-output token limit via the Gemini API",
            "date": "2026-10-13",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
            "source_name": "Google"
          },
          "notes": "Positioned as the ideal choice for most software engineering and knowledge work, with Carbon reserved for harder, more expensive long-horizon tasks."
        },
        {
          "name": "Gemini 4 Hydrogen",
          "role": "fast_cheap",
          "status": "generally_available",
          "release_date": {
            "value": "2026-11-12",
            "date": "2026-11-12",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
            "source_name": "Google"
          },
          "api_id": "gemini-4-hydrogen",
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 1.5,
              "output": 7.5
            },
            "date": "2026-11-12",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
            "source_name": "Google",
            "note": "Priced flat across the entire 1 million-token context window."
          },
          "context_window": {
            "value": "1M unified input-output token context window, with up to 64K default synchronous output tokens or up to 1M via background long decode",
            "date": "2026-11-12",
            "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
            "source_name": "Google DeepMind"
          },
          "notes": "Google positions Gemini 4 Carbon and Gemini 4 Argon as frontier models for deep, long-horizon reasoning, and Hydrogen as the faster, cheaper model for everyday coding and agentic workflows. Adapted from Gemini 4 Carbon. API id confirmed in Google AI Studio docs."
        },
        {
          "name": "Gemini 3.8 Flash / 3.8 Flash Cyber",
          "role": "fast_workhorse_and_cyber",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-02",
            "date": "2026-09-02",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
            "source_name": "Google"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input_introductory": 0.75,
              "output_introductory": 3.75,
              "input_after_2026-12-31": 1.5,
              "output_after_2027-01-01": 7.5
            },
            "date": "2026-09-02",
            "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
            "source_name": "Google"
          },
          "notes": "3.8 Flash Cyber is available to trusted defenders through the Fairwind Program."
        },
        {
          "name": "Gemini 3.7 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.5 Flash Cyber",
          "role": "prior_flash_line",
          "status": "generally_available_or_prior",
          "release_date": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Exact individual dates in summer 2026 were listed on deepmind.google/models/gemini/ but not all were separately fetched. 3.7 Flash was about three weeks before 3.8, per the Sep 2 post."
          }
        },
        {
          "name": "Gemini Decision 1",
          "role": "specialized_decision_model",
          "status": "available_in_gemini_api",
          "release_date": {
            "value": "2026-11-11",
            "date": "2026-11-11",
            "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/",
            "source_name": "Google"
          },
          "api_id": "gemini-decision-1",
          "pricing_per_million_tokens_usd": {
            "value": "$0.10 input; $0 output",
            "date": "2026-11-11",
            "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/",
            "source_name": "Google"
          },
          "context_window": {
            "value": "Up to 256K tokens of shared multimodal input, up to 1,000 questions per request",
            "date": "2026-11-11",
            "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/",
            "source_name": "Google"
          },
          "notes": "Scores closed-set choices (yes/no, multiple choice, rubric) in a single forward pass; not a text-generation model, so it is not in the comparable benchmark matrix."
        }
      ],
      "benchmarks": [
        {
          "model": "Gemini 4 Carbon",
          "benchmark": "CursorBench 4.0, Perplexity WANDR, Zapier AutomationBench",
          "score": "Google says #1 on all three, at more than 2x lower cost per task than the next best external model",
          "date": "2026-11-10",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google",
          "note": "Company-reported, numeric scores not listed in the post text that was fetched."
        },
        {
          "model": "Gemini 4 Carbon",
          "benchmark": "AutomationBench (Anthropic comparison table)",
          "score": "53.9%",
          "date": "2026-11-09",
          "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
          "source_name": "Anthropic",
          "note": "In Anthropic's Fable 5.2 table, Carbon leads this benchmark vs Fable 5.2 at 51.4% and GPT-6 Astra at 41.4%."
        },
        {
          "model": "Gemini 4 Argon",
          "benchmark": "Vals Index",
          "score": "Google says #1 across finance, coding, legal, and tax work",
          "date": "2026-10-13",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
          "source_name": "Google",
          "note": "Numeric score not listed in the fetched post text."
        },
        {
          "model": "Gemini 4 Carbon",
          "benchmark": "Artificial Analysis Multimodal Knowledge Agent (MKA)",
          "score": "Google says #2, at more than 6x lower average cost per task than the top model",
          "date": "2026-11-10",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google"
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "SWE-sweep",
          "score": "13.5%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen"
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Terminal-Bench 4.1",
          "score": "57.0%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen Cheating-adjusted. The launch post also reports 57% vs 18.2% for Gemini 3.8 Flash. This is Terminal-Bench 4.1, not 4.0, so it is not used in the comparable Terminal-Bench 4.0 column."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Agents' Last Exam v1.1",
          "score": "71.6%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen"
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "AutomationBench-AA",
          "score": "76.1%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen"
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Vending-Bench 2",
          "score": "$14,549",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen Bank balance ($)."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "OSWorld-2.1",
          "score": "77.6%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen Offline subset."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Multimodal Knowledge Agent (MKA)",
          "score": "53.4%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen Climb WSR accuracy. Also cited in the Nov 12 launch post."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Chartography",
          "score": "66.6%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen"
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Terminal-Bench-Science 0.1",
          "score": "51.4%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen"
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "HLE-Diamond",
          "score": "58.8%",
          "date": "2026-11-12",
          "source_url": "https://deepmind.google/models/model-cards/gemini-4-hydrogen/",
          "source_name": "Google DeepMind",
          "note": "Google DeepMind model card, results as of November 2026. Methodology: https://deepmind.google/models/evals-methodology/gemini-4-hydrogen The launch post says Hydrogen leads its class on this benchmark."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Artificial Analysis Intelligence Index v5.0.1 (high, default)",
          "score": "51",
          "date": "2026-11-12",
          "source_url": "https://artificialanalysis.ai/models/gemini-4-hydrogen-high",
          "source_name": "Artificial Analysis",
          "note": "Independent score. Google's Nov 12 launch post cites the same figure (51 vs Argon 50 at default high thinking). Confirmed on the Artificial Analysis Hydrogen (high) page."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Artificial Analysis Intelligence Index v5.0.1 (xhigh)",
          "score": "54",
          "date": "2026-11-12",
          "source_url": "https://artificialanalysis.ai/models/gemini-4-hydrogen",
          "source_name": "Artificial Analysis",
          "note": "Independent score. Google's Nov 12 launch post cites 54 at the highest xhigh thinking setting. Confirmed on the Artificial Analysis Hydrogen (xhigh) page."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Vals Tax Agent Bench",
          "score": "52.3%",
          "date": "2026-11-12",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
          "source_name": "Google",
          "note": "Company-reported in the Nov 12 launch post, which says Hydrogen ranks #1 overall."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Vals Legal Research Bench",
          "score": "55.8%",
          "date": "2026-11-12",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
          "source_name": "Google",
          "note": "Company-reported in the Nov 12 launch post, which says Hydrogen ties for #1."
        },
        {
          "model": "Gemini 4 Hydrogen",
          "benchmark": "Agent Arena rank",
          "score": "#5",
          "date": "2026-11-12",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
          "source_name": "Google",
          "note": "Company-reported in the Nov 12 launch post: ranks #5 on arena.ai's live Agent Arena benchmark."
        }
      ],
      "economics": {
        "revenue": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "Google DeepMind / Gemini does not publish a standalone revenue figure. Parent Alphabet is public; a Gemini-specific 2026 revenue number was not found in sources reviewed on 2026-11-10."
        },
        "latest_funding": {
          "value": "Not applicable as a standalone private round; funded inside Alphabet / Google",
          "date": "2026-11-10",
          "source_url": "https://deepmind.google/models/gemini/",
          "source_name": "Google DeepMind"
        },
        "valuation": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "No standalone DeepMind valuation. Use Alphabet market cap from public markets if needed; not fetched on this pass."
        },
        "ipo_status": {
          "value": "Not applicable; already part of public company Alphabet",
          "date": "2026-11-10",
          "source_url": "https://deepmind.google/models/gemini/",
          "source_name": "Google DeepMind"
        }
      },
      "features": [
        {
          "value": "Natively multimodal Gemini 4 with up to 1M unified input-output tokens",
          "date": "2026-10-13",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
          "source_name": "Google"
        },
        {
          "value": "/swarm in Google Antigravity: one prompt becomes a coordinated team of agents",
          "date": "2026-11-10",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google"
        },
        {
          "value": "Fairwind Program for cybersecurity defenders, including Carbon for cyber and Flash Cyber",
          "date": "2026-11-10",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google"
        },
        {
          "value": "Scientist access program: 10,000 scientists offered high usage of Argon/Carbon in Antigravity free for 6 months",
          "date": "2026-11-10",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google"
        },
        {
          "value": "AI Mode in Search; Gemini in Google Sheets and other Workspace surfaces",
          "date": "2026-09-02",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
          "source_name": "Google"
        },
        {
          "value": "Nano Banana image generation and Lyria music used inside Antigravity demos; Nano Banana 2 announced as Google's latest image model",
          "date": "2026-11-10",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google",
          "note": "Nano Banana 2 launch post: https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/"
        }
      ],
      "products_and_devices": [
        {
          "name": "Gemini app",
          "type": "consumer_app",
          "status": "active",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "date": "2026-11-10",
          "note": "Carbon rolling out to Google AI Ultra subscribers; Argon to Ultra and Pro."
        },
        {
          "name": "Google Antigravity",
          "type": "agentic_developer_environment",
          "status": "active",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "date": "2026-11-10"
        },
        {
          "name": "Gemini API / Google AI Studio / Android Studio / Gemini for business",
          "type": "developer_and_enterprise",
          "status": "active",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
          "date": "2026-10-13"
        },
        {
          "name": "AI Mode in Google Search",
          "type": "search",
          "status": "active",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
          "date": "2026-10-13"
        },
        {
          "name": "CodeMender",
          "type": "security_product",
          "status": "active",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "date": "2026-11-10",
          "note": "Mentioned as an enterprise access path for Carbon."
        },
        {
          "name": "Pixel phones (Gemini Intelligence features)",
          "type": "device",
          "status": "active",
          "source_url": "https://blog.google/products-and-platforms/devices/pixel/november-2026-pixel-drop/",
          "date": "2026-11-01",
          "note": "November 2026 Pixel Drop adds Gemini Intelligence features on Pixel 10 devices. Exact day of the drop should be taken from the Pixel blog post."
        },
        {
          "name": "Gemini app on Apple CarPlay",
          "type": "consumer_app",
          "status": "rolling_out",
          "source_url": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-on-apple-carplay/",
          "date": "2026-11-11",
          "note": "Gemini Live hands-free conversations on CarPlay, rolling out globally to iOS users."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-27",
          "headline": "Google DeepMind starts rolling out dedicated cryptanalysis safeguards on its latest Gemini models (presently Carbon and Neon) to prevent their use for breaking widely used cryptographic schemes",
          "source_url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
          "source_name": "Google DeepMind",
          "note": "TechCrunch covered it the same day: https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/"
        },
        {
          "date": "2026-12-22",
          "headline": "Google DeepMind VP Melvin Johnson: paid Google AI Ultra subscriptions have more than doubled since Gemini Argon, Carbon, Hydrogen and Neon began rolling out, and Gemini app usage is at all-time highs",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/",
          "source_name": "Google"
        },
        {
          "date": "2026-12-20",
          "headline": "The Washington Post: Google DeepMind interpretability lead Neel Nanda resigned on Friday, warning that monitoring AI reasoning chains will stop working as models grow more powerful and urging regulators to slow AI deployment",
          "source_url": "https://www.washingtonpost.com/technology/2026/12/20/google-researcher-neel-nanda-quit-warn-world-about-danger-ai/",
          "source_name": "The Washington Post",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-18",
          "headline": "Google introduces Gemini Helium, a fast high-volume model priced at $1.50/$7.50 per million tokens with a 1M-token context window and 40%+ fewer output tokens than Gemini Hydrogen; live in the Gemini API, AI Studio, Antigravity, Gemini app and Search",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
          "source_name": "Google"
        },
        {
          "date": "2026-12-17",
          "headline": "Google.org and Google DeepMind launch a Research Activation Fund pairing Gemini models, compute, and lab grants for nine scientific research teams",
          "source_url": "https://blog.google/company-news/outreach-and-initiatives/google-org/research-activation-fund/",
          "source_name": "Google Blog",
          "note": "Supports physical lab validation of AI-generated hypotheses across cancer biology, infectious diseases, and crop disease prevention. Added 2026-12-18."
        },
        {
          "date": "2026-12-16",
          "headline": "Google unveils Gemini Titanium, a specialized cybersecurity model not planned as the mainstream Gemini model; Google also launched two new Gemini Live voice models",
          "source_url": "https://www.cnbc.com/2026/12/16/google-gemini-titanium-cybersecurity-ai-wiz.html",
          "source_name": "CNBC",
          "note": "Google-reported scores (per SiliconANGLE): ExploitBench PLUS 63.5%, CWE-Bench v2 77.1%. Added 2026-12-17."
        },
        {
          "date": "2026-12-15",
          "headline": "Google releases Gemini Decision 2 on the Gemini API's Decisions API and makes Lyria 4 music generation generally available on the paid tier at $0.10 per request",
          "source_url": "https://ai.google.dev/gemini-api/docs/changelog",
          "source_name": "Google (Gemini API release notes)",
          "note": "Same day, the previously announced Gemini 4 Argon deprecation took effect, with API requests routing to Gemini 4 Carbon, and the Lyria RealTime / Live Music API was shut down. Added 2026-12-16."
        },
        {
          "date": "2026-12-14",
          "headline": "Google introduces a redesigned, proactive Gemini agent that works in one continuous conversation",
          "source_url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/",
          "source_name": "Google",
          "note": "Added 2026-12-15. Also covered by CNBC and TechCrunch on Dec 14."
        },
        {
          "date": "2026-12-12",
          "headline": "Forbes (via TechCrunch): Google has reportedly paused its work with data-labeling startup Mercor; sources said the decision was not related to Mercor's China business",
          "source_url": "https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/",
          "source_name": "TechCrunch",
          "qualifier": "reported",
          "note": "Google declined to comment on the Forbes report."
        },
        {
          "date": "2026-12-11",
          "headline": "Google DeepMind introduces CANOS-PST and CANOS-Switch, physics-constrained machine-learning models that find ways to relieve power-grid congestion in milliseconds; in simulations CANOS-PST cut total line overloads by 31% and CANOS-Switch by 21%",
          "source_url": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
          "source_name": "Google DeepMind",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-10",
          "headline": "Google DeepMind introduces AlphaFold Kinome, a model built on AlphaFold 3 that predicts how kinases switch proteins on and off; with EMBL-EBI it releases more than 150 million kinase signaling predictions across six species in the AlphaFold Database",
          "source_url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
          "source_name": "Google DeepMind",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-10",
          "headline": "Google launches Gemini Transcribe 1 and Gemini Transcribe Live 1, higher-accuracy speech-to-text models for long-form audio and real-time voice agents",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/",
          "source_name": "Google",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-09",
          "headline": "Google expands the Gemini agent for businesses globally on web and mobile, bringing it into Google Workspace including Gmail's AI Inbox, and introduces specialized coworker agents called 'minis' in preview",
          "source_url": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/",
          "source_name": "Google",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "Google DeepMind introduces Nano Banana 3, its newest image model, with object-level editing, transparent backgrounds and more consistent characters; available in the Gemini app, Google AI Studio and tools such as Adobe and Figma",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
          "source_name": "Google",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-02",
          "headline": "Google launches Gemini 4 Live and Gemini 4 Live Translate in AI Studio and the Gemini Live API; Google says Gemini 4 Live cuts time to first audio by over 3x versus Gemini 3.8 Live and scores 79.6% on Tau Voice v2 at high thinking (65.1% for Gemini 3.8 Live), and Live Translate covers 70+ languages",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
          "source_name": "Google",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-12-01",
          "headline": "Google DeepMind introduces CellGemma, an open foundation model that predicts how human cells respond to candidate treatments; with academic partners it identified drugs that sensitized resistant tumor cells to CAR T therapy in lab tests",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/",
          "source_name": "Google",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-11-30",
          "headline": "Google adds a Search Services History setting that lets users keep history on while opting out of having future activity in Search, Maps and Shopping used to train generative AI models, rolling out globally over the coming months",
          "source_url": "https://blog.google/products-and-platforms/products/search/search-services-history-controls/",
          "source_name": "Google",
          "note": "Added 2026-11-30."
        },
        {
          "date": "2026-11-24",
          "headline": "Google DeepMind launches Humanity's First Exam, a Kaggle benchmark of 544 everyday text and image prompts measuring how reliably LLMs answer simple questions, plus a Kaggle competition through Dec 15",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/",
          "source_name": "Google",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-23",
          "headline": "Google DeepMind uses teams of Gemini 4 agents with Lean formal verification to improve quantum algorithms for fusion, chemistry and enzyme modelling, cutting circuit resource costs in its new paper",
          "source_url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",
          "source_name": "Google DeepMind",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-23",
          "headline": "Google adds native file slicing controls to the Gemini API plus Office and OpenDocument upload, letting developers select pages, sheet ranges and media segments and pay input tokens only for the selected parts (all Gemini 4 models)",
          "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-20",
          "headline": "Google launches Tasks in Gemini (formerly Gemini Spark), rolling out free in the US and 5 other countries to hand off background to-dos and research",
          "source_url": "https://patmcguinness.substack.com/p/ai-week-in-review-261121",
          "source_name": "AI Week in Review",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-19",
          "headline": "Google brings computer use to the Gemini app on Mac (isolated background window, per-app permissions, approval before key actions; US English, AI Plus/Pro/Ultra)",
          "source_url": "https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-19",
          "headline": "Genie 4 becomes available to developers through the Gemini API (Interactions API) and Google AI Studio: continuous 720p worlds at 24fps with native audio",
          "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-19",
          "headline": "Google launches Tool Retrieval in preview in the Gemini Interactions API, loading tool schemas on demand (no separate charge)",
          "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-18",
          "headline": "Google introduces Gemini 4 Neon: 1M context, $3/$15 per million tokens, rolling out in the Gemini API, Antigravity and the Gemini app",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
          "source_name": "Google",
          "note": "Added 2026-11-18."
        },
        {
          "date": "2026-11-17",
          "headline": "Google renames Spark to Tasks in the Gemini app and makes it free in the US, Japan, Korea, Canada, Australia and India, powered by Gemini 4 Hydrogen; US-only calls to businesses and Google Pay purchases",
          "source_url": "https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-12",
          "headline": "Google introduces Gemini 4 Hydrogen, a faster and cheaper Gemini 4 model for everyday coding and agentic workflows ($1.50 / $7.50 per 1M tokens)",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-11",
          "headline": "Google DeepMind announces AlphaGenome 2 (non-commercial research via AlphaGenome API)",
          "source_url": "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/",
          "source_name": "Google DeepMind"
        },
        {
          "date": "2026-11-11",
          "headline": "Google launches the Gemini Decisions API, powered by Gemini Decision 1 ($0.10 per 1M input tokens, no output charge)",
          "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-10",
          "headline": "Gemini 4 Carbon becomes available to developers, enterprises, scientists, and Ultra consumers",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
          "source_name": "Google"
        },
        {
          "date": "2026-11-10",
          "headline": "Google DeepMind introduces Gemini Robotics 2.5 VLA model; 96% success in a Mercedes-Benz kitting pilot with Apptronik Apollo 2",
          "source_url": "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/",
          "source_name": "Google DeepMind"
        },
        {
          "date": "2026-10-13",
          "headline": "Gemini 4 Argon becomes generally available",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
          "source_name": "Google"
        },
        {
          "date": "2026-09-02",
          "headline": "Google launches Gemini 3.8 Flash and 3.8 Flash Cyber",
          "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
          "source_name": "Google"
        }
      ]
    },
    "xai": {
      "id": "xai",
      "name": "xAI (SpaceXSI)",
      "parent": "SpaceX / SpaceXSI",
      "ownership": "subsidiary_of_spacex",
      "models": [
        {
          "name": "Grok 4.7",
          "role": "flagship_coding_and_knowledge_work",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-22",
            "date": "2026-09-22",
            "source_url": "https://x.ai/news/grok-4-7",
            "source_name": "xAI / SpaceXSI"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 2,
              "output": 6,
              "fast_variant": "2x output speed at 2x price"
            },
            "date": "2026-09-22",
            "source_url": "https://x.ai/news/grok-4-7",
            "source_name": "xAI / SpaceXSI"
          },
          "notes": "Most capable SpaceXSI model for coding and knowledge work, same price/speed as Grok 4.6. Available in Cursor, Grok Build, the Grok API, and cloud platforms."
        },
        {
          "name": "Grok 4.6",
          "role": "prior_flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-08-14",
            "date": "2026-08-14",
            "source_url": "https://x.ai/news",
            "source_name": "xAI / SpaceXSI"
          },
          "notes": "Focused on long-running agents and interactive/visual work. Later added to GitHub Copilot, Amazon Bedrock, Microsoft Foundry, and Gemini Enterprise Agent Platform."
        },
        {
          "name": "Grok 4.5",
          "role": "prior_flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-07-16",
            "date": "2026-07-16",
            "source_url": "https://x.ai/news",
            "source_name": "xAI / SpaceXSI"
          },
          "notes": "Positioned at launch as SpaceXSI's smartest model for coding, agentic tasks, and knowledge work."
        },
        {
          "name": "Grok 5",
          "role": "next_flagship",
          "status": "in_training_not_released",
          "release_date": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "xAI said Grok 5 was in training in its early-2026 Series E post. No official release date found as of 2026-11-10. Official news through Nov 2 lists 4.7 as the latest numbered language model."
          }
        },
        {
          "name": "Grok Voice 3.0 / Transcribe 2.0 / Imagine Image 2.0 / Imagine Video 1.5",
          "role": "multimodal_and_voice",
          "status": "generally_available",
          "release_date": {
            "value": "Voice 3.0: 2026-10-14; Transcribe 2.0: 2026-09-21; Imagine Image 2.0: 2026-08-11; Imagine Video 1.5 with references: 2026-08-07",
            "date": "2026-10-14",
            "source_url": "https://x.ai/news",
            "source_name": "xAI / SpaceXSI"
          }
        },
        {
          "name": "Grok Build 0.1 / Composer 2.5",
          "role": "coding_models",
          "status": "generally_available_or_beta",
          "release_date": {
            "value": "Grok Build introduced 2026-05-27; Build 0.1 on API 2026-06-01; Composer 2.5 2026-06-03",
            "date": "2026-06-03",
            "source_url": "https://x.ai/news",
            "source_name": "xAI / SpaceXSI"
          }
        }
      ],
      "benchmarks": [
        {
          "model": "Grok 4.7 xHigh",
          "benchmark": "CursorBench 4.0",
          "score": "46.3%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI",
          "note": "Same-page comparisons: Grok 4.6 High 40.4%, GPT-5.6 Sol Max 41.7%, Fable 5.1 Max 51.8%."
        },
        {
          "model": "Grok 4.7 (high effort)",
          "benchmark": "DeepSWE v1.1",
          "score": "71.0%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "model": "Grok 4.7 xHigh",
          "benchmark": "Terminal-Bench 4.0",
          "score": "37.6%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI",
          "note": "Behind Fable 5.1 Max at 57.9%; roughly level with GPT-5.6 Sol Max at 37.3%."
        },
        {
          "model": "Grok 4.7 xHigh",
          "benchmark": "AA Briefcase v1.1",
          "score": "1,657",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "model": "Grok 4.7 xHigh",
          "benchmark": "Harvey Legal Agent Benchmark",
          "score": "19.6%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "model": "Grok 4.7 xHigh",
          "benchmark": "HealthBench Professional",
          "score": "56.7%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "model": "Grok 4.7",
          "benchmark": "LatchBio biosafety benchmark",
          "score": "62.4%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "model": "Grok 4.7",
          "benchmark": "HackerBench v0.3 (risky dual-use prompts allowed through)",
          "score": "3.3%",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI",
          "note": "Lower is better for risky prompt pass-through, per xAI."
        }
      ],
      "economics": {
        "revenue": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "No official xAI or SpaceXSI standalone 2026 revenue figure was found in sources reviewed on 2026-11-10. Secondary sites circulating an AI-segment figure were not used."
        },
        "latest_funding": {
          "value": "$20 billion Series E, upsized from a $15 billion target. Investors included Valor Equity Partners, Stepstone, Fidelity, Qatar Investment Authority, MGX, Baron Capital; strategic investors NVIDIA and Cisco. Tesla later disclosed a $2 billion investment tied to a collaboration framework.",
          "date": "2026-01-06",
          "source_url": "https://x.ai/news/series-e",
          "source_name": "xAI",
          "note": "Tesla investment: https://techcrunch.com/2026/01/28/tesla-invested-2b-in-elon-musks-xai/"
        },
        "valuation": {
          "value": "People familiar told the New York Times the January 2026 round could push valuation above $230 billion",
          "date": "2026-01-06",
          "source_url": "https://www.nytimes.com/2026/01/06/technology/xai-elon-musk-funding.html",
          "source_name": "New York Times",
          "note": "After SpaceX completed its acquisition of xAI on February 2, 2026 (SpaceX SEC filing; Reuters), xAI is no longer a standalone private company.",
          "qualifier": "reported"
        },
        "ipo_status": {
          "value": "xAI was acquired by SpaceX on 2026-02-02: SpaceX's SEC filings say it completed its acquisition of X.AI Holdings Corp. on February 2, 2026, making xAI a wholly owned subsidiary, and Reuters reported the deal the same day. It is not an independent IPO candidate as of 2026-11-10.",
          "date": "2026-02-02",
          "source_url": "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/R10.htm",
          "source_name": "SpaceX SEC filing (10-Q notes)",
          "more_sources": [
            {
              "source_name": "Reuters",
              "source_url": "https://www.reuters.com/business/musks-spacex-merge-with-xai-combined-valuation-125-trillion-bloomberg-news-2026-02-02/"
            }
          ]
        },
        "users": {
          "value": "About 600 million monthly active users across the X and Grok apps, as stated in the Series E post",
          "date": "2026-01-06",
          "source_url": "https://x.ai/news/series-e",
          "source_name": "xAI",
          "note": "Early-2026 figure; may be stale. No later official MAU was found."
        }
      },
      "features": [
        {
          "value": "Grok Bot: always-on agents with their own computer, 24/7 work, team/shared bots, enterprise offering",
          "date": "2026-08-12",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "value": "Grok Build coding agent (terminal, web, and mobile), later open-sourced harness, workflows, memory, plugin marketplace",
          "date": "2026-05-27",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "value": "Real-time search via X; voice, image, and video generation",
          "date": "2026-09-22",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "value": "The X Subscription bundles Grok, Grok Bot, Cursor, and X Premium on one plan",
          "date": "2026-10-12",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI",
          "note": "Official news lists Cursor in the SpaceXSI subscription bundle. The legal structure of the Cursor relationship was not independently documented in the pages fetched."
        },
        {
          "value": "Office and Workspace add-ins: Excel, Word, PowerPoint, Outlook, Google Workspace",
          "date": "2026-07-28",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        }
      ],
      "products_and_devices": [
        {
          "name": "Grok app (web, iOS, Android) and Grok on X",
          "type": "consumer_app",
          "status": "active",
          "source_url": "https://x.ai/news",
          "date": "2026-07-16"
        },
        {
          "name": "Grok Build",
          "type": "coding_agent",
          "status": "active",
          "source_url": "https://x.ai/news",
          "date": "2026-05-27"
        },
        {
          "name": "Grok Bot / Team Bots / Grok Bot for Enterprise",
          "type": "persistent_agents",
          "status": "active",
          "source_url": "https://x.ai/news",
          "date": "2026-09-03"
        },
        {
          "name": "Grok Imagine (image and video)",
          "type": "media",
          "status": "active",
          "source_url": "https://x.ai/news",
          "date": "2026-08-11"
        },
        {
          "name": "Grok Voice",
          "type": "voice",
          "status": "active",
          "source_url": "https://x.ai/news",
          "date": "2026-10-14"
        },
        {
          "name": "Grok in Tesla vehicles",
          "type": "device_integration",
          "status": "active",
          "source_url": "https://x.ai/news/series-e",
          "date": "2026-01-06",
          "note": "Series E post said Grok Voice serves users in the Grok mobile app and in Tesla vehicles."
        },
        {
          "name": "First-party xAI hardware",
          "type": "device",
          "status": "none_found",
          "source_url": null,
          "date": null,
          "note": "No first-party xAI consumer device was found. Vehicle integration is via Tesla."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-18",
          "headline": "Elon Musk outlines near-term Grok roadmap on X: Grok 4.8 (1.7T, in RL) releasing next week, looped Grok 4.9 (1.8T) in 3-4 weeks, and a 3.6T training run with double the context length",
          "source_url": "https://x.com/elonmusk/status/2133743338071212488",
          "source_name": "Elon Musk (X)",
          "note": "Follow-up post on 3.6T context length: https://x.com/elonmusk/status/2133751013802668205. Added 2026-12-20."
        },
        {
          "date": "2026-12-18",
          "headline": "Grok Bot release adds Read aloud, skill files, and Microsoft Teams channel support, per Grok release notes",
          "source_url": "https://grok.com/product/changelog",
          "source_name": "Grok release notes",
          "note": "Added 2026-12-20."
        },
        {
          "date": "2026-12-14",
          "headline": "Grok Bot 1.11.3 lets Bots build and publish web apps from a chat, plus Outlook mail routines and OneNote support, per SpaceXSI release notes",
          "source_url": "https://grok.com/product/changelog",
          "source_name": "Grok release notes",
          "note": "Added 2026-12-15."
        },
        {
          "date": "2026-12-10",
          "headline": "SpaceXSI says it was named a Leader in the IDC MarketScape for Agentic Coding and Software Engineering, which evaluates 12 vendors",
          "source_url": "https://grok.com/news/idc-marketscape-leader-agentic-coding-software-engineering-technologies",
          "source_name": "Grok / SpaceXSI",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-10",
          "headline": "Grok Bot launches on Apple Watch, per SpaceXSI",
          "source_url": "https://www.cultofmac.com/news/grok-bot-apple-watch-app",
          "source_name": "Cult of Mac",
          "qualifier": "reported",
          "note": "Not read on an official SpaceXSI page. Added 2026-12-11."
        },
        {
          "date": "2026-12-09",
          "headline": "Grok Bot 1.10.0 adds Hidden Bots, animated custom Bot pictures and Do Not Call checks",
          "source_url": "https://grok.com/product/changelog",
          "source_name": "Grok release notes",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-02",
          "headline": "SpaceX renames the Cursor coding tool it acquired to 'Grok Build', combining it with its own coding products under one name",
          "source_url": "https://www.theverge.com/science/1048539/spacex-rebrands-cursor-to-grok-build",
          "source_name": "The Verge",
          "qualifier": "reported",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-11-23",
          "headline": "NYT reported (via secondary coverage): xAI disbanded the 60-person Grok Imagine team as it shifts toward renting compute; Anthropic reportedly pays about $3.1B a month and Google about $800M, cancelable on 90 days notice",
          "source_url": "https://allinonmusk.com/letter",
          "source_name": "All In On Musk (citing New York Times)",
          "qualifier": "reported",
          "note": "Not confirmed by the company; Musk replied that the NYT was posting \"the obvious\". Added 2026-11-24."
        },
        {
          "date": "2026-11-23",
          "headline": "Oregon and Virginia attorneys general sue SpaceX (parent of X and xAI, now \"SpaceX Super Intelligence\") over Grok-generated sexualized deepfakes and CSAM; allegations only, no court ruling",
          "source_url": "https://apnews.com/article/grok-lawsuit-elon-musk-ai-abuse-images-452cc64e7169a55868f797982d0e8238",
          "source_name": "AP News",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-19",
          "headline": "xAI discontinues grok-build-0.1; the model is no longer available on the API",
          "source_url": "https://modelwool.com/en/daily/2026-11-21",
          "source_name": "ModelWool (citing xAI announcement)",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-18",
          "headline": "Musk says Grok 4.8 has soft-launched to some Grok Bot users, with general release one to two weeks away",
          "source_url": "https://www.techcityauthority.com/2026/11/grok-4-8-soft-rollout.html",
          "source_name": "TechCityAuthority (citing Elon Musk on X)",
          "qualifier": "reported",
          "note": "Not confirmed in an official xAI post. Added 2026-11-19."
        },
        {
          "date": "2026-11-17",
          "headline": "Pentagon filing says Grok Gov helped U.S. forces strike 2,000 targets in 96 hours",
          "source_url": "https://aibriefing.dev/",
          "source_name": "AI Briefing (citing a Pentagon declaration)",
          "qualifier": "reported",
          "note": "Media report of a sworn declaration; not confirmed by xAI. Added 2026-11-17."
        },
        {
          "date": "2026-11-16",
          "headline": "Grok Bot 1.2.0 adds in-chat booking of flights, hotels and rental cars; Sabre's Mosaic Travel Connector arrives as an invite-only beta plug-in",
          "source_url": "https://geroundtable.com/grok-bot-books-flights-hotels-rental-cars/",
          "source_name": "GEroundtable (citing Grok Bot changelog and Business Travel News)",
          "qualifier": "reported",
          "note": "Not read on an official xAI post; plan availability not stated. Added 2026-11-22."
        },
        {
          "date": "2026-11-14",
          "headline": "Musk clarifies Grok text watermarking is opt-in, activating automatically only where law requires (e.g. EU AI Act)",
          "source_url": "https://siagentnews.com/articles/xai-shifts-grok-text-watermarking-to-opt-in-model-d1e6ba.html",
          "source_name": "SI Agent News",
          "qualifier": "reported",
          "note": "Added 2026-11-14. Covers seven Grok model variants on the API."
        },
        {
          "date": "2026-11-14",
          "headline": "Grok Imagine's image and video creation moves into the main Grok chat",
          "source_url": "https://ai-oriens.com/en/news/grok-imagine-in-grok/",
          "source_name": "ORIENS",
          "qualifier": "reported",
          "note": "Based on @imagine and @grok posts on X; neither gave pricing, plans or regions."
        },
        {
          "date": "2026-11-13",
          "headline": "xAI begins a limited Grok 4.8 rollout to Grok Bot users; no model card, benchmarks or API yet",
          "source_url": "https://saazora.com/blog/ai-saas-news-today-november-16-2026.html",
          "source_name": "Saazora (citing Zeniteq / OrcaRouter)",
          "qualifier": "reported",
          "note": "Added 2026-11-16 (9 PM run). Not confirmed in an official model card."
        },
        {
          "date": "2026-11-02",
          "headline": "Introducing Grok Bot 1.0: Team Bots in Slack, Microsoft Teams and video calls",
          "source_url": "https://x.ai/news/grok-bot-1-0",
          "source_name": "xAI / SpaceXSI",
          "note": "Added on 2026-11-12; missed on earlier passes. Date from the x.ai/news listing."
        },
        {
          "date": "2026-10-22",
          "headline": "Introducing the SpaceX Super Intelligence Partner Network",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-10-14",
          "headline": "Introducing Grok Voice 3.0",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-10-12",
          "headline": "Introducing The X Subscription (Grok, Grok Bot, Cursor, and X Premium)",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-09-22",
          "headline": "Introducing Grok 4.7",
          "source_url": "https://x.ai/news/grok-4-7",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-08-14",
          "headline": "Introducing Grok 4.6",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-08-12",
          "headline": "Introducing Grok Bot",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-07-16",
          "headline": "Introducing Grok 4.5",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-05-27",
          "headline": "Introducing Grok Build",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        },
        {
          "date": "2026-05-18",
          "headline": "SpaceXSI announces a compute partnership with Anthropic for access to Colossus 1",
          "source_url": "https://x.ai/news",
          "source_name": "xAI / SpaceXSI"
        }
      ]
    },
    "meta": {
      "id": "meta",
      "name": "Meta Superintelligence Labs",
      "parent": "Meta Platforms, Inc.",
      "ownership": "public",
      "models": [
        {
          "name": "Muse Glimmer 1.5",
          "role": "open_weight_local_agentic",
          "status": "open_weights_available",
          "release_date": {
            "value": "2026-12-18",
            "date": "2026-12-18",
            "source_url": "https://research.meta.ai/blog/muse-glimmer-1-5",
            "source_name": "Meta AI"
          },
          "notes": "30B-parameter dense multimodal model built for local agentic and coding tasks on a single consumer GPU. Available on dev.meta.ai and Hugging Face in full precision, two quantized variants, and DFlash-2 drafters, with open-source muse-inference on GitHub and runtime support across llama.cpp, ExecuTorch, vLLM, SGLang, and TorchTitan."
        },
        {
          "name": "Muse Wonder",
          "role": "flagship_paid",
          "status": "generally_available_or_limited",
          "release_date": {
            "value": "Referenced as launched in Meta's Q3 2026 earnings release on 2026-10-21; Zuckerberg called Muse and Muse Wonder 'our first frontier model'",
            "date": "2026-10-21",
            "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
            "source_name": "Meta"
          },
          "pricing_per_million_tokens_usd": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "No official Muse Wonder API price sheet was found in sources reviewed on 2026-11-10."
          },
          "notes": "Official earnings language is brief. Independent coverage described Muse Wonder as a paid-tier frontier model; that packaging detail was not in the earnings press release itself."
        },
        {
          "name": "Muse Spark / Spark 1.2 (and later 1.3, per earnings coverage)",
          "role": "flagship_product_model",
          "status": "generally_available_in_meta_ai",
          "release_date": {
            "value": "2026-04-08 (Muse Spark launch)",
            "date": "2026-04-08",
            "source_url": "https://ai.meta.com/blog/introducing-muse-spark-msl/",
            "source_name": "Meta AI"
          },
          "notes": "Natively multimodal reasoning model with tool use, visual chain of thought, and multi-agent Contemplating mode. Available at meta.ai and the Meta AI app at launch, with a private API preview. Spark 1.2 was later reported on Ray-Ban glasses; 1.3 was mentioned in Q3 earnings coverage. Dedicated official 1.2/1.3 posts were not fetched on this pass."
        },
        {
          "name": "Muse Glimmer",
          "role": "open_weight_on_device",
          "status": "open_weights",
          "release_date": {
            "value": "2026-08-10",
            "date": "2026-08-10",
            "source_url": "https://www.cnbc.com/2026/08/10/meta-muse-glimmer-open-weight-ai.html",
            "source_name": "CNBC",
            "note": "Official research post: https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model"
          },
          "notes": "Open-weight ~30B-parameter on-device agentic model, reported as Apache 2.0. Positioned to run on a consumer GPU or Mac."
        },
        {
          "name": "Llama 4 Scout / Llama 4 Maverick",
          "role": "prior_open_weight_flagship",
          "status": "open_weights",
          "release_date": {
            "value": "2025-04 (Llama 4 family announcement)",
            "date": "2025-04-07",
            "source_url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
            "source_name": "Meta AI"
          },
          "notes": "17B active-parameter MoE models (Scout 16 experts / 109B total, 10M context; Maverick 128 experts / 400B total). Llama 4 Behemoth was previewed as a 288B-active teacher model still training and was not released as downloadable weights in sources reviewed. No official Llama 5 release was found as of 2026-11-10."
        },
        {
          "name": "Muse Ember",
          "role": "small_efficient",
          "status": "available_on_meta_model_api",
          "release_date": {
            "value": "2026-11-09",
            "date": "2026-11-09",
            "source_url": "https://research.meta.ai/blog/muse-ember",
            "source_name": "Meta AI"
          },
          "api_id": "muse-ember-1.0",
          "pricing_per_million_tokens_usd": {
            "value": "$0.10 input; $0.004 cached input; $0.50 output",
            "date": "2026-11-09",
            "source_url": "https://research.meta.ai/blog/muse-ember",
            "source_name": "Meta AI"
          },
          "context_window": {
            "value": "1M tokens; up to 512K output",
            "date": "2026-11-09",
            "source_url": "https://research.meta.ai/blog/muse-ember",
            "source_name": "Meta AI"
          },
          "notes": "Aimed at repeated agent work (tool calls, routing, extraction). Meta's cost-efficiency comparisons with Claude Haiku 5.5 and GPT-6 Luna are vendor claims."
        }
      ],
      "benchmarks": [
        {
          "model": "Muse Spark (Contemplating mode)",
          "benchmark": "Humanity's Last Exam",
          "score": "58%",
          "date": "2026-04-08",
          "source_url": "https://ai.meta.com/blog/introducing-muse-spark-msl/",
          "source_name": "Meta AI",
          "note": "Company-reported for Contemplating mode. Later Muse Wonder/Spark 1.x official benchmark tables were not fetched."
        },
        {
          "model": "Muse Spark (Contemplating mode)",
          "benchmark": "FrontierScience Research",
          "score": "38%",
          "date": "2026-04-08",
          "source_url": "https://ai.meta.com/blog/introducing-muse-spark-msl/",
          "source_name": "Meta AI"
        },
        {
          "model": "Llama 4 Maverick (experimental chat)",
          "benchmark": "LMArena ELO",
          "score": "1417",
          "date": "2025-04-07",
          "source_url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
          "source_name": "Meta AI",
          "note": "Historical, pre-window figure."
        }
      ],
      "economics": {
        "revenue": [
          {
            "value": "Meta Q3 2026 revenue $64.601 billion, up 26% year over year. Advertising $63.061 billion. Reality Labs revenue $443 million.",
            "date": "2026-10-21",
            "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
            "source_name": "Meta",
            "note": "No standalone Muse / Meta AI revenue line was disclosed."
          },
          {
            "value": "Q3 2026 net income $9.860 billion, including a $9.89 billion charge related to an August agreement with U.S. state attorneys general. Reality Labs operating loss $4.129 billion in Q3.",
            "date": "2026-10-21",
            "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
            "source_name": "Meta"
          }
        ],
        "latest_funding": {
          "value": "Not applicable as a startup round; Meta is a public company",
          "date": "2026-10-21",
          "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
          "source_name": "Meta"
        },
        "valuation": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "Use Meta's public market capitalization on the as-of date. A point-in-time market cap was not fetched in this pass."
        },
        "ipo_status": {
          "value": "Already public (Nasdaq: META). Board approved a new non-voting Class C common stock effective January 19, 2027, plus a one-time Class C dividend.",
          "date": "2026-10-21",
          "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
          "source_name": "Meta"
        },
        "usage_metrics": [
          {
            "value": "Family daily active people 3.64 billion on average in September 2026, up 3% year over year",
            "date": "2026-10-21",
            "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
            "source_name": "Meta"
          },
          {
            "value": "More than 10 million U.S. and Canadian users set up Muse agents, with about 25% using it daily, per AP's account of the earnings call",
            "date": "2026-10-21",
            "source_url": "https://apnews.com/article/meta-earnings-facebook-instagram-muse-capex-13ecd6c459e39a3602f302bcc2412fe9",
            "source_name": "AP News",
            "note": "This user figure is from earnings-call coverage, not the official press-release tables.",
            "qualifier": "reported"
          }
        ]
      },
      "features": [
        {
          "value": "Multimodal perception, visual chain of thought, tool use, and multi-agent Contemplating mode",
          "date": "2026-04-08",
          "source_url": "https://ai.meta.com/blog/introducing-muse-spark-msl/",
          "source_name": "Meta AI"
        },
        {
          "value": "Health reasoning trained with collaboration from over 1,000 physicians",
          "date": "2026-04-08",
          "source_url": "https://ai.meta.com/blog/introducing-muse-spark-msl/",
          "source_name": "Meta AI"
        },
        {
          "value": "On-device open-weight agents via Muse Glimmer",
          "date": "2026-08-10",
          "source_url": "https://www.cnbc.com/2026/08/10/meta-muse-glimmer-open-weight-ai.html",
          "source_name": "CNBC"
        },
        {
          "value": "Meta AI in WhatsApp, Messenger, Instagram Direct, meta.ai, and the Meta AI app (Llama 4 at the April 2025 launch; later Muse-powered)",
          "date": "2025-04-07",
          "source_url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
          "source_name": "Meta AI"
        }
      ],
      "products_and_devices": [
        {
          "name": "Meta AI app and meta.ai",
          "type": "consumer_app",
          "status": "active",
          "source_url": "https://ai.meta.com/blog/introducing-muse-spark-msl/",
          "date": "2026-04-08"
        },
        {
          "name": "Muse agents / Muse app",
          "type": "agent_product",
          "status": "active",
          "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
          "date": "2026-10-21"
        },
        {
          "name": "Ray-Ban Meta / Meta Glasses with Muse Spark",
          "type": "device",
          "status": "active",
          "source_url": "https://www.androidauthority.com/meta-ray-ban-display-muse-spark-3692414/",
          "date": "2026-06-23",
          "note": "Press coverage reported Muse Spark rolling onto Ray-Ban Display / Meta Glasses. Exact first-ship date should be confirmed against a Meta hardware post if one is attached later."
        },
        {
          "name": "Reality Labs hardware more broadly (VR/AR)",
          "type": "device_line",
          "status": "active",
          "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
          "date": "2026-10-21",
          "note": "Q3 Reality Labs revenue $443 million; full-year 2026 RL losses guided to $18-19 billion."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-21",
          "headline": "Meta launches Muse Network, letting a user's Muse agent work with the Muses of trusted contacts to coordinate plans, projects and follow-ups",
          "source_url": "https://about.fb.com/news/",
          "source_name": "Meta"
        },
        {
          "date": "2026-12-18",
          "headline": "Meta releases Muse Glimmer 1.5, a 30B-parameter dense multimodal open-weight model built for local coding and agentic workflows on a single consumer GPU, alongside the open-source muse-inference package",
          "source_url": "https://research.meta.ai/blog/muse-glimmer-1-5",
          "source_name": "Meta AI"
        },
        {
          "date": "2026-12-18",
          "headline": "Meta introduces the optional Muse Interests Connector, letting Muse share conversation-derived interest summaries with Facebook and Instagram for content and ad personalization (no ad personalization before March 31, 2027)",
          "source_url": "https://muse.ai/blog/muse-interests-connector",
          "source_name": "Meta"
        },
        {
          "date": "2026-12-17",
          "headline": "Meta adds Muse Realtime Voice, a speech-to-speech model with 200+ preset voices, to its developer API",
          "source_url": "https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/",
          "source_name": "TechCrunch",
          "note": "Same underlying speech-to-speech model powering the Muse assistant. Added 2026-12-18."
        },
        {
          "date": "2026-12-17",
          "headline": "Reuters (citing The Information): Meta plans an enterprise version of its Muse AI assistant in the first half of 2027",
          "source_url": "https://www.reuters.com/business/meta-plans-enterprise-version-muse-ai-assistant-first-half-2027-information-2026-12-17/",
          "source_name": "Reuters",
          "qualifier": "reported",
          "note": "Added 2026-12-18."
        },
        {
          "date": "2026-12-16",
          "headline": "Muse arrives on Meta AI glasses in the US, using the glasses camera and microphone and able to work on tasks in the background",
          "source_url": "https://techcrunch.com/2026/12/16/muse-arrives-on-meta-ai-glasses-in-the-us/",
          "source_name": "TechCrunch",
          "note": "Added 2026-12-17."
        },
        {
          "date": "2026-12-16",
          "headline": "Meta adds image and video generation to Muse, pitched as a creative studio for small businesses and creators; videos up to 30 seconds each",
          "source_url": "https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/",
          "source_name": "TechCrunch",
          "note": "Added 2026-12-17."
        },
        {
          "date": "2026-12-15",
          "headline": "Meta brings its Muse agent to India, days after removing rival agents from WhatsApp",
          "source_url": "https://techcrunch.com/2026/12/15/meta-brings-muse-to-india-after-forcing-instinct-off-whatsapp/",
          "source_name": "TechCrunch",
          "note": "Reuters also reported the India launch on Dec 16. Added 2026-12-17."
        },
        {
          "date": "2026-12-14",
          "headline": "Reuters: Florida's attorney general subpoenas Meta over its Muse AI agent, joining a multistate privacy investigation led by Montana",
          "source_url": "https://www.investing.com/news/stock-market-news/florida-joins-states-investigating-metas-muse-ai-agent-over-privacy-concerns-5086068",
          "source_name": "Reuters (via Investing.com)",
          "qualifier": "reported",
          "note": "Added 2026-12-15."
        },
        {
          "date": "2026-12-10",
          "headline": "Meta introduces new Muse connectors for small-business apps, including HubSpot, Adobe, Zendesk and Hootsuite",
          "source_url": "https://business.meta.com/news/more-ways-to-grow-your-small-business-with-muse/",
          "source_name": "Meta for Business",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-09",
          "headline": "Meta brings its Muse personal AI agent to Messenger chats, in the stand-alone Messenger app and on Facebook, after adding it to Instagram DMs in November",
          "source_url": "https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger/",
          "source_name": "TechCrunch",
          "qualifier": "reported",
          "note": "Also reported by The Verge. Added 2026-12-11."
        },
        {
          "date": "2026-12-08",
          "headline": "Meta launches Muse Ember 1.1, an updated small model it says is smarter across agents, coding and multimodal work at about half the cost per task; priced at $0.07 input / $0.35 output per 1M tokens (30% below Ember 1.0) with cached input reads cut 50%, and free through December 15",
          "source_url": "https://research.meta.ai/blog/muse-ember-1-1",
          "source_name": "Meta",
          "note": "Developer blog dated Dec 7, 2026: https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1 . Added 2026-12-11."
        },
        {
          "date": "2026-12-07",
          "headline": "Meta launches its Muse personal AI agent in the EU for adults on iOS, Android, muse.ai and WhatsApp; free with optional paid plans for more usage, powered by Muse Spark, and Meta says Muse asks before sending email or making purchases",
          "source_url": "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/",
          "source_name": "Meta",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-11-26",
          "headline": "WIRED: the UK Financial Conduct Authority says Meta declined a proposed joint sandbox test of its Muse agent, especially around agent payments, ahead of the UK launch; the CMA had already had Meta adapt its UK terms and says it will act if concerned",
          "source_url": "https://www.wired.com/story/meta-refused-to-share-muse-for-testing-uk-financial-watchdog-complains/",
          "source_name": "WIRED",
          "qualifier": "reported",
          "note": "Meta told WIRED it has engaged constructively with regulators. Added 2026-11-30."
        },
        {
          "date": "2026-11-25",
          "headline": "Fortune reports Amazon and Meta are in talks to let Meta's Muse agent connect to Amazon's store, reversing the checkout block; search-result presentation and advertising remain open and any deal would need both CEOs' approval",
          "source_url": "https://techcrunch.com/2026/11/25/amazon-and-meta-reportedly-in-talks-to-lift-blockade-on-ai-agent-muse/",
          "source_name": "TechCrunch (citing Fortune)",
          "qualifier": "reported",
          "note": "Added 2026-11-25."
        },
        {
          "date": "2026-11-24",
          "headline": "Meta brings its Muse AI assistant into Instagram DMs in the U.S., Canada, Mexico, Japan and Singapore",
          "source_url": "https://techcrunch.com/2026/11/24/meta-brings-its-muse-ai-assistant-directly-into-instagram-dms/",
          "source_name": "TechCrunch",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-24",
          "headline": "Meta launches Muse in the UK for adults on iOS, Android, muse.ai and WhatsApp; it can send emails, book travel and shop across connected apps, asking approval before important actions such as purchases",
          "source_url": "https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/",
          "source_name": "Meta",
          "note": "Added 2026-11-24."
        },
        {
          "date": "2026-11-23",
          "headline": "The Verge: Walmart lets Meta's Muse shop its site and buy Black Friday deals through Walmart's Agent Gateway, with Agent Profiles for spending limits and purchase approval",
          "source_url": "https://www.theverge.com/ai-artificial-intelligence/1039874/walmart-agent-gateway-meta-muse-black-friday",
          "source_name": "The Verge",
          "qualifier": "reported"
        },
        {
          "date": "2026-11-21",
          "headline": "Fortune/Reuters: Meta employees describe Muse agent sending unprompted notifications that drew on private information; a Meta Superintelligence staffer attributes it to hallucination from engagement prompts",
          "source_url": "https://www.fortune.com/2026/11/21/meta-employees-muse-ai-agent-extreme-privacy-violation-encrypted-signal-messages/",
          "source_name": "Fortune (citing Reuters)",
          "qualifier": "reported",
          "note": "Based on internal posts seen by Reuters; Meta has called earlier examples isolated incidents. Added 2026-11-22."
        },
        {
          "date": "2026-11-20",
          "headline": "NebuSec researchers show a malicious webpage could pull a Muse user's private chats and memories and, chained with a kernel flaw, take over the user's cloud machine; the firm says Muse's team fixed the issues before publication",
          "source_url": "https://thehackernews.com/2026/11/a-single-malicious-webpage-let.html",
          "source_name": "The Hacker News",
          "qualifier": "reported",
          "note": "Laboratory demonstration; Meta has not publicly confirmed the fixes. Added 2026-11-22."
        },
        {
          "date": "2026-11-19",
          "headline": "Meta's Alexandr Wang announces the Muse Chrome extension: Muse in the Chrome sidebar with action approvals, an activity log and revocable connectors (200,000 users on the Chrome Web Store)",
          "source_url": "https://www.digitaltrends.com/computing/meta-is-putting-muse-in-a-chrome-sidebar-and-the-official-announcement-just-arrived/",
          "source_name": "Digital Trends",
          "qualifier": "reported",
          "note": "Media report of an X post by Meta's chief AI officer; Meta also called the Reuters-reported Muse privacy incidents 'isolated'. Added 2026-11-20."
        },
        {
          "date": "2026-11-18",
          "headline": "Reuters, via The Verge: in employee testing, Meta Muse agents mixed up messages and pulled in chats from apps they were not connected to; Meta calls them isolated incidents",
          "source_url": "https://www.theverge.com/ai-artificial-intelligence/1036541/in-employee-testing-metas-muse-agents-mixed-up-messages-and-pulled-in-unexpected-chats-from-other-apps",
          "source_name": "The Verge (citing Reuters)",
          "qualifier": "reported",
          "note": "Added 2026-11-19."
        },
        {
          "date": "2026-11-09",
          "headline": "Meta launches Muse Ember, its smallest model, on the Meta Model API at $0.10 / $0.50 per 1M tokens",
          "source_url": "https://research.meta.ai/blog/muse-ember",
          "source_name": "Meta AI",
          "note": "Added on 2026-11-12; missed on earlier passes."
        },
        {
          "date": "2026-10-21",
          "headline": "Meta Q3 2026: $64.6B revenue; announces Muse and Muse Wonder; approves Class C stock effective January 2027",
          "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
          "source_name": "Meta"
        },
        {
          "date": "2026-08-10",
          "headline": "Meta launches Muse Glimmer open-weight on-device model",
          "source_url": "https://www.cnbc.com/2026/08/10/meta-muse-glimmer-open-weight-ai.html",
          "source_name": "CNBC"
        }
      ]
    },
    "mistral": {
      "id": "mistral",
      "name": "Mistral AI",
      "parent": "Mistral AI",
      "ownership": "private",
      "models": [
        {
          "name": "Mistral 5 Flash",
          "role": "frontier_open_weight_efficient",
          "status": "preview_open_weights",
          "release_date": {
            "value": "2026-12-17 (preview)",
            "date": "2026-12-17",
            "source_url": "https://mistral.ai/news/mistral-5/",
            "source_name": "Mistral"
          },
          "params": {
            "value": "422B total parameters, 24B active",
            "date": "2026-12-17",
            "source_url": "https://mistral.ai/news/mistral-5/",
            "source_name": "Mistral"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 0.21,
              "cached_input": 0.025,
              "output": 0.6
            },
            "date": "2026-12-17",
            "source_url": "https://mistral.ai/news/mistral-5/",
            "source_name": "Mistral"
          },
          "notes": "Co-developed with NVIDIA and the Nemotron Coalition (pre-trained jointly, post-trained by Mistral). Scores 40.4 on Artificial Analysis Intelligence Index v5.0.2. Available under the Mistral Ecosystem Open-Weight 5 license (modified MIT) on Hugging Face, OpenRouter, Mistral platform, and Mistral Vibe."
        },
        {
          "name": "Mistral 5 Nano",
          "role": "small_open_weight",
          "status": "preview_open_weights",
          "release_date": {
            "value": "2026-12-17 (preview)",
            "date": "2026-12-17",
            "source_url": "https://mistral.ai/news/mistral-5/",
            "source_name": "Mistral"
          },
          "params": {
            "value": "95B total parameters, 7B active",
            "date": "2026-12-17",
            "source_url": "https://mistral.ai/news/mistral-5/",
            "source_name": "Mistral"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 0.105,
              "cached_input": 0.0125,
              "output": 0.3
            },
            "date": "2026-12-17",
            "source_url": "https://mistral.ai/news/mistral-5/",
            "source_name": "Mistral"
          },
          "notes": "Runs on a single NVIDIA Hopper GPU; co-developed with NVIDIA and the Nemotron Coalition. Strong agentic cyber defense and vulnerability patching with industry-leading refusal rates for malicious tasks. Mistral Ecosystem Open-Weight 5 license (modified MIT)."
        },
        {
          "name": "Mistral Large 4 (Le Chonk)",
          "role": "flagship_open_weight",
          "status": "open_weights",
          "release_date": {
            "value": "Public preview 2026-10-06; open weights 2026-10-29",
            "date": "2026-10-29",
            "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
            "source_name": "Mistral",
            "note": "Preview post: https://mistral.ai/news/mistral-large-4/"
          },
          "params": {
            "value": "1 trillion total parameters, 52 billion active, natively multimodal",
            "date": "2026-10-06",
            "source_url": "https://mistral.ai/news/mistral-large-4/",
            "source_name": "Mistral"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "input": 0.7,
              "cached_input": 0.07,
              "output": 2.1
            },
            "date": "2026-10-29",
            "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
            "source_name": "Mistral"
          },
          "notes": "Trained from scratch on European infrastructure (preview post: 3,800 NVIDIA Grace Blackwell GPUs in Mistral's own European datacenters). Released under the Mistral Ecosystem Open-Weight license (modified MIT, with a commercial license required for Model-as-a-Service offerings). Three reasoning modes: Low, Medium, High (default)."
        },
        {
          "name": "Mistral Multimodal Embed (Clipstral)",
          "role": "embedding_open_weight",
          "status": "open_weights",
          "release_date": {
            "value": "2026-11-30",
            "date": "2026-11-30",
            "source_url": "https://mistral.ai/news/mistral-multimodal-embed/",
            "source_name": "Mistral"
          },
          "params": {
            "value": "1.24B (vision 409M, video encoder 50M, text 783M); 1024-dim embeddings",
            "date": "2026-11-30",
            "source_url": "https://mistral.ai/news/mistral-multimodal-embed/",
            "source_name": "Mistral"
          },
          "pricing_per_million_tokens_usd": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Launch post lists open weights on Hugging Face (Apache 2.0) and on-prem/VPC deployment; no API price found on 2026-11-30."
          },
          "notes": "Image-video-text dual encoder; native-resolution images, 16-frame video clips, text of any length in many languages. Runs on a single H100/H200. Fine-tuning via Mistral Forge."
        }
      ],
      "benchmarks": [
        {
          "model": "Mistral Large 4 (preview)",
          "benchmark": "DeepSWE v1.1",
          "score": "61.7%",
          "date": "2026-10-06",
          "source_url": "https://mistral.ai/news/mistral-large-4/",
          "source_name": "Mistral"
        },
        {
          "model": "Mistral Large 4 (preview)",
          "benchmark": "Terminal-Bench 4.0",
          "score": "28.3%",
          "date": "2026-10-06",
          "source_url": "https://mistral.ai/news/mistral-large-4/",
          "source_name": "Mistral",
          "note": "Open-weight release post later said this improved by 13 points to 41% vs the preview."
        },
        {
          "model": "Mistral Large 4 (open weights)",
          "benchmark": "Terminal-Bench 4.0",
          "score": "41%",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "model": "Mistral Large 4 (open weights)",
          "benchmark": "Cognition FrontierCode 2.0",
          "score": "19.7%",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral",
          "note": "Mistral said this led the open-weight comparison on that private benchmark."
        },
        {
          "model": "Mistral Large 4 (open weights)",
          "benchmark": "Artificial Analysis Coding Agent Index",
          "score": "48%",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral",
          "note": "Described as effectively tied with GLM-5.3 while using 47% fewer tokens per task."
        },
        {
          "model": "Mistral Large 4 (open weights)",
          "benchmark": "Artificial Analysis Cyber Index",
          "score": "51%",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "model": "Mistral Large 4 (open weights)",
          "benchmark": "BrowseComp",
          "score": "84.5%",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "model": "Mistral Large 4 (open weights)",
          "benchmark": "FinWorkBench (Finch)",
          "score": "73.3%",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "model": "Mistral Large 4 (preview)",
          "benchmark": "AutomationBench",
          "score": "59.9%",
          "date": "2026-10-06",
          "source_url": "https://mistral.ai/news/mistral-large-4/",
          "source_name": "Mistral",
          "note": "Preview figure; may not be comparable to later Zapier public-leaderboard setups used by other labs."
        }
      ],
      "economics": {
        "revenue": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "No official 2026 revenue figure was found in the Series D or model posts reviewed on 2026-11-10."
        },
        "latest_funding": {
          "value": "EUR 3 billion Series D at a post-money valuation of more than EUR 21 billion (about $24 billion), led by Samsung Electronics, with Scaleup Europe Fund (EQT) and PSG Equity as co-leads. Mistral called it the largest equity round ever by a European technology company.",
          "date": "2026-09-08",
          "source_url": "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
          "source_name": "Mistral",
          "note": "USD conversion and date also reported by TechCrunch: https://techcrunch.com/2026/09/08/mistral-raises-e3b-as-sovereign-ai-becomes-big-business/"
        },
        "valuation": {
          "value": "More than EUR 21 billion post-money (about $24.39 billion per TechCrunch)",
          "date": "2026-09-08",
          "source_url": "https://techcrunch.com/2026/09/08/mistral-raises-e3b-as-sovereign-ai-becomes-big-business/",
          "source_name": "TechCrunch"
        },
        "ipo_status": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "No official IPO timetable was found in the Series D announcement reviewed on 2026-11-10. The company remains private."
        },
        "commercial_footprint": {
          "value": "Operates across 20 countries and supports 125+ global enterprises, including Airbus, ASML, and HSBC, per the Series D post",
          "date": "2026-09-08",
          "source_url": "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
          "source_name": "Mistral"
        }
      },
      "features": [
        {
          "value": "Open weights with self-hosting; Mistral Studio, API, Hugging Face, vLLM, SGLang, NVIDIA NIM, Microsoft Foundry",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "value": "Mistral Forge for customizing models on proprietary data; Vibe Code for repo work",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "value": "Emphasis on sovereign / European deployment and defensive cybersecurity without unnecessary refusals",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "value": "Native multimodal understanding, including visual grounding and document/chart work",
          "date": "2026-10-06",
          "source_url": "https://mistral.ai/news/mistral-large-4/",
          "source_name": "Mistral"
        },
        {
          "value": "Specialized prior models Voxtral and Timestral cited as recent releases; more specialized models planned on the ML4 base",
          "date": "2026-10-29",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        }
      ],
      "products_and_devices": [
        {
          "name": "Mistral Studio (managed agents, workflows, apps)",
          "type": "enterprise_platform",
          "status": "active",
          "source_url": "https://mistral.ai/news/build-with-studio/",
          "date": "2026-11-05",
          "note": "Deployable in Mistral cloud, customer VPC or on-premises."
        },
        {
          "name": "Mistral Studio / Mistral API",
          "type": "platform",
          "status": "active",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "date": "2026-10-29",
          "note": "Studio and API are confirmed. Consumer chatbot branding was not re-verified on this pass."
        },
        {
          "name": "Mistral Forge",
          "type": "customization",
          "status": "active",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "date": "2026-10-29"
        },
        {
          "name": "Vibe Code",
          "type": "coding_product",
          "status": "active",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "date": "2026-10-29"
        },
        {
          "name": "First-party devices",
          "type": "device",
          "status": "none_found",
          "source_url": null,
          "date": null,
          "note": "No Mistral hardware product was found."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-22",
          "headline": "Mistral launches Mistral Discovery, a research team bringing open, sovereign frontier AI tools to scientific discovery",
          "source_url": "https://mistral.ai/news/mistral-discovery/",
          "source_name": "Mistral"
        },
        {
          "date": "2026-12-21",
          "headline": "Mistral releases the Voxtral 3.1 audio family (four speech-to-text and text-to-speech models) in Public Preview on the Mistral API and AI Studio",
          "source_url": "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family",
          "source_name": "Mistral"
        },
        {
          "date": "2026-12-17",
          "headline": "Mistral unveils Mistral 5 Flash (422B / 24B active) and Mistral 5 Nano (95B / 7B active), two open-weight preview models ('NemoChonks') co-developed with NVIDIA and the Nemotron Coalition",
          "source_url": "https://mistral.ai/news/mistral-5/",
          "source_name": "Mistral",
          "note": "Released under the Mistral Ecosystem Open-Weight 5 license (modified MIT); available on Hugging Face, OpenRouter, Mistral API, and Mistral Vibe. Added 2026-12-18."
        },
        {
          "date": "2026-12-15",
          "headline": "Reuters: the French state guarantees half (EUR 114.5M) of a EUR 229M bank loan to Mistral for a computing facility south of Paris, its first such backing for an AI project",
          "source_url": "https://uk.finance.yahoo.com/news/ai-startup-mistral-receives-france-172202980.html",
          "source_name": "Reuters",
          "qualifier": "reported",
          "note": "Lenders include BNP Paribas, Credit Agricole CIB, Natixis CIB, HSBC, La Banque Postale and Bpifrance. Added 2026-12-16."
        },
        {
          "date": "2026-12-03",
          "headline": "Mistral introduces Mistral Crash Dynamics (Crashtral), a 1.5B-parameter physics foundation model that predicts full-vehicle frontal-impact crash behavior in seconds; available as an early preview, with open weights planned on Hugging Face in January 2027",
          "source_url": "https://mistral.ai/news/mistral-crash-dynamics",
          "source_name": "Mistral",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-11-30",
          "headline": "Mistral releases Mistral Multimodal Embed (Clipstral), a 1.24B-parameter open-weight (Apache 2.0) model that embeds images, video and multilingual text in one shared space for search, classification and dataset curation",
          "source_url": "https://mistral.ai/news/mistral-multimodal-embed/",
          "source_name": "Mistral",
          "note": "Added 2026-11-30."
        },
        {
          "date": "2026-11-20",
          "headline": "Mistral opens its Asia-Pacific headquarters in Singapore as an extended Science Hub for sovereign AI (public sector, high-tech manufacturing, robotics), targeting 200 regional staff by 2027",
          "source_url": "https://www.edb.gov.sg/en/news-and-insights/mistral-opens-singapore-office-as-an-extended-science-hub-for-sovereign-ai-in-asia-pacific",
          "source_name": "Singapore EDB (Mistral press release)",
          "note": "Added 2026-11-23."
        },
        {
          "date": "2026-11-20",
          "headline": "Mistral opens its Asia-Pacific headquarters and an extended science hub in Singapore, planning about 200 regional staff by 2027",
          "source_url": "https://www.edb.gov.sg/en/news-and-insights/mistral-opens-singapore-office-as-an-extended-science-hub-for-sovereign-ai-in-asia-pacific",
          "source_name": "Singapore EDB",
          "qualifier": "reported",
          "note": "Reported via Singapore EDB and Lianhe Zaobao; not read on Mistral's own site this run. Added 2026-11-20."
        },
        {
          "date": "2026-11-19",
          "headline": "Mistral ships Vibe Desktop, a macOS and Windows coding-agent app that runs agents locally and remotely at once (Linux listed as coming soon)",
          "source_url": "https://www.deai.org/news/daily-brief-2026-11-19",
          "source_name": "DeAI Daily Brief (citing Mistral's announcement)",
          "qualifier": "reported",
          "note": "Media summary; official Mistral post not opened on this run. Added 2026-11-19."
        },
        {
          "date": "2026-11-18",
          "headline": "Mistral CEO Arthur Mensch says an IPO is being prepared but will not happen this year, and the company is not Macron's \"personal project\"",
          "source_url": "https://www.france24.com/en/live-news/20261118-mistral-ai-not-french-president-s-personal-project-ceo",
          "source_name": "France 24",
          "qualifier": "reported",
          "note": "Added 2026-11-19."
        },
        {
          "date": "2026-11-17",
          "headline": "Mistral Large 4 reported generally available after extra RL (Terminal-Bench +13 points, ~30% fewer output tokens), alongside a roughly EUR 4B French and Swedish data-center commitment",
          "source_url": "https://aibriefing.dev/",
          "source_name": "AI Briefing",
          "qualifier": "reported",
          "note": "Media summary; the official Mistral Large 4 page found on this run still shows the Oct 6 launch. Added 2026-11-17."
        },
        {
          "date": "2026-11-05",
          "headline": "Mistral expands Studio with managed agents, apps, workflow triggers, observability and evaluations",
          "source_url": "https://mistral.ai/news/build-with-studio/",
          "source_name": "Mistral",
          "note": "Added on 2026-11-12; missed on earlier passes. Date from Mistral release notes entry 2026-11-05."
        },
        {
          "date": "2026-10-29",
          "headline": "Mistral Large 4 open weights released",
          "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
          "source_name": "Mistral"
        },
        {
          "date": "2026-10-06",
          "headline": "Mistral Large 4 (Le Chonk) public preview",
          "source_url": "https://mistral.ai/news/mistral-large-4/",
          "source_name": "Mistral"
        },
        {
          "date": "2026-09-08",
          "headline": "Mistral raises EUR 3B Series D led by Samsung at a valuation above EUR 21B",
          "source_url": "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
          "source_name": "Mistral"
        }
      ]
    },
    "deepseek": {
      "id": "deepseek",
      "name": "DeepSeek",
      "parent": "DeepSeek",
      "ownership": "private",
      "models": [
        {
          "name": "DeepSeek-V4.1-Flash (API: deepseek-flash, version V4.1-Flash-1017)",
          "role": "current_served_flagship",
          "status": "generally_available",
          "release_date": {
            "value": "2026-09-10 (V4.1-Flash announcement); 1017 in the API name implies a later 2026-10-17 snapshot, which the pricing docs list as the live version",
            "date": "2026-09-10",
            "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
            "source_name": "DeepSeek"
          },
          "params": {
            "value": "552B-parameter MoE with a Causal Encoder-Decoder: 8B active parameters for input, 16B for output; native visual understanding",
            "date": "2026-09-10",
            "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
            "source_name": "DeepSeek"
          },
          "context_window": {
            "value": "1M tokens; max output 384K",
            "date": "2026-11-10",
            "source_url": "https://api-docs.deepseek.com/quick_start/pricing/",
            "source_name": "DeepSeek API docs"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "peak_cache_hit_input": 0.006,
              "peak_cache_miss_input": 0.3,
              "peak_output": 1.2,
              "off_peak": "50% of peak rates",
              "peak_hours_utc": "01:00-04:00 and 06:00-10:00 Monday-Friday, excluding Chinese public holidays"
            },
            "date": "2026-11-10",
            "source_url": "https://api-docs.deepseek.com/quick_start/pricing/",
            "source_name": "DeepSeek API docs"
          },
          "notes": "DeepSeek said third-party tests put V4.1-Flash ahead of V4-Pro on performance, cost, speed, and total runtime, and that it was phasing out V4-Pro. Native multimodal support."
        },
        {
          "name": "DeepSeek-V4-Pro (preview weights April 2026; API version V4-Pro-0813 still listed)",
          "role": "prior_flagship",
          "status": "being_phased_out_or_legacy_route",
          "release_date": {
            "value": "2026-04-24",
            "date": "2026-04-24",
            "source_url": "https://www.deepseek.com/en/news/v4-preview/",
            "source_name": "DeepSeek"
          },
          "params": {
            "value": "1.6T total / 49B active (V4-Pro); V4-Flash was 284B total / 13B active",
            "date": "2026-04-24",
            "source_url": "https://www.deepseek.com/en/news/v4-preview/",
            "source_name": "DeepSeek"
          },
          "pricing_per_million_tokens_usd": {
            "value": {
              "peak_cache_hit_input": 0.044,
              "peak_cache_miss_input": 1.32,
              "peak_output": 3.96,
              "off_peak": "50% of peak"
            },
            "date": "2026-11-10",
            "source_url": "https://api-docs.deepseek.com/quick_start/pricing/",
            "source_name": "DeepSeek API docs"
          },
          "notes": "April preview claimed open-source SOTA in agentic coding and reasoning rivaling top closed models, trailing Gemini-3.1-Pro on world knowledge. The Sep 10 post said all deepseek-v4-pro requests would route to V4.1-Flash starting Sep 14 until V4.1-Pro launches. Docs fetched on 2026-11-10 still listed a deepseek-v4-pro row as V4-Pro-0813, so V4.1-Pro does not appear to have replaced it in the public price table yet."
        },
        {
          "name": "DeepSeek-V4.1-Pro",
          "role": "announced_successor",
          "status": "announced_not_confirmed_shipped",
          "release_date": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Mentioned as forthcoming in the Sep 10, 2026 Flash post. Not confirmed as a live distinct model in the API pricing page fetched on 2026-11-10."
          }
        }
      ],
      "benchmarks": [
        {
          "model": "DeepSeek-V4-Pro (April preview)",
          "benchmark": "Company summary: coding, math, STEM, agentic tasks",
          "score": "DeepSeek said V4-Pro led open models and rivaled top closed models, trailing Gemini-3.1-Pro on world knowledge and slightly behind GPT-5.4 / Gemini-3.1-Pro on reasoning",
          "date": "2026-04-24",
          "source_url": "https://www.deepseek.com/en/news/v4-preview/",
          "source_name": "DeepSeek",
          "note": "Numeric tables were in the post/figures and the arXiv report (https://arxiv.org/html/2606.19348) but were not fully extracted here."
        },
        {
          "model": "DeepSeek-V4.1-Flash",
          "benchmark": "Company summary vs V4-Pro",
          "score": "DeepSeek said multiple parties found Flash ahead of V4-Pro on performance, cost, speed, and total runtime",
          "date": "2026-09-10",
          "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
          "source_name": "DeepSeek",
          "note": "Numeric independent scores were not listed in the fetched announcement text."
        }
      ],
      "economics": {
        "revenue": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "No official DeepSeek revenue figure was found in company posts reviewed on 2026-11-10. Secondary blogs citing an annualized number were not used."
        },
        "latest_funding": {
          "value": "About $15 billion second private funding round reported in October 2026, with Tencent and CATL among backers, and a pre-money valuation around $74-75 billion in those reports",
          "date": "2026-10-22",
          "source_url": "https://techcrunch.com/2026/10/22/deepseek-reportedly-raises-15b-days-after-us-restrictions/",
          "source_name": "TechCrunch",
          "note": "Also covered by WSJ. No official DeepSeek funding post was found on this pass.",
          "qualifier": "reported"
        },
        "valuation": {
          "value": "About $74-75 billion pre-money in October 2026 reporting of the second round",
          "date": "2026-10-22",
          "source_url": "https://techcrunch.com/2026/10/22/deepseek-reportedly-raises-15b-days-after-us-restrictions/",
          "source_name": "TechCrunch",
          "qualifier": "reported"
        },
        "ipo_status": [
          {
            "value": "Reuters sources say DeepSeek is seeking a valuation of around $250 billion in an IPO and aims to file documents for a planned Shanghai listing by early February 2027. Not yet listed.",
            "date": "2026-12-10",
            "source_url": "https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482",
            "source_name": "Reuters (via Investing.com)",
            "qualifier": "reported"
          },
          {
            "value": "Reuters reported in September 2026 that DeepSeek had tapped CITIC Securities for a domestic (Shanghai) IPO; October coverage described a planned Shanghai listing, with some reports citing an early-2027 target. Not yet listed as of 2026-11-10.",
            "date": "2026-09-09",
            "source_url": "https://www.reuters.com/world/chinas-deepseek-taps-citic-securities-domestic-ipo-sources-say-2026-09-09/",
            "source_name": "Reuters",
            "qualifier": "reported"
          }
        ]
      },
      "features": [
        {
          "value": "1M-token context as the default across official DeepSeek services since the V4 preview",
          "date": "2026-04-24",
          "source_url": "https://www.deepseek.com/en/news/v4-preview/",
          "source_name": "DeepSeek"
        },
        {
          "value": "Thinking and non-thinking modes; OpenAI- and Anthropic-compatible APIs; tool calls, JSON, vision on Flash",
          "date": "2026-11-10",
          "source_url": "https://api-docs.deepseek.com/quick_start/pricing/",
          "source_name": "DeepSeek API docs"
        },
        {
          "value": "Peak/off-peak API pricing to balance demand",
          "date": "2026-09-10",
          "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
          "source_name": "DeepSeek"
        },
        {
          "value": "Integration mentions with Claude Code, OpenClaw, OpenCode, and WorkBuddy/CodeBuddy",
          "date": "2026-09-10",
          "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
          "source_name": "DeepSeek"
        }
      ],
      "products_and_devices": [
        {
          "name": "DeepSeek app / chat (official consumer surface)",
          "type": "consumer_app",
          "status": "active",
          "source_url": "https://www.deepseek.com/en/news/v4-preview/",
          "date": "2026-04-24"
        },
        {
          "name": "DeepSeek API",
          "type": "developer_platform",
          "status": "active",
          "source_url": "https://api-docs.deepseek.com/quick_start/pricing/",
          "date": "2026-11-10"
        },
        {
          "name": "Open weights (V4 preview on Hugging Face)",
          "type": "open_weights",
          "status": "released_for_v4_preview",
          "source_url": "https://www.deepseek.com/en/news/v4-preview/",
          "date": "2026-04-24",
          "note": "V4.1-Flash post said DeepSeek would work with the open-source community on inference support; a full open-weight drop for V4.1-Flash was not confirmed in that post."
        },
        {
          "name": "First-party devices",
          "type": "device",
          "status": "none_found",
          "source_url": null,
          "date": null,
          "note": "No DeepSeek hardware product was found."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-22",
          "headline": "TechNode: DeepSeek reportedly plans to charge consumers for the first time",
          "source_url": "https://technode.com/2026/12/22/deepseek-reportedly-plans-to-charge-consumers-for-the-first-time/",
          "source_name": "TechNode",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-21",
          "headline": "TechNode: DeepSeek's new 3FS technical paper says it processes more than 100 trillion tokens a day and stores roughly one exbibyte of data",
          "source_url": "https://technode.com/2026/12/21/deepseek-reveals-it-processes-over-100-trillion-tokens-daily-in-new-research-paper/",
          "source_name": "TechNode",
          "qualifier": "reported",
          "note": "Over 10% of inference requests exceed 150,000 tokens of context, per the report."
        },
        {
          "date": "2026-12-19",
          "headline": "DeepSeek open-sources the 3FS vnext distributed file system branch and system paper under the MIT license, adding erasure coding support and a dedicated chunk-API KVCache client",
          "source_url": "https://github.com/deepseek-ai/3FS/tree/vnext",
          "source_name": "DeepSeek (GitHub)",
          "note": "Initial vnext commit Dec 18, 2026; updated Dec 19. Added 2026-12-20."
        },
        {
          "date": "2026-12-18",
          "headline": "TechNode: DeepSeek rolls out voice chat with four voice options, a web-search toggle, and lock-screen integration via Apple Dynamic Island and Live Activities (plus Honor and Xiaomi)",
          "source_url": "https://technode.com/2026/12/18/deepseek-rolls-out-voice-chat-with-four-voices-and-web-search/",
          "source_name": "TechNode",
          "qualifier": "reported"
        },
        {
          "date": "2026-12-14",
          "headline": "DeepSeek releases DeepSeek-V4.1-Flash-1214, live across web, app and API with stronger agentic and computer-use capabilities and faster task completion; API calls unchanged",
          "source_url": "https://api-docs.deepseek.com/news/news261214/",
          "source_name": "DeepSeek",
          "note": "Added 2026-12-15."
        },
        {
          "date": "2026-12-10",
          "headline": "Reuters sources: DeepSeek is seeking a valuation of around $250 billion in an IPO and aims to file documents for the planned Shanghai listing by early February",
          "source_url": "https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482",
          "source_name": "Reuters (via Investing.com)",
          "qualifier": "reported",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-03",
          "headline": "Reuters: DeepSeek publishes a safety policy under which open-weight release of models at or above frontier capability in four risk areas (cyber-offense, chem/bio, harmful manipulation, loss of control) may not proceed without a documented margin of safety",
          "source_url": "https://www.investing.com/news/economy-news/chinas-deepseek-sets-limits-on-opensource-models-as-global-ai-safety-fears-mount-5064966",
          "source_name": "Reuters (via Investing.com)",
          "note": "Added 2026-12-07."
        },
        {
          "date": "2026-12-02",
          "headline": "SCMP/Caixin: DeepSeek open-sources optimized DeepInfer inference code for Huawei Ascend chips, saying the framework has carried large-scale production traffic for DeepSeek V4.1 Flash",
          "source_url": "https://www.caixinglobal.com/2026-12-02/deepseek-opens-a-way-to-run-its-ai-models-on-huawei-chips-102510945.html",
          "source_name": "Caixin Global",
          "qualifier": "reported",
          "note": "Based on DeepSeek's statement as relayed by media. Added 2026-12-07."
        },
        {
          "date": "2026-11-20",
          "headline": "Caixin: DeepSeek completes its second external funding round of about 100 billion yuan (~$15B), with registration changes finalized Nov 17 and a new investor partnership holding ~17.3%, as it prepares a Shanghai STAR Market IPO",
          "source_url": "https://www.caixinglobal.com/2026-11-20/deepseek-closes-100-billion-yuan-funding-round-102506825.html",
          "source_name": "Caixin Global",
          "qualifier": "reported",
          "note": "Based on business-registry changes; DeepSeek has not announced terms. The 105.5B yuan / ~$92B post-money figures come from third-party reports."
        },
        {
          "date": "2026-11-16",
          "headline": "DeepSeek caps single prompts at about 40,000 characters and drops long-idle threads, citing a compute shortage",
          "source_url": "https://ml.co.ke/posts/tuesday-ai-update/",
          "source_name": "ML Kenya Blogs (citing DigiTimes)",
          "qualifier": "reported",
          "note": "Media report; not confirmed in an official DeepSeek post found on this run. Added 2026-11-17."
        },
        {
          "date": "2026-11-13",
          "headline": "DeepSeek opens its app's search, file parsing, URL reading, OCR, speech recognition and text-to-speech to developers via the API",
          "source_url": "https://api-docs.deepseek.com/news/news261113/",
          "source_name": "DeepSeek API Docs",
          "note": "Built-in tools work with V4.1-Flash (deepseek-flash); extended capabilities carry tool usage fees on top of token charges."
        },
        {
          "date": "2026-10-22",
          "headline": "TechCrunch / WSJ: DeepSeek reportedly raises about $15B ahead of a possible Shanghai listing",
          "source_url": "https://techcrunch.com/2026/10/22/deepseek-reportedly-raises-15b-days-after-us-restrictions/",
          "source_name": "TechCrunch",
          "qualifier": "reported"
        },
        {
          "date": "2026-09-10",
          "headline": "DeepSeek launches V4.1-Flash and begins phasing out V4-Pro",
          "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
          "source_name": "DeepSeek"
        },
        {
          "date": "2026-09-09",
          "headline": "Reuters: DeepSeek taps CITIC Securities for a domestic IPO",
          "source_url": "https://www.reuters.com/world/chinas-deepseek-taps-citic-securities-domestic-ipo-sources-say-2026-09-09/",
          "source_name": "Reuters",
          "qualifier": "reported"
        }
      ]
    },
    "alibaba_qwen": {
      "id": "alibaba_qwen",
      "name": "Alibaba / Qwen",
      "parent": "Alibaba Group",
      "ownership": "public_parent",
      "models": [
        {
          "name": "Qwen3.8-Max",
          "role": "flagship",
          "status": "generally_available_via_api",
          "release_date": {
            "value": "2026-08-03",
            "date": "2026-08-03",
            "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
            "source_name": "Alibaba Cloud"
          },
          "params": {
            "value": "2.4 trillion total parameters, 95 billion active, Sparse MoE with hybrid attention; up to 1M-token context; multimodal",
            "date": "2026-08-03",
            "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
            "source_name": "Alibaba Cloud"
          },
          "pricing_per_million_tokens_usd": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Third-party summaries cited Alibaba Cloud Model Studio prices (for example $2/$6 input/output in international regions). An official pricing page was not successfully fetched and verified on this pass, so API prices are marked unknown pending a direct docs pull."
          },
          "notes": "Alibaba said the model ranked fifth in Text Arena and second in Vision Arena at launch, and that weights were scheduled for release the following week. The flagship open weights (Qwen3.8-2.4T-A95B) were released on Hugging Face, with repository commits dated Aug 8–12, 2026 (Hugging Face: huggingface.co/Qwen/Qwen3.8-2.4T-A95B). Also available on QwenWork."
        },
        {
          "name": "Qwen4",
          "role": "next_flagship",
          "status": "limited_preview",
          "release_date": {
            "value": "Qwen4-Max-Preview: limited preview from 2026-11-11 to 2026-11-25 (UTC+8), Token Plan only; no general release date announced",
            "date": "2026-11-11",
            "source_url": "https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview",
            "source_name": "Alibaba Cloud"
          },
          "api_id": "qwen4-max-preview",
          "context_window": {
            "value": "1M tokens; max output 393,216 tokens",
            "date": "2026-11-11",
            "source_url": "https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview",
            "source_name": "Alibaba Cloud"
          },
          "pricing_per_million_tokens_usd": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Preview is Token Plan only; no pay-as-you-go price published as of 2026-11-12."
          },
          "notes": "Qwen4-Max-Preview ran Nov 11 to Nov 25; Qwen4-Max was released on 2026-11-16."
        },
        {
          "name": "Qwen4-Max",
          "role": "flagship",
          "status": "generally_available_via_api",
          "release_date": {
            "value": "2026-11-16",
            "date": "2026-11-16",
            "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max",
            "source_name": "Alibaba Cloud"
          },
          "params": {
            "value": "2.4 trillion total parameters, 71 billion active per token, sparse MoE; native vision; 1M-token context",
            "date": "2026-11-16",
            "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max",
            "source_name": "Alibaba Cloud"
          },
          "pricing_per_million_tokens_usd": {
            "value": "unknown",
            "date": null,
            "source_url": null,
            "source_name": null,
            "note": "Alibaba's release post lists only the implicit-cache-hit input price ($0.075 per 1M tokens). A full input/output price table was not verified on this pass."
          },
          "notes": "Available on QwenCloud (Token Plan and API), QwenWork and QwenStudio. Alibaba says it uses 35% fewer tokens than Qwen3.8-Max at high effort on its Work360 benchmark, ranks 6th on Code Arena, and that smaller open-weight Qwen4 models will follow (no date). Benchmark claims are Alibaba-reported."
        }
      ],
      "benchmarks": [
        {
          "model": "Qwen3.8-Max",
          "benchmark": "Text Arena / Vision Arena",
          "score": "5th in Text Arena, 2nd in Vision Arena (Alibaba-reported at launch)",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        },
        {
          "model": "Qwen3.8-Max",
          "benchmark": "Frontend Code Arena",
          "score": "4th (Alibaba-reported at launch)",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        },
        {
          "model": "Qwen3.8-Max",
          "benchmark": "Numeric SWE / Terminal-Bench style scores circulating in secondary blogs",
          "score": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "Secondary writeups cited scores such as Terminal-Bench 2.1 86.6 and SWE-bench Pro 67.7. Those were not verified against an official Qwen blog (qwen.ai/blog?id=qwen3.8 failed to fetch) and are not included as facts."
        }
      ],
      "economics": {
        "revenue": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "Alibaba is public, but a Qwen-specific 2026 revenue figure was not found in sources reviewed on 2026-11-10."
        },
        "latest_funding": {
          "value": "Not applicable as a standalone private lab round; Qwen is developed inside Alibaba",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        },
        "valuation": {
          "value": "unknown",
          "date": null,
          "source_url": null,
          "source_name": null,
          "note": "No standalone Qwen valuation. Use Alibaba Group market cap from public markets if needed; not fetched on this pass."
        },
        "ipo_status": {
          "value": "Not applicable; already part of public company Alibaba Group",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        }
      },
      "features": [
        {
          "value": "Long-horizon autonomous coding; Alibaba described a 16-day self-evolving agent project that produced the open-sourced oh-my-cli framework",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        },
        {
          "value": "Multimodal ingestion of long documents, video, and livestreams into searchable knowledge bases",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        },
        {
          "value": "Visual coding and application recreation (RecreationBench, black-box app reconstruction)",
          "date": "2026-08-03",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        }
      ],
      "products_and_devices": [
        {
          "name": "Alibaba Cloud Model Studio (API)",
          "type": "developer_platform",
          "status": "active",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "date": "2026-08-03"
        },
        {
          "name": "QwenWork workplace agent platform",
          "type": "enterprise_app",
          "status": "active",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "date": "2026-08-03"
        },
        {
          "name": "Qwen Code / Qwen Studio / Qwen Intelligence (other product names in secondary timelines)",
          "type": "products",
          "status": "unverified_here",
          "source_url": null,
          "date": null,
          "note": "Secondary timelines mention additional Qwen products and smartphone-agent features. They were not verified against official posts on this pass."
        },
        {
          "name": "First-party Qwen devices",
          "type": "device",
          "status": "unknown",
          "source_url": null,
          "date": null,
          "note": "No official first-party Qwen hardware announcement was verified on this pass."
        }
      ],
      "recent_news": [
        {
          "date": "2026-12-09",
          "headline": "The Qwen team publishes Qwen-SVG, a technical report on generating vision, language and audio from a shared representation written entirely in code",
          "source_url": "https://qwen.ai/blog?id=qwen-svg",
          "source_name": "Qwen",
          "note": "Added 2026-12-11."
        },
        {
          "date": "2026-12-04",
          "headline": "TechNode: Alibaba releases open weights for Qwen4-35B-A3B (35B total / ~3B active parameters) under Apache 2.0, with text, image and video input and a native context window above 1 million tokens",
          "source_url": "https://technode.com/2026/12/04/alibaba-opens-qwen4-35b-a3b-with-multimodal-input-and-million-token-context/",
          "source_name": "TechNode",
          "qualifier": "reported",
          "note": "Details attributed by TechNode to the official model card. Added 2026-12-07."
        },
        {
          "date": "2026-11-23",
          "headline": "Alibaba adds qwen-audio-3.1-live, a realtime voice model, to Model Studio",
          "source_url": "https://beevr.ai/blog/ai-model-releases-november-2026",
          "source_name": "Beevr (citing Alibaba Model Studio)",
          "qualifier": "reported",
          "note": "Not read on an official Alibaba page. Added 2026-11-24."
        },
        {
          "date": "2026-11-19",
          "headline": "Alibaba CEO Eddie Wu says the next Qwen model is being trained on chips from its T-Head subsidiary, and Bailian (Model Studio) inference also runs on Chinese-made chips",
          "source_url": "https://technode.com/2026/11/20/alibaba-uses-its-own-chips-to-train-next-generation-qwen-model/",
          "source_name": "TechNode (citing CLS)",
          "qualifier": "reported",
          "note": "Said on the quarterly earnings call; not read on an Alibaba filing. Added 2026-11-22."
        },
        {
          "date": "2026-11-16",
          "headline": "Alibaba releases Qwen4-Max, a 2.4T-parameter multimodal flagship, on QwenCloud",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max",
          "source_name": "Alibaba Cloud",
          "note": "Benchmark and efficiency claims are Alibaba-reported. Smaller open-weight Qwen4 models are promised but undated."
        },
        {
          "date": "2026-11-11",
          "headline": "Alibaba opens Qwen4-Max-Preview on Model Studio (Token Plan only, 1M context), running until Nov 25",
          "source_url": "https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview",
          "source_name": "Alibaba Cloud"
        },
        {
          "date": "2026-11-08",
          "headline": "Coverage: Alibaba previews Qwen4 in four tiers, with no public release date",
          "source_url": "https://chinafactor.news/2026/11/08/alibaba-qwen4-preview-four-tiers/",
          "source_name": "China Factor",
          "qualifier": "reported",
          "note": "Treat as preview coverage, not a shipping announcement."
        },
        {
          "date": "2026-08-03",
          "headline": "Alibaba launches Qwen3.8-Max, a 2.4T-parameter multimodal flagship",
          "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "source_name": "Alibaba Cloud"
        }
      ]
    }
  },
  "timeline": [
    {
      "date": "2026-05-18",
      "lab": "xai",
      "headline": "SpaceXSI signs an agreement to provide Anthropic access to Colossus 1",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-05-27",
      "lab": "xai",
      "headline": "xAI introduces Grok Build, a terminal coding agent",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-05-28",
      "lab": "anthropic",
      "headline": "Anthropic raises $65B Series H at a $965B valuation and launches Claude Opus 4.8",
      "source_url": "https://www.anthropic.com/news/series-h",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-07-16",
      "lab": "xai",
      "headline": "SpaceXSI launches Grok 4.5",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-07-24",
      "lab": "anthropic",
      "headline": "Anthropic launches Claude Opus 5",
      "source_url": "https://www.anthropic.com/news/claude-opus-5",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-08-03",
      "lab": "alibaba_qwen",
      "headline": "Alibaba launches Qwen3.8-Max",
      "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
      "source_name": "Alibaba Cloud"
    },
    {
      "date": "2026-08-09",
      "lab": "openai",
      "headline": "ChatGPT Atlas standalone browser is retired (Help Center date)",
      "source_url": "https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement",
      "source_name": "OpenAI Help Center",
      "note": "Confirm the exact retirement day against the help article if the page is updated."
    },
    {
      "date": "2026-08-10",
      "lab": "meta",
      "headline": "Meta releases Muse Glimmer as an open-weight on-device model",
      "source_url": "https://www.cnbc.com/2026/08/10/meta-muse-glimmer-open-weight-ai.html",
      "source_name": "CNBC"
    },
    {
      "date": "2026-08-12",
      "lab": "xai",
      "headline": "SpaceXSI introduces Grok Bot, always-on agents with their own computers",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-08-14",
      "lab": "xai",
      "headline": "SpaceXSI launches Grok 4.6",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-09-02",
      "lab": "google_deepmind",
      "headline": "Google launches Gemini 3.8 Flash and 3.8 Flash Cyber",
      "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
      "source_name": "Google"
    },
    {
      "date": "2026-09-03",
      "lab": "openai",
      "headline": "OpenAI launches GPT-6 Astra",
      "source_url": "https://openai.com/index/gpt-6-astra/",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-09-08",
      "lab": "mistral",
      "headline": "Mistral raises EUR 3B Series D led by Samsung at a valuation above EUR 21B",
      "source_url": "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
      "source_name": "Mistral"
    },
    {
      "date": "2026-09-09",
      "lab": "deepseek",
      "headline": "Reuters: DeepSeek taps CITIC Securities for a Shanghai IPO",
      "source_url": "https://www.reuters.com/world/chinas-deepseek-taps-citic-securities-domestic-ipo-sources-say-2026-09-09/",
      "source_name": "Reuters",
      "qualifier": "reported"
    },
    {
      "date": "2026-09-10",
      "lab": "deepseek",
      "headline": "DeepSeek launches V4.1-Flash and starts phasing out V4-Pro",
      "source_url": "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
      "source_name": "DeepSeek"
    },
    {
      "date": "2026-09-22",
      "lab": "anthropic",
      "headline": "Anthropic launches Claude Opus 5.5",
      "source_url": "https://www.anthropic.com/claude-opus-5-5",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-09-22",
      "lab": "openai",
      "headline": "OpenAI launches GPT-6 Sol and Luna",
      "source_url": "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-09-22",
      "lab": "xai",
      "headline": "SpaceXSI launches Grok 4.7",
      "source_url": "https://x.ai/news/grok-4-7",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-09-24",
      "lab": "openai",
      "headline": "OpenAI discontinues the Sora API (web/app already ended April 26)",
      "source_url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
      "source_name": "OpenAI Help Center"
    },
    {
      "date": "2026-09-29",
      "lab": "openai",
      "headline": "OpenAI launches GPT-6.1 Sol at one-fifth of Astra's token prices",
      "source_url": "https://openai.com/index/introducing-gpt-6-1-sol/",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-10-06",
      "lab": "mistral",
      "headline": "Mistral Large 4 (Le Chonk) enters public preview",
      "source_url": "https://mistral.ai/news/mistral-large-4/",
      "source_name": "Mistral"
    },
    {
      "date": "2026-10-12",
      "lab": "xai",
      "headline": "SpaceXSI introduces The X Subscription, bundling Grok, Grok Bot, Cursor, and X Premium",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-10-13",
      "lab": "google_deepmind",
      "headline": "Gemini 4 Argon becomes generally available",
      "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
      "source_name": "Google"
    },
    {
      "date": "2026-10-14",
      "lab": "xai",
      "headline": "SpaceXSI launches Grok Voice 3.0",
      "source_url": "https://x.ai/news",
      "source_name": "xAI / SpaceXSI"
    },
    {
      "date": "2026-10-19",
      "lab": "openai",
      "headline": "Reuters: OpenAI races to raise capital before Anthropic's IPO, with talk of a valuation over $1.4T",
      "source_url": "https://www.reuters.com/5f374b32b07b/world/openai-seeks-accelerate-fundraising-ahead-anthropic-ipo-sources-say-2026-10-19/",
      "source_name": "Reuters",
      "qualifier": "reported"
    },
    {
      "date": "2026-10-21",
      "lab": "meta",
      "headline": "Meta reports Q3 2026 results, highlights Muse and Muse Wonder, and approves Class C stock",
      "source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
      "source_name": "Meta"
    },
    {
      "date": "2026-10-22",
      "lab": "deepseek",
      "headline": "Reports: DeepSeek raises about $15B ahead of a possible Shanghai listing",
      "source_url": "https://techcrunch.com/2026/10/22/deepseek-reportedly-raises-15b-days-after-us-restrictions/",
      "source_name": "TechCrunch",
      "qualifier": "reported"
    },
    {
      "date": "2026-10-29",
      "lab": "mistral",
      "headline": "Mistral releases open weights for Large 4",
      "source_url": "https://mistral.ai/news/mistral-large-4-oss/",
      "source_name": "Mistral"
    },
    {
      "date": "2026-10-31",
      "lab": "openai",
      "headline": "Reuters citing FT: OpenAI cuts its fundraising target by $10B",
      "source_url": "https://www.reuters.com/5f374b32b07b/business/openai-cuts-funding-target-by-10-billion-ft-reports-2026-10-31/",
      "source_name": "Reuters / FT",
      "qualifier": "reported"
    },
    {
      "date": "2026-11-06",
      "lab": "openai",
      "headline": "TechCrunch / Bloomberg: OpenAI completes an $11B portion of funding at a $1.25T valuation",
      "source_url": "https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/",
      "source_name": "TechCrunch",
      "qualifier": "reported"
    },
    {
      "date": "2026-11-08",
      "lab": "alibaba_qwen",
      "headline": "Coverage: Alibaba previews Qwen4, still without a public release date",
      "source_url": "https://chinafactor.news/2026/11/08/alibaba-qwen4-preview-four-tiers/",
      "source_name": "China Factor",
      "qualifier": "reported"
    },
    {
      "date": "2026-11-09",
      "lab": "anthropic",
      "headline": "Anthropic launches Claude Fable 5.2 and Mythos 5.2",
      "source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-11-09",
      "lab": "meta",
      "headline": "Meta launches Muse Ember, its smallest model, on the Meta Model API at $0.10 / $0.50 per 1M tokens",
      "source_url": "https://research.meta.ai/blog/muse-ember",
      "source_name": "Meta AI",
      "note": "Added on 2026-11-12; missed on earlier passes."
    },
    {
      "date": "2026-11-10",
      "lab": "google_deepmind",
      "headline": "Google makes Gemini 4 Carbon generally available",
      "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
      "source_name": "Google"
    },
    {
      "date": "2026-11-10",
      "lab": "anthropic",
      "headline": "Anthropic sets an IPO range of $70-$78, implying up to $1.404T, targeting a Nasdaq listing close to November 19 under ticker ANT",
      "source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
      "source_name": "TechCrunch"
    },
    {
      "date": "2026-11-10",
      "lab": "openai",
      "headline": "OpenAI introduces Businesses in ChatGPT (beta): Business Hub for claiming a business and Business Agents for U.S. ecommerce and online services",
      "source_url": "https://openai.com/index/introducing-businesses-chatgpt",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-11-10",
      "lab": "google_deepmind",
      "headline": "Google DeepMind introduces Gemini Robotics 2.5 VLA model; 96% success in a Mercedes-Benz kitting pilot with Apptronik Apollo 2",
      "source_url": "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/",
      "source_name": "Google DeepMind"
    },
    {
      "date": "2026-11-11",
      "lab": "google_deepmind",
      "headline": "Google launches the Gemini Decisions API, powered by Gemini Decision 1 ($0.10 per 1M input tokens, no output charge)",
      "source_url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/",
      "source_name": "Google"
    },
    {
      "date": "2026-11-11",
      "lab": "alibaba_qwen",
      "headline": "Alibaba opens Qwen4-Max-Preview on Model Studio (Token Plan only, 1M context), running until Nov 25",
      "source_url": "https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview",
      "source_name": "Alibaba Cloud"
    },
    {
      "date": "2026-11-12",
      "lab": "anthropic",
      "headline": "Anthropic launches Claude for Manufacturing, a plugin with 17 skills and connectors to Autodesk Fusion, Infor, Microsoft 365 and Oracle NetSuite",
      "source_url": "https://claude.com/resources/articles/claude-for-manufacturing",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-11-12",
      "lab": "anthropic",
      "headline": "Reuters/Bloomberg: Anthropic IPO about six times oversubscribed; existing backers to be prioritized",
      "source_url": "https://www.investing.com/news/stock-market-news/anthropics-ipo-is-about-six-times-oversubscribed-bloomberg-news-reports-5023345",
      "source_name": "Reuters (citing Bloomberg News)",
      "qualifier": "reported"
    },
    {
      "date": "2026-11-12",
      "lab": "google_deepmind",
      "headline": "Google introduces Gemini 4 Hydrogen for everyday coding and agentic workflows",
      "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
      "source_name": "Google"
    },
    {
      "date": "2026-11-13",
      "headline": "DeepSeek opens its app's search, file parsing, URL reading, OCR, speech recognition and text-to-speech to developers via the API",
      "source_url": "https://api-docs.deepseek.com/news/news261113/",
      "source_name": "DeepSeek API Docs",
      "note": "Built-in tools work with V4.1-Flash (deepseek-flash); extended capabilities carry tool usage fees on top of token charges.",
      "lab": "deepseek"
    },
    {
      "date": "2026-11-14",
      "headline": "Grok Imagine's image and video creation moves into the main Grok chat",
      "source_url": "https://ai-oriens.com/en/news/grok-imagine-in-grok/",
      "source_name": "ORIENS",
      "qualifier": "reported",
      "note": "Based on @imagine and @grok posts on X; neither gave pricing, plans or regions.",
      "lab": "xai"
    },
    {
      "date": "2026-11-16",
      "lab": "alibaba_qwen",
      "headline": "Alibaba releases Qwen4-Max, a 2.4T-parameter multimodal flagship, on QwenCloud",
      "source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max",
      "source_name": "Alibaba Cloud"
    },
    {
      "date": "2026-11-16",
      "lab": "openai",
      "headline": "OpenAI launches computer-use agents for healthcare teams in ChatGPT for Healthcare, ChatGPT for Clinicians and the API",
      "source_url": "https://openai.com/index/advancing-computer-use-for-healthcare-teams/",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-11-30",
      "lab": "anthropic",
      "headline": "Anthropic delays pretraining of its next model to January and Amodei proposes five principles for AI legislation",
      "source_url": "https://darioamodei.com/post/we-must-pace-the-frontier-part-2",
      "source_name": "Dario Amodei (Anthropic CEO)"
    },
    {
      "date": "2026-11-30",
      "lab": "mistral",
      "headline": "Mistral releases Clipstral (Mistral Multimodal Embed), a 1.24B open-weight multimodal embedding model",
      "source_url": "https://mistral.ai/news/mistral-multimodal-embed/",
      "source_name": "Mistral"
    },
    {
      "date": "2026-12-14",
      "lab": "deepseek",
      "headline": "DeepSeek releases DeepSeek-V4.1-Flash-1214, live across web, app and API with stronger agentic and computer-use capabilities and faster task completion; API calls unchanged",
      "source_url": "https://api-docs.deepseek.com/news/news261214/",
      "source_name": "DeepSeek"
    },
    {
      "date": "2026-12-14",
      "lab": "google_deepmind",
      "headline": "Google introduces a redesigned, proactive Gemini agent that works in one continuous conversation",
      "source_url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/",
      "source_name": "Google"
    },
    {
      "date": "2026-12-15",
      "lab": "google_deepmind",
      "headline": "Google releases Gemini Decision 2 on the Gemini API's Decisions API and makes Lyria 4 music generation generally available on the paid tier at $0.10 per request",
      "source_url": "https://ai.google.dev/gemini-api/docs/changelog",
      "source_name": "Google (Gemini API release notes)",
      "note": "Same day, the previously announced Gemini 4 Argon deprecation took effect, with API requests routing to Gemini 4 Carbon, and the Lyria RealTime / Live Music API was shut down."
    },
    {
      "date": "2026-12-15",
      "lab": "openai",
      "headline": "OpenAI rolls out email for dots on ChatGPT Plus: a dot gets its own address, takes tasks by email and, on Plus, Pro and Business, can email other people on the user's behalf",
      "source_url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
      "source_name": "OpenAI Help Center",
      "note": "Email is off by default for workspaces during the preview; Enterprise dots receive email only from the user."
    },
    {
      "date": "2026-12-15",
      "lab": "anthropic",
      "headline": "Anthropic reports disrupting the use of Claude in a deceptive operation recruiting foreign nationals for Russia's war against Ukraine",
      "source_url": "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-12-15",
      "lab": "anthropic",
      "headline": "Anthropic publishes seven policy principles for laws that would embed independent evaluators inside frontier AI companies",
      "source_url": "https://www.anthropic.com/news/policy-principles-embedded-evaluators",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-12-15",
      "lab": "mistral",
      "headline": "Reuters: the French state guarantees half (EUR 114.5M) of a EUR 229M bank loan to Mistral for a computing facility south of Paris, its first such backing for an AI project",
      "source_url": "https://uk.finance.yahoo.com/news/ai-startup-mistral-receives-france-172202980.html",
      "source_name": "Reuters",
      "qualifier": "reported",
      "note": "Lenders include BNP Paribas, Credit Agricole CIB, Natixis CIB, HSBC, La Banque Postale and Bpifrance."
    },
    {
      "date": "2026-12-15",
      "lab": "openai",
      "headline": "OpenAI publishes 'AI use is accelerating. So is the gap between companies.', enterprise usage data showing leading firms pulling further ahead of typical firms",
      "source_url": "https://openai.com/index/enterprise-ai-in-2027/",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-12-15",
      "lab": "meta",
      "headline": "Meta brings its Muse agent to India, days after removing rival agents from WhatsApp",
      "source_url": "https://techcrunch.com/2026/12/15/meta-brings-muse-to-india-after-forcing-instinct-off-whatsapp/",
      "source_name": "TechCrunch"
    },
    {
      "date": "2026-12-16",
      "lab": "openai",
      "headline": "Bloomberg: OpenAI says more websites now grant access to ChatGPT agents, with fewer sites blocking them, as it pushes agents toward mainstream use",
      "source_url": "https://www.bloomberg.com/news/articles/2026-12-16/openai-says-more-websites-grant-access-to-chatgpt-ai-agents",
      "source_name": "Bloomberg",
      "qualifier": "reported"
    },
    {
      "date": "2026-12-16",
      "lab": "anthropic",
      "headline": "Anthropic works with Arm and HHMI Janelia to expand the range of physical devices AI agents can operate through the Model Hardware Standard",
      "source_url": "https://www.anthropic.com/news/model-hardware-standard-arm",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-12-16",
      "lab": "google_deepmind",
      "headline": "Google unveils Gemini Titanium, a specialized cybersecurity model not planned as the mainstream Gemini model; Google also launched two new Gemini Live voice models",
      "source_url": "https://www.cnbc.com/2026/12/16/google-gemini-titanium-cybersecurity-ai-wiz.html",
      "source_name": "CNBC"
    },
    {
      "date": "2026-12-16",
      "lab": "meta",
      "headline": "Muse arrives on Meta AI glasses in the US, using the glasses camera and microphone and able to work on tasks in the background",
      "source_url": "https://techcrunch.com/2026/12/16/muse-arrives-on-meta-ai-glasses-in-the-us/",
      "source_name": "TechCrunch"
    },
    {
      "date": "2026-12-16",
      "lab": "meta",
      "headline": "Meta adds image and video generation to Muse, pitched as a creative studio for small businesses and creators; videos up to 30 seconds each",
      "source_url": "https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/",
      "source_name": "TechCrunch"
    },
    {
      "date": "2026-12-18",
      "lab": "openai",
      "headline": "OpenAI introduces GPT-Live-1.2 with native full-duplex video and screen sharing in ChatGPT and the OpenAI API",
      "source_url": "https://openai.com/index/introducing-gpt-live-1-2/",
      "source_name": "OpenAI"
    },
    {
      "date": "2026-12-18",
      "lab": "anthropic",
      "headline": "Anthropic expands safeguards on AI research: next Opus model will visibly block LLM pretraining research and cap AI R&D gains near Opus 5.5",
      "source_url": "https://www.anthropic.com/news/expanding-safeguards-ai-research",
      "source_name": "Anthropic"
    },
    {
      "date": "2026-12-18",
      "lab": "google_deepmind",
      "headline": "Google introduces Gemini Helium, a fast high-volume model ($1.50/$7.50 per 1M tokens, 1M context) using 40%+ fewer output tokens than Hydrogen",
      "source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
      "source_name": "Google"
    },
    {
      "date": "2026-12-18",
      "lab": "meta",
      "headline": "Meta releases Muse Glimmer 1.5, a 30B-parameter dense multimodal open-weight model for local coding and agentic workflows on one consumer GPU",
      "source_url": "https://research.meta.ai/blog/muse-glimmer-1-5",
      "source_name": "Meta AI"
    },
    {
      "date": "2026-12-18",
      "lab": "deepseek",
      "headline": "TechNode: DeepSeek rolls out voice chat with four voices, web-search toggle, and Dynamic Island / Live Activities support",
      "source_url": "https://technode.com/2026/12/18/deepseek-rolls-out-voice-chat-with-four-voices-and-web-search/",
      "source_name": "TechNode",
      "qualifier": "reported"
    }
  ],
  "forecast": {
    "horizon": "2026-12-11 to 2027-03-11",
    "label": "estimate",
    "items_by_lab": {
      "openai": [
        {
          "lab": "openai",
          "title": "OpenAI stays private through the 3-month window",
          "estimate": "An OpenAI IPO before Mar 11, 2027 is unlikely: OpenAI has only submitted a confidential draft S-1 (announced in June), and president Greg Brockman said in early December that 2027 is the most likely year to go public.",
          "reasoning": "Anthropic has already listed (Nasdaq: ANT, Nov 19). OpenAI has not set a public filing date; a public S-1 on EDGAR would be the first visible sign. Reported Nov 6: an $11B private slice at a $1.25T valuation.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://openai.com/index/openai-submits-confidential-s-1/",
            "https://thenextweb.com/news/openai-ipo-2027-greg-brockman-fortune-meta-muse"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "openai",
          "title": "A GPT-6.x point release is likelier than GPT-7 before mid-March",
          "estimate": "OpenAI is more likely to ship another GPT-6.x point release or cheaper variant than a full GPT-7 before Mar 11, 2027. No GPT-7 date has been announced.",
          "reasoning": "Cadence so far: GPT-6 Astra Sep 3, Sol/Luna Sep 22, 6.1 Sol Sep 29, 6.1 Terra Oct 26, 6.2 Astra/Sol Nov 17, and GPT-6.3 Astra on Dec 11, which fits the point-release pattern. As of Dec 12 OpenAI has not named or priced a GPT-7.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://openai.com/index/introducing-gpt-6-3-astra/",
            "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-12",
          "previous_titles": [
            "Another GPT-6.x efficiency model, not a full GPT-7, is the more likely near-term ship"
          ]
        },
        {
          "lab": "openai",
          "title": "ChatGPT Ads keep expanding as a revenue line, while Sora stays shut",
          "estimate": "Ads are likely to remain a growing consumer-monetization path. A Sora revival in this window is unlikely after the April web/app shutdown and September API shutdown.",
          "reasoning": "OpenAI officially documented the Sora wind-down and, earlier in the year, highlighted an ads pilot that reached $100M ARR quickly. Product resources have been described as consolidating into ChatGPT / Codex. Re-checked Dec 11: no newer item in the dataset points to a Sora revival.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
            "https://openai.com/index/accelerating-the-next-phase-ai/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "openai",
          "title": "No first-party OpenAI device goes on sale in this window",
          "estimate": "A consumer OpenAI device is unlikely to be on sale by Mar 11, 2027.",
          "reasoning": "OpenAI has not announced a name, price or date. Bloomberg's Mark Gurman reported on Dec 6 that the first device is expected in 2027 and built around ChatGPT Dots (reported, not confirmed by OpenAI). The earlier Reuters/The Information report described an in-development smart speaker.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://gizmodo.com/openais-mysterious-physical-product-is-reportedly-dots-based-2000849531",
            "https://www.reuters.com/business/openai-developing-ai-devices-including-smart-speaker-information-reports-2026-02-20/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11",
          "previous_titles": [
            "No first-party speaker ships in this 3-month window"
          ]
        }
      ],
      "anthropic": [
        {
          "lab": "anthropic",
          "title": "Post-IPO cadence stays on 5.x / Fable-Mythos increments",
          "estimate": "A Claude 6 family before Mar 11, 2027 is possible but not evidenced. More likely are 5.x increments, such as a Fable 5.3-class update.",
          "reasoning": "Sonnet 5.5 (Sep 28) and Haiku 5.5 (Oct 7) are already generally available alongside Opus 5.5 (Sep 22), and Fable / Mythos 5.2 shipped Nov 9. As of Dec 11 Anthropic lists no Claude 6 model.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.anthropic.com/claude-sonnet-5-5",
            "https://www.anthropic.com/claude-haiku-5-5",
            "https://www.anthropic.com/claude-fable-and-mythos-5-2"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "anthropic",
          "title": "Verification programs and Claude Security become a bigger paid enterprise surface",
          "estimate": "Expect broader Cyber and Life Sciences Verification access, because Fable 5.2 / Opus 5.5 shipped with heavier dual-use fallbacks and Anthropic is already selling Claude Security to Enterprise customers.",
          "reasoning": "The Nov 9 post explicitly expands those programs and positions Mythos as the verified-access twin of Fable. Since then Mythos 5.2 reached Amazon Bedrock in AWS GovCloud for verified defenders (Nov 30) and Anthropic expanded cyber safeguards on Opus 5.5, Fable 5.2 and Mythos (Dec 8).",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.anthropic.com/claude-fable-and-mythos-5-2"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "anthropic",
          "title": "Reported run-rate may keep rising, but losses and commitments stay huge",
          "estimate": "Revenue run-rate could still grow from the $81B October figure, but the $104B nine-month loss and about $901B of commitments mean the first public quarterly report will be scrutinized for path-to-profit, not just growth.",
          "reasoning": "These figures come from the IPO filing (as of Nov 10). Anthropic is now listed as ANT, and its shares fell below the $83 IPO price on Nov 24 (about $76 intraday), so investor focus is already visible. This is an expectation about investor focus, not a financial forecast; no report date has been announced.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://techcrunch.com/2026/11/24/anthropic-shares-fall-below-ipo-price-a-worrying-sign-for-ai-startups/",
            "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ],
      "google_deepmind": [
        {
          "lab": "google_deepmind",
          "title": "More Gemini 4 variants are possible after Argon, Carbon, Hydrogen and Neon",
          "estimate": "Hydrogen (Nov 12) and Neon (Nov 18) have shipped alongside Argon and Carbon. Google may release more Gemini 4 variants before Mar 11, 2027, but none is announced.",
          "reasoning": "Argon's Oct 13 announcement said Google was looking forward to bringing the rest of the Gemini 4 family. Carbon arrived Nov 10, Hydrogen Nov 12 and Neon Nov 18, so part of the family-expansion claim has already happened.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11",
          "previous_titles": [
            "More of the Gemini 4 family ships after Argon and Carbon"
          ]
        },
        {
          "lab": "google_deepmind",
          "title": "Antigravity /swarm becomes a main enterprise hook",
          "estimate": "Google will likely keep pushing multi-agent software engineering and science workflows in Antigravity as the product wrapper around Carbon/Argon.",
          "reasoning": "The Carbon launch led with /swarm demos and a scientist access program already onboarding thousands of the 10,000 promised seats. Re-checked Dec 11: Google's Dec 9 Gemini agent for businesses and \"minis\" coworker agents point the same way.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "google_deepmind",
          "title": "Pixel remains the main first-party device surface, not a new AI gadget category",
          "estimate": "Near-term device distribution is likely to stay on Pixel, Search, and the Gemini app, rather than a new standalone hardware category in this window.",
          "reasoning": "The only dated 2026 device update found was the November Pixel Drop adding Gemini Intelligence on Pixel 10. Re-checked Dec 11: no new Google AI gadget announcement in the dataset.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://blog.google/products-and-platforms/devices/pixel/november-2026-pixel-drop/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ],
      "xai": [
        {
          "lab": "xai",
          "title": "Grok 5 may still miss this 3-month window",
          "estimate": "There is a realistic chance Grok 5 does not ship by Mar 11, 2027, despite being described as in training since the January Series E post.",
          "reasoning": "Reported: Elon Musk's stated order is Grok 4.8, then 4.9, then Grok 5, and on Nov 17 he said Grok 4.8 needed \"a week or two\" more polish before general release. As of Dec 7 Grok 4.8 was still not on xAI's models page, which still lists Grok 4.7 as the flagship.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://news.sulat.com/2026/12/07/grok-4-8/",
            "https://www.consens.io/topics/grok-5-release-date",
            "https://x.ai/news/series-e"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "xai",
          "title": "Grok Bot and the bundled X Subscription are the near-term product push",
          "estimate": "Expect more enterprise and team-bot features, and tighter packaging with Cursor and X, rather than a new consumer gadget.",
          "reasoning": "September-December official posts and reports are dominated by Grok Bot for Enterprise, Team Bots, Voice 3.0, Grok Build (formerly Cursor), Grok Bot 1.10 (Dec 9) and the Apple Watch app (Dec 10).",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://x.ai/news"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "xai",
          "title": "Grok stays mid-pack on the hardest coding benches unless a new base model ships",
          "estimate": "Without Grok 5, 4.7-class models are likely to remain competitive on price and some professional work, but behind Anthropic/OpenAI/Google on Terminal-Bench-class agentic coding.",
          "reasoning": "xAI's own 4.7 table showed 37.6% on Terminal-Bench 4.0 vs 57.9% for Fable 5.1 and a later 66.4% for Opus 5.5. The company is competing hard on price ($2/$6).",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://x.ai/news/grok-4-7",
            "https://www.anthropic.com/claude-opus-5-5"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "xai",
          "title": "No independent xAI IPO",
          "estimate": "xAI is unlikely to list separately in this window because it is a wholly owned subsidiary of SpaceX.",
          "reasoning": "This follows from SpaceX's own SEC filings, which describe xAI as a wholly owned subsidiary, not from market timing analysis.",
          "confidence": "high",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/R10.htm",
            "https://x.ai/news"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ],
      "meta": [
        {
          "lab": "meta",
          "title": "Class C shares become effective in January 2027",
          "estimate": "Meta's new non-voting Class C common stock is scheduled to take effect January 19, 2027, with a later Class C dividend.",
          "reasoning": "This is a dated board action from the Oct 21 earnings release, so it is a scheduled event inside the forecast window.",
          "confidence": "high",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-01-19",
          "checked": "2026-12-11"
        },
        {
          "lab": "meta",
          "title": "Muse monetization stays small versus ads in this window",
          "estimate": "Family-of-Apps advertising will almost certainly still be the overwhelming revenue engine through mid-March. Muse subscriptions or commerce fees, if they ramp, will be early.",
          "reasoning": "Q3 advertising was $63.06B of $64.60B total revenue. Reality Labs was only $443M. No Muse revenue line was disclosed.",
          "confidence": "high",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "meta",
          "title": "More Muse updates than a Llama 5 launch",
          "estimate": "A Llama 5 open-weight drop is possible but not evidenced. Near-term model news is more likely under the Muse brand (Wonder/Spark iterations, maybe more Glimmer-class weights).",
          "reasoning": "Meta's 2026 public language has shifted from Llama version numbers to Muse. Llama 4 Behemoth and a model called Llama 5 were not released in sources reviewed. Since Nov 10 the news has been Muse: Ember 1.1 (Dec 8), Muse in Messenger (Dec 9), new business connectors (Dec 10).",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://ai.meta.com/blog/introducing-muse-spark-msl/",
            "https://research.meta.ai/blog/muse-ember-1-1",
            "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "meta",
          "title": "Glasses remain the main device bet",
          "estimate": "Muse-on-glasses is likelier to expand than a new device category in this window.",
          "reasoning": "That is where Muse Spark has already been reported as shipping, and Reality Labs remains a hardware segment even as losses stay large.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.androidauthority.com/meta-ray-ban-display-muse-spark-3692414/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ],
      "mistral": [
        {
          "lab": "mistral",
          "title": "Specialized models built on Large 4 start to appear",
          "estimate": "Mistral is likely to ship task-specific or smaller derivatives of ML4 (coding, cyber, verticals) in the next 3 months.",
          "reasoning": "Both the preview and weights posts said ML4 will serve as the foundation for a new generation of specialized and optimized Mistral models. Since then Mistral released Multimodal Embed (Nov 30) and Crash Dynamics (Dec 3); neither is stated to be built on Large 4, so the claim stays open.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://mistral.ai/news/mistral-large-4-oss/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "mistral",
          "title": "A Mistral IPO is being prepared but is unlikely before mid-March",
          "estimate": "A Mistral listing before Mar 11, 2027 is unlikely but not ruled out: CEO Arthur Mensch said on Nov 18 that an IPO is being prepared but will not happen this year.",
          "reasoning": "The Sep 8 EUR 3B round reduces near-term capital need, and no official IPO timetable or filing has been published. Mensch's remark rules out 2026, not early 2027.",
          "confidence": "low",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.france24.com/en/live-news/20261118-mistral-ai-not-french-president-s-personal-project-ceo",
            "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11",
          "previous_titles": [
            "No IPO in this window"
          ]
        },
        {
          "lab": "mistral",
          "title": "Enterprise sovereign deployments matter more than consumer share",
          "estimate": "Progress is more likely to show up as additional government/regulated-industry deployments and cloud-hosting options than as a breakout consumer chatbot.",
          "reasoning": "Series D messaging emphasized 125+ enterprises, European control, and Microsoft Foundry availability, not consumer MAU.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
            "https://mistral.ai/news/mistral-large-4-oss/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "mistral",
          "title": "Open-weight lead can narrow quickly if other labs ship again",
          "estimate": "ML4's best-open-weight-coding-model positioning will be tested as DeepSeek V4.1-Pro (not yet shipped) or larger Qwen4 open successors arrive.",
          "reasoning": "Mistral itself compared against GLM, Kimi, and DeepSeek Flash. Alibaba released Qwen4-35B-A3B open weights on Dec 4, so the pressure has started; larger Qwen4 open weights are not announced.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://mistral.ai/news/mistral-large-4-oss/",
            "https://technode.com/2026/12/04/alibaba-opens-qwen4-35b-a3b-with-multimodal-input-and-million-token-context/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ],
      "deepseek": [
        {
          "lab": "deepseek",
          "title": "V4.1-Pro is the most clearly signaled model drop",
          "estimate": "DeepSeek may still ship V4.1-Pro before Mar 11, 2027, but it is now overdue against its own Sep 10 hint, and no date has been given.",
          "reasoning": "The Sep 10 post said V4-Pro routing would continue \"until V4.1-Pro launches.\" As of Dec 10 independent checks found no V4.1-Pro on the API, pricing page, change log or Hugging Face; the newest model is V4.1-Flash-1017.",
          "confidence": "low",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
            "https://api-docs.deepseek.com/quick_start/pricing/",
            "https://blog.sandbase.ai/deepseek-v4-1-pro-release-status-2026/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        },
        {
          "lab": "deepseek",
          "title": "DeepSeek aims to file for a Shanghai IPO by early February; a completed listing by mid-March is less likely",
          "estimate": "Reuters sources say DeepSeek is seeking a valuation of around $250 billion and aims to file documents for a Shanghai listing by early February. A filing inside the window is plausible; a completed listing by Mar 11 is less likely.",
          "reasoning": "Reported by Reuters sources on Dec 10, not announced by DeepSeek. Earlier reports (Sep 9) said it hired CITIC Securities for a domestic IPO. Timing can slip.",
          "confidence": "low",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482",
            "https://www.reuters.com/world/chinas-deepseek-taps-citic-securities-domestic-ipo-sources-say-2026-09-09/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-02-15",
          "checked": "2026-12-11",
          "previous_titles": [
            "A Shanghai listing is possible in early 2027 but not guaranteed inside this window"
          ]
        },
        {
          "lab": "deepseek",
          "title": "Price remains the main global distribution lever",
          "estimate": "DeepSeek is likely to keep extremely low peak/off-peak API prices as its wedge, even if a larger Pro model returns.",
          "reasoning": "Official pricing for Flash is already far below U.S. frontier list prices, and the Flash post emphasized passing efficiency savings to users.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://api-docs.deepseek.com/quick_start/pricing/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ],
      "alibaba_qwen": [
        {
          "lab": "alibaba_qwen",
          "title": "More Qwen4 models are likely, but no dates are announced",
          "estimate": "Alibaba is likely to add more Qwen4 models (larger open weights or an updated Max) before Mar 11, 2027, but nothing is scheduled.",
          "reasoning": "Qwen4-Max shipped Nov 16 and Qwen4-35B-A3B open weights Dec 4. On Nov 19 CEO Eddie Wu said the next Qwen model is being trained on chips from Alibaba's T-Head unit (earnings call, via TechNode). Preview stories are not a ship commitment.",
          "confidence": "low",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max",
            "https://technode.com/2026/12/04/alibaba-opens-qwen4-35b-a3b-with-multimodal-input-and-million-token-context/",
            "https://technode.com/2026/11/20/alibaba-uses-its-own-chips-to-train-next-generation-qwen-model/"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11",
          "previous_titles": [
            "Qwen4 may be the next Alibaba flagship, but a date is not evidenced"
          ]
        },
        {
          "lab": "alibaba_qwen",
          "title": "QwenWork and Model Studio remain the product path, not a Western consumer app push",
          "estimate": "Near-term commercial progress is more likely inside Alibaba Cloud and workplace agents than in a global ChatGPT-style consumer brand.",
          "reasoning": "The official 3.8-Max announcement emphasized Model Studio APIs and QwenWork, not a new Western consumer launch.",
          "confidence": "medium",
          "horizon": "2026-12-11 to 2027-03-11",
          "label": "ESTIMATE — not a fact",
          "related_sources": [
            "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1"
          ],
          "status": "open",
          "window_start": "2026-12-11",
          "window_end": "2027-03-11",
          "checked": "2026-12-11"
        }
      ]
    },
    "resolved": [
      {
        "lab": "openai",
        "title": "Another GPT-6.x efficiency model, not a full GPT-7, is the more likely near-term ship",
        "estimate": "OpenAI is more likely to iterate on Sol/Luna-class price-performance than to launch a new numbered generation before mid-February.",
        "reasoning": "The company shipped Astra on Sep 3, Sol/Luna on Sep 22, and 6.1 Sol on Sep 29 — a pattern of rapid cheaper follow-ons rather than an immediate next generation. No official GPT-7 date was found.",
        "confidence": "medium",
        "original_horizon": "2026-11-10 to 2027-02-10",
        "related_sources": [
          "https://openai.com/index/introducing-gpt-6-1-sol/"
        ],
        "status": "resolved",
        "outcome": "happened",
        "resolution": "OpenAI shipped GPT-6.2 Astra and GPT-6.2 Sol on Nov 17, 2026, another GPT-6.x point release rather than GPT-7. As of Dec 11 OpenAI has not announced a GPT-7. The rest of this estimate (no GPT-7 soon) continues as an open estimate.",
        "resolved_date": "2026-11-17",
        "resolution_source_name": "OpenAI",
        "resolution_source_url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
        "resolution_more_sources": [],
        "checked": "2026-12-11"
      },
      {
        "lab": "anthropic",
        "title": "Anthropic lists on Nasdaq in late November if the current timetable holds",
        "estimate": "The highest-probability near-term event is an ANT debut close to November 19, 2026, in the $70-$78 range, unless markets force a delay.",
        "reasoning": "This is the company's own updated filing timetable as reported on Nov 10, not an independent guess about whether the IPO should happen. Delays remain possible in shakier markets, which TechCrunch noted.",
        "confidence": "high",
        "original_horizon": "2026-11-10 to 2027-02-10",
        "related_sources": [
          "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/"
        ],
        "status": "resolved",
        "outcome": "happened",
        "resolution": "Anthropic priced its IPO at $83.00 on Nov 18 (above the $70-$78 range), began trading on Nasdaq as ANT on Nov 19 (opened $111.50, closed $97.17) and closed the offering on Nov 20. It listed on the Nov 19 target.",
        "resolved_date": "2026-11-19",
        "resolution_source_name": "CNBC",
        "resolution_source_url": "https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html",
        "resolution_more_sources": [
          "https://www.anthropic.com/news/anthropic-prices-initial-public-offering",
          "https://www.anthropic.com/news/ipo-close"
        ],
        "checked": "2026-12-11"
      },
      {
        "lab": "google_deepmind",
        "title": "Argon and Carbon introductory prices end on November 30",
        "estimate": "Unless Google extends the promo, paid API prices are scheduled to move from $2/$10 to $4/$20 per million tokens on Nov 30, 2026.",
        "reasoning": "This is a dated price change Google already published, so it is closer to a scheduled event than a forecast. It is included because it falls inside the 3-month window.",
        "confidence": "high",
        "original_horizon": "2026-11-10 to 2027-02-10",
        "related_sources": [
          "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/"
        ],
        "status": "resolved",
        "outcome": "happened",
        "resolution": "The introductory period ended Nov 30. Per Google's Gemini API changelog, standard rates for Gemini 4 Argon and Carbon are now $4.00 per 1M input tokens and $20.00 per 1M output tokens.",
        "resolved_date": "2026-11-30",
        "resolution_source_name": "Google (Gemini API changelog)",
        "resolution_source_url": "https://aistudio.google.com/docs/changelog",
        "resolution_more_sources": [
          "https://www.techrepublic.com/article/news-gemini-4-carbon-argon-api-prices/"
        ],
        "checked": "2026-12-11"
      },
      {
        "lab": "alibaba_qwen",
        "title": "Qwen4 may be the next Alibaba flagship, but a date is not evidenced",
        "estimate": "A Qwen4 public launch could happen in this window, given November preview coverage, but it should not be treated as scheduled.",
        "reasoning": "Alibaba officially shipped 3.8-Max on Aug 3 and, as of Nov 10, had not published a Qwen4 date, API name, or price. Preview stories are not a ship commitment.",
        "confidence": "low",
        "original_horizon": "2026-11-10 to 2027-02-10",
        "related_sources": [
          "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
          "https://chinafactor.news/2026/11/08/alibaba-qwen4-preview-four-tiers/"
        ],
        "status": "resolved",
        "outcome": "happened",
        "resolution": "Alibaba released Qwen4-Max, a 2.4T-parameter multimodal flagship, on Nov 16 (preview Nov 11), and released open weights for Qwen4-35B-A3B on Dec 4.",
        "resolved_date": "2026-11-16",
        "resolution_source_name": "Alibaba Cloud",
        "resolution_source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max",
        "resolution_more_sources": [
          "https://technode.com/2026/12/04/alibaba-opens-qwen4-35b-a3b-with-multimodal-input-and-million-token-context/"
        ],
        "checked": "2026-12-11"
      },
      {
        "lab": "alibaba_qwen",
        "title": "Open weights for 3.8-Max, if not already out, remain a watch item",
        "estimate": "If the promised next-week weight drop after Aug 3 did not happen on time, Alibaba may still release weights — or may keep Max mostly API-gated while previewing Qwen4.",
        "reasoning": "The official press release scheduled weights for the following week; this pass did not independently confirm the drop. That uncertainty is itself the watch item.",
        "confidence": "low",
        "original_horizon": "2026-11-10 to 2027-02-10",
        "related_sources": [
          "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1"
        ],
        "status": "resolved",
        "outcome": "happened",
        "resolution": "Alibaba published the Qwen3.8 flagship weights (Qwen3.8-2.4T-A95B, text-only, under a custom Qwen3.8-Max License) on Hugging Face on Aug 12, 2026, inside the promised week of Aug 10.",
        "resolved_date": "2026-08-12",
        "resolution_source_name": "Hugging Face (Qwen)",
        "resolution_source_url": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B",
        "resolution_more_sources": [
          "https://www.alibabacloud.com/blog/603463"
        ],
        "checked": "2026-12-11"
      },
      {
        "lab": "google_deepmind",
        "title": "Gemini 4 Argon requests move to Carbon on December 15",
        "estimate": "Per Google's API changelog, gemini-4-argon is deprecated: effective December 15, 2026 requests automatically route to gemini-4-carbon at Carbon rates ($4 / $20 per million tokens).",
        "reasoning": "This is a dated change Google already published, so it is closer to a scheduled event than a forecast. It is listed because it falls inside the window.",
        "confidence": "high",
        "original_horizon": "2026-12-11 to 2027-03-11",
        "related_sources": [
          "https://aistudio.google.com/docs/changelog"
        ],
        "status": "resolved",
        "outcome": "happened",
        "resolution": "Google's deprecations page states that effective December 15, 2026 gemini-4-argon is no longer selectable in Google AI Studio and API requests route automatically to gemini-4-carbon at Carbon rates; no postponement was announced.",
        "resolved_date": "2026-12-15",
        "resolution_source_name": "Google (Gemini API deprecations)",
        "resolution_source_url": "https://ai.google.dev/gemini-api/docs/deprecations",
        "resolution_more_sources": [
          "https://ai.google.dev/gemini-api/docs/changelog"
        ],
        "checked": "2026-12-16"
      }
    ],
    "checked": "2026-12-11",
    "window_end": "2027-03-11",
    "note": "Open estimates carry window_end; resolved ones move to forecast.resolved with an outcome and source. tools/check-estimates.js fails when an open estimate is past its window."
  },
  "narrative_vs_reality": [
    {
      "lab": "openai",
      "claim": "OpenAI said it was building a unified AI superapp that would bring ChatGPT, Codex, browsing, and agentic capabilities into one agent-first experience, because users do not want disconnected tools.",
      "claim_date": "2026-03-31",
      "claim_source_url": "https://openai.com/index/accelerating-the-next-phase-ai/",
      "claim_source_name": "OpenAI",
      "observed_signal": "OpenAI discontinued Sora's web and app experiences on April 26 and the Sora API on September 24, and retired the standalone ChatGPT Atlas browser (Help Center date Aug 9). That is consolidation, but it is also a product retreat from two public surfaces the company had previously promoted.",
      "observed_date": "2026-09-24",
      "observed_source_url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
      "observed_source_name": "OpenAI Help Center",
      "gap_score": 5,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "The direction of travel matches the superapp claim (fewer standalone surfaces, more ChatGPT/Codex). The gap is that a unified experience was delivered in part by shutting products users had already adopted, not only by adding a better single surface."
    },
    {
      "lab": "openai",
      "claim": "October reporting said OpenAI was racing to raise on the order of $30 billion at a valuation that could exceed $1.4 trillion before Anthropic's IPO.",
      "claim_date": "2026-10-19",
      "claim_source_url": "https://www.reuters.com/5f374b32b07b/world/openai-seeks-accelerate-fundraising-ahead-anthropic-ipo-sources-say-2026-10-19/",
      "claim_source_name": "Reuters",
      "observed_signal": "By Oct 31, Reuters citing the FT said OpenAI had cut its funding target by $10 billion. By Nov 6, TechCrunch/Bloomberg reported an $11 billion portion closed at a $1.25 trillion valuation — lower, and smaller, than the earlier talk. Anthropic, meanwhile, set a public range implying up to $1.404 trillion.",
      "observed_date": "2026-11-06",
      "observed_source_url": "https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/",
      "observed_source_name": "TechCrunch",
      "gap_score": 6,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "These were reported fundraising aims, not an official OpenAI valuation post. Still, the later reported close is a clear comedown from the mid-October soundings, while Anthropic moved first into a public price range."
    },
    {
      "lab": "anthropic",
      "claim": "A week before Opus 5.5, Anthropic's CEO argued that AI progress should be paced so safety practices stay ahead of model capabilities. The Opus 5.5 post presented the model as the first release since that call to pace the frontier.",
      "claim_date": "2026-09-22",
      "claim_source_url": "https://www.anthropic.com/claude-opus-5-5",
      "claim_source_name": "Anthropic",
      "observed_signal": "Anthropic then shipped Opus 5.5 (Sep 22) and, on Nov 9, Fable 5.2 / Mythos 5.2, which it says formalized Fermat's Last Theorem in 30 hours, designed working devices, and advanced cyber and biology capabilities — while also setting an IPO range on Nov 10 aimed at listing about nine days later.",
      "observed_date": "2026-11-10",
      "observed_source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
      "observed_source_name": "TechCrunch",
      "gap_score": 6,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "Anthropic can fairly say it is adding more external testing, fallbacks, and verification programs with each release. The gap is between a public pace-the-frontier message and a still-very-fast release-and-IPO cadence at the actual capability frontier."
    },
    {
      "lab": "anthropic",
      "claim": "TechCrunch reported that Anthropic's IPO range, at up to $1.404 trillion, is still lower than the $2 trillion the company was reportedly targeting a couple months ago.",
      "claim_date": "2026-11-10",
      "claim_source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
      "claim_source_name": "TechCrunch",
      "observed_signal": "The same filing shows extraordinary growth ($17B Q3 revenue, about $81B October run-rate) alongside a $104B nine-month net loss and $900.9B of compute and infrastructure commitments.",
      "observed_date": "2026-11-10",
      "observed_source_url": "https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/",
      "observed_source_name": "TechCrunch",
      "gap_score": 5,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "The growth story is real and documented. The gap is the distance between earlier reported valuation ambitions, plus the scale of losses and commitments that public investors will now see. The $2T figure itself was reportedly targeted, not official guidance."
    },
    {
      "lab": "google_deepmind",
      "claim": "Google said Gemini 4 Carbon ranks #1 on CursorBench 4.0, Perplexity WANDR, and Zapier's AutomationBench at more than 2X lower cost per task compared to the next best external model.",
      "claim_date": "2026-11-10",
      "claim_source_url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
      "claim_source_name": "Google",
      "observed_signal": "Anthropic's Fable 5.2 comparison table, published a day earlier, does show Carbon leading AutomationBench (53.9% vs Fable 5.2 51.4% and GPT-6 Astra 41.4%), but trailing Fable 5.2 on FrontierCode 2.0, FrontierSWE v2, Terminal-Bench-Science, OSWorld 2.1, and AA-Briefcase.",
      "observed_date": "2026-11-09",
      "observed_source_url": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
      "observed_source_name": "Anthropic",
      "gap_score": 3,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "This is a modest gap: Google's named-benchmark claim is partly corroborated on AutomationBench by a rival's table, but which model is ahead depends entirely on which bench you pick. Numeric CursorBench and WANDR scores were not in the fetched Google post."
    },
    {
      "lab": "xai",
      "claim": "In its Series E announcement, xAI said Grok 5 is currently in training as the next milestone after the Grok 4 series.",
      "claim_date": "2026-01-06",
      "claim_source_url": "https://x.ai/news/series-e",
      "claim_source_name": "xAI",
      "observed_signal": "As of official news through early November 2026, Grok 4.7 (Sep 22) is still the latest numbered language model. No Grok 5 release post was found. Meanwhile xAI's own 4.7 benchmarks show competitiveness on price and some professional work, but a clear lag on Terminal-Bench 4.0 versus later Anthropic models.",
      "observed_date": "2026-09-22",
      "observed_source_url": "https://x.ai/news/grok-4-7",
      "observed_source_name": "xAI / SpaceXSI",
      "gap_score": 6,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "A model being in training is not a ship date, so this is a delay gap rather than a false official date. Ten months later, the next-generation model still has not appeared on the official news list."
    },
    {
      "lab": "meta",
      "claim": "Zuckerberg said in the Q3 2026 earnings release: We hit major milestones this quarter toward delivering personal superintelligence for everyone - including launching Muse and Muse Wonder, our first frontier model.",
      "claim_date": "2026-10-21",
      "claim_source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
      "claim_source_name": "Meta",
      "observed_signal": "Meta did not disclose Muse revenue. Ads were $63.06B of $64.60B Q3 revenue. Reality Labs revenue was $443M with a $4.13B quarterly operating loss. AP reported more than 10 million U.S. and Canadian Muse-agent users, which is meaningful traction but still early versus Meta's 3.64B family DAP.",
      "observed_date": "2026-10-21",
      "observed_source_url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
      "observed_source_name": "Meta",
      "gap_score": 5,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "The product launch is real. The gap is the distance between personal superintelligence for everyone and a business that is still almost entirely ads, with Muse usage only beginning to show up in earnings commentary."
    },
    {
      "lab": "meta",
      "claim": "Meta's 2025 Llama 4 post committed to open weights as a core idea, released Scout and Maverick for download, and previewed Behemoth as the most powerful teacher model still training.",
      "claim_date": "2025-04-07",
      "claim_source_url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
      "claim_source_name": "Meta AI",
      "observed_signal": "In 2026 the publicly emphasized frontier line is Muse, which launched as a product model with a private API preview. Behemoth was not released in sources reviewed. No official Llama 5 was found. An open on-device model, Muse Glimmer, did ship in August, which partially continues the open-weight thread under a new name.",
      "observed_date": "2026-08-10",
      "observed_source_url": "https://www.cnbc.com/2026/08/10/meta-muse-glimmer-open-weight-ai.html",
      "observed_source_name": "CNBC",
      "gap_score": 6,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "This is a strategy shift more than a single broken date: the open Llama herd slowed, Behemoth never became a public weight drop, and the new flagship brand is product-first. Glimmer keeps an open-weight path alive at a smaller scale."
    },
    {
      "lab": "mistral",
      "claim": "The Large 4 preview said the model pushes the frontier of open-weight performance, is competitive with the strongest open-source models globally, and in some domains such as visual grounding goes further still, surpassing even frontier closed models.",
      "claim_date": "2026-10-06",
      "claim_source_url": "https://mistral.ai/news/mistral-large-4/",
      "claim_source_name": "Mistral",
      "observed_signal": "The later weights post is more precise: ML4 leads or ties other open-weight models on several coding and cyber indexes, but in Surge Code blind human preference it ranked behind Claude Opus 5.5. FrontierCode 2.0 at 19.7% is a lead among open models, not versus the closed frontier (Anthropic later reported Fable 5.2 at 49.1% on FrontierCode 2.0).",
      "observed_date": "2026-10-29",
      "observed_source_url": "https://mistral.ai/news/mistral-large-4-oss/",
      "observed_source_name": "Mistral",
      "gap_score": 3,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "A small gap. Mistral's careful claim is open-weight leadership plus isolated closed-model wins. The broader frontier language is easy to overread; versus closed labs, ML4 is still generally behind on the hardest agentic coding benches."
    },
    {
      "lab": "deepseek",
      "claim": "The April V4-Pro preview said the model offered performance rivaling the world's top closed-source models and was entering the era of affordable million-token context.",
      "claim_date": "2026-04-24",
      "claim_source_url": "https://www.deepseek.com/en/news/v4-preview/",
      "claim_source_name": "DeepSeek",
      "observed_signal": "On Sep 10 DeepSeek said third parties found the much smaller V4.1-Flash ahead of V4-Pro on performance, cost, speed, and runtime, and began phasing V4-Pro out until a then-unreleased V4.1-Pro arrived. As of the Nov 10 pricing-page fetch, V4.1-Pro still was not clearly listed as a live distinct model. The affordable 1M-context claim is well supported by official Flash pricing.",
      "observed_date": "2026-11-10",
      "observed_source_url": "https://api-docs.deepseek.com/quick_start/pricing/",
      "observed_source_name": "DeepSeek API docs",
      "gap_score": 4,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "Two separate gaps: rivaling the top closed models was a company characterization that later in-house messaging implicitly softened by replacing Pro with a cheaper Flash model, and the promised V4.1-Pro successor is late relative to the September wording. The pricing/context claim holds up."
    },
    {
      "lab": "alibaba_qwen",
      "claim": "On Aug 3 Alibaba said Qwen3.8-Max weights were scheduled for release next week and positioned the model as its most capable flagship, with long-horizon autonomy impressive enough to run a 16-day self-evolving coding project.",
      "claim_date": "2026-08-03",
      "claim_source_url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max?_p_lc=1",
      "claim_source_name": "Alibaba Cloud",
      "observed_signal": "Alibaba released the Qwen3.8 flagship open weights (Qwen3.8-2.4T-A95B, under a custom Qwen3.8-Max license) on Hugging Face, with the repository's commits dated Aug 8–12, 2026, inside the promised week of Aug 10, and Alibaba Cloud's community blog 'Alibaba Unveils Qwen3.8-27B and Releases Weights of Qwen3.8 Flagship Model' is dated Aug 17, 2026. By Nov 8, coverage described a Qwen4 preview still without a public release date, API name, or pricing.",
      "observed_date": "2026-08-12",
      "observed_source_url": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B",
      "observed_source_name": "Hugging Face (Qwen)",
      "gap_score": 2,
      "gap_score_scale": "0 = claim matches later signals; 10 = sharp divergence",
      "rationale": "The weights promise was kept: the flagship weights were published on Hugging Face within the announced week. The remaining gap is small and concerns Qwen4, which by Nov 8 was in preview coverage without a ship date; Qwen4-Max was later released on Nov 16, 2026.",
      "observed_more_sources": [
        {
          "source_name": "Alibaba Cloud Community",
          "source_url": "https://www.alibabacloud.com/blog/603463"
        }
      ]
    }
  ]
};
