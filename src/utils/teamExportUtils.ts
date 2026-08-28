import { TeamMember } from '../types';

export const exportTeamToCSV = (teamMembers: TeamMember[], customFilename?: string) => {
  const headers = [
    'ردیف',
    'کد پرسنلی',
    'نام و نام خانوادگی',
    'کد ملی',
    'سمت / نقش سازمانی',
    'واحد / دپارتمان',
    'مدرک تحصیلی و رشته',
    'شماره تماس همراه',
    'پست الکترونیک',
    'تاریخ شروع همکاری',
    'پرونده‌های فعال تحت نظر',
    'وضعیت فعالیت'
  ];

  const escapeCSV = (val: any) => {
    if (val === null || val === undefined) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = teamMembers.map((m, index) => [
    escapeCSV(index + 1),
    escapeCSV(m.personnelCode || '-'),
    escapeCSV(m.fullName || '-'),
    escapeCSV(m.nationalId || '-'),
    escapeCSV(m.role || '-'),
    escapeCSV(m.department || '-'),
    escapeCSV(m.education || '-'),
    escapeCSV(m.phone || '-'),
    escapeCSV(m.email || '-'),
    escapeCSV(m.joinDate || '-'),
    escapeCSV(m.activeCasesCount ?? 0),
    escapeCSV(m.status === 'active' ? 'فعال' : m.status === 'leave' ? 'مرخصی' : 'غیرفعال')
  ]);

  const csvContent = '\uFEFF' + [
    headers.map(h => `"${h}"`).join(','),
    ...rows.map(row => row.join(','))
  ].join('\r\n');

  const dateStr = new Date().toLocaleDateString('fa-IR').replace(/\//g, '-');
  const filename = customFilename || `DarAlEhsan-Team-Staff-${dateStr}.csv`;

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
