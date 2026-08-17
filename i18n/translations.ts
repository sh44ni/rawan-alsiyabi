export type Lang = 'en' | 'ar';

export const translations = {
  en: {
    // ── Global ──────────────────────────────────────────────────
    available:        'Available for work',
    fresh_graduate:   'Fresh Graduate',
    lang_toggle:      'عربي',

    // ── Hero ────────────────────────────────────────────────────
    hero_role:        'Software Developer & GIS Programmer',
    hero_bio:         'CS graduate building full-stack apps and GIS systems that work in the real world — not just in demos.',
    hero_cta_contact: '$ run contact.ts',
    hero_cta_stack:   'view stack {}',
    hero_live_badge:  'preview.tsx — live',
    hero_quick_ref:   '// quick.ref',

    // ── About ───────────────────────────────────────────────────
    about_file:       '/** about.ts — who\'s running this process */',
    about_heading_1:  'Building software that',
    about_heading_2:  'maps the real world.',
    about_bio_1:      'I hold a BSc in Computer Science from Middle East College (in partnership with Coventry University, UK). My graduation project — a full-stack application for Mazoon Dairy Company — earned a 90% grade.',
    about_bio_2:      'I\'ve interned at the Ministry of Housing, Urban Planning & Infrastructure and the Ministry of Transport, Communications & Information Technology — both involving live GIS systems on national infrastructure.',
    about_bio_3:      'When I\'m not writing code, I\'m mapping something.',
    about_proficiency: '// proficiency.map()',
    about_skills: {
      'JavaScript / Web Dev': 'JavaScript / Web Dev',
      'ArcGIS Pro / GIS':     'ArcGIS Pro / GIS',
      'SQL / Databases':      'SQL / Databases',
      'Swift / iOS':          'Swift / iOS',
      'Python':               'Python',
    },
    about_timeline_label: '// career.timeline()',
    about_photos_label:   '// rawan.photos()',
    photo_ministry:       'Ministry of Transport',
    photo_gis:            'GIS Workstation',
    photo_intern:         'Oct–Nov 2023 Internship',
    photo_motcit:         'MOTCIT Event',

    // ── Stack ───────────────────────────────────────────────────
    stack_file:       '// stack.config.ts — what this machine runs on',
    stack_heading:    'Tech Stack',
    stack_frontend:   'frontend',
    stack_backend:    'backend',
    stack_gis:        'gis',
    stack_tooling:    'tooling',

    // ── Portfolio ───────────────────────────────────────────────
    portfolio_file:   '// portfolio.ts — shipped work',
    portfolio_heading:'Selected',
    portfolio_accent: 'Projects',

    // ── Offline ─────────────────────────────────────────────────
    offline_file:     '// offline.notes.ts — what I do offline',
    offline_heading:  'Away From',
    offline_accent:   'The Screen',
    offline_gis_label:'GIS Coordinate Converter',
    offline_input_ph: 'Enter latitude (e.g. 23.5880)',
    offline_input2_ph:'Enter longitude (e.g. 58.3829)',
    offline_convert:  'Convert',
    offline_result:   'DMS Result',

    // ── World ───────────────────────────────────────────────────
    world_file:       '// world.ts — coordinates on the globe',
    world_heading:    'Plotting',
    world_accent:     'Coordinates',

    // ── Resume ──────────────────────────────────────────────────
    resume_file:      '// resume.pdf — the compiled output',
    resume_heading:   'Compiled',
    resume_accent:    'Resume',
    resume_download:  '⬇ Download PDF',
    resume_preview:   'Full PDF preview available — click to open',

    // ── Contact ─────────────────────────────────────────────────
    contact_file:     '// contact.ts — open a connection',
    contact_heading:  'Open a',
    contact_accent:   'Connection',
    contact_subtitle: 'Available for full-time roles, freelance GIS work, or just a good conversation about maps.',
    contact_email:    'Email',
    contact_linkedin: 'LinkedIn',
    contact_phone:    'Phone',
    contact_location: 'Muscat, Oman',
    contact_location_label: 'Location',
    contact_note:     '// Response time: usually within 24h',
  },

  ar: {
    // ── Global ──────────────────────────────────────────────────
    available:        'متاحة للعمل',
    fresh_graduate:   'خريجة حديثة',
    lang_toggle:      'EN',

    // ── Hero ────────────────────────────────────────────────────
    hero_role:        'مطوّرة برمجيات ومبرمجة GIS',
    hero_bio:         'خريجة علوم حاسوب، أبني تطبيقات متكاملة وأنظمة GIS تعمل في الواقع — لا في العروض التجريبية فقط.',
    hero_cta_contact: '$ run contact.ts',
    hero_cta_stack:   'عرض المهارات {}',
    hero_live_badge:  'preview.tsx — مباشر',
    hero_quick_ref:   '// مرجع سريع',

    // ── About ───────────────────────────────────────────────────
    about_file:       '/** about.ts — من تكون هذه المطوّرة */',
    about_heading_1:  'أبني برمجيات',
    about_heading_2:  'ترسم العالم الحقيقي.',
    about_bio_1:      'أحمل شهادة بكالوريوس في علوم الحاسوب من كلية الشرق الأوسط (بالشراكة مع جامعة كوفنتري، المملكة المتحدة). حصل مشروع تخرجي — تطبيق متكامل لشركة مزون للألبان — على تقدير 90%.',
    about_bio_2:      'تدرّبت في وزارة الإسكان والتخطيط العمراني والبنية التحتية، ووزارة النقل والاتصالات وتقنية المعلومات — وكلتا التجربتين اشتملتا على أنظمة GIS حيّة للبنية التحتية الوطنية.',
    about_bio_3:      'حين لا أكتب كوداً، أرسم خرائط.',
    about_proficiency: '// خريطة.المهارات()',
    about_skills: {
      'JavaScript / Web Dev': 'JavaScript / تطوير الويب',
      'ArcGIS Pro / GIS':     'ArcGIS Pro / نظم المعلومات الجغرافية',
      'SQL / Databases':      'SQL / قواعد البيانات',
      'Swift / iOS':          'Swift / iOS',
      'Python':               'Python',
    },
    about_timeline_label: '// المسيرة.المهنية()',
    about_photos_label:   '// صور.روان()',
    photo_ministry:       'وزارة النقل',
    photo_gis:            'محطة عمل GIS',
    photo_intern:         'تدريب أكتوبر–نوفمبر 2023',
    photo_motcit:         'فعالية وزارة النقل',

    // ── Stack ───────────────────────────────────────────────────
    stack_file:       '// stack.config.ts — ما تعمل به هذه الآلة',
    stack_heading:    'الأدوات التقنية',
    stack_frontend:   'الواجهة الأمامية',
    stack_backend:    'الخلفية',
    stack_gis:        'نظم معلومات جغرافية',
    stack_tooling:    'أدوات',

    // ── Portfolio ───────────────────────────────────────────────
    portfolio_file:   '// portfolio.ts — أعمال منجزة',
    portfolio_heading:'مشاريع',
    portfolio_accent: 'مختارة',

    // ── Offline ─────────────────────────────────────────────────
    offline_file:     '// offline.notes.ts — ما أفعله بعيداً عن الشاشة',
    offline_heading:  'بعيداً',
    offline_accent:   'عن الشاشة',
    offline_gis_label:'محوّل إحداثيات GIS',
    offline_input_ph: 'أدخل خط العرض (مثال: 23.5880)',
    offline_input2_ph:'أدخل خط الطول (مثال: 58.3829)',
    offline_convert:  'تحويل',
    offline_result:   'نتيجة DMS',

    // ── World ───────────────────────────────────────────────────
    world_file:       '// world.ts — إحداثيات على الكرة الأرضية',
    world_heading:    'إحداثيات',
    world_accent:     'على الخريطة',

    // ── Resume ──────────────────────────────────────────────────
    resume_file:      '// resume.pdf — الناتج المُجمَّع',
    resume_heading:   'السيرة',
    resume_accent:    'الذاتية',
    resume_download:  '⬇ تحميل PDF',
    resume_preview:   'معاينة PDF كاملة — انقر للفتح',

    // ── Contact ─────────────────────────────────────────────────
    contact_file:     '// contact.ts — افتح اتصالاً',
    contact_heading:  'افتح',
    contact_accent:   'اتصالاً',
    contact_subtitle: 'متاحة للوظائف الكاملة، وأعمال GIS الحرة، أو حتى محادثة جيدة عن الخرائط.',
    contact_email:    'البريد الإلكتروني',
    contact_linkedin: 'لينكدإن',
    contact_phone:    'الهاتف',
    contact_location: 'مسقط، عُمان',
    contact_location_label: 'الموقع',
    contact_note:     '// وقت الرد: عادةً خلال 24 ساعة',
  },
} as const;

export type TranslationKeys = keyof typeof translations.en;
