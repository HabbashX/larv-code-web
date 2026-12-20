/**
 * Legal page content — English.
 *
 * Rendered from the app repository's docs/legal/PRIVACY.md and docs/legal/TERMS.md
 * (kept verbatim, minus markdown-only artifacts). The same text is available
 * inside the app (About → App → Privacy Policy / Terms & Conditions) in
 * English and Arabic; the in-app text is authoritative.
 */

export type LegalBlock =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }

export interface LegalSection {
  id: string
  title: string
  blocks: LegalBlock[]
}

export interface LegalDoc {
  id: 'privacy' | 'terms'
  title: string
  lastUpdated: string
  intro: string
  sections: LegalSection[]
  note: string
}

export const PRIVACY_DOC: LegalDoc = {
  id: 'privacy',
  title: 'Privacy Policy',
  lastUpdated: '2026-12-20',
  intro:
    'Larv Code (`com.larv.ide`) is a free Android IDE built for students in Gaza. This policy explains what the app does with your data. The short version: **no account, no tracking, no developer server — the developer collects nothing.**',
  sections: [
    {
      id: 'stays-on-your-phone',
      title: 'What stays on your phone',
      blocks: [
        { kind: 'p', text: 'Everything the app remembers is stored in its private storage on your device:' },
        {
          kind: 'ul',
          items: [
            'Your projects and files, and the embedded Linux environment with its compilers and packages.',
            'Agent chat sessions, compressed session memory, and the per-project memory note.',
            'Settings, including the AI provider, base URL, model and API key you entered.',
            'MCP server definitions (names, URLs, headers) you added.',
            'API Client history and saved requests, terminal history, and the project list.',
          ],
        },
        {
          kind: 'p',
          text: 'API keys live in the app’s private preferences, unreadable by other apps, and are **excluded from Android cloud backup and device transfer**.',
        },
      ],
    },
    {
      id: 'what-leaves',
      title: 'What leaves your phone, and to whom',
      blocks: [
        { kind: 'p', text: 'Data leaves only when you use a feature that talks to the internet:' },
        {
          kind: 'ol',
          items: [
            '**AI agent** — when you send a message, the conversation (including the code context the agent attaches, tool results such as file contents or command output, the project memory and your `.larvrules`) is sent **directly to the AI provider you configured** — for example OpenAI, Groq, Anthropic, Google Gemini, a local Ollama server, or any custom endpoint. That provider handles the data under its own privacy policy. With a local Ollama server, data stays on your device.',
            '**MCP servers** — tools from servers you added are called with the arguments the agent chooses, and their results return to the agent. Those servers are third parties you selected; their policies apply.',
            '**Downloads** — the Linux environment, compilers and packages are downloaded from public sources over your network connection.',
            '**API Client** — requests are sent to the URLs you type (including localhost) with the headers and body you enter.',
          ],
        },
        {
          kind: 'p',
          text: 'There is no telemetry, no usage analytics, no advertising and no developer-operated backend.',
        },
      ],
    },
    {
      id: 'permissions',
      title: 'Permissions and why',
      blocks: [
        { kind: 'p', text: 'The app asks only for what its features need:' },
        {
          kind: 'ul',
          items: [
            '**Internet / network state** — AI agent, downloads, API Client, package installation, SQL Server connections.',
            '**Notifications** — background agent/terminal/download updates and agent approval requests.',
            '**All files access** — reading and writing your projects wherever you keep them on the phone (the core job of an IDE). Optional: without it the app still works inside its own folders.',
            '**Battery optimisation opt-in** — keeps long agent runs or terminals alive when the screen is off. Optional.',
            '**Foreground service** — shows the ongoing notification while a background agent, terminal or download is active.',
            '**Termux `RUN_COMMAND`** — only if you explicitly choose to run commands through an installed Termux app.',
          ],
        },
      ],
    },
    {
      id: 'backups-children',
      title: 'Backups, deletion, children',
      blocks: [
        { kind: 'p', text: 'You are in control of your data:' },
        {
          kind: 'ul',
          items: [
            '**Cloud backup** — Android’s system backup may copy settings and sessions to your own Google account if backup is enabled on your phone. API keys, MCP server definitions and API client history are excluded.',
            '**Deletion** — uninstalling the app or clearing its data removes everything it stored on the device. Inside the app you can delete chat sessions, edit or clear project memory, and remove MCP servers and API client history at any time.',
            '**Children** — the app is not directed to children under 13; the developer collects no personal data from anyone. Students under 18 should use the AI agent with the knowledge of a parent, guardian or teacher.',
            '**Security** — messages to AI providers and MCP servers are encrypted in transit by HTTPS when the provider supports it. Requests to local or plain-HTTP endpoints travel unencrypted, as with any HTTP client.',
          ],
        },
      ],
    },
    {
      id: 'changes-contact',
      title: 'Changes and contact',
      blocks: [
        {
          kind: 'p',
          text: 'This policy may be updated with new app versions; the date above shows the latest revision. The current text is always available inside the app (About → App → Privacy Policy, English and Arabic).',
        },
        { kind: 'p', text: 'Contact the developer: WhatsApp or call **+972 56 716 2449**.' },
      ],
    },
  ],
  note: 'This page mirrors the legal text shown inside the app (About → App → Privacy Policy). The in-app text is authoritative.',
}

export const TERMS_DOC: LegalDoc = {
  id: 'terms',
  title: 'Terms & Conditions',
  lastUpdated: '2026-12-19',
  intro: '',
  sections: [
    {
      id: 'your-agreement',
      title: 'Your agreement',
      blocks: [
        {
          kind: 'p',
          text: 'These terms apply when you install or use Larv Code. If you do not agree with any part of them, please stop using the app. Using new versions means accepting the terms as updated.',
        },
      ],
    },
    {
      id: 'what-larv-code-is',
      title: 'What Larv Code is',
      blocks: [
        {
          kind: 'p',
          text: 'Larv Code is a complete coding environment for Android: an editor, a compiler and run pipeline, a Linux environment, a terminal, a SQL workbench and an AI coding agent. It was built with one mission: students in Gaza should be able to learn and ship real software with nothing but a phone.',
        },
        {
          kind: 'p',
          text: 'The app is free. Optional donations help keep development alive; they never buy features or remove limits.',
        },
      ],
    },
    {
      id: 'ai-generated-code',
      title: 'AI-generated code',
      blocks: [
        {
          kind: 'p',
          text: 'The agent and code tools can generate or change code for you. AI output can be wrong, incomplete or unsafe: always review changes and test before relying on anything.',
        },
        {
          kind: 'p',
          text: 'You alone are responsible for how you use the code Larv Code helps you produce — including for school, university and work assignments. Check your institution’s rules about AI assistance before submitting AI-assisted work.',
        },
        {
          kind: 'p',
          text: 'Larv Code is not your teacher: use the agent to learn (ask it to explain), not to skip learning.',
        },
      ],
    },
    {
      id: 'your-data',
      title: 'Your data and privacy',
      blocks: [
        {
          kind: 'p',
          text: 'Your projects, sessions, API keys and settings are stored only on your device. Larv Code has no account system and no developer-operated server for your files. When you use the AI agent, the messages you send (plus the code context the agent attaches) go directly to the AI provider you configured, under that provider’s own terms. See the **Privacy Policy** for the full details.',
        },
      ],
    },
    {
      id: 'third-party',
      title: 'Third-party software',
      blocks: [
        {
          kind: 'p',
          text: 'Larv Code includes open source components under their own licenses: the Monaco editor (MIT), the Termux terminal environment and proot, LangChain4j (Apache 2.0), Gson, OkHttp, the Microsoft SQL Server driver, Lottie (Apache 2.0) and AndroidX libraries (Apache 2.0). Those components belong to their respective authors and are governed by their licenses, not by these terms.',
        },
      ],
    },
    {
      id: 'no-warranty',
      title: 'No warranty',
      blocks: [
        {
          kind: 'p',
          text: 'Larv Code is provided "as is", without warranty of any kind. It may misbehave, lose data in crashes, or produce code that does not work — that is why the app keeps undo snapshots and session history, and why you should keep backups of work that matters. The developer is not liable for any loss (including loss of files or grades) arising from using the app. Features may change or disappear in future versions.',
        },
      ],
    },
    {
      id: 'changes-contact',
      title: 'Changes and contact',
      blocks: [
        {
          kind: 'p',
          text: 'These terms may be updated with new app versions; the date at the top shows the latest revision. Continued use means acceptance.',
        },
        {
          kind: 'p',
          text: 'Found a bug, have a question or a suggestion? Contact the developer directly on WhatsApp or by call: **+972 56 716 2449**.',
        },
      ],
    },
  ],
  note: 'This page mirrors the legal text shown inside the app (About → App → Terms & Conditions). The in-app text is authoritative.',
}

export const LEGAL_DOCS: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: PRIVACY_DOC,
  terms: TERMS_DOC,
}
