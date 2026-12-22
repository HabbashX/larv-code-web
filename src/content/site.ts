/**
 * All website copy — Arabic (default) and English.
 *
 * Grounded strictly in the established Larv Code product facts (website brief
 * and app repository). Inline markup supported by <RichText>: `code` and **bold**.
 */

export type Lang = 'ar' | 'en'

export interface NavItem {
  label: string
  href: string
}

export interface Feature {
  icon: string
  title: string
  body: string
}

export interface Surface {
  num: string
  name: string
  meta: string
  desc: string
}

export interface Pair {
  k: string
  v: string
}

export interface Detail {
  t: string
  b: string
}

export interface TerminalLine {
  text: string
  tone: 'cmd' | 'out' | 'ok'
}

export interface DownloadStep {
  title: string
  p: string
}

export interface SiteContent {
  meta: { title: string; description: string }
  ui: {
    skip: string
    menu: string
    language: string
    langShort: string
    download: string
    downloadShort: string
    breadcrumb: string
    lastUpdated: string
    onThisPage: string
    alsoInApp: string
    readAlso: string
    communityTitle: string
    communityText: string
    whatsappGroup: string
    instagram: string
    copy: string
    copied: string
    menuLabel: string
    mainNav: string
    tocLabel: string
    apkLink: string
  }
  nav: NavItem[]
  hero: {
    kicker: string
    logoAlt: string
    title: string
    sub: string
    ctaPrimary: string
    ctaSecondary: string
    note: string
    buildLine: string
    terminalTitle: string
    terminal: TerminalLine[]
    stripLabel: string
  }
  features: {
    num: string
    label: string
    title: string
    sub: string
    cards: Feature[]
  }
  showcase: {
    num: string
    label: string
    title: string
    sub: string
    items: Surface[]
    note: string
  }
  built: {
    num: string
    label: string
    title: string
    sub: string
    toolchain: {
      title: string
      lead: string
      flow: Pair[]
      points: string[]
      note: string
    }
    editor: {
      title: string
      lead: string
      specs: Pair[]
    }
    tools: {
      title: string
      lead: string
      items: { icon: string; name: string; points: string[] }[]
    }
    agent: {
      title: string
      lead: string
      points: string[]
      providers: string[]
      providerNote: string
    }
    packages: {
      title: string
      lead: string
      points: string[]
      tools: string[]
    }
  }
  performance: {
    num: string
    label: string
    title: string
    sub: string
    claim: string
    claimSub: string
    principles: Detail[]
    specs: Pair[]
  }
  languages: {
    num: string
    label: string
    title: string
    sub: string
    tiles: { icon: string; name: string }[]
    also: string
    databases: string
    buildTools: string
    note: string
  }
  experience: {
    num: string
    label: string
    title: string
    items: Detail[]
  }
  faq: {
    num: string
    label: string
    title: string
    items: { q: string; a: string }[]
  }
  install: {
    num: string
    label: string
    title: string
    sub: string
    rows: Pair[]
    note: string
  }
  download: {
    num: string
    label: string
    title: string
    sub: string
    cta: string
    price: string
    meta: { label: string; value: string }[]
    stepsTitle: string
    steps: DownloadStep[]
    donateTitle: string
    donateText: string
    walletLabel: string
    shaTitle: string
    shaPending: string
    note: string
    pendingToast: string
  }
  footer: {
    tagline: string
    builtLine: string
    colProduct: string
    colLegal: string
    colContact: string
    privacy: string
    terms: string
    copyright: string
    noTrack: string
    manifesto: string
    university: string
  }
  legal: {
    privacyTitle: string
    termsTitle: string
    privacyDescription: string
    termsDescription: string
  }
}

const TILES = [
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
]

const TERMINAL: TerminalLine[] = [
  { text: '$ javac Main.java', tone: 'cmd' },
  { text: '$ java Main', tone: 'cmd' },
  { text: 'Hello, Gaza', tone: 'ok' },
  { text: '$ python3 app.py', tone: 'cmd' },
  { text: '$ clang++ main.cpp -o main', tone: 'cmd' },
]

/* ------------------------------------------------------------------ Arabic */

const AR: SiteContent = {
  meta: {
    title: 'Larv Code — بيئة تطوير حقيقية للأندرويد، لطلاب غزة',
    description:
      'Larv Code بيئة تطوير أندرويد مجانية تعمل دون اتصال بعد الإعداد الأول، لطلاب يملكون هاتفاً ولا يملكون حاسوباً: محرر Monaco حقيقي، وسلاسل أدوات لينكس (javac، python3، node، clang++)، وطرفية VT100، ومساحة عمل SQL، وعميل API، ووكيل ذكاء اصطناعي — بلا حساب ولا إعلانات ولا تتبّع.',
  },
  ui: {
    skip: 'تجاوز إلى المحتوى',
    menu: 'القائمة',
    language: 'اللغة',
    langShort: 'English',
    download: 'تحميل APK',
    downloadShort: 'تحميل',
    breadcrumb: 'مسار الصفحة',
    lastUpdated: 'آخر تحديث',
    onThisPage: 'في هذه الصفحة',
    alsoInApp: 'متاح أيضاً داخل التطبيق: حول ← التطبيق',
    readAlso: 'اقرأ أيضاً:',
    communityTitle: 'المجتمع',
    communityText: 'احصل على المساعدة، وشارك ما تبنيه، وتابع الإصدارات.',
    whatsappGroup: 'مجموعة واتساب',
    instagram: 'إنستغرام',
    copy: 'نسخ',
    copied: 'تم النسخ',
    menuLabel: 'فتح القائمة',
    mainNav: 'التنقل الرئيسي',
    tocLabel: 'فهرس الصفحة',
    apkLink: 'تحميل',
  },
  nav: [
    { label: 'المزايا', href: '#features' },
    { label: 'الواجهات', href: '#showcase' },
    { label: 'اللغات', href: '#languages' },
    { label: 'الأسئلة', href: '#faq' },
    { label: 'التثبيت', href: '#install' },
  ],
  hero: {
    kicker: 'Larv Code — بيئة تطوير أندرويد — الإصدار 1.1.1',
    logoAlt: 'شعار Larv Code',
    title: 'بيئة تطوير على هاتفك الأندرويد',
    sub: 'لطلاب غزة الذين يملكون هاتفاً ولا يملكون حاسوباً. محرر Monaco حقيقي، وسلاسل أدوات لينكس عبر Termux وproot، وطرفية VT100، ومساحة عمل SQL، وعميل API، ووكيل ذكاء اصطناعي — على الهاتف نفسه.',
    ctaPrimary: 'حمّل الإصدار 1.1.1',
    ctaSecondary: 'تعرّف على المزايا',
    note: 'مجاني · بلا حساب · بلا تتبّع',
    buildLine: '‎15.8 MB · Android 7.0+ · arm64',
    terminalTitle: 'Terminal',
    terminal: TERMINAL,
    stripLabel: '21 لغة · تُثبَّت عند الطلب',
  },
  features: {
    num: '01',
    label: 'المزايا',
    title: 'كل ما تحتاجه للبرمجة، داخل هاتف واحد.',
    sub: 'محرر وطرفية وقواعد بيانات وعميل API ووكيل ذكاء اصطناعي — أدوات حقيقية لا مجرد واجهات.',
    cards: [
      {
        icon: 'code',
        title: 'المحرر',
        body: '`Monaco 0.45`، محرك `VS Code` نفسه، مع إكمال بعد النقطة واستيراد تلقائي واستعادة الملفات غير المحفوظة.',
      },
      {
        icon: 'terminal',
        title: 'الطرفية',
        body: '`VT100` عبر `PTY` فعلية، بشريط مفاتيح إضافي وملء الشاشة ودعم لوحة المفاتيح الخارجية.',
      },
      {
        icon: 'database',
        title: 'قواعد البيانات',
        body: '`SQLite` و`PostgreSQL` و`SQL Server`، مع جداول نتائج وحفظ الاتصالات لكل مشروع.',
      },
      {
        icon: 'zap',
        title: 'عميل API',
        body: '`GET` و`POST` و`PUT` و`PATCH` و`DELETE` وغيرها، مع اختبار خادم يعمل على الهاتف نفسه.',
      },
      {
        icon: 'package',
        title: 'أدوات البناء',
        body: '`Gradle` و`Maven` و`CMake` و`Make` و`Cargo` و`Composer` و`npm` و`pip` و`uv` — من كتالوج الحزم.',
      },
      {
        icon: 'wifi-off',
        title: 'دون إنترنت',
        body: 'بعد الإعداد الأول (تنزيل بيئة لينكس مرة واحدة)، التحرير وتشغيل الأكواد لا يحتاجان اتصالاً.',
      },
    ],
  },
  showcase: {
    num: '02',
    label: 'الواجهات',
    title: 'ستّ واجهات. نافذة واحدة.',
    sub: 'المحرر وخط التشغيل والطرفية ومساحة SQL والوكيل وعميل API داخل نشاط أندرويد واحد — بلا تبويبات ضائعة وبلا تنقّل بين تطبيقات.',
    items: [
      {
        num: 'S-01',
        name: 'المحرر',
        meta: 'Monaco 0.45',
        desc: 'محرك VS Code نفسه، مضبوط للمس: إكمال الأعضاء بعد `.`، واستيراد تلقائي من المكتبة القياسية وفهرس المشروع، وخمس سُمات، وشريط رموز لـ `{}` والمسافات البادئة والمعاملات.',
      },
      {
        num: 'S-02',
        name: 'التشغيل والمشكلات',
        meta: 'مخرجات مُصرِّف حقيقية',
        desc: 'مخرجات `javac` و`python3` و`node` و`clang++` الحقيقية، محلَّلة إلى قائمة مشكلات. اضغط على خطأ لينتقل المؤشر إلى السطر الذي سبّبه.',
      },
      {
        num: 'S-03',
        name: 'الطرفية',
        meta: 'VT100 عبر PTY حقيقية',
        desc: 'صدفة فعلية، لا عارض سجلات: موجه وأصداء وتحرير أسطر وتحكّم في المهام، مع شريط مفاتيح إضافي للهواتف وتمرير بملء الشاشة.',
      },
      {
        num: 'S-04',
        name: 'مساحة عمل SQL',
        meta: 'SQLite · PostgreSQL · MSSQL',
        desc: 'شغّل ملفات `.sql`، وتصفّح المخططات واقرأ جداول النتائج. سائق `mssql-jdbc` من مايكروسوفت مضمّن في التطبيق، وكلمات المرور في `pgpass` داخل المشروع.',
      },
      {
        num: 'S-05',
        name: 'وكيل Larv',
        meta: 'وضعا Plan وBuild',
        desc: 'وكيل برمجي يقرأ مشروعك ويعدّله ويشغّل الأوامر، ويُبقي الخطة مرئية، ويبثّ ردّه مباشرة، ويتذكّر كل مشروع بين الجلسات.',
      },
      {
        num: 'S-06',
        name: 'عميل API',
        meta: 'صديق لـ localhost',
        desc: '`GET` و`POST` و`PUT` و`PATCH` و`DELETE` و`HEAD` و`OPTIONS` مع ترويسات وجسم مخصّصين. اختبر خادم الويب الذي يعمل على الهاتف نفسه، ثم احفظ الطلب.',
      },
    ],
    note: 'أوصاف الواجهة تعكس التطبيق المنشور. تُضاف لقطات الشاشة فقط عند التقاطها على جهاز حقيقي.',
  },
  built: {
    num: '03',
    label: 'مبني للمطوّرين',
    title: 'ليست مفسّراً لعبة. إنها آلة حقيقية.',
    sub: 'حتى الآن كان الهاتف يحرّر الكود فقط. Larv Code يصرّفه ويشغّله على سلسلة أدوات لينكس حقيقية — نفس الأدوات التي تستخدمها على حاسوب محمول.',
    toolchain: {
      title: 'سلاسل أدوات حقيقية. صفر بيئات تشغيل مضمّنة.',
      lead: 'قاعدة واحدة تحكم المشروع: لا تُضمَّن أي بيئة تشغيل لغة داخل الـ APK أبداً. كل لغة تعمل على سلسلة أدوات حقيقية تُثبَّت داخل بادئة لينكس مدمجة.',
      flow: [
        { k: 'ملف الـ APK', v: '‎15.8 MB تقريباً. المحرر والواجهة والتنسيق فقط — بلا مُصرِّفات أو مفسّرات.' },
        { k: 'بادئة لينكس', v: 'تنزيل لمرة واحدة يثبّت Termux bootstrap وproot في مساحة التطبيق.' },
        { k: 'سلسلة الأدوات', v: 'javac · python3 · node · clang++ · sqlite3 · psql — تُثبَّت من الكتالوج.' },
      ],
      points: [
        'Java تُصرَّف بـ `javac` وتعمل على **JRE حقيقية** (OpenJDK 17/21)؛ وتُتابَع البناءات التزايدية عبر `.larv-stamp`.',
        'الإدخال التفاعلي `stdin` يبقى مفتوحاً في كل اللغات — `Scanner` و`input()` و`readline` تعمل كما على الحاسوب.',
        'مدرك لنقطة الدخول: زر التشغيل يُفعَّل فقط للملفات التي فيها `main` حقيقي. بناء المشاريع ينشئ `build.gradle` و`pom.xml` و`CMakeLists.txt` و`Makefile` و`package.json` و`Cargo.toml` و`go.mod`.',
      ],
      note: 'بعد الإعداد الأول، لا يحتاج التحرير والتشغيل إلى شبكة إطلاقاً.',
    },
    editor: {
      title: 'محرك VS Code، مضبوط لهاتف.',
      lead: 'Monaco 0.45 — المحرر نفسه الذي يشغّل VS Code — مع إكمال وتنقّل يحترمان شاشة اللمس.',
      specs: [
        { k: 'الإكمال', v: 'إكمال الأعضاء بعد `.`: `StringBuilder sb.` يعرض `append` و`reverse`. الأنواع الأولية عبر التغليف، والرموز من المكتبة والمشروع مفهرسة.' },
        { k: 'الاستيراد', v: 'مصباح استيراد تلقائي مستمد من فهارس المكتبة القياسية والمشروع المفتوح.' },
        { k: 'المظهر', v: '5 سُمات · حجم خط 10–24 · نوع الخط · خريطة مصغّرة · التفاف الأسطر · أدلة المسافات البادئة.' },
        { k: 'اللمس', v: 'شريط رموز أولاً للهاتف: الأقواس والمسافات البادئة والمعاملات — بلا صراع مع لوحة المفاتيح.' },
        { k: 'الاستعادة', v: 'التبويبات وترتيبها والمؤشرات وحتى المخازن غير المحفوظة تنجو من إنهاء التطبيق.' },
        { k: 'المشكلات', v: 'أخطاء المُصرِّف في قائمة؛ اضغط على خطأ لتنتقل إلى سطره.' },
      ],
    },
    tools: {
      title: 'أدواتك اليومية موجودة بالفعل.',
      lead: 'طرفية ومساحة قاعدة بيانات وعميل HTTP — كل واحدة واجهة كاملة، لا فكرة لاحقة.',
      items: [
        {
          icon: 'tool_terminal',
          name: 'الطرفية',
          points: [
            'VT100 عبر PTY حقيقية بموجه وأصداء وتحرير أسطر وتحكّم في المهام.',
            'مفاتيح إضافية لـ Esc وTab والأسهم؛ ووضع ملء الشاشة مع PgUp/PgDn.',
            'وضع لوحة المفاتيح الخارجية يفعّل الاختصارات تلقائياً ويعرض الحالة.',
          ],
        },
        {
          icon: 'database',
          name: 'مساحة عمل SQL',
          points: [
            'تصفّح **SQLite** و**PostgreSQL** و**Microsoft SQL Server**.',
            'محرر استعلامات وجدول نتائج وقوالب؛ والاتصالات محفوظة لكل مشروع.',
            'وحدات `sqlite3` / `psql` حقيقية؛ وكلمات مرور PostgreSQL تبقى في pgpass.',
            'التحقق من شهادة TLS لخادم SQL مفعّل افتراضياً — والشهادات ذاتية التوقيع اختيارية لكل اتصال.',
          ],
        },
        {
          icon: 'api',
          name: 'عميل API',
          points: [
            'سبع طرق، وترويسات مخصّصة وأجسام طلبات.',
            'أرسل إلى `localhost` لاختبار خادم يعمل على الهاتف نفسه.',
            'JSON منسّق مع الحالة والزمن والحجم؛ وسجل وطلبات محفوظة.',
          ],
        },
      ],
    },
    agent: {
      title: 'وكيل يعمل على المشروع، لا داخل فقاعة محادثة.',
      lead: 'وضع Plan يمنع كل أداة تعديل حتى توافق على الخطة. وضع Build ينفّذ مع طلب إذن — والوكيل يتذكّر مشروعك بين الجلسات.',
      points: [
        'بثّ SSE حقيقي بظهور تدريجي؛ بطاقات `run_command` تعرض مخرجات الطرفية مباشرة؛ وكتابات الملفات قابلة للتراجع.',
        'وضع Plan يخطّط أولاً ولا يعدّل شيئاً حتى الموافقة. وضع Build يسأل قبل الأدوات الحساسة — ويمكن الإجابة من إشعار دون فتح التطبيق.',
        'دفتر ذاكرة لكل مشروع و`.larvrules` يُحقنان في كل جلسة لاحقة.',
        'خوادم MCP عبر Streamable HTTP توسّع أدواته؛ والقراءة فقط مسموحة أثناء التخطيط.',
        'التشغيلات الطويلة تنجو من مغادرة التطبيق: خدمة أمامية تُبقيها حيّة وتُبلغ بالإنجاز عبر إشعار.',
      ],
      providers: ['OpenAI', 'Groq', 'Anthropic', 'Gemini', 'Ollama', 'OpenRouter', 'مخصّص'],
      providerNote: 'أحضر مفتاحك الخاص. لا مفاتيح تُشحن مع التطبيق ولا حصة مجانية. خادم Ollama المحلي محلي بالكامل.',
    },
    packages: {
      title: 'كتالوج حزم، لا تخمين.',
      lead: 'مكان واحد لتثبيت سلاسل الأدوات وإزالتها وفحصها.',
      points: [
        '21 لغة، وأربع قواعد بيانات (SQLite وPostgreSQL وMariaDB وRedis) وأدوات البناء الشائعة.',
        'أسماء الحزم تُتحقق مقابل المستودع الحيّ — غير المتاح يظهر غير متاح، لا كفشل تثبيت.',
        'التثبيتات تعمل في الخلفية وتنجو من مغادرة التطبيق وموت العملية وإعادة التشغيل.',
      ],
      tools: ['Gradle', 'Maven', 'CMake', 'Make', 'Cargo', 'Composer', 'npm', 'pip', 'uv'],
    },
  },
  performance: {
    num: '04',
    label: 'فلسفة الأداء',
    title: 'مهندَس للهاتف الذي في يدك.',
    sub: 'Larv Code مضبوط للأجهزة الأندرويد الضعيفة والشبكات غير المستقرة. لا مسرح قياسات — قرارات يمكنك التحقق منها في الشيفرة.',
    claim: 'السرعة ليست ميزة تُضاف لاحقاً.',
    claimSub: 'إنها شكل كل قرار.',
    principles: [
      {
        t: 'الإلغاء قبل التفاؤل',
        b: 'مجموعات خيوط محدودة وإلغاء بالأجيال يمنعان النتائج القديمة من التهام المعالج بعد أن تكمل الكتابة.',
      },
      {
        t: 'تزايدي افتراضياً',
        b: 'فهرسة تزايدية وتصريف تزايدي: فقط ما تغيّر يُعاد تحليله أو تصريفه.',
      },
      {
        t: 'كتابات آمنة من الانهيار',
        b: 'كتابات ذرية مع fsync. الجلسات والملفات تنجو من موت العملية، لا من الخروج النظيف فقط.',
      },
      {
        t: 'ذاكرة واعية بالضغط',
        b: 'الذواكر المؤقتة تتفاعل مع ضغط الذاكرة، وحارس الملفات الكبيرة يرفض الملفات فوق 2 MB بدل تجميد المحرر.',
      },
      {
        t: 'خوادم لغة عند الطلب',
        b: 'الخوادم اختيارية لكل لغة، مع تحذير من الخوادم الثقيلة على أجهزة 2 GB.',
      },
      {
        t: 'دون اتصال بعد الإعداد',
        b: 'بعد إعداد لينكس لمرة واحدة، لا يحتاج التحرير وتشغيل الكود إلى شبكة إطلاقاً.',
      },
    ],
    specs: [
      { k: 'حجم الـ APK', v: '‎15.8 MB تقريباً' },
      { k: 'أدنى SDK', v: '24' },
      { k: 'SDK الهدف', v: '34' },
      { k: 'بيئات تشغيل مضمّنة', v: 'لا شيء' },
      { k: 'تتبّع', v: 'لا شيء' },
      { k: 'حسابات', v: 'لا شيء' },
    ],
  },
  languages: {
    num: '05',
    label: 'منظومة اللغات',
    title: 'إحدى وعشرون لغة. تُثبَّت عند الطلب.',
    sub: 'الـ APK لا يشحن أي بيئة تشغيل. كل سلسلة أدوات تثبيت حقيقي داخل بيئة لينكس المدمجة — أضف أو أزل أيّاً منها من الكتالوج.',
    tiles: TILES,
    also: 'أيضاً في الكتالوج: Swift · Scala · Groovy · Elixir · Haskell · Zig · Nim',
    databases: 'قواعد البيانات: SQLite · PostgreSQL · MariaDB · Redis',
    buildTools: 'أدوات البناء: Gradle · Maven · CMake · Make · Cargo · Composer · npm · pip · uv',
    note: 'الرموز أعلاه من مجموعة أصول التطبيق نفسه (res/drawable)، محوّلة للويب.',
  },
  experience: {
    num: '06',
    label: 'تجربة المطوّر',
    title: 'لماذا يكفي هاتف؟',
    items: [
      {
        t: 'شريط أدوات أولاً للهاتف',
        b: 'شريط رموز لـ `{}` والمسافات البادئة والمعاملات يعني لا صراع مع لوحة المفاتيح على الشاشة.',
      },
      {
        t: 'استعادة الجلسة',
        b: 'التبويبات وترتيبها والملف النشط ومواضع المؤشرات والمخازن غير المحفوظة تنجو من إنهاء التطبيق (`.larv/session.json`).',
      },
      {
        t: 'تعامل حقيقي مع الملفات',
        b: 'إدخال/إخراج واعٍ بالترميز (UTF-8/UTF-16 مع BOM، وحفظ CRLF)، وحفظ ذري مع fsync، وحارس للملفات الكبيرة.',
      },
      {
        t: 'لوحة مفاتيح خارجية',
        b: 'وضع لوحة المفاتيح الخارجية يفعّل الاختصارات تلقائياً عند توصيلها — يصبح الهاتف محطة طرفية.',
      },
      {
        t: 'إرشاد داخل التطبيق',
        b: 'دليل مساعدة ثنائي اللغة (عربي وإنجليزي) يغطي كل ميزة مع اختصارات لوحة المفاتيح وحلول المشكلات.',
      },
      {
        t: 'حدود صادقة',
        b: 'arm64 مطلوب لتشغيل الكود؛ والإعداد الأول يحتاج إنترنت؛ والوكيل يحتاج مفتاح API خاصاً بك. لا شيء مخفي.',
      },
    ],
  },
  faq: {
    num: '07',
    label: 'الأسئلة الشائعة',
    title: 'أسئلة، بإجابات صادقة.',
    items: [
      {
        q: 'أي الهواتف يمكنها تشغيل الكود؟',
        a: 'تشغيل الكود يحتاج هاتفاً **arm64** 64-بتاً: بيئة لينكس المدمجة (proot) تتطلب arm64. الهواتف الأقدم أو 32-بت يمكنها استخدام Larv Code كمحرر كامل — ملفات وإكمال وجلسات — لكن ليس التصريف أو التشغيل.',
      },
      {
        q: 'هل يعمل دون إنترنت؟',
        a: 'نعم — بعد إعداد لمرة واحدة. أول تشغيل ينزّل بيئة لينكس (بضع دقائق على اتصال بطيء)، واللغات تُثبَّت لاحقاً من الكتالوج. بعد ذلك يعمل التحرير والعمل في مشروع لينكس وتشغيل الكود دون اتصال. الإنترنت مطلوب للإعداد الأول وتثبيت الحزم والوكيل وعميل API واتصالات SQL Server.',
      },
      {
        q: 'لماذا لا يوجد إصدار على Google Play؟',
        a: 'يُوزَّع Larv Code كملف APK مباشر من المطوّر. سيطلب أندرويد السماح بالتثبيت من متصفحك أو مدير الملفات (مصادر غير معروفة) وقد يُظهر تحذيراً — وهو أمر طبيعي لملفات APK المباشرة، وليس دليلاً على أن التطبيق غير آمن. لا إصدار على Play مخطط له عند الإطلاق.',
      },
      {
        q: 'هل يكلّف وكيل الذكاء الاصطناعي مالاً؟',
        a: 'Larv Code مجاني ولا يشحن مفاتيح ولا حصة مجانية. أنت تجلب مفتاح API الخاص بك من مزوّد تختاره — OpenAI أو Groq أو Anthropic أو Google Gemini أو OpenRouter أو أي نقطة نهاية متوافقة مع OpenAI — وقد يفرض ذلك المزوّد رسوماً حسب تسعيره. خادم Ollama المحلي محلي ومجاني بالكامل.',
      },
      {
        q: 'هل يُرفع كودي إلى أي مكان؟',
        a: 'لا. المشاريع والجلسات ومفاتيح API والإعدادات تُخزَّن فقط في مساحة التطبيق الخاصة، والبيانات الاعتمادية مشفّرة بـ Android Keystore. تغادر البيانات فقط حين تختار: الرسائل تذهب مباشرة إلى مزوّد الذكاء الاصطناعي الذي أعددته، وخوادم MCP التي أضفتها تُستدعى، وطلبات عميل API تذهب إلى العناوين التي تكتبها. لا تتبّع ولا خادم للمطوّر. راجع `سياسة الخصوصية` للتفاصيل.',
      },
      {
        q: 'ما الذي لا يستطيعه Larv Code؟',
        a: 'إنه هاتف، لا محطة عمل: لا Swing/AWT/JavaFX، ولا منظومات Java المؤسسية، ولا مصحّح أخطاء، ولا Maven متعدد الوحدات. خطوط فحص الأنواع الحية تظهر فقط عند تفعيل خادم لغة (اختياري). لا تُضمَّن أي بيئة تشغيل لغة — كل سلسلة أدوات تثبيت حقيقي داخل بيئة لينكس المدمجة.',
      },
      {
        q: 'ما حجم التنزيل؟',
        a: 'الـ APK نحو 15.8 MB. تنزيل بيئة لينكس لمرة واحدة أكبر ويستغرق بضع دقائق على اتصال بطيء؛ ثم تُثبَّت اللغات والأدوات فردياً — فقط ما تحتاجه.',
      },
    ],
  },
  install: {
    num: '08',
    label: 'التثبيت',
    title: 'ثبّت في ثلاث خطوات.',
    sub: 'تنزيل مباشر من المطوّر — بلا متجر ولا حساب. اسمح بالتثبيت من المصادر غير المعروفة مرة واحدة فقط.',
    rows: [
      {
        k: 'المتطلبات',
        v: '`Android 7.0` فأحدث. تشغيل الأكواد يحتاج `arm64`، وهواتف `32-bit` تعمل كمحرر فقط.',
      },
      {
        k: 'ملف APK مباشر',
        v: 'ليس من `Google Play`. اسمح بالتثبيت من المتصفح، وقد يظهر تحذير أندرويد المعتاد.',
      },
      {
        k: 'الإعداد الأول',
        v: 'أول تشغيل ينزّل بيئة لينكس (بضع دقائق على اتصال بطيء)؛ بعدها تبدأ البرمجة.',
      },
      {
        k: 'الخصوصية',
        v: 'لا حساب ولا إعلانات ولا تتبّع ولا خادم للمطوّر. مشاريعك تبقى على هاتفك إلا حين تختار إرسالها.',
      },
      {
        k: 'السعر',
        v: 'مجاني. التبرعات اختيارية ولا تفتح ميزات.',
      },
      {
        k: 'ما لا يدعمه',
        v: '`Swing / JavaFX`، ومصحّح الأخطاء، و`Maven` متعدد الوحدات.',
      },
    ],
    note: 'التحقق من SHA-256 متاح في قسم التحميل أسفل الصفحة.',
  },
  download: {
    num: '09',
    label: 'التحميل',
    title: 'بلا حاسوب. بلا مختبر. بلا حدود.',
    sub: 'بُني Larv Code بمهمة واحدة: أن يستطيع طلاب غزة تعلّم البرمجة وإطلاق برمجيات حقيقية بهاتف فقط. مجاني، مباشرة من المطوّر — بلا متجر ولا حساب.',
    cta: 'تحميل APK — مجاناً',
    price: 'مجاني · بلا حساب',
    meta: [
      { label: 'الإصدار', value: '1.1.1 (versionCode 3)' },
      { label: 'الحجم', value: '‎15.8 MB تقريباً' },
      { label: 'أدنى أندرويد', value: '7.0 (API 24)' },
      { label: 'المعمارية', value: 'arm64 مطلوب لتشغيل الكود؛ الهواتف الأخرى تحصل على وضع المحرر فقط' },
      { label: 'السعر', value: 'مجاني — التبرعات اختيارية ولا تُطلب أبداً' },
    ],
    stepsTitle: 'التثبيت في ثلاث خطوات',
    steps: [
      { title: 'نزّل ملف APK', p: 'نقرة واحدة؛ حجم الملف نحو 15.8 MB.' },
      {
        title: 'اسمح بهذا المصدر',
        p: 'يطلب أندرويد مرة واحدة السماح بالتثبيت من متصفحك أو مدير الملفات. هذا التحذير طبيعي لملفات APK المباشرة.',
      },
      {
        title: 'افتح وأعدّ مرة واحدة',
        p: 'أول تشغيل ينزّل بيئة لينكس (بضع دقائق على اتصال بطيء)؛ بعدها أنت تبرمج.',
      },
    ],
    donateTitle: 'تبرعات اختيارية',
    donateText:
      'التبرعات تُبقي التطوير والاختبار على أجهزة حقيقية ودعم اللغات الجديدة مستمراً. لا تفتح ميزات أبداً ولا تزيل حدوداً. محفظة PayPal:',
    walletLabel: 'محفظة PayPal',
    shaTitle: 'SHA-256 للبناء المنشور',
    shaPending: 'يُنشر مع الإصدار',
    note: 'APK مباشر: هذا التطبيق ليس على Google Play. تُطبع البصمة بجانب كل إصدار.',
    pendingToast: 'سيُعلَن رابط التحميل مع الإصدار — تحقّق قريباً.',
  },
  footer: {
    tagline: 'بيئة تطوير حقيقية للهاتف الذي تملكه — مجانية، تعمل دون اتصال، لطلاب غزة.',
    builtLine: 'صُنع لطلاب غزة',
    colProduct: 'المنتج',
    colLegal: 'قانوني',
    colContact: 'التواصل',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
    copyright: 'كل الحقوق محفوظة.',
    noTrack: 'بلا كوكيز · بلا تتبّع',
    manifesto: 'صُنع حيث ينقطع الكهرباء، لأناس يواصلون البرمجة رغم كل شيء.',
    university: 'جامعة فلسطين',
  },
  legal: {
    privacyTitle: 'سياسة الخصوصية',
    termsTitle: 'الشروط والأحكام',
    privacyDescription:
      'سياسة خصوصية Larv Code: لا حساب ولا تتبّع ولا خادم للمطوّر. المطوّر لا يجمع شيئاً — مشاريعك ومفاتيحك وجلساتك تبقى على هاتفك.',
    termsDescription:
      'شروط وأحكام Larv Code: بيئة تطوير مجانية للأندرويد بُنيت لطلاب غزة. ما هو التطبيق، والكود المولَّد بالذكاء الاصطناعي، وبياناتك، والبرمجيات الخارجية، وإخلاء المسؤولية.',
  },
}

/* ----------------------------------------------------------------- English */

const EN: SiteContent = {
  meta: {
    title: 'Larv Code — a real IDE for Android, built for the students of Gaza',
    description:
      'Larv Code is a free, offline-first Android IDE for students who have a phone but no laptop: a real Monaco editor, real Linux toolchains (javac, python3, node, clang++), a VT100 terminal, SQL workbench, API client and an AI coding agent — no account, no ads, no tracking.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    language: 'Language',
    langShort: 'العربية',
    download: 'Download APK',
    downloadShort: 'Download',
    breadcrumb: 'Breadcrumb',
    lastUpdated: 'Last updated',
    onThisPage: 'On this page',
    alsoInApp: 'Also inside the app: About → App',
    readAlso: 'Read also:',
    communityTitle: 'Community',
    communityText: 'Get help, share what you build, and follow releases.',
    whatsappGroup: 'WhatsApp group',
    instagram: 'Instagram',
    copy: 'Copy',
    copied: 'Copied',
    menuLabel: 'Toggle menu',
    mainNav: 'Main',
    tocLabel: 'On this page',
    apkLink: 'Download',
  },
  nav: [
    { label: 'Features', href: '#features' },
    { label: 'Surfaces', href: '#showcase' },
    { label: 'Languages', href: '#languages' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Install', href: '#install' },
  ],
  hero: {
    kicker: 'Larv Code — Android IDE — v1.1.1',
    logoAlt: 'Larv Code logo',
    title: 'A real IDE for the phone you already own.',
    sub: 'For the students of Gaza who have a phone and no laptop. A real Monaco editor, real Linux toolchains via Termux and proot, a VT100 terminal, SQL workbench, API client and an AI coding agent — on the phone itself.',
    ctaPrimary: 'Download version 1.1.1',
    ctaSecondary: 'See what it does',
    note: 'Free · no account · no tracking',
    buildLine: '15.8 MB · Android 7.0+ · arm64',
    terminalTitle: 'Terminal',
    terminal: TERMINAL,
    stripLabel: '21 languages · installed on demand',
  },
  features: {
    num: '01',
    label: 'Features',
    title: 'Everything you need to code, inside one phone.',
    sub: 'Editor, terminal, databases, API client and an AI agent — real tools, not mock interfaces.',
    cards: [
      {
        icon: 'code',
        title: 'Editor',
        body: '`Monaco 0.45`, the `VS Code` engine itself, with member completion after `.`, auto-import, and unsaved buffers restored.',
      },
      {
        icon: 'terminal',
        title: 'Terminal',
        body: '`VT100` over a real `PTY`, with an extra-keys bar, full-screen mode and external keyboard support.',
      },
      {
        icon: 'database',
        title: 'Databases',
        body: '`SQLite`, `PostgreSQL` and `SQL Server`, with result grids and connections saved per project.',
      },
      {
        icon: 'zap',
        title: 'API client',
        body: '`GET`, `POST`, `PUT`, `PATCH`, `DELETE` and more, plus testing a server running on the same phone.',
      },
      {
        icon: 'package',
        title: 'Build tools',
        body: '`Gradle`, `Maven`, `CMake`, `Make`, `Cargo`, `Composer`, `npm`, `pip`, `uv` — from the package catalog.',
      },
      {
        icon: 'wifi-off',
        title: 'Offline',
        body: 'After the one-time setup (a single Linux environment download), editing and running code need no connection.',
      },
    ],
  },
  showcase: {
    num: '02',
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
        desc: '`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` and `OPTIONS` with custom headers and body. Test the web server running on the same phone, then keep the request.',
      },
    ],
    note: 'Interface descriptions reflect the shipped app. Screenshots are added only when captured on a real device.',
  },
  built: {
    num: '03',
    label: 'Built for developers',
    title: 'Not a toy interpreter. A real machine.',
    sub: 'Until now a phone could edit code. Larv Code compiles and runs it on a real Linux toolchain — the same tools you would use on a laptop.',
    toolchain: {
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
    },
    editor: {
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
    },
    tools: {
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
    },
    agent: {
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
    },
    packages: {
      title: 'A package catalog, not a guess.',
      lead: 'One place to install, remove and inspect toolchains.',
      points: [
        '21 languages, four databases (SQLite, PostgreSQL, MariaDB, Redis) and the common build tools.',
        'Package names are validated against the live repository — unavailable items are shown as unavailable, not as failed installs.',
        'Installs run in the background and survive leaving the app, process death and reboot.',
      ],
      tools: ['Gradle', 'Maven', 'CMake', 'Make', 'Cargo', 'Composer', 'npm', 'pip', 'uv'],
    },
  },
  performance: {
    num: '04',
    label: 'Performance philosophy',
    title: 'Engineered for the phone in your hand.',
    sub: 'Larv Code is tuned for low-end Android devices and unreliable networks. No benchmark theater — decisions you can verify in the source.',
    claim: 'Speed is not a feature you add later.',
    claimSub: 'It is the shape of every decision.',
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
  },
  languages: {
    num: '05',
    label: 'Language ecosystem',
    title: 'Twenty-one languages. Installed on demand.',
    sub: 'The APK ships zero runtimes. Every toolchain is a real install inside the embedded Linux environment — add or remove any of them from the catalog.',
    tiles: TILES,
    also: 'Also in the catalog: Swift · Scala · Groovy · Elixir · Haskell · Zig · Nim',
    databases: 'Databases: SQLite · PostgreSQL · MariaDB · Redis',
    buildTools: 'Build tools: Gradle · Maven · CMake · Make · Cargo · Composer · npm · pip · uv',
    note: 'The marks above are the app’s own asset set (res/drawable), converted for the web.',
  },
  experience: {
    num: '06',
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
  },
  faq: {
    num: '07',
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
  },
  install: {
    num: '08',
    label: 'Install',
    title: 'Install in three steps.',
    sub: 'A direct download from the developer — no store, no account. Allow unknown sources once, and you are set.',
    rows: [
      {
        k: 'Requirements',
        v: '`Android 7.0` or newer. Running code needs `arm64`; `32-bit` phones work as an editor only.',
      },
      {
        k: 'Direct APK',
        v: 'Not from `Google Play`. Allow installing from your browser, and Android may show its usual warning.',
      },
      {
        k: 'First setup',
        v: 'First launch downloads the Linux environment (a few minutes on slow connections); after that you are coding.',
      },
      {
        k: 'Privacy',
        v: 'No account, no ads, no tracking and no developer server. Your projects stay on your phone unless you choose to send them.',
      },
      {
        k: 'Price',
        v: 'Free. Optional donations never unlock features.',
      },
      {
        k: 'Not supported',
        v: '`Swing / JavaFX`, the debugger, and multi-module `Maven`.',
      },
    ],
    note: 'SHA-256 verification is available in the download section below.',
  },
  download: {
    num: '09',
    label: 'Download',
    title: 'No laptop. No lab. No limits.',
    sub: 'Larv Code was built with one mission: students in Gaza should be able to learn and ship real software with nothing but a phone. Free, direct from the developer — no store, no account.',
    cta: 'Download APK — free',
    price: 'Free · no account',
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
  },
  footer: {
    tagline: 'A real IDE for the phone you already own — free, offline-first, built for the students of Gaza.',
    builtLine: 'Built for the students of Gaza',
    colProduct: 'Product',
    colLegal: 'Legal',
    colContact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    copyright: 'All rights reserved.',
    noTrack: 'No cookies · No tracking',
    manifesto: 'Made where the power goes out, for the people who keep coding anyway.',
    university: 'University of Palestine',
  },
  legal: {
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms & Conditions',
    privacyDescription:
      'Larv Code privacy policy: no account, no tracking, no developer server. The developer collects nothing — your projects, keys and sessions stay on your phone.',
    termsDescription:
      'The terms for Larv Code — a free, offline-first Android IDE built for the students of Gaza.',
  },
}

export const CONTENT: Record<Lang, SiteContent> = { ar: AR, en: EN }

/** Backwards-compatible English export (used by nothing new, kept for safety). */
export const NAV = EN.nav
