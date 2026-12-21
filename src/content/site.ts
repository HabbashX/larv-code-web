/**
 * All website copy, grounded strictly in the established Larv Code product
 * facts (website brief + app repository). English only.
 * Inline markup supported by <RichText>: `code` and **bold**.
 */

export interface NavItem {
  label: string
  href: string
}

export const NAV: NavItem[] = [
  { label: 'Showcase', href: '#showcase' },
  { label: 'Features', href: '#features' },
  { label: 'Languages', href: '#languages' },
  { label: 'Performance', href: '#performance' },
  { label: 'FAQ', href: '#faq' },
]

/* ------------------------------------------------------------------ hero */

export const HERO = {
  kicker: 'Larv Code — Android IDE — v1.1.1',
  line1: 'A real IDE',
  line2: 'for the phone',
  line3: 'you already own.',
  sub: 'Monaco 0.45. Real Linux toolchains — javac, python3, node, clang++. A VT100 terminal, SQL workbench, API client and an AI coding agent. Free, offline-first, no account.',
  ctaPrimary: 'Download the APK',
  ctaSecondary: 'See what it does',
  sheetTitle: 'Build sheet',
  sheet: [
    { k: 'Version', v: '1.1.1 (build 3)' },
    { k: 'Package', v: 'com.larv.ide' },
    { k: 'APK size', v: '≈15.8 MB' },
    { k: 'Min Android', v: '7.0 · API 24' },
    { k: 'Runtime arch', v: 'arm64' },
    { k: 'Bundled runtimes', v: 'None' },
    { k: 'Accounts', v: 'None' },
    { k: 'Price', v: 'Free' },
  ],
  captureNote: 'Real device captures publish with the release.',
  stripLabel: '21 languages · installed on demand',
}

/* -------------------------------------------------------------- showcase */

export const SHOWCASE = {
  num: '01',
  label: 'Showcase',
  title: 'Six surfaces. One window.',
  sub: 'Editor, run pipeline, terminal, SQL workbench, agent and API client live in a single Android activity — no tabs to nowhere, no context switching between apps.',
  items: [
    {
      num: 'S-01',
      name: 'Editor',
      meta: 'Monaco 0.45',
      desc: 'The VS Code engine, tuned for touch: member completion after `.`, auto-import from stdlib and project indexes, five themes, and a symbol bar for `{}`, tabs and operators.',
    },
    {
      num: 'S-02',
      name: 'Run & Problems',
      meta: 'Real compiler output',
      desc: 'Real `javac`, `python3`, `node` and `clang++` output, parsed into a Problems list. Tap an error and the cursor lands on the line that caused it.',
    },
    {
      num: 'S-03',
      name: 'Terminal',
      meta: 'VT100 over a real PTY',
      desc: 'A shell, not a log viewer: prompt, echo, line editing and job control, with an extra-keys bar for phone keyboards and full-screen scrollback.',
    },
    {
      num: 'S-04',
      name: 'SQL Workbench',
      meta: 'SQLite · PostgreSQL · MSSQL',
      desc: 'Run `.sql` files, browse schemas and read result tables. Microsoft’s `mssql-jdbc` driver ships inside the app; passwords live in a project-local pgpass.',
    },
    {
      num: 'S-05',
      name: 'Larv agent',
      meta: 'Plan & Build modes',
      desc: 'A coding agent that reads and edits your project, runs commands, keeps a plan visible, streams its reply, and remembers per project between sessions.',
    },
    {
      num: 'S-06',
      name: 'API client',
      meta: 'Localhost friendly',
      desc: 'GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS with custom headers and body. Test the web server running on the same phone, then keep the request.',
    },
  ],
  note: 'Interface descriptions reflect the shipped app. Screenshots are added only when captured on a real device.',
}

/* --------------------------------------------------------- built for devs */

export const FEATURES_HEAD = {
  num: '02',
  label: 'Built for developers',
  title: 'Not a toy interpreter. A real machine.',
  sub: 'Until now a phone could edit code. Larv Code compiles and runs it on a real Linux toolchain — the same tools you would use on a laptop.',
}

export const TOOLCHAIN = {
  title: 'Real toolchains. Zero bundled runtimes.',
  lead: 'One rule defines the project: no language runtime is ever bundled in the APK. Every language runs on a real toolchain installed inside an embedded Linux prefix.',
  flow: [
    { k: 'The APK', v: '≈15.8 MB. Editor, UI and orchestration only — no compilers, no interpreters.' },
    { k: 'The Linux prefix', v: 'A one-time download installs a Termux bootstrap and proot into app storage.' },
    { k: 'The toolchain', v: 'javac · python3 · node · clang++ · sqlite3 · psql — installed from the catalog.' },
  ],
  points: [
    'Java compiles with `javac` and runs on a **real JRE** (OpenJDK 17/21); incremental builds are tracked with `.larv-stamp`.',
    'Interactive stdin stays open in every language — `Scanner`, `input()` and `readline` behave as on a desktop.',
    'Entry-point aware: Run enables only for files with a real `main`. Project builds scaffold `build.gradle`, `pom.xml`, `CMakeLists.txt`, `Makefile`, `package.json`, `Cargo.toml`, `go.mod`.',
  ],
  note: 'After the one-time setup, editing and running need no network at all.',
}

export const EDITOR = {
  title: 'The VS Code engine, tuned for a phone.',
  lead: 'Monaco 0.45 — the same editor that powers VS Code — with completion and navigation that respect a touchscreen.',
  specs: [
    { k: 'Completion', v: 'Member completion after `.`: `StringBuilder sb.` offers `append`, `reverse`. Primitives via boxing; stdlib and project symbols indexed.' },
    { k: 'Imports', v: 'Auto-import lightbulb drawn from stdlib indexes and the open project.' },
    { k: 'Appearance', v: '5 themes · font size 10–24 · font family · minimap · word wrap · indent guides.' },
    { k: 'Touch', v: 'Phone-first symbol bar for braces, tabs and operators — no fighting the keyboard.' },
    { k: 'Restore', v: 'Tabs, order, cursors and even unsaved buffers survive the app being killed.' },
    { k: 'Problems', v: 'Compiler errors listed; tap one to jump to the line.' },
  ],
}

export const TOOLS = {
  title: 'The everyday tools are already inside.',
  lead: 'A terminal, a database workbench and an HTTP client — each one a first-class surface, not an afterthought.',
  items: [
    {
      icon: 'tool_terminal',
      name: 'Terminal',
      points: [
        'VT100 over a real PTY with prompt, echo, line editing and job control.',
        'Extra keys for Esc, Tab and arrows; full-screen mode with PgUp/PgDn.',
        'External keyboard mode enables shortcuts automatically and shows the state.',
      ],
    },
    {
      icon: 'database',
      name: 'SQL workbench',
      points: [
        'Browse **SQLite**, **PostgreSQL** and **Microsoft SQL Server**.',
        'Query editor, result table and templates; connections saved per project.',
        'Real `sqlite3` / `psql` consoles; PostgreSQL passwords stay in pgpass.',
        'SQL Server TLS certificate validation is on by default — self-signed certificates are opt-in per connection.',
      ],
    },
    {
      icon: 'api',
      name: 'API client',
      points: [
        'Seven methods, custom headers and request bodies.',
        'Send to `localhost` to test a server running on the same phone.',
        'Pretty JSON with status, time and size; history and saved requests.',
      ],
    },
  ],
}

export const AGENT = {
  title: 'An agent that works on the project, not in a chat bubble.',
  lead: 'Plan mode blocks every mutating tool until you approve the plan. Build mode executes with permission prompts — and the agent remembers your project between sessions.',
  points: [
    'Real SSE streaming with a typewriter reveal; `run_command` cards show live terminal output; file writes are undoable.',
    'Plan mode drafts first and mutates nothing until approved. Build mode asks before sensitive tools — answerable from a notification without opening the app.',
    'A per-project memory notebook and `.larvrules` are injected into every future session.',
    'MCP servers over Streamable HTTP extend its tools; read-only ones are allowed while planning.',
    'Long runs survive leaving the app: a foreground service keeps them alive and reports completion by notification.',
  ],
  providers: ['OpenAI', 'Groq', 'Anthropic', 'Gemini', 'Ollama', 'OpenRouter', 'Custom'],
  providerNote: 'Bring your own key. No keys ship with the app and there is no free quota. A local Ollama server is fully local.',
}

export const PACKAGES = {
  title: 'A package catalog, not a guess.',
  lead: 'One place to install, remove and inspect toolchains.',
  points: [
    '21 languages, four databases (SQLite, PostgreSQL, MariaDB, Redis) and the common build tools.',
    'Package names are validated against the live repository — unavailable items are shown as unavailable, not as failed installs.',
    'Installs run in the background and survive leaving the app, process death and reboot.',
  ],
  tools: ['Gradle', 'Maven', 'CMake', 'Make', 'Cargo', 'Composer', 'npm', 'pip', 'uv'],
}

/* ----------------------------------------------------------- performance */

export const PERFORMANCE = {
  num: '03',
  label: 'Performance philosophy',
  title: 'Engineered for the phone in your hand.',
  sub: 'Larv Code is tuned for low-end Android devices and unreliable networks. No benchmark theater — decisions you can verify in the source.',
  principles: [
    {
      t: 'Cancellation over optimism',
      b: 'Bounded thread pools and generation-based cancellation stop stale completions from eating CPU after you keep typing.',
    },
    {
      t: 'Incremental by default',
      b: 'Incremental indexing and incremental compilation: only what changed is re-analyzed or re-compiled.',
    },
    {
      t: 'Crash-safe writes',
      b: 'Atomic writes with fsync. Sessions and files survive process death, not just a clean exit.',
    },
    {
      t: 'Pressure-aware memory',
      b: 'Caches react to memory pressure, and a large-file guard refuses files over 2 MB instead of freezing the editor.',
    },
    {
      t: 'Language servers on request',
      b: 'Servers are opt-in per language, with a heavy-server warning for 2 GB devices.',
    },
    {
      t: 'Offline after setup',
      b: 'After the one-time Linux setup, editing and running code need no network connection at all.',
    },
  ],
  specs: [
    { k: 'APK size', v: '≈15.8 MB' },
    { k: 'Min SDK', v: '24' },
    { k: 'Target SDK', v: '34' },
    { k: 'Bundled runtimes', v: 'None' },
    { k: 'Telemetry', v: 'None' },
    { k: 'Accounts', v: 'None' },
  ],
}

/* ------------------------------------------------------------- languages */

export interface LangTile {
  icon: string
  name: string
}

export const LANGUAGES = {
  num: '04',
  label: 'Language ecosystem',
  title: 'Twenty-one languages. Installed on demand.',
  sub: 'The APK ships zero runtimes. Every toolchain is a real install inside the embedded Linux environment — add or remove any of them from the catalog.',
  tiles: [
    { icon: 'java', name: 'Java' },
    { icon: 'kotlin', name: 'Kotlin' },
    { icon: 'c', name: 'C' },
    { icon: 'cpp', name: 'C++' },
    { icon: 'python', name: 'Python' },
    { icon: 'typescript', name: 'TypeScript' },
    { icon: 'javascript', name: 'JavaScript' },
    { icon: 'go', name: 'Go' },
    { icon: 'rust', name: 'Rust' },
    { icon: 'php', name: 'PHP' },
    { icon: 'ruby', name: 'Ruby' },
    { icon: 'perl', name: 'Perl' },
    { icon: 'lua', name: 'Lua' },
    { icon: 'dart', name: 'Dart' },
    { icon: 'sql', name: 'SQL' },
  ] as LangTile[],
  also: 'Also in the catalog: Swift · Scala · Groovy · Elixir · Haskell · Zig · Nim',
  databases: 'Databases: SQLite · PostgreSQL · MariaDB · Redis',
  buildTools: 'Build tools: Gradle · Maven · CMake · Make · Cargo · Composer · npm · pip · uv',
  note: 'The marks above are the app’s own asset set (res/drawable), converted for the web.',
}

/* ------------------------------------------------------------ experience */

export const EXPERIENCE = {
  num: '05',
  label: 'Developer experience',
  title: 'Why a phone can be enough.',
  items: [
    {
      t: 'Phone-first toolbar',
      b: 'A symbol bar for `{}`, tabs and operators means no fighting the on-screen keyboard.',
    },
    {
      t: 'Session restore',
      b: 'Tabs, order, active file, cursor positions and unsaved buffers survive the app being killed (`.larv/session.json`).',
    },
    {
      t: 'Real file handling',
      b: 'Encoding-aware I/O (UTF-8/UTF-16 with BOM, CRLF preserved), atomic fsynced saves and a large-file guard.',
    },
    {
      t: 'Hardware keyboard',
      b: 'External keyboard mode enables shortcuts automatically when you attach one — a phone becomes a terminal workstation.',
    },
    {
      t: 'Guidance in-app',
      b: 'A bilingual English and Arabic help guide covers every feature, with keyboard shortcuts and troubleshooting.',
    },
    {
      t: 'Honest limits',
      b: 'arm64 is required to run code; first setup needs internet; the agent needs your own API key. Nothing is hidden.',
    },
  ],
}

/* ------------------------------------------------------------------- FAQ */

export const FAQ = {
  num: '06',
  label: 'FAQ',
  title: 'Questions, answered honestly.',
  items: [
    {
      q: 'Which phones can run code?',
      a: 'Code execution needs a 64-bit **arm64** phone: the embedded Linux runtime (proot) requires arm64. Older or 32-bit phones can still use Larv Code as a full editor — files, completion and sessions — but not compile or run.',
    },
    {
      q: 'Does it work offline?',
      a: 'Yes — after a one-time setup. The first launch downloads the Linux environment (a few minutes on slow connections), and languages install later from the catalog. After that, editing, working in your Linux project and running code all work offline. Internet is needed for first setup, package installs, the agent, the API client and SQL Server connections.',
    },
    {
      q: 'Why is there no Google Play version?',
      a: 'Larv Code is distributed as a direct APK from the developer. Android will ask you to allow installing from your browser or file manager (unknown sources) and may show a warning — normal for direct APKs, and not a sign that the app is unsafe. No Play release is planned at launch.',
    },
    {
      q: 'Does the AI agent cost money?',
      a: 'Larv Code is free and ships with no keys and no free quota. You bring your own API key from a provider you choose — OpenAI, Groq, Anthropic, Google Gemini, OpenRouter or any OpenAI-compatible endpoint — and that provider may charge according to its own pricing. A local Ollama server is fully local and free.',
    },
    {
      q: 'Is my code uploaded anywhere?',
      a: 'No. Projects, sessions, API keys and settings are stored only in the app’s private storage, and credentials are encrypted with Android Keystore. Data leaves only when you choose: messages go directly to the AI provider you configured, MCP servers you added are called, and API Client requests go to the URLs you type. There is no telemetry and no developer server. See the `Privacy Policy` for details.',
    },
    {
      q: 'What can’t Larv Code do?',
      a: 'It is a phone, not a workstation: no Swing/AWT/JavaFX, no enterprise Java stacks, no debugger and no multi-module Maven. Live type-check squiggles appear only when you enable a language server (opt-in). No language runtime is bundled — every toolchain is a real install inside the embedded Linux environment.',
    },
    {
      q: 'How big is the download?',
      a: 'The APK is about 15.8 MB. The one-time Linux environment download is larger and takes a few minutes on slow connections; languages and tools are then installed individually — only what you need.',
    },
  ],
}

/* ------------------------------------------------------------ final CTA */

export const FINAL = {
  num: '07',
  label: 'Download',
  statement1: 'No laptop.',
  statement2: 'No lab.',
  statement3: 'No limits.',
  sub: 'Larv Code was built with one mission: students in Gaza should be able to learn and ship real software with nothing but a phone. Free, direct from the developer — no store, no account.',
  cta: 'Download APK — free',
  meta: [
    { label: 'Version', value: '1.1.1 (versionCode 3)' },
    { label: 'Size', value: '≈15.8 MB' },
    { label: 'Min Android', value: '7.0 (API 24)' },
    { label: 'Architecture', value: 'arm64 required to run code; other phones get editor-only mode' },
    { label: 'Price', value: 'Free — optional donations are never required' },
  ],
  stepsTitle: 'Install in three steps',
  steps: [
    { title: 'Download the APK', p: 'One tap; the file is about 15.8 MB.' },
    {
      title: 'Allow this source',
      p: 'Android asks once to allow installing from your browser or file manager. That warning is normal for direct APKs.',
    },
    {
      title: 'Open and set up once',
      p: 'First launch downloads the Linux environment (a few minutes on slow connections); after that you are coding.',
    },
  ],
  donateTitle: 'Optional donations',
  donateText:
    'Donations keep development, real-device testing and new language support going. They never unlock features and never remove limits. PayPal wallet:',
  walletLabel: 'PayPal wallet',
  shaTitle: 'SHA-256 of the published build',
  shaPending: 'Published with the release',
  note: 'Direct APK: this app is not on Google Play. The hash is printed next to every release.',
  pendingToast: 'The download link will be announced with the release — check back soon.',
  copy: 'Copy',
  copied: 'Copied',
  apkLinkLabel: 'Download',
}

/* ---------------------------------------------------------------- footer */

export const FOOTER = {
  tagline: 'A real IDE for the phone you already own — free, offline-first, built for the students of Gaza.',
  builtLine: 'Built for the students of Gaza',
  colProduct: 'Product',
  colLegal: 'Legal',
  colContact: 'Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  copyright: '© 2026 Abd Allah Al Habbash (Habbash). All rights reserved.',
  noTrack: 'No cookies · No tracking',
  manifesto: 'Made where the power goes out, for the people who keep coding anyway.',
}
