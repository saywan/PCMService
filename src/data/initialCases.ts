import { CaseFile } from '../types';

export const INITIAL_CASES: CaseFile[] = [
  {
    id: 'case-1',
    caseNumber: 'PCM-1405-000125',
    nationalId: '3739812401',
    fullName: 'گلناز رحمانی',
    fatherName: 'رحمان',
    familyHeadName: 'گلناز رحمانی (زن سرپرست خانوار)',
    birthYear: 1367,
    maritalStatus: 'همسر متوفی (سرپرست خانوار)',
    education: 'دیپلم طراحی دوخت',
    phone: '09183719024',
    secondaryPhone: '08733284091',
    address: 'سنندج، خیابان غفور، کوچه نسترن ۴، پلاک ۱۸',
    neighborhood: 'محله غفور',
    registrationDate: '۱۴۰۵/۰۱/۱۸',
    caseType: 'empowerment',
    colorCode: 'green',
    riskLevel: 'medium',
    priority: 'medium',
    assignedSocialWorker: 'سارا احمدی (مددکار ارشد)',
    supervisor: 'مهندس حسینی (معاونت خدمات اجتماعی)',
    needsSummary: 'زن سرپرست خانوار به همراه ۲ فرزند دانش‌آموز، نیازمند توسعه کارگاه خیاطی خانگی، اتصال به بازار فروش و کمک‌هزینه تحصیلی فرزندان.',
    fviScore: 16,
    selfSufficiencyScore: 24,
    progressPercentage: 80,
    familyMembersCount: 3,
    housingType: 'استیجاری (رهن ۲۰ میلیون - اجاره ماهیانه ۲.۵ میلیون)',
    monthlyRent: 2500000,
    monthlyIncome: 6500000,
    monthlyExpenses: 8000000,
    debtsAmount: 12000000,
    otherInstitutionsSupport: ['یارانه معیشتی دولت', 'حامی خیرین دارالاحسان'],
    skillSets: ['خیاطی صنعتی', 'دوخت لباس کردی و مانتو', 'قالیبافی'],
    intakeNotes: 'همسر در سال ۱۴۰۲ بر اثر سانحه رانندگی فوت شده است. دارای مهارت فنی بالا و انگیزه فوق‌العاده برای استقلال اقتصادی کامل. فرزندان دارای نمرات درسی عالی هستند.',
    familyMembers: [
      { id: 'fm-1', fullName: 'گلناز رحمانی', relation: 'سرپرست (مادر)', age: 38, education: 'دیپلم', jobStatus: 'خیاطی خانگی پاره‌وقت', healthStatus: 'سالم' },
      { id: 'fm-2', fullName: 'سارینا رستمی', relation: 'فرزند اول (دختر)', age: 14, education: 'پایه هشتم (ممتاز)', jobStatus: 'محصل', healthStatus: 'سالم' },
      { id: 'fm-3', fullName: 'آرمین رستمی', relation: 'فرزند دوم (پسر)', age: 10, education: 'پایه چهارم (ممتاز)', jobStatus: 'محصل', healthStatus: 'سالم' }
    ],
    assessmentDomains: [
      { domainKey: 'income_livelihood', domainFa: 'معیشت و درآمد پایدار', score: 2, maxScore: 5, status: 'moderate', findings: 'درآمد ماهیانه ناکافی است اما پتانسیل جهش با تجهیز کارگاه وجود دارد.', priorityAction: 'تجهیز چرخ خیاطی صنعتی و خرید طاقه پارچه عمده' },
      { domainKey: 'housing_safety', domainFa: 'مسکن و ایمنی سکونت', score: 2, maxScore: 5, status: 'moderate', findings: 'منزل استیجاری تمیز با دسترسی مناسب، نیازمند تمدید قرارداد در تیرماه.', priorityAction: 'رایزنی با موجر جهت تمدید بدون افزایش سنگین اجاره' },
      { domainKey: 'health_treatment', domainFa: 'سلامت، درمان و تغذیه', score: 1, maxScore: 5, status: 'low_risk', findings: 'اعضای خانواده تحت پوشش بیمه سلامت بوده و از سلامت عمومی خوبی برخوردارند.', priorityAction: 'انجام چکاپ ۶ ماهه دندانپزشکی فرزندان' },
      { domainKey: 'education_skills', domainFa: 'آموزش، تحصیل و مهارت', score: 1, maxScore: 5, status: 'low_risk', findings: 'دانش‌آموزان بااستعداد، مادر دارای گواهینامه مهارت خیاطی از سازمان فنی‌حرفه‌ای.', priorityAction: 'تأمین مستمر کتب کمک‌آموزشی و لوازم‌التحریر' },
      { domainKey: 'psychosocial_support', domainFa: 'روان‌شناختی و شبکه اجتماعی', score: 1, maxScore: 5, status: 'low_risk', findings: 'تاب‌آوری روانی مناسب، عدم اعتیاد و ناهنجاری رفتاری در خانواده.', priorityAction: 'حضور در کارگاه‌های مهارت فرزندپروری دارالاحسان' },
      { domainKey: 'legal_protection', domainFa: 'حقوقی و مستندات هویتی', score: 0, maxScore: 5, status: 'low_risk', findings: 'تمام اسناد سجلی، انحصار وراثت و گواهی فوت همسر تکمیل و بدون نقص است.', priorityAction: 'بدون اقدام حقوقی فوری' }
    ],
    documents: [
      { id: 'doc-1', title: 'تصویر شناسنامه و کارت ملی سرپرست و فرزندان', type: 'identity', documentNumber: '3739812401', issueDate: '۱۴۰۵/۰۱/۱۸', isVerified: true, verifiedBy: 'سارا احمدی' },
      { id: 'doc-2', title: 'اجاره‌نامه رسمی مسکن هولوگرام‌دار', type: 'rental', documentNumber: 'RENT-94812', issueDate: '۱۴۰۴/۰۴/۱۵', isVerified: true, verifiedBy: 'سارا احمدی' },
      { id: 'doc-3', title: 'گواهی مهارت فنی و حرفه‌ای خیاطی نازک‌دوزی', type: 'financial', documentNumber: 'TVTO-88319', issueDate: '۱۴۰۳/۱۱/۲۰', isVerified: true, verifiedBy: 'واحد اشتغال' },
      { id: 'doc-4', title: 'گواهی انحصار وراثت و فوت همسر', type: 'court', documentNumber: 'CRT-40291', issueDate: '۱۴۰۲/۰۹/۱۰', isVerified: true, verifiedBy: 'مشاور حقوقی' }
    ],
    completedForms: [
      {
        id: 'cf-1',
        formCode: 'CM-01',
        formTitle: 'فرم پذیرش و ثبت‌نام اولیه',
        chapter: 'اطلاعات پایه پرونده',
        completedDate: '۱۴۰۵/۰۱/۱۸',
        filledBy: 'سارا احمدی',
        verifiedBy: 'مهندس حسینی',
        status: 'approved',
        values: {
          caseId: 'PCM-1405-000125',
          fullName: 'گلناز رحمانی',
          nationalId: '3739812401',
          referralSource: 'معرفی معتمدین محلی',
          mainReason: 'زن سرپرست خانوار خواهان توسعه کسب‌وکار خیاطی جهت تامین معیشت خودکفا و عدم وابستگی به خیریه.'
        },
        notes: 'متقاضی کلیه شرایط آیین‌نامه مدیریت مورد دارالاحسان را احراز نمود.'
      },
      {
        id: 'cf-2',
        formCode: 'CM-04',
        formTitle: 'فرم ارزیابی جامع خانوار (۹ بعدی)',
        chapter: 'اطلاعات پایه پرونده',
        completedDate: '۱۴۰۵/۰۱/۲۲',
        filledBy: 'سارا احمدی',
        verifiedBy: 'دکترای مددکاری اجتماعی',
        status: 'approved',
        values: {
          totalScore: '16',
          vulnerabilityLevel: 'متوسط (نیاز به مداخله توانمندسازی)',
          primaryIntervention: 'تأمین ابزار کار اشتغال‌زا و پیوند به زنجیره ارزش پوشاک'
        },
        notes: 'خانوار پتانسیل خروج از چرخه حمایت ظرف مدت حداکثر ۶ ماه را داراست.'
      },
      {
        id: 'cf-3',
        formCode: 'CM-08',
        formTitle: 'برنامه توانمندسازی و اقدام فردی (ICP)',
        chapter: 'برنامه‌ریزی و تدوین ICP',
        completedDate: '۱۴۰۵/۰۱/۲۸',
        filledBy: 'سارا احمدی',
        verifiedBy: 'مهندس حسینی',
        status: 'approved',
        values: {
          coreGoal: 'رسیدن به درآمد ماهانه خالص حداقل ۹ میلیون تومان از طریق خیاطی صنعتی',
          targetPeriodMonths: '۳ ماهه',
          signedByClient: 'بله، تایید و امضا شد'
        },
        notes: 'تعهد دوطرفه بین مؤسسه و مددجو منعقد گردید.'
      },
      {
        id: 'cf-4',
        formCode: 'CM-20',
        formTitle: 'گزارش پیشرفت و پایش دوره‌ای',
        chapter: 'پایش، بازبینی و سنجش نتایج',
        completedDate: '۱۴۰۵/۰۲/۲۰',
        filledBy: 'سارا احمدی',
        status: 'approved',
        values: {
          progressRate: '80%',
          statusSummary: 'چرخ خیاطی صنعتی تحویل داده شد. مددجو اولین سری ۵۰ تایی مانتو مدارس را با موفقیت تحویل داده است.'
        }
      }
    ],
    smartGoals: [
      { id: 'g1', goal: 'تأمین چرخ خیاطی صنعتی راسته دوز و زیگزال ظرف ۴۵ روز', targetDate: '۱۴۰۵/۰۳/۰۱', responsible: 'واحد اشتغال دارالاحسان', status: 'completed' },
      { id: 'g2', goal: 'اتصال به بازار فروش مانتو و لباس محلی سنندج ظرف ۶۰ روز', targetDate: '۱۴۰۵/۰۳/۱۵', responsible: 'مددکار مسئول و کارآفرین همکار', status: 'in_progress' },
      { id: 'g3', goal: 'رسیدن به درآمد ماهانه مستقل حداقل ۹ میلیون تومان ظرف ۹۰ روز', targetDate: '۱۴۰۵/۰۴/۱۵', responsible: 'مددجو', status: 'in_progress' }
    ],
    servicesProvided: [
      { id: 's1', serviceType: 'تجهیزات اشتغال خرد (چرخ خیاطی صنعتی زوجی)', date: '۱۴۰۵/۰۲/۰۴', provider: 'صندوق قرض‌الحسنه دارالاحسان', cost: 18000000, receiptNumber: 'REC-90421', category: 'equipment' },
      { id: 's2', serviceType: 'بسته لوازم‌التحریر و بن پوشاک کودکان', date: '۱۴۰۵/۰۲/۱۵', provider: 'واحد خدمات اجتماعی', cost: 2500000, receiptNumber: 'REC-90510', category: 'education' },
      { id: 's3', serviceType: 'مشاوره بازاریابی و تعیین قیمت تمام‌شده محصول', date: '۱۴۰۵/۰۲/۱۸', provider: 'کلینیک کسب‌وکار دارالاحسان', cost: 0, receiptNumber: 'CON-1102', category: 'counseling' }
    ]
  },
  {
    id: 'case-2',
    caseNumber: 'PCM-1405-000189',
    nationalId: '3730048219',
    fullName: 'کاوه محمودی',
    fatherName: 'محمود',
    familyHeadName: 'کاوه محمودی',
    birthYear: 1358,
    maritalStatus: 'متاهل',
    education: 'ابتدایی',
    phone: '09187741209',
    secondaryPhone: '08733418820',
    address: 'سنندج، شهرک بهاران، فاز ۲، مجتمع گلها، بلوک ۳، واحد ۷',
    neighborhood: 'شهرک بهاران سنندج',
    registrationDate: '۱۴۰۵/۰۱/۲۵',
    caseType: 'crisis',
    colorCode: 'red',
    riskLevel: 'critical',
    priority: 'urgent',
    assignedSocialWorker: 'امید سعیدی (مددکار کشیک بحران)',
    supervisor: 'مهندس حسینی',
    needsSummary: 'بیماری حاد ریوی سرپرست، تخلیه فوری مسکن استیجاری به دلیل ناتوانی در پرداخت و خطر جدی ترک تحصیل کودک ۱۲ ساله.',
    fviScore: 34,
    selfSufficiencyScore: 11,
    progressPercentage: 55,
    familyMembersCount: 4,
    housingType: 'استیجاری در شرف تخلیه فوری (ودیعه منقضی، بدهی ۴ ماه اجاره)',
    monthlyRent: 3800000,
    monthlyIncome: 2100000,
    monthlyExpenses: 9500000,
    debtsAmount: 28000000,
    otherInstitutionsSupport: ['پرونده در نوبت بررسی بهزیستی سنندج'],
    skillSets: ['کارگر ساختمانی سابق (در حال حاضر ازکارافتاده موقت به علت بیماری)'],
    intakeNotes: 'پرونده فوق‌العاده بحرانی - اخطاریه تخلیه مسکن صادر شده و سرپرست به علت آسیب شدید ریوی زمین‌گیر شده است. همسر در کارگاه بسته‌بندی حبوبات کار پاره‌وقت می‌کند.',
    familyMembers: [
      { id: 'fm-4', fullName: 'کاوه محمودی', relation: 'سرپرست (پدر)', age: 47, education: 'ابتدایی', jobStatus: 'ازکارافتاده موقت بیمار', healthStatus: 'بیماری حاد ریوی COPD' },
      { id: 'fm-5', fullName: 'شیدا فتاحی', relation: 'همسر (مادر)', age: 41, education: 'سیکل', jobStatus: 'کارگر فصلی پاره‌وقت', healthStatus: 'دیسک کمر خفیف' },
      { id: 'fm-6', fullName: 'پویا محمودی', relation: 'فرزند اول (پسر)', age: 12, education: 'پایه ششم (در خطر ترک تحصیل)', jobStatus: 'محصل', healthStatus: 'سالم' },
      { id: 'fm-7', fullName: 'آلا محمودی', relation: 'فرزند دوم (دختر)', age: 7, education: 'پایه اول ابتدایی', jobStatus: 'محصل', healthStatus: 'سالم' }
    ],
    assessmentDomains: [
      { domainKey: 'income_livelihood', domainFa: 'معیشت و درآمد پایدار', score: 5, maxScore: 5, status: 'critical', findings: 'بحران کامل درآمدی، عدم تامین حداقل کالری روزانه خانوار.', priorityAction: 'تخصیص سبد غذایی پروتئینی و کمک‌معیشت اضطراری' },
      { domainKey: 'housing_safety', domainFa: 'مسکن و ایمنی سکونت', score: 5, maxScore: 5, status: 'critical', findings: 'حکم قطعی تخلیه صادر شده و خطر کارتن‌خوابی و آوارگی خانوار بالاست.', priorityAction: 'مداخله ۲۴ ساعته جهت پرداخت ودیعه مسکن و تمدید قرارداد' },
      { domainKey: 'health_treatment', domainFa: 'سلامت، درمان و تغذیه', score: 4, maxScore: 5, status: 'high_risk', findings: 'بیماری ریوی نیازمند داروهای گران‌قیمت اسپری تنفسی و فیزیوتراپی هفتگی است.', priorityAction: 'معرفی به بیمارستان توحید با تخفیف ۱۰۰ درصدی خیریه' },
      { domainKey: 'education_skills', domainFa: 'آموزش و حفاظت کودک', score: 4, maxScore: 5, status: 'high_risk', findings: 'فرزند ۱۲ ساله به دلیل فقر مالی دو هفته از مدرسه غیبت داشته است.', priorityAction: 'دیدار با مدیر مدرسه و ثبت تعهد بازگشت قطعی به تحصیل' }
    ],
    documents: [
      { id: 'doc-5', title: 'اخطاریه رسمی تخلیه شعبه شورای حل اختلاف سنندج', type: 'court', documentNumber: 'CRT-99410', issueDate: '۱۴۰۵/۰۱/۲۲', isVerified: true, verifiedBy: 'امید سعیدی' },
      { id: 'doc-6', title: 'پرونده پزشکی و اسکن ریه بیمارستان توحید', type: 'medical', documentNumber: 'MED-77120', issueDate: '۱۴۰۵/۰۱/۲۰', isVerified: true, verifiedBy: 'پزشک معتمد' },
      { id: 'doc-7', title: 'شناسنامه‌ها و مدارک هویتی اعضای خانواده', type: 'identity', documentNumber: '3730048219', issueDate: '۱۴۰۵/۰۱/۲۵', isVerified: true, verifiedBy: 'امید سعیدی' }
    ],
    completedForms: [
      {
        id: 'cf-5',
        formCode: 'CM-01',
        formTitle: 'فرم پذیرش و ثبت‌نام اولیه',
        chapter: 'اطلاعات پایه پرونده',
        completedDate: '۱۴۰۵/۰۱/۲۵',
        filledBy: 'امید سعیدی',
        verifiedBy: 'مهندس حسینی',
        status: 'approved',
        values: {
          caseId: 'PCM-1405-000189',
          fullName: 'کاوه محمودی',
          nationalId: '3730048219',
          referralSource: 'ارجاع مراکز درمانی/بیمارستان',
          mainReason: 'فوریت و بحران مسکن و درمان حاد ریوی'
        }
      },
      {
        id: 'cf-6',
        formCode: 'CM-06',
        formTitle: 'فرم غربالگری فوری بحران و ارزیابی ریسک',
        chapter: 'اطلاعات پایه پرونده',
        completedDate: '۱۴۰۵/۰۱/۲۶',
        filledBy: 'امید سعیدی',
        verifiedBy: 'مهندس حسینی',
        status: 'approved',
        values: {
          riskScore: 'سطح قرمز - اقدام همان‌روزه',
          actionTaken: 'تصویب وام بلاعوض ودیعه مسکن و هماهنگی بستری در بیمارستان'
        }
      }
    ],
    smartGoals: [
      { id: 'g4', goal: 'تأمین ودیعه مسکن اضطراری ظرف ۷۲ ساعت برای جلوگیری از بی‌خانمانی', targetDate: '۱۴۰۵/۰۲/۰۲', responsible: 'کمیته امداد و دارالاحسان', status: 'completed' },
      { id: 'g5', goal: 'انجام آزمایشات تخصصی و بستری در بیمارستان توحید ظرف ۱۰ روز', targetDate: '۱۴۰۵/۰۲/۱۰', responsible: 'کارشناس درمان', status: 'completed' },
      { id: 'g6', goal: 'تثبیت حضور فرزند در مدرسه و ممانعت از کار کودک', targetDate: '۱۴۰۵/۰۲/۲۰', responsible: 'مددکار کودک', status: 'in_progress' }
    ],
    servicesProvided: [
      { id: 's4', serviceType: 'کمک‌هزینه ودیعه مسکن اضطراری (بلاعوض)', date: '۱۴۰۵/۰۲/۰۱', provider: 'معاونت امداد و درمان دارالاحسان', cost: 35000000, receiptNumber: 'REC-90311', category: 'housing' },
      { id: 's5', serviceType: 'داروهای تنفسی و فیزیوتراپی ریه بیمارستان توحید', date: '۱۴۰۵/۰۲/۱۱', provider: 'مرکز درمان خیریه', cost: 4200000, receiptNumber: 'REC-90480', category: 'medical' },
      { id: 's6', serviceType: 'سبد مواد غذایی کامل پروتئینی و بهداشتی', date: '۱۴۰۵/۰۲/۱۸', provider: 'انبار ارزاق دارالاحسان', cost: 3000000, receiptNumber: 'REC-90601', category: 'financial' }
    ]
  },
  {
    id: 'case-3',
    caseNumber: 'PCM-1405-000094',
    nationalId: '3721890334',
    fullName: 'خدیجه مرادی',
    fatherName: 'عزیز',
    familyHeadName: 'خدیجه مرادی',
    birthYear: 1342,
    maritalStatus: 'همسر متوفی',
    education: 'بی‌سواد',
    phone: '09188720199',
    address: 'سنندج، خیابان فردوسی، کوچه تختی، پلاک ۷',
    neighborhood: 'خیابان فردوسی',
    registrationDate: '۱۴۰۴/۱۱/۱۰',
    caseType: 'monitoring',
    colorCode: 'orange',
    riskLevel: 'low',
    priority: 'low',
    assignedSocialWorker: 'سارا احمدی (مددکار ارشد)',
    supervisor: 'مهندس حسینی',
    needsSummary: 'سالمند تنها با بیماری مزمن فشار خون و دیابت نوع ۲، نیازمند پایش مستمر سلامت، داروهای تخصصی و سبد اقلام بهداشتی و تغذیه سالم.',
    fviScore: 14,
    selfSufficiencyScore: 20,
    progressPercentage: 90,
    familyMembersCount: 1,
    housingType: 'ملکی موروثی قدیمی',
    monthlyIncome: 4500000,
    monthlyExpenses: 4800000,
    debtsAmount: 0,
    otherInstitutionsSupport: ['مستمری‌بگیر بازنشستگی کشوری حداقلی'],
    intakeNotes: 'سالمند فاقد فرزند ساکن سنندج، پایش وضعیت سلامت هر دو هفته یک‌بار توسط تیم مراقبت در منزل صورت می‌پذیرد.',
    familyMembers: [
      { id: 'fm-8', fullName: 'خدیجه مرادی', relation: 'خود شخص', age: 63, education: 'بی‌سواد', jobStatus: 'سالمند / خانه‌دار', healthStatus: 'دیابت و فشارخون تحت کنترل' }
    ],
    completedForms: [
      {
        id: 'cf-7',
        formCode: 'CM-01',
        formTitle: 'فرم پذیرش و ثبت‌نام اولیه',
        chapter: 'اطلاعات پایه پرونده',
        completedDate: '۱۴۰۴/۱۱/۱۰',
        filledBy: 'سارا احمدی',
        status: 'approved',
        values: { caseId: 'PCM-1405-000094', fullName: 'خدیجه مرادی', referralSource: 'معتمدین محلی' }
      },
      {
        id: 'cf-8',
        formCode: 'CM-24',
        formTitle: 'فرم پایش و ثبت بازدید منزل (Home Visit)',
        chapter: 'پایش، بازبینی و سنجش نتایج',
        completedDate: '۱۴۰۵/۰۲/۰۵',
        filledBy: 'سارا احمدی',
        status: 'approved',
        values: {
          visitObjective: 'ارزیابی وضعیت داروهای دیابت و ایمنی مسکن سالمند',
          findings: 'وضعیت منزل تمیز، قند خون ناشتا ۱۲۵ و فشار خون ۱۳ روی ۸ ثبت شد.'
        }
      }
    ],
    smartGoals: [
      { id: 'g7', goal: 'سرکشی دوره‌ای و تست قند/فشار خون هر دو هفته یک‌بار', targetDate: '۱۴۰۵/۰۴/۰۱', responsible: 'کارشناس سلامت', status: 'in_progress' },
      { id: 'g8', goal: 'تأمین مستمر داروها و سبد غذایی دیابتی ماهانه', targetDate: '۱۴۰۵/۰۳/۳۰', responsible: 'واحد تدارکات', status: 'completed' }
    ],
    servicesProvided: [
      { id: 's7', serviceType: 'دستگاه تست قند خون + ۱۰۰ نوار + سبد ارگانیک', date: '۱۴۰۵/۰۱/۲۰', provider: 'دارالاحسان', cost: 1800000, receiptNumber: 'REC-89940', category: 'medical' },
      { id: 's8', serviceType: 'داروهای انسولین و مکمل‌های تقویتی سالمندی', date: '۱۴۰۵/۰۲/۱۵', provider: 'داروخانه هلال احمر سنندج', cost: 2100000, receiptNumber: 'REC-90550', category: 'medical' }
    ]
  },
  {
    id: 'case-4',
    caseNumber: 'PCM-1404-000780',
    nationalId: '3735519800',
    fullName: 'آرش صادقی',
    fatherName: 'صادق',
    familyHeadName: 'آرش صادقی',
    birthYear: 1372,
    maritalStatus: 'متاهل',
    education: 'کاردانی الکترونیک',
    phone: '09183794411',
    address: 'سنندج، نایسر، خیابان امام شافعی، کوچه یاس ۲',
    neighborhood: 'نایسر سنندج',
    registrationDate: '۱۴۰۴/۰۶/۱۵',
    caseType: 'closed',
    colorCode: 'gray',
    riskLevel: 'low',
    priority: 'low',
    assignedSocialWorker: 'امید سعیدی',
    supervisor: 'مهندس حسینی',
    needsSummary: 'ترخیص موفق پس از راه‌اندازی کارگاه تخصصی تعمیرات موبایل، تسویه کامل تسهیلات و رسیدن به خودکفایی اقتصادی پایدار.',
    fviScore: 6,
    selfSufficiencyScore: 33,
    progressPercentage: 100,
    familyMembersCount: 2,
    housingType: 'استیجاری با توان پرداخت مستقل',
    monthlyIncome: 14500000,
    monthlyExpenses: 11000000,
    debtsAmount: 4000000,
    skillSets: ['تعمیرات سخت‌افزار و نرم‌افزار تلفن همراه', 'لحیم‌کاری الکترونیک'],
    intakeNotes: 'پرونده با موفقیت کامل مختومه شد، مددجو اکنون دارای مغازه فعال در نایسر با درآمد ثابت است و در مرحله پایش ۶ ماهه پس از ترخیص قرار دارد.',
    familyMembers: [
      { id: 'fm-9', fullName: 'آرش صادقی', relation: 'سرپرست (همسر)', age: 33, education: 'کاردانی', jobStatus: 'شاغل مستقل در مغازه تعمیرات موبایل', healthStatus: 'سالم' },
      { id: 'fm-10', fullName: 'روژین کمانگر', relation: 'همسر', age: 29, education: 'کارشناسی حسابداری', jobStatus: 'حسابدار پاره‌وقت', healthStatus: 'سالم' }
    ],
    completedForms: [
      {
        id: 'cf-9',
        formCode: 'CM-01',
        formTitle: 'فرم پذیرش و ثبت‌نام اولیه',
        chapter: 'اطلاعات پایه پرونده',
        completedDate: '۱۴۰۴/۰۶/۱۵',
        filledBy: 'امید سعیدی',
        status: 'approved',
        values: { caseId: 'PCM-1404-000780', fullName: 'آرش صادقی', referralSource: 'مراجعه مستقیم' }
      },
      {
        id: 'cf-10',
        formCode: 'CM-28',
        formTitle: 'صورتجلسه اختتام پرونده و رسیدن به خودکفایی',
        chapter: 'اختتام و انتقال پرونده',
        completedDate: '۱۴۰۴/۱۲/۲۲',
        filledBy: 'امید سعیدی',
        verifiedBy: 'مدیرعامل مؤسسه دارالاحسان',
        status: 'approved',
        values: {
          caseResolutionReason: 'تحقق ۱۰۰٪ اهداف توانمندسازی و درآمد ماهانه بیش از خط خودکفایی',
          finalSelfSufficiencyScore: '33 / 35',
          finalRecommendation: 'انتقال پرونده به بایگانی راکد و دعوت به عنوان حامی و کارآفرین همکار دارالاحسان'
        }
      }
    ],
    smartGoals: [
      { id: 'g9', goal: 'گذراندن دوره جامع تعمیرات برد موبایل در سازمان فنی‌وحرفه‌ای', targetDate: '۱۴۰۴/۰۹/۰۱', responsible: 'مددجو', status: 'completed' },
      { id: 'g10', goal: 'اخذ وام اشتغال و اجاره مغازه و رسیدن به سود پایدار', targetDate: '۱۴۰۴/۱۲/۲۰', responsible: 'مددجو و کارشناس اشتغال', status: 'completed' }
    ],
    servicesProvided: [
      { id: 's9', serviceType: 'تسهیلات وام قرض‌الحسنه اشتغال ۵۰۰ میلیون ریالی', date: '۱۴۰۴/۱۰/۰۵', provider: 'بانک قرض‌الحسنه رسالت با معرفی دارالاحسان', cost: 50000000, receiptNumber: 'REC-85012', category: 'equipment' },
      { id: 's10', serviceType: 'هدایت شغلی و تنظیم طرح توجیهی کسب‌وکار', date: '۱۴۰۴/۰۹/۱۰', provider: 'واحد کارآفرینی دارالاحسان', cost: 0, receiptNumber: 'ENT-4011', category: 'counseling' }
    ]
  }
];
