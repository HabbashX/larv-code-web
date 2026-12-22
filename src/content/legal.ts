/**
 * Legal page content — Arabic and English.
 *
 * Rendered from the app repository's docs/legal/PRIVACY.md and docs/legal/TERMS.md
 * (kept verbatim in English, translated faithfully to Arabic). The same text is
 * available inside the app (About → App → Privacy Policy / Terms & Conditions);
 * the in-app text is authoritative.
 */

import type { Lang } from './site'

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

const PRIVACY_EN: LegalDoc = {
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
            '**Termux** `RUN_COMMAND` — only if you explicitly choose to run commands through an installed Termux app.',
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

const PRIVACY_AR: LegalDoc = {
  id: 'privacy',
  title: 'سياسة الخصوصية',
  lastUpdated: '2026-12-20',
  intro:
    'Larv Code (`com.larv.ide`) بيئة تطوير أندرويد مجانية بُنيت لطلاب غزة. توضّح هذه السياسة ما يفعله التطبيق ببياناتك. باختصار: **لا حساب، ولا تتبّع، ولا خادم للمطوّر — المطوّر لا يجمع شيئاً.**',
  sections: [
    {
      id: 'stays-on-your-phone',
      title: 'ما يبقى على هاتفك',
      blocks: [
        { kind: 'p', text: 'كل ما يتذكّره التطبيق يُخزَّن في مساحته الخاصة على جهازك:' },
        {
          kind: 'ul',
          items: [
            'مشاريعك وملفاتك، وبيئة لينكس المدمجة وما فيها من مُصرِّفات وحزم.',
            'جلسات محادثة الوكيل، وذاكرة الجلسة المضغوطة، وملاحظة الذاكرة الخاصة بكل مشروع.',
            'الإعدادات، بما فيها مزوّد الذكاء الاصطناعي، وعنوان القاعدة، والنموذج، ومفتاح API الذي أدخلته.',
            'تعريفات خوادم MCP (الأسماء والعناوين والترويسات) التي أضفتها.',
            'سجل عميل API والطلبات المحفوظة، وسجل الطرفية، وقائمة المشاريع.',
          ],
        },
        {
          kind: 'p',
          text: 'مفاتيح API تبقى في تفضيلات التطبيق الخاصة، غير مقروءة لتطبيقات أخرى، و**مستثناة من النسخ الاحتياطي السحابي ونقل الجهاز في أندرويد**.',
        },
      ],
    },
    {
      id: 'what-leaves',
      title: 'ما يغادر هاتفك، وإلى مَن',
      blocks: [
        { kind: 'p', text: 'لا تغادر البيانات إلا حين تستخدم ميزة تتصل بالإنترنت:' },
        {
          kind: 'ol',
          items: [
            '**وكيل الذكاء الاصطناعي** — عند إرسال رسالة، تُرسَل المحادثة (بما فيها سياق الكود الذي يرفقه الوكيل، ونتائج الأدوات مثل محتويات الملفات أو مخرجات الأوامر، وذاكرة المشروع و`.larvrules`) **مباشرة إلى مزوّد الذكاء الاصطناعي الذي أعددته** — مثل OpenAI أو Groq أو Anthropic أو Google Gemini أو خادم Ollama محلي أو أي نقطة نهاية مخصّصة. ويتعامل ذلك المزوّد مع البيانات وفق سياسته الخاصة. مع خادم Ollama محلي، تبقى البيانات على جهازك.',
            '**خوادم MCP** — تُستدعى أدوات الخوادم التي أضفتها بالوسائط التي يختارها الوكيل، وتعود نتائجها إلى الوكيل. تلك الخوادم أطراف ثالثة اخترتها أنت، وتنطبق سياساتها.',
            '**التنزيلات** — تُنزَّل بيئة لينكس والمُصرِّفات والحزم من مصادر عامة عبر اتصالك بالشبكة.',
            '**عميل API** — تُرسَل الطلبات إلى العناوين التي تكتبها (بما فيها localhost) بالترويسات والجسم التي تدخلها.',
          ],
        },
        {
          kind: 'p',
          text: 'لا يوجد تتبّع، ولا تحليلات استخدام، ولا إعلانات، ولا خادم خلفي يديره المطوّر.',
        },
      ],
    },
    {
      id: 'permissions',
      title: 'الأذونات ولماذا',
      blocks: [
        { kind: 'p', text: 'يطلب التطبيق فقط ما تحتاجه ميزاته:' },
        {
          kind: 'ul',
          items: [
            '**الإنترنت / حالة الشبكة** — وكيل الذكاء الاصطناعي، والتنزيلات، وعميل API، وتثبيت الحزم، واتصالات SQL Server.',
            '**الإشعارات** — تحديثات الوكيل والطرفية والتنزيل في الخلفية، وطلبات موافقة الوكيل.',
            '**الوصول إلى كل الملفات** — قراءة مشاريعك وكتابتها حيث تحفظها على الهاتف (وهو جوهر عمل بيئة التطوير). اختياري: بدونه يظل التطبيق يعمل داخل مجلداته.',
            '**تفعيل تحسين البطارية (اختياري)** — يُبقي تشغيلات الوكيل أو الطرفية الطويلة حيّة عند إطفاء الشاشة. اختياري.',
            '**خدمة أمامية** — تعرض الإشعار المستمر أثناء نشاط وكيل أو طرفية أو تنزيل في الخلفية.',
            '**Termux** `RUN_COMMAND` — فقط إذا اخترت صراحة تشغيل الأوامر عبر تطبيق Termux مثبّت.',
          ],
        },
      ],
    },
    {
      id: 'backups-children',
      title: 'النسخ الاحتياطي والحذف والأطفال',
      blocks: [
        { kind: 'p', text: 'أنت المتحكم ببياناتك:' },
        {
          kind: 'ul',
          items: [
            '**النسخ الاحتياطي السحابي** — قد ينسخ النسخ الاحتياطي النظامي في أندرويد الإعدادات والجلسات إلى حساب Google الخاص بك إن كان النسخ الاحتياطي مفعّلاً على هاتفك. مفاتيح API وتعريفات خوادم MCP وسجل عميل API مستثناة.',
            '**الحذف** — إلغاء تثبيت التطبيق أو مسح بياناته يزيل كل ما خزّنه على الجهاز. وداخل التطبيق يمكنك حذف جلسات المحادثة، وتحرير ذاكرة المشروع أو مسحها، وإزالة خوادم MCP وسجل عميل API في أي وقت.',
            '**الأطفال** — التطبيق غير موجّه للأطفال دون 13 عاماً؛ والمطوّر لا يجمع بيانات شخصية من أي أحد. على الطلاب دون 18 استخدام وكيل الذكاء الاصطناعي بعلم أحد الوالدين أو الوصي أو المعلّم.',
            '**الأمان** — رسائل مزوّدي الذكاء الاصطناعي وخوادم MCP مشفّرة أثناء النقل عبر HTTPS عندما يدعم المزوّد ذلك. الطلبات إلى نقاط نهاية محلية أو HTTP صريحة تمرّ غير مشفّرة، كما مع أي عميل HTTP.',
          ],
        },
      ],
    },
    {
      id: 'changes-contact',
      title: 'التغييرات والتواصل',
      blocks: [
        {
          kind: 'p',
          text: 'قد تُحدَّث هذه السياسة مع إصدارات جديدة من التطبيق؛ ويظهر التاريخ أعلاه آخر مراجعة. النص الحالي متاح دائماً داخل التطبيق (حول ← التطبيق ← سياسة الخصوصية، بالعربية والإنجليزية).',
        },
        { kind: 'p', text: 'للتواصل مع المطوّر: واتساب أو اتصال **\u2066+972 56 716 2449\u2069**.' },
      ],
    },
  ],
  note: 'هذه الصفحة مطابقة للنص القانوني المعروض داخل التطبيق (حول ← التطبيق ← سياسة الخصوصية). نص التطبيق هو المرجع.',
}

const TERMS_EN: LegalDoc = {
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

const TERMS_AR: LegalDoc = {
  id: 'terms',
  title: 'الشروط والأحكام',
  lastUpdated: '2026-12-19',
  intro: '',
  sections: [
    {
      id: 'your-agreement',
      title: 'موافقتك',
      blocks: [
        {
          kind: 'p',
          text: 'تسري هذه الشروط عند تثبيت Larv Code أو استخدامه. إذا لم توافق على أي جزء منها، فيرجى التوقف عن استخدام التطبيق. واستخدام الإصدارات الجديدة يعني قبول الشروط بصيغتها المحدَّثة.',
        },
      ],
    },
    {
      id: 'what-larv-code-is',
      title: 'ما هو Larv Code',
      blocks: [
        {
          kind: 'p',
          text: 'Larv Code بيئة برمجة كاملة للأندرويد: محرر، وخط تصريف وتشغيل، وبيئة لينكس، وطرفية، ومساحة عمل SQL، ووكيل برمجة بالذكاء الاصطناعي. بُنيت بمهمة واحدة: أن يستطيع طلاب غزة تعلّم البرمجة وإطلاق برمجيات حقيقية بهاتف فقط.',
        },
        {
          kind: 'p',
          text: 'التطبيق مجاني. والتبرعات الاختيارية تساعد في إبقاء التطوير مستمراً؛ وهي لا تشتري ميزات ولا تزيل حدوداً أبداً.',
        },
      ],
    },
    {
      id: 'ai-generated-code',
      title: 'الكود المولَّد بالذكاء الاصطناعي',
      blocks: [
        {
          kind: 'p',
          text: 'يمكن للوكيل وأدوات الكود توليد كود أو تغييره لك. ومخرجات الذكاء الاصطناعي قد تكون خاطئة أو ناقصة أو غير آمنة: راجع التغييرات واختبر دائماً قبل الاعتماد على أي شيء.',
        },
        {
          kind: 'p',
          text: 'أنت وحدك مسؤول عن طريقة استخدامك للكود الذي يساعدك Larv Code في إنتاجه — بما في ذلك الواجبات المدرسية والجامعية والعملية. تحقّق من قواعد مؤسستك بشأن المساعدة بالذكاء الاصطناعي قبل تسليم أي عمل مساعد.',
        },
        {
          kind: 'p',
          text: 'Larv Code ليس معلّمك: استخدم الوكيل للتعلّم (اطلب منه الشرح)، لا لتجاوز التعلّم.',
        },
      ],
    },
    {
      id: 'your-data',
      title: 'بياناتك وخصوصيتك',
      blocks: [
        {
          kind: 'p',
          text: 'مشاريعك وجلساتك ومفاتيح API وإعداداتك تُخزَّن على جهازك فقط. ولا يملك Larv Code نظام حسابات ولا خادماً يديره المطوّر لملفاتك. عند استخدام وكيل الذكاء الاصطناعي، تُرسَل الرسائل التي ترسلها (مع سياق الكود الذي يرفقه الوكيل) مباشرة إلى مزوّد الذكاء الاصطناعي الذي أعددته، وفق شروط ذلك المزوّد. راجع **سياسة الخصوصية** للتفاصيل الكاملة.',
        },
      ],
    },
    {
      id: 'third-party',
      title: 'برمجيات خارجية',
      blocks: [
        {
          kind: 'p',
          text: 'يتضمّن Larv Code مكوّنات مفتوحة المصدر تحت تراخيصها الخاصة: محرر Monaco (MIT)، وبيئة طرفية Termux وproot، وLangChain4j (Apache 2.0)، وGson، وOkHttp، وسائق Microsoft SQL Server، وLottie (Apache 2.0)، ومكتبات AndroidX (Apache 2.0). تلك المكوّنات ملك لأصحابها وتخضع لتراخيصها، لا لهذه الشروط.',
        },
      ],
    },
    {
      id: 'no-warranty',
      title: 'إخلاء المسؤولية',
      blocks: [
        {
          kind: 'p',
          text: 'يُقدَّم Larv Code «كما هو»، دون أي ضمان من أي نوع. قد يُخطئ، أو يفقد بيانات عند الانهيار، أو ينتج كوداً لا يعمل — ولهذا يحتفظ التطبيق بلقطات تراجع وسجل جلسات، ولهذا ينبغي أن تحتفظ بنسخ احتياطية من العمل المهم. المطوّر غير مسؤول عن أي خسارة (بما فيها فقدان الملفات أو الدرجات) تنشأ عن استخدام التطبيق. وقد تتغيّر الميزات أو تختفي في إصدارات مستقبلية.',
        },
      ],
    },
    {
      id: 'changes-contact',
      title: 'التغييرات والتواصل',
      blocks: [
        {
          kind: 'p',
          text: 'قد تُحدَّث هذه الشروط مع إصدارات جديدة من التطبيق؛ ويظهر التاريخ أعلاه آخر مراجعة. واستمرار الاستخدام يعني القبول.',
        },
        {
          kind: 'p',
          text: 'وجدت خطأً، أو لديك سؤال أو اقتراح؟ تواصل مع المطوّر مباشرة على واتساب أو بالاتصال: **\u2066+972 56 716 2449\u2069**.',
        },
      ],
    },
  ],
  note: 'هذه الصفحة مطابقة للنص القانوني المعروض داخل التطبيق (حول ← التطبيق ← الشروط والأحكام). نص التطبيق هو المرجع.',
}

export const LEGAL: Record<Lang, Record<'privacy' | 'terms', LegalDoc>> = {
  ar: { privacy: PRIVACY_AR, terms: TERMS_AR },
  en: { privacy: PRIVACY_EN, terms: TERMS_EN },
}
