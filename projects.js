/*
 * Reference project metadata for https://lithexf.github.io/
 * Home page entries are rendered directly in index.html so the site works
 * without JavaScript; keep this file in sync when adding or updating projects.
 */
window.LITHEXF_PROJECTS = [
  {
    id: 'beyondstats',
    date: '2026-12-28',
    name: 'BeyondStats',
    category: 'PocketBook e-readers',
    status: 'Active (f114)',
    tagline: 'Offline reading statistics for stock PocketBook e-readers.',
    summary:
      'Turns stock PocketBook reading activity into an e-ink-friendly stats app without KOReader, an account, cloud sync, or telemetry.',
    highlights: [
      'Four native views: Overview, Streak heatmap, Calendar history, and a Completed cover shelf with full per-book details.',
      'Event-driven background daemon built for e-reader battery life (99.96% overnight deep sleep, zero idle wakeups).',
      'Accurate session tracking: counts reads of 1 minute or more, merges brief breaks up to 5 minutes, and detects buffered page turns cleanly.',
      'Runs natively on soft-float Qt/QML and hard-float InkView firmware with zero telemetry.'
    ],
    tags: ['C11', 'Qt 6 / QML', 'InkView', 'SQLite', 'ARM Linux'],
    repoUrl: 'https://github.com/Lithexf/BeyondStats',
    secondaryLink: {
      label: 'Releases',
      url: 'https://github.com/Lithexf/BeyondStats/releases'
    },
    pipeline: {
      title: 'Why BeyondStats vs. BetterStats',
      badge: 'Fork + 114 commits',
      steps: [
        {
          title: 'Battery-friendly background tracking',
          detail: '99.96% overnight deep sleep, zero idle wakeups, buffered page-turn detection, and overnight RTC blip filtering.'
        },
        {
          title: 'Completed shelf and prior-time estimator',
          detail: 'Cover grid with short titles, full book detail view, calendar days spent, and pre-install reading time estimation.'
        },
        {
          title: 'Accurate per-book sessions and totals',
          detail: 'Sessions of 1 minute or more, 5-minute break merging, and matching Streak and Completed reading hours.'
        },
        {
          title: 'Offline-first, hardened, and private',
          detail: 'Zero telemetry, check-only GitHub release notifier, and automatic BetterStats database migration.'
        }
      ]
    }
  },
  {
    id: 'jap-auto-tlswarm',
    date: '2026-12-19',
    name: 'EnKami (jap_auto_tlswarm)',
    category: 'Desktop app · Local LLM',
    status: 'Active',
    tagline: 'Local-first Japanese-to-English literary translator running on a single 12 GB GPU.',
    summary:
      'Multi-pass local LLM translation pipeline for Japanese light novels and books via Ollama, paired with a native Windows desktop UI and series-scoped glossary memory.',
    highlights: [
      'Accepts EPUB (preserving furigana), PDF, or TXT and exports styled .docx manuscripts with human-readable YAML review traces.',
      'Stage-major translation swarm keeps only one model in VRAM at a time: Fidelity pass, Literary pass, selective tiebreaker, and blind QA judge.',
      'Series-scoped SQLite Knowledge Base, offline SudachiPy and JLPT dictionaries, and TF-IDF translation memory keep names and tone consistent.',
      'Native .NET 10 WinForms desktop UI with live side-by-side panes, GPU/VRAM headroom throttling, and overnight scheduling.'
    ],
    tags: ['Python 3.13', 'C# / .NET 10', 'Ollama', 'SQLite WAL', 'WinForms'],
    repoUrl: 'https://github.com/Lithexf/jap_auto_tlswarm',
    pipeline: {
      title: 'Translation pipeline (12 GB VRAM)',
      badge: '1 model loaded at a time',
      steps: [
        {
          title: '1. Ingest and scene cards',
          detail: 'EPUB / PDF / TXT split into quote-safe chunks with glossary and POV card.'
        },
        {
          title: '2. Multi-pass swarm',
          detail: 'Pass A Fidelity, Pass B Literary, and selective Pass C tiebreaker.'
        },
        {
          title: '3. Deterministic QA and blind judge',
          detail: 'Checks numbers, glossary terms, and omissions, then repairs disputed lines.'
        },
        {
          title: '4. Editorial polish and export',
          detail: 'Guarded chapter polish into styled .docx, review.yaml, and local KB.'
        }
      ]
    }
  }
];
