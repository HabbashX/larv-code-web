import type { Lang } from './site'

/**
 * Copy introduced by the JetBrains-inspired redesign. Product facts and the
 * long-form feature/legal copy remain in `site.ts` and `legal.ts`.
 */
export interface Extras {
  topNav: { label: string; href: string }[]
  banner: { text: string; link: string; close: string }
  header: { product: string; badge: string; openMenu: string; closeMenu: string; download: string }
  heroTabs: { id: 'editor' | 'agent' | 'terminal'; label: string }[]
  heroNote: string
  heroVisual: { editor: string; agent: string; terminal: string; live: string; hello: string }
  tour: {
    eyebrow: string
    guided: string
    explore: string
    guidedHint: string
    exploreHint: string
    prev: string
    next: string
    hint: string
    mobileCode: string
    mobileAgent: string
    step: string
  }
  surfaces: {
    eyebrow: string
    title: string
    cta: string
    cards: { title: string; body: string; linkLabel: string; href: string }[]
  }
  bento: {
    eyebrow: string
    flowLabel: string
    runtimeBadge: string
    providersEyebrow: string
    providersTitle: string
    providersLead: string
    yourKey: string
    yourKeySub: string
    local: string
    localSub: string
    app: string
  }
  editorTools: { eyebrow: string; editorTag: string; toolsTag: string }
  agent: {
    eyebrow: string
    modePlan: string
    modeBuild: string
    visualHint: string
  }
  languages: { eyebrow: string; included: string }
  performance: {
    eyebrow: string
    experienceEyebrow: string
    privacyEyebrow: string
    privacyTitle: string
    privacy: { title: string; body: string }[]
    readPrivacy: string
    readTerms: string
  }
  download: { eyebrow: string }
  footer: { community: string; disclaimer: string }
}

const EN: Extras = {
  topNav: [
    { label: 'Overview', href: '#showcase' },
    { label: 'Larv Agent', href: '#agent' },
    { label: 'Languages', href: '#languages' },
    { label: 'FAQ', href: '#faq' },
  ],
  banner: {
    text: 'Larv Code 1.1.4 is out: reliable file imports, per-file cursor and scroll restore, and safer storage.',
    link: 'See what’s new',
    close: 'Dismiss announcement',
  },
  header: {
    product: 'Larv Code IDE',
    badge: 'Android IDE',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    download: 'Download',
  },
  heroTabs: [
    { id: 'editor', label: 'Larv Code IDE' },
    { id: 'agent', label: 'Larv Agent' },
    { id: 'terminal', label: 'VT100 terminal' },
  ],
  heroNote: 'Free — no account, no ads, no tracking',
  heroVisual: { editor: 'Editor', agent: 'Larv Agent', terminal: 'Terminal', live: 'EVENTS', hello: 'Hello, Gaza' },
  tour: {
    eyebrow: 'Product tour',
    guided: 'Guided tour',
    explore: 'Free explore',
    guidedHint: 'Follow four guided stops: edit, run, ask the agent, query a database.',
    exploreHint: 'Click files and panel tabs to explore the workspace at your own pace.',
    prev: 'Previous stop',
    next: 'Next stop',
    hint: 'Tap a stop or use the arrows',
    mobileCode: 'Code',
    mobileAgent: 'Agent',
    step: 'Step',
  },
  surfaces: {
    eyebrow: 'Inside the app',
    title: 'One place to write, run and verify your work.',
    cta: 'Download Larv Code',
    cards: [
      {
        title: 'Monaco 0.45, tuned for touch',
        body: 'The VS Code editor engine with member completion after `.`, auto-import from project indexes and a phone-first symbol bar. Five themes, minimap, word wrap and expanded syntax highlighting.',
        linkLabel: 'Explore the editor',
        href: '#showcase',
      },
      {
        title: 'Run and jump to the problem',
        body: '`javac`, `python3`, `node`, `clang++` and `php` output is parsed into a Problems list. Tap an error and the cursor lands on the line that caused it. Auto-run from `config.larvey` handles entry points and PHP preview.',
        linkLabel: 'See how running works',
        href: '#built',
      },
      {
        title: 'An agent that stays on task',
        body: 'Plan mode drafts first and changes nothing until you approve. Build mode executes with permission and streams live output. No step limit, `ask_user`, queued messages and `/models` are built in.',
        linkLabel: 'Meet the Larv Agent',
        href: '#agent',
      },
      {
        title: 'Terminal, SQL and API calls',
        body: 'A real VT100 terminal over PTY, SQLite, PostgreSQL and SQL Server workbenches with saved connections, and an API client that is happy talking to localhost on the same phone.',
        linkLabel: 'See the tools',
        href: '#built-tools',
      },
    ],
  },
  bento: {
    eyebrow: 'How code runs',
    flowLabel: 'How the toolchain fits together',
    runtimeBadge: 'No bundled runtimes',
    providersEyebrow: 'Bring your own key',
    providersTitle: 'Your projects, your keys, your providers.',
    providersLead: 'Larv Code ships with no API keys and there is no free quota. Pick a provider, add your own key, and choose the model with `/models` — the key stays in app-private storage.',
    yourKey: 'Your API key',
    yourKeySub: 'Stored privately on your phone',
    local: 'Ollama',
    localSub: 'Fully local and free',
    app: 'Larv Code',
  },
  editorTools: { eyebrow: 'Under the hood', editorTag: 'Editor', toolsTag: 'Tools' },
  agent: {
    eyebrow: 'Larv Agent',
    modePlan: 'Plan',
    modeBuild: 'Build',
    visualHint: 'A live-style view of a Build session: plan, command output, a question, a queued message and a model switch.',
  },
  languages: { eyebrow: 'Languages & packages', included: 'Installed from the catalog' },
  performance: {
    eyebrow: 'Performance & privacy',
    experienceEyebrow: 'Built for phone use',
    privacyEyebrow: 'Privacy by architecture',
    privacyTitle: 'Your code and keys never leave the phone.',
    privacy: [
      {
        title: 'Nothing to collect. Nothing to leak.',
        body: 'No account, no telemetry, no advertising and no developer-run server. Projects, sessions and settings stay in the app’s private storage and leave only when you choose to send them.',
      },
      {
        title: 'Credentials stay on your device.',
        body: 'API keys live in app-private preferences, are encrypted with Android Keystore and are excluded from Android cloud backup and device transfer. Read the full policy before you install.',
      },
    ],
    readPrivacy: 'Read the Privacy Policy',
    readTerms: 'Read the Terms & Conditions',
  },
  download: { eyebrow: 'Download' },
  footer: {
    community: 'Community',
    disclaimer:
      'Larv Code is an independent project and is not affiliated with, sponsored by or endorsed by JetBrains. IntelliJ IDEA is a trademark of JetBrains s.r.o.',
  },
}

const AR: Extras = {
  topNav: [
    { label: 'نظرة عامة', href: '#showcase' },
    { label: 'وكيل Larv', href: '#agent' },
    { label: 'اللغات', href: '#languages' },
    { label: 'الأسئلة', href: '#faq' },
  ],
  banner: {
    text: 'صدر Larv Code 1.1.4: استيراد ملفات موثوق، وحفظ مؤشر التمرير لكل ملف، وتخزين أكثر أماناً.',
    link: 'اكتشف الجديد',
    close: 'إغلاق الإعلان',
  },
  header: {
    product: 'Larv Code IDE',
    badge: 'بيئة تطوير أندرويد',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    download: 'تحميل',
  },
  heroTabs: [
    { id: 'editor', label: 'Larv Code IDE' },
    { id: 'agent', label: 'وكيل Larv' },
    { id: 'terminal', label: 'طرفية VT100' },
  ],
  heroNote: 'مجاني — بلا حساب ولا إعلانات ولا تتبّع',
  heroVisual: { editor: 'المحرر', agent: 'وكيل Larv', terminal: 'الطرفية', live: 'الأحداث', hello: 'Hello, Gaza' },
  tour: {
    eyebrow: 'جولة في المنتج',
    guided: 'جولة موجّهة',
    explore: 'استكشاف حر',
    guidedHint: 'أربع محطات موجّهة: حرّر، شغّل، اسأل الوكيل، واستعلم من قاعدة البيانات.',
    exploreHint: 'اضغط الملفات وتبويبات اللوحات لتستكشف مساحة العمل كما تشاء.',
    prev: 'المحطة السابقة',
    next: 'المحطة التالية',
    hint: 'اختر محطة أو استخدم السهمين',
    mobileCode: 'الكود',
    mobileAgent: 'الوكيل',
    step: 'الخطوة',
  },
  surfaces: {
    eyebrow: 'داخل التطبيق',
    title: 'مكان واحد تكتب فيه وتشغّل وتتحقّق من عملك.',
    cta: 'تحميل Larv Code',
    cards: [
      {
        title: 'Monaco 0.45 مضبوط للمس',
        body: 'محرك محرر VS Code مع إكمال الأعضاء بعد `.`، واستيراد تلقائي من فهارس المشروع، وشريط رموز أولاً للهاتف. خمس سُمات، وخريطة مصغّرة، والتفاف أسطر، وتلوين نحوي موسّع.',
        linkLabel: 'استكشف المحرر',
        href: '#showcase',
      },
      {
        title: 'شغّل واقفز إلى موضع المشكلة',
        body: 'مخرجات `javac` و`python3` و`node` و`clang++` و`php` تُحلَّل إلى قائمة مشكلات. اضغط على خطأ لينتقل المؤشر إلى السطر الذي سبّبه. والتشغيل التلقائي من `config.larvey` يتولّى ملف الدخول ومعاينة PHP.',
        linkLabel: 'كيف يعمل التشغيل',
        href: '#built',
      },
      {
        title: 'وكيل يبقى في المهمة حتى تنتهي',
        body: 'وضع Plan يخطّط أولاً ولا يغيّر شيئاً قبل موافقتك. وضع Build ينفّذ بطلب إذن ويبثّ المخرجات مباشرة. بلا حدّ للخطوات، مع `ask_user` وطابور الرسائل والأمر `/models`.',
        linkLabel: 'تعرّف على وكيل Larv',
        href: '#agent',
      },
      {
        title: 'طرفية وSQL وطلبات API',
        body: 'طرفية VT100 حقيقية عبر PTY، ومساحة عمل لـ SQLite وPostgreSQL وSQL Server باتصالات محفوظة، وعميل API مرتاح في التحدّث إلى localhost على الهاتف نفسه.',
        linkLabel: 'شاهد الأدوات',
        href: '#built-tools',
      },
    ],
  },
  bento: {
    eyebrow: 'كيف يعمل الكود',
    flowLabel: 'كيف تترابط سلسلة الأدوات',
    runtimeBadge: 'بلا بيئات تشغيل مضمّنة',
    providersEyebrow: 'أحضر مفتاحك الخاص',
    providersTitle: 'مشاريعك، مفاتيحك، مزوّدوك.',
    providersLead: 'لا يشحن Larv Code أي مفاتيح API ولا توجد حصة مجانية. اختر مزوّداً، وأضف مفتاحك الخاص، واختر النموذج بأمر `/models` — ويبقى المفتاح في مساحة التطبيق الخاصة.',
    yourKey: 'مفتاح API الخاص بك',
    yourKeySub: 'محفوظ بشكل خاص على هاتفك',
    local: 'Ollama',
    localSub: 'محلي بالكامل ومجاني',
    app: 'Larv Code',
  },
  editorTools: { eyebrow: 'تحت الغطاء', editorTag: 'المحرر', toolsTag: 'الأدوات' },
  agent: {
    eyebrow: 'وكيل Larv',
    modePlan: 'Plan',
    modeBuild: 'Build',
    visualHint: 'عرض حيّ لأسلوب جلسة Build: خطة، ومخرجات أمر، وسؤال، ورسالة في الطابور، وتبديل نموذج.',
  },
  languages: { eyebrow: 'اللغات والحزم', included: 'تُثبَّت من الكتالوج' },
  performance: {
    eyebrow: 'الأداء والخصوصية',
    experienceEyebrow: 'مصمَّم للهاتف',
    privacyEyebrow: 'الخصوصية بالتصميم',
    privacyTitle: 'كودك ومفاتيحك لا يغادران الهاتف.',
    privacy: [
      {
        title: 'لا شيء يُجمع. ولا شيء يُسرَّب.',
        body: 'لا حساب، ولا تتبّع، ولا إعلانات، ولا خادم يديره المطوّر. المشاريع والجلسات والإعدادات تبقى في مساحة التطبيق الخاصة، ولا تغادر إلا حين تختار إرسالها.',
      },
      {
        title: 'بيانات الاعتماد تبقى على جهازك.',
        body: 'مفاتيح API تبقى في تفضيلات التطبيق الخاصة، ومشفّرة عبر Android Keystore، ومستثناة من النسخ الاحتياطي السحابي ونقل الجهاز. اقرأ السياسة الكاملة قبل التثبيت.',
      },
    ],
    readPrivacy: 'اقرأ سياسة الخصوصية',
    readTerms: 'اقرأ الشروط والأحكام',
  },
  download: { eyebrow: 'التنزيل' },
  footer: {
    community: 'المجتمع',
    disclaimer:
      'Larv Code مشروع مستقل وليس تابعاً لشركة JetBrains ولا ترعاه ولا تؤيّده. IntelliJ IDEA علامة تجارية مسجّلة لشركة JetBrains s.r.o.',
  },
}

export const EXTRAS: Record<Lang, Extras> = { ar: AR, en: EN }
