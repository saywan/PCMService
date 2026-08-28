import { CaseFile } from '../types';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';

/**
 * Maps Case Type code to Persian label
 */
export const getCaseTypeLabel = (type: string): string => {
  switch (type) {
    case 'empowerment':
      return 'توانمندسازی';
    case 'active':
      return 'فعال / در جریان';
    case 'monitoring':
      return 'پایش و تثبیت';
    case 'crisis':
      return 'بحرانی و اضطراری';
    case 'closed':
      return 'مختومه و خودکفا';
    default:
      return type;
  }
};

/**
 * Maps Color Code to Persian label
 */
export const getColorCodeLabel = (color: string): string => {
  switch (color) {
    case 'green':
      return 'جلد سبز (توانمندسازی)';
    case 'navy':
      return 'جلد سرمه‌ای (در جریان)';
    case 'orange':
      return 'جلد نارنجی (پایش)';
    case 'red':
      return 'جلد قرمز (بحرانی)';
    case 'gray':
      return 'جلد خاکستری (مختومه)';
    default:
      return color;
  }
};

/**
 * Maps Risk Level to Persian label
 */
export const getRiskLevelLabel = (risk: string): string => {
  switch (risk) {
    case 'critical':
      return 'بحرانی / خیلی بالا';
    case 'high':
      return 'بالا';
    case 'medium':
      return 'متوسط';
    case 'low':
      return 'پایین / کنترل‌شده';
    default:
      return risk;
  }
};

/**
 * Maps Case Priority to Persian label
 */
export const getPriorityLabel = (priority?: string): string => {
  switch (priority) {
    case 'urgent':
      return 'فوری / اضطراری (۲۴ ساعته)';
    case 'high':
      return 'اولویت بالا (۴۸ ساعته)';
    case 'medium':
      return 'اولویت متوسط (عادی)';
    case 'low':
      return 'عادی / پایین (پایش)';
    default:
      return 'متوسط';
  }
};

/**
 * Safely formats a CSV cell string (handles commas, quotes, newlines)
 */
const escapeCSV = (val: any): string => {
  if (val === undefined || val === null) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
};

/**
 * Generates and triggers download of CSV file with UTF-8 BOM for Excel
 */
export const exportCasesToCSV = (
  cases: CaseFile[], 
  options?: {
    filename?: string;
    includeFinancials?: boolean;
    includeAssessments?: boolean;
    includeHousehold?: boolean;
  }
) => {
  if (!cases || cases.length === 0) {
    alert('پرونده‌ای برای دریافت خروجی یافت نشد.');
    return false;
  }

  const dateStr = new Date().toLocaleDateString('fa-IR').replace(/\//g, '-');
  const filename = options?.filename || `DarAlEhsan-CaseFiles-${dateStr}.csv`;

  // CSV Headers in Persian
  const headers = [
    'ردیف',
    'شماره پرونده',
    'نام و نام خانوادگی',
    'کد ملی',
    'نام پدر',
    'سال تولد',
    'وضعیت تاهل',
    'شماره تماس',
    'شماره تماس اضطراری',
    'آدرس و محل سکونت',
    'تاریخ تشکیل پرونده',
    'نوع و وضعیت پرونده',
    'رنگ جلد پرونده',
    'اولویت رسیدگی',
    'سطح ریسک',
    'مددکار اجتماعی مسئول',
    'سرپرست / ناظر پرونده',
    'سرپرست خانوار',
    'تعداد اعضای خانوار (نفر)',
    'نوع سکونت',
    'میزان اجاره ماهانه (تومان)',
    'درآمد ماهانه (تومان)',
    'هزینه ماهانه (تومان)',
    'میزان بدهی (تومان)',
    'شاخص آسیب‌پذیری FVI (از ۵۰)',
    'نمره خودکفایی (از ۳۰)',
    'درصد پیشرفت اهداف توانمندسازی',
    'خلاصه وضعیت و نیازها',
    'تعداد فرم‌های تکمیل‌شده PCM',
    'تعداد خدمات ارائه‌شده',
    'تعداد اهداف SMART مصوب',
    'سازمان‌های حمایتی همکار',
    'یادداشت‌های پذیرش اولیه'
  ];

  // CSV Rows
  const rows = cases.map((c, index) => {
    const rowData = [
      index + 1,
      c.caseNumber || '',
      c.fullName || '',
      c.nationalId || '',
      c.fatherName || 'رحمان',
      c.birthYear || '',
      c.maritalStatus || 'سرپرست خانوار',
      c.phone || '',
      c.secondaryPhone || '',
      c.address || '',
      c.registrationDate || '',
      getCaseTypeLabel(c.caseType),
      getColorCodeLabel(c.colorCode),
      getPriorityLabel(c.priority),
      getRiskLevelLabel(c.riskLevel),
      c.assignedSocialWorker || '',
      c.supervisor || '',
      c.familyHeadName || c.fullName,
      c.familyMembersCount || 1,
      c.housingType || 'استیجاری',
      c.monthlyRent ? c.monthlyRent.toLocaleString('fa-IR') : '۰',
      c.monthlyIncome ? c.monthlyIncome.toLocaleString('fa-IR') : '۰',
      c.monthlyExpenses ? c.monthlyExpenses.toLocaleString('fa-IR') : '۰',
      c.debtsAmount ? c.debtsAmount.toLocaleString('fa-IR') : '۰',
      c.fviScore !== undefined ? c.fviScore : '',
      c.selfSufficiencyScore !== undefined ? c.selfSufficiencyScore : '',
      c.progressPercentage !== undefined ? `${c.progressPercentage}٪` : '',
      c.needsSummary || '',
      c.completedForms?.length || 0,
      c.servicesProvided?.length || 0,
      c.smartGoals?.length || 0,
      c.otherInstitutionsSupport?.join(' - ') || 'ندارد',
      c.intakeNotes || ''
    ];

    return rowData.map(escapeCSV).join(',');
  });

  // Combine headers and rows with UTF-8 BOM (\uFEFF)
  const csvContent = '\uFEFF' + [headers.map(escapeCSV).join(','), ...rows].join('\r\n');

  // Trigger File Download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return true;
};

/**
 * Exports a single detailed Case File to CSV
 */
export const exportSingleCaseToCSV = (caseItem: CaseFile) => {
  return exportCasesToCSV([caseItem], {
    filename: `CaseFile-${caseItem.caseNumber}-${caseItem.fullName.replace(/\s+/g, '_')}.csv`
  });
};

/**
 * Exports Case Files as JSON backup
 */
export const exportCasesToJSON = (cases: CaseFile[], filename?: string) => {
  if (!cases || cases.length === 0) {
    alert('پرونده‌ای برای خروجی JSON یافت نشد.');
    return false;
  }

  const dateStr = new Date().toISOString().split('T')[0];
  const finalFilename = filename || `DarAlEhsan-CaseFiles-Backup-${dateStr}.json`;

  const dataToExport = {
    exportedAt: new Date().toISOString(),
    organization: DAR_AL_EHSAN_NAME_FA,
    systemVersion: 'PCM-v2.0',
    totalRecords: cases.length,
    cases: cases
  };

  const jsonString = JSON.stringify(dataToExport, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', finalFilename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return true;
};
