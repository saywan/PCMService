import { GlossaryTerm } from '../types';

export const GLOSSARY_DATA: GlossaryTerm[] = [
  // Core
  {
    termFa: 'مدیریت مورد',
    termEn: 'Case Management (CM)',
    definition: 'فرآیند نظام‌مند ارزیابی نیازها، برنامه‌ریزی، هماهنگی، ارائه، پایش و ارزیابی خدمات با هدف پاسخ به نیازهای مددجو و دستیابی به نتایج مطلوب و خودکفایی.',
    category: 'core'
  },
  {
    termFa: 'مدیر مورد / مددکار مسئول',
    termEn: 'Case Manager',
    definition: 'فرد متخصصی که مسئولیت هماهنگی خدمات، پیگیری اجرای برنامه توانمندسازی و نظارت جامع بر روند پرونده مددجو را بر عهده دارد.',
    category: 'core'
  },
  {
    termFa: 'پرونده مددکاری',
    termEn: 'Case File',
    definition: 'مجموعه منسجم و شماره‌گذاری‌شده مستندات، فرم‌ها، مدارک هویتی، قراردادها و گزارش‌های بالینی مربوط به یک مددجو یا خانوار.',
    category: 'core'
  },
  {
    termFa: 'پرونده فعال',
    termEn: 'Active Case',
    definition: 'پرونده‌ای که در حال حاضر مداخلات و خدمات مصوب در آن در حال اجرا و پایش مستمر است (جلد سرمه‌ای).',
    category: 'core'
  },
  {
    termFa: 'پرونده مختومه',
    termEn: 'Closed Case',
    definition: 'پرونده‌ای که فرآیند مدیریت مورد آن پس از تحقق اهداف، استقلال خانواده، انتقال یا انصراف به پایان رسمی رسیده است (جلد خاکستری).',
    category: 'core'
  },
  {
    termFa: 'پرونده بحرانی و پرخطر',
    termEn: 'High-Risk / Crisis Case',
    definition: 'پرونده‌ای که به علت وجود تهدید فوری برای جان، سلامت، کودک یا امنیت روانی نیازمند مداخله همان‌روزه است (جلد قرمز).',
    category: 'core'
  },

  // Assessment
  {
    termFa: 'ارزیابی اولیه',
    termEn: 'Initial Assessment',
    definition: 'نخستین بررسی سریع و غربالگری برای تعیین وضعیت هویت، احراز صلاحیت ورود و شناسایی نیازهای فوری و بحرانی.',
    category: 'assessment'
  },
  {
    termFa: 'ارزیابی جامع',
    termEn: 'Comprehensive Assessment',
    definition: 'بررسی عمیق و چندبعدی وضعیت اجتماعی، اقتصادی، سلامت جسمی، سلامت روان، آموزش، اشتغال، مسکن و شبکه حمایتی خانوار.',
    category: 'assessment'
  },
  {
    termFa: 'ارزیابی خطر',
    termEn: 'Risk Assessment',
    definition: 'شناسایی و تحلیل عوامل تهدیدکننده سلامت، ایمنی یا رفاه مددجو و تعیین ضریب فوریت اقدامات مداخله‌ای.',
    category: 'assessment'
  },
  {
    termFa: 'ارزیابی نیازها',
    termEn: 'Needs Assessment',
    definition: 'تعیین سیستماتیک شکاف‌های موجود بین وضعیت فعلی مددجو و استانداردهای زیستی پایه جهت اولویت‌بندی خدمات.',
    category: 'assessment'
  },
  {
    termFa: 'بازنگری پرونده',
    termEn: 'Case Review',
    definition: 'بررسی مجدد پرونده و ارزیابی میزان پیشرفت یا نیاز به اصلاح و تعدیل برنامه در مواجهه با شرایط نوظهور.',
    category: 'assessment'
  },

  // Planning
  {
    termFa: 'برنامه مدیریت مورد (پلان مراقبت)',
    termEn: 'Individual Care Plan (ICP) / Case Plan',
    definition: 'سند رسمی و مشارکتی که اهداف، فعالیت‌ها، مسئولیت‌ها، منابع مورد نیاز و زمان‌بندی مداخلات را مشخص می‌کند.',
    category: 'planning'
  },
  {
    termFa: 'هدف SMART',
    termEn: 'SMART Goal',
    definition: 'هدفی که دارای ۵ ویژگی مشخص (Specific)، قابل اندازه‌گیری (Measurable)، دست‌یافتنی (Achievable)، مرتبط (Relevant) و زمان‌بندی‌شده (Time-bound) باشد.',
    category: 'planning'
  },
  {
    termFa: 'مداخله اجتماعی',
    termEn: 'Intervention',
    definition: 'هر اقدام برنامه‌ریزی‌شده و تخصصی مددکار یا تیم برای رفع نیاز، کاهش مشکل یا ارتقای تاب‌آوری مددجو.',
    category: 'planning'
  },
  {
    termFa: 'توانمندسازی',
    termEn: 'Empowerment',
    definition: 'تقویت ظرفیت‌ها، مهارت‌ها و منابع فرد یا خانواده برای حل مستقل مسائل، کسب درآمد پایدار و قطع وابستگی حمایتی.',
    category: 'planning'
  },

  // Services
  {
    termFa: 'ارجاع بین‌سازمانی',
    termEn: 'Referral',
    definition: 'معرفی رسمی و هدفمند مددجو به سازمان، بیمارستان، مرکز فنی‌وحرفه‌ای یا خدمت دیگر برای دریافت خدمات تخصصی مکمل.',
    category: 'service'
  },
  {
    termFa: 'هماهنگی خدمات',
    termEn: 'Service Coordination',
    definition: 'مدیریت پیوسته و هماهنگی بین کلیه ارائه‌دهندگان خدمات دولتی، مردمی و خیریه‌ها برای جلوگیری از موازی‌کاری و هم‌پوشانی.',
    category: 'service'
  },
  {
    termFa: 'پیگیری',
    termEn: 'Follow-up',
    definition: 'بررسی مستمر وضعیت مددجو پس از ارائه خدمت یا در مقاطع پس از بستن پرونده جهت حصول اطمینان از پایداری نتایج.',
    category: 'service'
  },
  {
    termFa: 'پایش دوره‌ای',
    termEn: 'Monitoring',
    definition: 'پایش منظم و سیستماتیک اجرای برنامه مدیریت مورد و سنجش میزان پیشرفت شاخص‌های تعیین‌شده در مواعد هفتگی/ماهانه.',
    category: 'service'
  },
  {
    termFa: 'اختتام رسمی پرونده',
    termEn: 'Case Closure',
    definition: 'پایان رسمی فرآیند مدیریت مورد پس از تحقق اهداف، ارزیابی نهایی و ثبت تأییدات مدیریتی.',
    category: 'service'
  },

  // Quality
  {
    termFa: 'شاخص کلیدی عملکرد',
    termEn: 'Key Performance Indicator (KPI)',
    definition: 'معیار کمی یا کیفی استاندارد برای سنجش کارایی، اثربخشی، سرعت و کیفیت خدمات مدیریت مورد.',
    category: 'quality'
  },
  {
    termFa: 'تضمین کیفیت',
    termEn: 'Quality Assurance (QA)',
    definition: 'مجموعه فرآیندهای نظام‌مند و پیشگیرانه برای اطمینان از رعایت کامل استانداردها و دستورالعمل‌های ISO در ارائه خدمات.',
    category: 'quality'
  },
  {
    termFa: 'کنترل کیفیت',
    termEn: 'Quality Control (QC)',
    definition: 'بررسی و ممیزی عینی پرونده‌ها، امضاها، مدارک مالی و نتایج به دست آمده با الزامات مصوب.',
    category: 'quality'
  },
  {
    termFa: 'ممیزی پرونده',
    termEn: 'Case Audit',
    definition: 'ارزیابی بی‌طرفانه و ساختاریافته از انطباق پرونده‌ها با چک‌لیست‌های کیفی و دستورالعمل‌های اجرایی.',
    category: 'quality'
  },
  {
    termFa: 'اقدام اصلاحی',
    termEn: 'Corrective Action (CAP)',
    definition: 'اقدام سازمان‌یافته برای ریشه‌کنی علل عدم انطباق یا نقص کیفی جهت پیشگیری از تکرار مجدد آن.',
    category: 'quality'
  },

  // Social Work Tools
  {
    termFa: 'شبکه حمایت اجتماعی',
    termEn: 'Social Support Network',
    definition: 'مجموعه افراد، خویشاوندان، دوستان، گروه‌های مردمی و سازمان‌هایی که منابع عاطفی، مالی و مشاوره‌ای در اختیار مددجو قرار می‌دهند.',
    category: 'social_work'
  },
  {
    termFa: 'ژنوگرام (شجره‌نامه تحلیلی)',
    termEn: 'Genogram',
    definition: 'نمودار ترسیمی ساختار خانواده و روابط زیستی-عاطفی در حداقل ۳ نسل برای کشف الگوهای بیماری، اعتیاد، ازدواج و تعارض.',
    category: 'social_work'
  },
  {
    termFa: 'اکومپ (نقشه بوم‌شناختی)',
    termEn: 'Eco-map',
    definition: 'نمودار ترسیمی ارتباط مددجو و خانواده با سیستم‌های پیرامونی (مدرسه، مسجد، بهزیستی، درمانگاه، بازار کار) و ماهیت پیوندها.',
    category: 'social_work'
  },
  {
    termFa: 'تیم چندرشته‌ای',
    termEn: 'Multi-Disciplinary Team (MDT)',
    definition: 'ترکیب متخصصان مددکاری، روان‌شناسی، پزشکی، حقوقی و کارآفرینی که برای بررسی پرونده‌های پیچیده همکاری می‌کنند.',
    category: 'social_work'
  },

  // Target Groups
  {
    termFa: 'کودک در معرض خطر',
    termEn: 'Child at Risk',
    definition: 'کودک یا نوجوانی که به دلیل فقر، بدسرپرستی، ترک تحصیل، کار کودک یا خشونت در معرض آسیب جدی جسمی یا روانی قرار دارد.',
    category: 'target_group'
  },
  {
    termFa: 'سالمند وابسته',
    termEn: 'Dependent Elderly',
    definition: 'سالمند بالای ۶۰ سالی که برای انجام امور روزمره (ADL) نظیر حمام، تحرک، غذا خوردن یا مصرف دارو نیازمند مراقب است.',
    category: 'target_group'
  },
  {
    termFa: 'فرد دارای معلولیت',
    termEn: 'Person with Disabilities (PWD)',
    definition: 'فردی با محدودیت پایدار جسمی، ذهنی، حسی یا روانی که نیازمند خدمات توانبخشی، وسایل کمکی و مناسب‌سازی محیط است.',
    category: 'target_group'
  },
  {
    termFa: 'زن سرپرست خانوار',
    termEn: 'Female Head of Household',
    definition: 'بانویی که به دلیل فوت، طلاق، اعتیاد، زندانی بودن یا ازکارافتادگی همسر مسئولیت اصلی تأمین معاش خانواده را بر دوش دارد.',
    category: 'target_group'
  },

  // Abbreviations
  { termFa: 'CM', termEn: 'Case Management', definition: 'مدیریت مورد', category: 'abbreviation' },
  { termFa: 'PCM', termEn: 'Professional Case Management', definition: 'مدیریت مورد حرفه‌ای', category: 'abbreviation' },
  { termFa: 'SOP', termEn: 'Standard Operating Procedure', definition: 'فرآیند و دستورالعمل اجرایی استاندارد', category: 'abbreviation' },
  { termFa: 'KPI', termEn: 'Key Performance Indicator', definition: 'شاخص کلیدی عملکرد', category: 'abbreviation' },
  { termFa: 'QA', termEn: 'Quality Assurance', definition: 'تضمین کیفیت', category: 'abbreviation' },
  { termFa: 'QC', termEn: 'Quality Control', definition: 'کنترل کیفیت', category: 'abbreviation' },
  { termFa: 'MDT', termEn: 'Multi-Disciplinary Team', definition: 'تیم چندرشته‌ای تخصصی', category: 'abbreviation' },
  { termFa: 'ICP', termEn: 'Individual Care Plan', definition: 'برنامه مراقبت و توانمندسازی فردی', category: 'abbreviation' },
  { termFa: 'M&E', termEn: 'Monitoring and Evaluation', definition: 'پایش و ارزشیابی', category: 'abbreviation' },
  { termFa: 'FVI', termEn: 'Family Vulnerability Index', definition: 'شاخص آسیب‌پذیری خانواده', category: 'abbreviation' },
  { termFa: 'ADL', termEn: 'Activities of Daily Living', definition: 'فعالیت‌های پایه روزمره زندگی سالمندان و معلولان', category: 'abbreviation' },
  { termFa: 'IADL', termEn: 'Instrumental Activities of Daily Living', definition: 'فعالیت‌های ابزاری روزمره زندگی', category: 'abbreviation' },
  { termFa: 'PSS', termEn: 'Psychosocial Support', definition: 'حمایت روانی-اجتماعی', category: 'abbreviation' },

  // Legal & Ethics
  {
    termFa: 'رضایت آگاهانه',
    termEn: 'Informed Consent',
    definition: 'موافقت داوطلبانه و کتبی مددجو پس از دریافت توضیحات شفاف درباره اهداف، فرآیندها، حقوق و محرمانگی بدون هیچ‌گونه اجبار.',
    category: 'legal_ethics'
  },
  {
    termFa: 'اصل محرمانگی',
    termEn: 'Confidentiality',
    definition: 'تعهد حرفه‌ای و اخلاقی مبنی بر عدم افشای هرگونه اطلاعات یا اسرار مددجو مگر به حکم دادگاه صالح یا خطر جانی صریح.',
    category: 'legal_ethics'
  },
  {
    termFa: 'تعارض منافع',
    termEn: 'Conflict of Interest',
    definition: 'وضعیتی که در آن منافع شخصی، خانوادگی یا مالی پرسنل می‌تواند بر تصمیم‌گیری حرفه‌ای و بی‌طرفانه اثر سوء بگذارد.',
    category: 'legal_ethics'
  },
  {
    termFa: 'رویکرد مبتنی بر حقوق',
    termEn: 'Rights-Based Approach',
    definition: 'ارائه خدمت به عنوان حق انسانی مددجو و نه از سر ترحم، با تأکید بر کرامت، عدالت و مشارکت فعال متقاضی.',
    category: 'legal_ethics'
  },

  // Risk
  {
    termFa: 'عامل خطر (ریسک فاکتور)',
    termEn: 'Risk Factor',
    definition: 'هر متغیر، رویداد یا شرایطی که احتمال بروز آسیب، بحران یا شکست برنامه توانمندسازی را افزایش می‌دهد.',
    category: 'risk'
  },
  {
    termFa: 'عامل محافظت‌کننده (تاب‌آوری)',
    termEn: 'Protective Factor',
    definition: 'نقاط قوت، حمایت‌های اجتماعی و مهارت‌های فردی که آسیب‌پذیری خانواده را کاهش داده و تاب‌آوری را بالا می‌برد.',
    category: 'risk'
  },
  {
    termFa: 'مداخله در بحران',
    termEn: 'Crisis Intervention',
    definition: 'اقدام فوری، ضربتی و سازمان‌یافته برای مهار خطر جانی، خشونت، بی‌خانمانی حاد یا افکار خودکشی.',
    category: 'risk'
  }
];
