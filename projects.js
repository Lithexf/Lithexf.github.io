/*
 * Featured projects shown on https://lithexf.github.io/
 *
 * To add a new project later, append another object to LITHEXF_PROJECTS below
 * and push to main (or edit this file directly on GitHub).
 */
window.LITHEXF_PROJECTS = [
  {
    id: 'beyondstats',
    name: 'BeyondStats',
    category: 'PocketBook E-Readers',
    status: 'Active · f110',
    tagline: 'Offline reading statistics for stock PocketBook e-readers.',
    summary:
      'Turns your stock PocketBook reading activity into an e-ink-friendly stats app — no KOReader, account, cloud sync, or telemetry required.',
    highlights: [
      'Four native views: Overview, Streak heatmap, Calendar history, and a Completed book cover shelf with per-book details.',
      'Event-driven background daemon built for e-reader battery life (~99.9% overnight deep sleep, 0 idle wakeups).',
      'Accurate session tracking: counts reads >= 1 min, merges brief <= 5 min breaks, and handles buffered page turns cleanly.',
      'Runs natively on soft-float Qt/QML and hard-float InkView firmware with zero telemetry.'
    ],
    tags: ['C11', 'Qt 6 / QML', 'InkView', 'SQLite', 'ARM Linux'],
    repoUrl: 'https://github.com/Lithexf/BeyondStats',
    secondaryLink: {
      label: 'Releases',
      url: 'https://github.com/Lithexf/BeyondStats/releases'
    },
    screenshots: [
      {
        label: 'Overview',
        src: 'assets/beyondstats/overview.png',
        alt: 'BeyondStats Overview screen on PocketBook'
      },
      {
        label: 'Streak',
        src: 'assets/beyondstats/streak.png',
        alt: 'BeyondStats Streak heatmap screen on PocketBook'
      },
      {
        label: 'Calendar',
        src: 'assets/beyondstats/calendar.png',
        alt: 'BeyondStats Calendar history screen on PocketBook'
      }
    ]
  },
  {
    id: 'jap-auto-tlswarm',
    name: 'EnKami (jap_auto_tlswarm)',
    category: 'Desktop App · Local LLM',
    status: 'Active',
    tagline: 'Local-first Japanese-to-English literary translator running on a single 12 GB GPU.',
    summary:
      'Multi-pass local LLM translation pipeline for Japanese light novels and books via Ollama, paired with a native Windows desktop UI and series-scoped glossary memory.',
    highlights: [
      'Accepts EPUB (preserving furigana), PDF, or TXT and exports styled .docx manuscripts with human-readable YAML review traces.',
      'Stage-major translation swarm keeps only one model in VRAM at a time: Fidelity pass, Literary pass, selective tiebreaker, and blind QA judge.',
      'Series-scoped SQLite Knowledge Base, offline SudachiPy/JLPT dictionaries, and TF-IDF translation memory keep names and tone consistent.',
      'Native .NET 10 WinForms desktop UI with live side-by-side panes, GPU/VRAM headroom throttling, and overnight scheduling.'
    ],
    tags: ['Python 3.13', 'C# / .NET 10', 'Ollama', 'SQLite WAL', 'WinForms'],
    repoUrl: 'https://github.com/Lithexf/jap_auto_tlswarm',
    pipeline: {
      title: 'Translation Pipeline (12 GB VRAM)',
      badge: '1 model loaded at a time',
      steps: [
        {
          title: 'Ingest & Scene Cards',
          detail: 'EPUB / PDF / TXT -> quote-safe chunks + glossary & POV card'
        },
        {
          title: 'Multi-Pass Swarm',
          detail: 'Pass A Fidelity -> Pass B Literary -> selective Pass C tiebreaker'
        },
        {
          title: 'Deterministic QA & Blind Judge',
          detail: 'Checks numbers, glossary, omissions -> repairs disputed lines'
        },
        {
          title: 'Editorial Polish & Export',
          detail: 'Guarded chapter polish -> styled .docx + review.yaml + local KB'
        }
      ]
    }
  }
];

/*
 * Template for adding another project later:
 *
 * {
 *   id: 'my-next-app',
 *   name: 'My Next App',
 *   category: 'Utility',
 *   status: 'Active',
 *   tagline: 'Short one-line summary.',
 *   summary: 'Two sentences explaining what it does and why it exists.',
 *   highlights: [
 *     'First key feature.',
 *     'Second key feature.'
 *   ],
 *   tags: ['Python', 'SQLite'],
 *   repoUrl: 'https://github.com/Lithexf/my-next-app',
 *   screenshots: [
 *     { label: 'Main', src: 'assets/my-next-app/main.png', alt: 'My Next App screenshot' }
 *   ]
 * }
 */
