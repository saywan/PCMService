import { DocumentRecord } from '../types';

export const MASTER_DOCUMENT_REGISTER: DocumentRecord[] = [
  {
    code: 'PCM-MAN-001-V2.0',
    title: 'راهنمای عملیاتی و پرونده استاندارد مدیریت مورد (Case Management Manual)',
    type: 'راهنمای جامع (Manual)',
    version: '2.0',
    effectiveDate: '۱۴۰۵/۰۱/۱۵',
    reviewDate: '۱۴۰۶/۰۱/۱۵',
    status: 'approved',
    confidentiality: 'internal',
    owner: 'معاونت خدمات اجتماعی',
    responsibleUnit: 'واحد مددکاری اجتماعی'
  },
  {
    code: 'PCM-SOP-001-V2.0',
    title: 'دستورالعمل اجرایی پذیرش و تشکیل پرونده (Case Intake SOP)',
    type: 'روش اجرایی (SOP)',
    version: '2.0',
    effectiveDate: '۱۴۰۵/۰۱/۱۵',
    reviewDate: '۱۴۰۶/۰۱/۱۵',
    status: 'approved',
    confidentiality: 'internal',
    owner: 'واحد مددکاری',
    responsibleUnit: 'پذیرش و مددکاری'
  },
  {
    code: 'PCM-SOP-004-V2.0',
    title: 'دستورالعمل ارزیابی خطر و مدیریت بحران اجتماعی',
    type: 'روش اجرایی (SOP)',
    version: '2.0',
    effectiveDate: '۱۴۰۵/۰۱/۱۵',
    reviewDate: '۱۴۰۶/۰۱/۱۵',
    status: 'approved',
    confidentiality: 'confidential',
    owner: 'واحد مددکاری',
    responsibleUnit: 'تیم کشیک بحران'
  },
  {
    code: 'PCM-CM-001-V2.0',
    title: 'فرم پذیرش و ثبت‌نام اولیه مددجو',
    type: 'فرم استاندارد (Form)',
    version: '2.0',
    effectiveDate: '۱۴۰۵/۰۱/۱۵',
    reviewDate: '۱۴۰۶/۰۱/۱۵',
    status: 'approved',
    confidentiality: 'confidential',
    owner: 'واحد مددکاری',
    responsibleUnit: 'مددکاران'
  },
  {
    code: 'PCM-A-001-V2.0',
    title: 'فرم رضایت آگاهانه و حفظ محرمانگی اطلاعات',
    type: 'ضمیمه حقوقی (Attachment)',
    version: '2.0',
    effectiveDate: '۱۴۰۵/۰۱/۱۵',
    reviewDate: '۱۴۰۶/۰۱/۱۵',
    status: 'approved',
    confidentiality: 'confidential',
    owner: 'واحد حقوقی و مددکاری',
    responsibleUnit: 'مددکاران'
  },
  {
    code: 'PCM-T-001-V2.0',
    title: 'ابزار استاندارد ترسیم ژنوگرام سه نسلی خانوادگی',
    type: 'ابزار تخصصی (Tool)',
    version: '2.0',
    effectiveDate: '۱۴۰۵/۰۱/۱۵',
    reviewDate: '۱۴۰۶/۰۱/۱۵',
    status: 'approved',
    confidentiality: 'internal',
    owner: 'واحد روان‌شناسی و ارزیابی',
    responsibleUnit: 'مددکاران ارشد'
  }
];

export const ACCESS_CONTROL_MATRIX = [
  { role: 'مددکار مسئول پرونده', view: true, edit: true, approve: false, note: 'دسترسی کامل به پرونده‌های تحت نظر خود' },
  { role: 'سرپرست واحد مددکاری', view: true, edit: true, approve: true, note: 'بررسی، نظارت، ویرایش و تصویب برنامه‌ها' },
  { role: 'مدیر خدمات اجتماعی / مدیر مرکز', view: true, edit: true, approve: true, note: 'تصویب نهایی بودجه، اختتام و ارجاعات خارج سازمان' },
  { role: 'مسئول تضمین و کنترل کیفیت (QA/QC)', view: true, edit: false, approve: false, note: 'ممیزی تصادفی و ثبت گزارش انطباق' },
  { role: 'حسابرس و کارشناس مالی', view: true, edit: false, approve: false, note: 'مشاهده مستندات مالی و فاکتورها' },
  { role: 'سایر کارکنان سازمان', view: false, edit: false, approve: false, note: 'صرفاً با مجوز کتبی مقام ارشد و ثبت لاگ' }
];

export const DOCUMENT_LOG_ENTRIES = [
  { id: 'LOG-101', date: '۱۴۰۵/۰۱/۱۵', docCode: 'PCM-MAN-001', action: 'ایجاد و تصویب نسخه ۲.۰', actor: 'مدیرعامل و تیم علمی', notes: 'بازنگری کامل بر اساس ISO 9001 و CMSA' },
  { id: 'LOG-102', date: '۱۴۰۵/۰۲/۰۱', docCode: 'PCM-SOP-011', action: 'به‌روزرسانی دستورالعمل بحران', actor: 'سرپرست مددکاری', notes: 'افزایش سرعت مداخله به ۲ ساعت' },
  { id: 'LOG-103', date: '۱۴۰۵/۰۲/۲۰', docCode: 'PCM-CM-006', action: 'تعدیل فیلدهای فرم معیشت', actor: 'واحد کنترل کیفیت', notes: 'تفکیک هزینه اجاره‌بها از درمان' },
  { id: 'LOG-104', date: '۱۴۰۵/۰۳/۱۰', docCode: 'PCM-T-003', action: 'اعتبارسنجی شاخص FVI', actor: 'کمیته ارتقای کیفیت', notes: 'انطباق ضرایب با تورم منطقه‌ای' }
];
