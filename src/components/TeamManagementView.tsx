import React, { useState, useRef } from 'react';
import { 
  Users, 
  UserPlus, 
  UploadCloud, 
  Download, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  Phone, 
  Mail, 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  FileSpreadsheet, 
  FileJson, 
  Trash2, 
  Edit3, 
  Printer, 
  X, 
  FileText,
  UserCheck,
  Building,
  Award,
  Sparkles,
  ExternalLink,
  ChevronDown,
  RefreshCw,
  Eye
} from 'lucide-react';
import { TeamMember, TeamImportResult, AppSection } from '../types';
import { DAR_AL_EHSAN_NAME_FA, DAR_AL_EHSAN_NAME_EN, DAR_AL_EHSAN_MOTTO } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface TeamManagementViewProps {
  teamMembers: TeamMember[];
  onAddMember: (member: TeamMember) => void;
  onUpdateMember: (member: TeamMember) => void;
  onDeleteMember: (id: string) => void;
  onBatchImport: (members: TeamMember[]) => void;
  onResetTeam: () => void;
  onSelectSection?: (section: AppSection) => void;
}

export const TeamManagementView: React.FC<TeamManagementViewProps> = ({
  teamMembers,
  onAddMember,
  onUpdateMember,
  onDeleteMember,
  onBatchImport,
  onResetTeam,
  onSelectSection
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table' | 'organigram'>('cards');

  // Modals state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [selectedProfileMember, setSelectedProfileMember] = useState<TeamMember | null>(null);
  const [isIdCardModalOpen, setIsIdCardModalOpen] = useState(false);

  // Upload/Import state
  const [importText, setImportText] = useState('');
  const [parsedPreview, setParsedPreview] = useState<TeamMember[]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Departments list for filters
  const departments = [
    'all',
    'واحد خدمات اجتماعی و تریاژ',
    'واحد توانمندسازی و اشتغال',
    'واحد مشاوره و سلامت روان',
    'واحد خدمات درمانی و سلامت',
    'واحد حقوقی و صیانت اجتماعی',
    'واحد کنترل کیفیت و اسناد (ISO)',
    'مدیریت و ستاد توانمندسازی'
  ];

  // Filtering
  const filteredMembers = teamMembers.filter((m) => {
    const matchesDept = departmentFilter === 'all' || m.department === departmentFilter;
    const matchesSearch = 
      m.fullName.includes(searchQuery) ||
      m.nationalId.includes(searchQuery) ||
      m.personnelCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.includes(searchQuery) ||
      m.specialties.some(s => s.includes(searchQuery)) ||
      m.phone.includes(searchQuery);
    return matchesDept && matchesSearch;
  });

  // Calculate statistics
  const totalMembers = teamMembers.length;
  const activeSocialWorkers = teamMembers.filter(m => m.role.includes('مددکار')).length;
  const totalCasesAssigned = teamMembers.reduce((acc, curr) => acc + (curr.activeCasesCount || 0), 0);
  const departmentCount = new Set(teamMembers.map(m => m.department)).size;

  // CSV Sample Template Generator
  const downloadSampleTemplate = () => {
    const headers = [
      'نام و نام خانوادگی',
      'کد ملی',
      'کد پرسنلی',
      'سمت / نقش',
      'واحد سازمانی',
      'مدرک تحصیلی',
      'شماره تماس',
      'ایمیل',
      'حوزه‌های تخصصی (با کاما جدا کنید)',
      'شماره نظام / مجوز',
      'تاریخ شروع همکاری (مثال: ۱۴۰۲/۰۱/۱۵)',
      'بیوگرافی و سوابق'
    ];

    const sampleRow1 = [
      'روژین مرادی',
      '3739812409',
      'DES-TM-1405-09',
      'مددکار توانمندسازی',
      'واحد توانمندسازی و اشتغال',
      'کارشناسی ارشد مددکاری اجتماعی',
      '09187720914',
      'r.moradi@daralehsan.org',
      'اشتغال زنان سرپرست خانوار; تسهیلات خرد; ارزیابی خودکفایی',
      'SW-11920',
      '۱۴۰۳/۰۴/۰۱',
      'سابقه ۵ سال تسهیل‌گری در طرح‌های اشتغال خرد و ارزیابی توانمندسازی مددجویان.'
    ];

    const sampleRow2 = [
      'کامران محمودی',
      '3731102948',
      'DES-TM-1405-10',
      'کارشناس تریاژ و پذیرش',
      'واحد خدمات اجتماعی و تریاژ',
      'کارشناسی علوم اجتماعی',
      '09183790182',
      'k.mahmoudi@daralehsan.org',
      'غربالگری اولیه; ارزیابی FVI; بازدید منزل',
      'SW-10550',
      '۱۴۰۲/۰۸/۱۰',
      'کارشناس ثبت پذیرش‌های ورودی و ممیزی میدانی وضعیت مسکن و معیشت خانوار.'
    ];

    const csvContent = '\uFEFF' + [
      headers.join(','),
      sampleRow1.join(','),
      sampleRow2.join(',')
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'DarAlEhsan_Team_Members_Sample_Template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export full current team to JSON
  const exportTeamJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(teamMembers, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `DarAlEhsan_Team_Roster_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Export full current team to CSV
  const exportTeamCsv = () => {
    const headers = [
      'کد پرسنلی',
      'نام و نام خانوادگی',
      'کد ملی',
      'سمت / نقش',
      'واحد سازمانی',
      'مدرک تحصیلی',
      'شماره تماس',
      'ایمیل',
      'وضعیت',
      'تعداد پرونده‌ها',
      'حوزه‌های تخصصی',
      'شماره نظام',
      'تاریخ عضویت'
    ];

    const rows = teamMembers.map(m => [
      m.personnelCode,
      `"${m.fullName}"`,
      m.nationalId,
      `"${m.role}"`,
      `"${m.department}"`,
      `"${m.education}"`,
      m.phone,
      m.email || '',
      m.status === 'active' ? 'فعال' : m.status === 'leave' ? 'مرخصی' : 'غیرفعال',
      m.activeCasesCount,
      `"${m.specialties.join(';')}"`,
      m.licenseNumber || '',
      m.joinDate
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `DarAlEhsan_Team_Roster_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Parse Text or CSV or JSON into TeamMember array
  const parseImportData = (rawText: string) => {
    const errors: string[] = [];
    const parsed: TeamMember[] = [];

    const trimmed = rawText.trim();
    if (!trimmed) {
      setParsedPreview([]);
      setImportErrors([]);
      return;
    }

    // Try parsing as JSON first
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const jsonObj = JSON.parse(trimmed);
        const arrayData = Array.isArray(jsonObj) ? jsonObj : [jsonObj];
        
        arrayData.forEach((item, index) => {
          if (!item.fullName) {
            errors.push(`ردیف ${index + 1}: فیلد نام و نام‌خانوادگی الزامی است.`);
            return;
          }
          
          const member: TeamMember = {
            id: item.id || `tm-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            fullName: String(item.fullName || '').trim(),
            nationalId: String(item.nationalId || '').trim() || '3730000000',
            personnelCode: String(item.personnelCode || `DES-TM-1405-${String(teamMembers.length + index + 1).padStart(2, '0')}`).trim(),
            role: String(item.role || 'مددکار اجتماعی').trim(),
            department: String(item.department || 'واحد خدمات اجتماعی و تریاژ').trim(),
            education: String(item.education || 'کارشناسی').trim(),
            phone: String(item.phone || '09180000000').trim(),
            email: item.email ? String(item.email).trim() : undefined,
            status: (item.status === 'leave' || item.status === 'inactive') ? item.status : 'active',
            joinDate: String(item.joinDate || '۱۴۰۵/۰۱/۱۵').trim(),
            activeCasesCount: Number(item.activeCasesCount) || 0,
            specialties: Array.isArray(item.specialties) 
              ? item.specialties 
              : typeof item.specialties === 'string' 
                ? item.specialties.split(/[,;،]/).map((s: string) => s.trim()).filter(Boolean)
                : ['مدیریت مورد استاندارد'],
            licenseNumber: item.licenseNumber ? String(item.licenseNumber).trim() : undefined,
            bio: item.bio ? String(item.bio).trim() : undefined
          };
          parsed.push(member);
        });

        setParsedPreview(parsed);
        setImportErrors(errors);
        return;
      } catch (e: any) {
        // If it starts with [ or { but JSON.parse failed, record error if user seemed to intend JSON
        if (trimmed.startsWith('[')) {
          errors.push(`خطا در پردازش ساختار JSON: ${e.message}`);
        }
      }
    }

    // Parse as CSV / TSV / Semicolon-delimited lines
    const lines = trimmed.split(/\r?\n/).filter(line => line.trim().length > 0);
    if (lines.length === 0) return;

    // Check if first line is header
    let startIndex = 0;
    const firstLineLower = lines[0].toLowerCase();
    if (
      firstLineLower.includes('نام') || 
      firstLineLower.includes('name') || 
      firstLineLower.includes('کد') || 
      firstLineLower.includes('role') ||
      firstLineLower.includes('سمت')
    ) {
      startIndex = 1;
    }

    for (let i = startIndex; i < lines.length; i++) {
      const line = lines[i];
      // Split by comma or tab or semicolon (handling simple quotes)
      const cols = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)|;|\t/).map(c => c.trim().replace(/^"|"$/g, ''));
      
      if (cols.length < 2 || !cols[0]) {
        errors.push(`ردیف ${i + 1}: تعداد ستون‌ها ناکافی است یا نام مشخص نشده است.`);
        continue;
      }

      const fullName = cols[0];
      const nationalId = cols[1] || `373${Math.floor(1000000 + Math.random() * 9000000)}`;
      const personnelCode = cols[2] || `DES-TM-1405-${String(teamMembers.length + parsed.length + 1).padStart(2, '0')}`;
      const role = cols[3] || 'مددکار اجتماعی';
      const department = cols[4] || 'واحد خدمات اجتماعی و تریاژ';
      const education = cols[5] || 'کارشناسی';
      const phone = cols[6] || '09180000000';
      const email = cols[7] || '';
      const specialtiesRaw = cols[8] || 'مدیریت مورد، توانمندسازی';
      const licenseNumber = cols[9] || '';
      const joinDate = cols[10] || '۱۴۰۵/۰۱/۱۵';
      const bio = cols[11] || '';

      const specialties = specialtiesRaw.split(/[;،,]/).map(s => s.trim()).filter(Boolean);

      const member: TeamMember = {
        id: `tm-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        fullName,
        nationalId,
        personnelCode,
        role,
        department,
        education,
        phone,
        email: email || undefined,
        status: 'active',
        joinDate,
        activeCasesCount: 0,
        specialties: specialties.length > 0 ? specialties : ['مدیریت مورد استاندارد'],
        licenseNumber: licenseNumber || undefined,
        bio: bio || undefined
      };

      parsed.push(member);
    }

    setParsedPreview(parsed);
    setImportErrors(errors);
  };

  // Handle file drop / file select
  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (content) {
        setImportText(content);
        parseImportData(content);
      }
    };
    reader.readAsText(file, 'UTF-8');
  };

  // Confirm import
  const handleConfirmImport = () => {
    if (parsedPreview.length === 0) return;
    onBatchImport(parsedPreview);
    setUploadSuccessMessage(`تعداد ${parsedPreview.length} عضو جدید با موفقیت به سامانه افزوده شدند.`);
    setParsedPreview([]);
    setImportText('');
    setTimeout(() => {
      setIsUploadModalOpen(false);
      setUploadSuccessMessage(null);
    }, 1500);
  };

  // Save single added or edited member
  const handleSaveMemberForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get('fullName') as string;
    const nationalId = formData.get('nationalId') as string;
    const personnelCode = formData.get('personnelCode') as string;
    const role = formData.get('role') as string;
    const department = formData.get('department') as string;
    const education = formData.get('education') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const status = (formData.get('status') as 'active' | 'leave' | 'inactive') || 'active';
    const joinDate = formData.get('joinDate') as string;
    const activeCasesCount = parseInt(formData.get('activeCasesCount') as string) || 0;
    const specialtiesStr = formData.get('specialties') as string;
    const licenseNumber = formData.get('licenseNumber') as string;
    const bio = formData.get('bio') as string;

    const specialties = specialtiesStr
      ? specialtiesStr.split(/[,،;]/).map(s => s.trim()).filter(Boolean)
      : ['مدیریت مورد'];

    if (editingMember) {
      const updated: TeamMember = {
        ...editingMember,
        fullName,
        nationalId,
        personnelCode,
        role,
        department,
        education,
        phone,
        email: email || undefined,
        status,
        joinDate: joinDate || editingMember.joinDate,
        activeCasesCount,
        specialties,
        licenseNumber: licenseNumber || undefined,
        bio: bio || undefined
      };
      onUpdateMember(updated);
    } else {
      const newMember: TeamMember = {
        id: `tm-${Date.now()}`,
        fullName,
        nationalId,
        personnelCode: personnelCode || `DES-TM-1405-${String(teamMembers.length + 1).padStart(2, '0')}`,
        role,
        department,
        education,
        phone,
        email: email || undefined,
        status,
        joinDate: joinDate || '۱۴۰۵/۰۱/۱۵',
        activeCasesCount,
        specialties,
        licenseNumber: licenseNumber || undefined,
        bio: bio || undefined
      };
      onAddMember(newMember);
    }

    setIsAddEditModalOpen(false);
    setEditingMember(null);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-white dark:bg-[#131b2e] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="shrink-0">
              <DarAlEhsanLogo size="lg" showShadow={true} />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 bg-[#d60036]/10 text-[#d60036] text-[11px] font-black rounded">
                  سامانه مدیریت منابع انسانی و تیم چندتخصصی PCM
                </span>
                <span className="text-[11px] font-mono text-[#1a1a1a]/50 dark:text-white/50">
                  {DAR_AL_EHSAN_NAME_EN}
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black text-[#1a1a1a] dark:text-white leading-tight tracking-tight">
                اعضای تیم و کادر تخصصی مؤسسه خیریه دارالاحسان سنندج
              </h1>
              <p className="text-xs sm:text-sm text-[#1a1a1a]/70 dark:text-white/70">
                پایگاه جامع اطلاعات مددکاران، مشاوران، روانشناسان، پزشکان و مدیران مورد استاندارد با امکان بارگذاری و ویرایش گروهی.
              </p>
            </div>
          </div>

          {/* Quick Action Buttons (بارگذاری و افزودن) */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => {
                setIsUploadModalOpen(true);
                setParsedPreview([]);
                setImportText('');
                setImportErrors([]);
              }}
              className="px-4 py-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" />
              <span>بارگذاری فایل اعضای تیم (اکسل / CSV / JSON)</span>
            </button>

            <button
              onClick={() => {
                setEditingMember(null);
                setIsAddEditModalOpen(true);
              }}
              className="px-3.5 py-2.5 rounded-xl bg-[#d60036] hover:bg-[#b5002e] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>افزودن عضو جدید</span>
            </button>
          </div>
        </div>

        {/* Operational Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 text-xs">
          <div className="p-3.5 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 block">کل کادر و اعضای تیم</span>
              <strong className="text-base font-black text-[#1a1a1a] dark:text-white">{totalMembers} نفر</strong>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 block">مددکاران و مدیران مورد</span>
              <strong className="text-base font-black text-emerald-600 dark:text-emerald-400">{activeSocialWorkers} نفر</strong>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 block">واحدهای تخصصی فعال</span>
              <strong className="text-base font-black text-amber-600 dark:text-amber-400">{departmentCount} واحد</strong>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#d60036]/10 text-[#d60036] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 block">پرونده‌های تحت نظارت</span>
              <strong className="text-base font-black text-[#d60036]">{totalCasesAssigned} پرونده</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Control, Search & Filters Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در نام، کد ملی، کد پرسنلی یا تخصص..."
            className="w-full pl-4 pr-9 py-2 text-xs bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2563eb] text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/40 dark:placeholder:text-white/40 transition-all"
          />
        </div>

        {/* Department Filter Selector */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
          >
            <option value="all">تمامی واحدهای سازمانی</option>
            {departments.filter(d => d !== 'all').map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-[#fafafa] dark:bg-[#0e1526] p-1 rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1 text-xs rounded font-medium transition-all ${
                viewMode === 'cards'
                  ? 'bg-white dark:bg-[#1a2333] text-[#2563eb] shadow-xs font-bold'
                  : 'text-[#1a1a1a]/60 dark:text-white/60 hover:text-[#1a1a1a] dark:hover:text-white'
              }`}
            >
              کارت‌ها
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 text-xs rounded font-medium transition-all ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-[#1a2333] text-[#2563eb] shadow-xs font-bold'
                  : 'text-[#1a1a1a]/60 dark:text-white/60 hover:text-[#1a1a1a] dark:hover:text-white'
              }`}
            >
              جدول
            </button>
          </div>

          {/* Export Options */}
          <div className="flex items-center gap-1">
            <button
              onClick={exportTeamCsv}
              title="خروجی فایل اکسل / CSV"
              className="p-2 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[#1a1a1a]/70 dark:text-white/70 text-xs flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">خروجی اکسل</span>
            </button>
            <button
              onClick={exportTeamJson}
              title="خروجی فایل JSON پشتیبان"
              className="p-2 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[#1a1a1a]/70 dark:text-white/70 text-xs flex items-center gap-1.5"
            >
              <FileJson className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">پشتیبان JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Roster Content */}
      {filteredMembers.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 space-y-3">
          <Users className="w-12 h-12 mx-auto text-[#1a1a1a]/30 dark:text-white/30" />
          <h3 className="text-base font-bold text-[#1a1a1a] dark:text-white">عضوی با این مشخصات یافت نشد</h3>
          <p className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
            می‌توانید فیلتر جستجو را تغییر دهید یا از دکمه «بارگذاری فایل اعضای تیم» برای ورود گروهی داده‌ها استفاده نمایید.
          </p>
        </div>
      ) : viewMode === 'cards' ? (
        /* CARD GRID VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 p-5 shadow-xs hover:border-[#2563eb]/50 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Card Top: Avatar, Role, Status */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[rgba(26,26,26,0.08)] dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-linear-to-br from-red-50 to-red-100 dark:from-red-950/40 dark:to-[#131b2e] border border-red-200 dark:border-red-900/40 text-[#d60036] flex items-center justify-center font-black text-base shadow-xs shrink-0">
                      {member.fullName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-[#1a1a1a] dark:text-white group-hover:text-[#2563eb] transition-colors">
                        {member.fullName}
                      </h3>
                      <div className="text-[11px] font-bold text-[#2563eb] mt-0.5">
                        {member.role}
                      </div>
                      <span className="font-mono text-[10px] text-[#1a1a1a]/40 dark:text-white/40">
                        {member.personnelCode}
                      </span>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                    member.status === 'active' 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                  }`}>
                    {member.status === 'active' ? 'فعال' : 'مرخصی'}
                  </span>
                </div>

                {/* Card Meta & Department */}
                <div className="py-3 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-[#1a1a1a]/70 dark:text-white/70">
                    <Building className="w-3.5 h-3.5 text-[#1a1a1a]/40 dark:text-white/40 shrink-0" />
                    <span className="truncate">{member.department}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[#1a1a1a]/70 dark:text-white/70">
                    <GraduationCap className="w-3.5 h-3.5 text-[#1a1a1a]/40 dark:text-white/40 shrink-0" />
                    <span className="truncate">{member.education}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[#1a1a1a]/70 dark:text-white/70">
                    <Phone className="w-3.5 h-3.5 text-[#1a1a1a]/40 dark:text-white/40 shrink-0" />
                    <span className="font-mono">{member.phone}</span>
                  </div>

                  {member.licenseNumber && (
                    <div className="flex items-center gap-2 text-[#1a1a1a]/70 dark:text-white/70">
                      <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="font-mono text-[11px]">شناسه نظام: {member.licenseNumber}</span>
                    </div>
                  )}

                  {/* Specialties tags */}
                  <div className="pt-2 flex flex-wrap gap-1">
                    {member.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-[10px] rounded bg-black/5 dark:bg-white/5 text-[#1a1a1a]/80 dark:text-white/80 border border-[rgba(26,26,26,0.06)] dark:border-white/5"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer: Actions */}
              <div className="pt-3 mt-2 border-t border-[rgba(26,26,26,0.08)] dark:border-white/5 flex items-center justify-between gap-2">
                <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 font-medium">
                  پرونده‌ها: <strong className="text-[#2563eb]">{member.activeCasesCount} مورد</strong>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setSelectedProfileMember(member);
                      setIsIdCardModalOpen(true);
                    }}
                    title="مشاهده و چاپ کارت پرسنلی"
                    className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/60 dark:text-white/60 hover:text-[#2563eb]"
                  >
                    <Printer className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setEditingMember(member);
                      setIsAddEditModalOpen(true);
                    }}
                    title="ویرایش اطلاعات"
                    className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/60 dark:text-white/60 hover:text-amber-500"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`آیا از حذف «${member.fullName}» از لیست اعضای تیم مطمئن هستید؟`)) {
                        onDeleteMember(member.id);
                      }
                    }}
                    title="حذف عضو"
                    className="p-1.5 rounded-lg hover:bg-rose-500/10 text-[#1a1a1a]/40 dark:text-white/40 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a]/60 dark:text-white/60 text-xs font-bold">
                  <th className="p-3.5">کد پرسنلی</th>
                  <th className="p-3.5">نام و نام خانوادگی</th>
                  <th className="p-3.5">سمت / نقش تخصصی</th>
                  <th className="p-3.5">واحد سازمانی</th>
                  <th className="p-3.5">شماره تماس</th>
                  <th className="p-3.5">پرونده‌ها</th>
                  <th className="p-3.5">وضعیت</th>
                  <th className="p-3.5 text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(26,26,26,0.08)] dark:divide-white/5 text-xs text-[#1a1a1a]/80 dark:text-white/80">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="p-3.5 font-mono text-[#2563eb] font-bold">
                      {member.personnelCode}
                    </td>
                    <td className="p-3.5 font-bold text-[#1a1a1a] dark:text-white">
                      {member.fullName}
                    </td>
                    <td className="p-3.5 text-[#2563eb] font-medium">
                      {member.role}
                    </td>
                    <td className="p-3.5 text-[#1a1a1a]/70 dark:text-white/70">
                      {member.department}
                    </td>
                    <td className="p-3.5 font-mono">
                      {member.phone}
                    </td>
                    <td className="p-3.5 font-mono font-bold text-center">
                      {member.activeCasesCount}
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                        member.status === 'active' 
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                      }`}>
                        {member.status === 'active' ? 'فعال' : 'مرخصی'}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => {
                            setSelectedProfileMember(member);
                            setIsIdCardModalOpen(true);
                          }}
                          className="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/5 text-[#2563eb]"
                          title="کارت پرسنلی"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setEditingMember(member);
                            setIsAddEditModalOpen(true);
                          }}
                          className="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/5 text-amber-500"
                          title="ویرایش"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`آیا از حذف «${member.fullName}» مطمئن هستید؟`)) {
                              onDeleteMember(member.id);
                            }
                          }}
                          className="p-1.5 rounded hover:bg-rose-500/10 text-rose-600"
                          title="حذف"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: BATCH UPLOAD & IMPORT MEMBERS MODAL                              */}
      {/* ========================================================================= */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-3xl rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.15)] dark:border-white/15 shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] flex flex-col justify-between">
            
            <div>
              {/* Modal Top */}
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white">
                      بارگذاری گروهی اعضای تیم مؤسسه (اکسل / CSV / JSON)
                    </h2>
                    <p className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
                      فایل پرسنل را بارگذاری نموده یا متن آن را مستقیماً در کادر زیر جای‌گذاری فرمایید.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsUploadModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/60 dark:text-white/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Success Notification */}
              {uploadSuccessMessage && (
                <div className="my-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{uploadSuccessMessage}</span>
                </div>
              )}

              {/* Drag and Drop Zone */}
              <div className="mt-4 space-y-4">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      handleFileUpload(e.dataTransfer.files[0]);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`p-6 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
                    isDragging
                      ? 'border-[#2563eb] bg-[#2563eb]/5'
                      : 'border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:border-[#2563eb]/50 bg-[#fafafa] dark:bg-[#0e1526]'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.txt,.json"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleFileUpload(e.target.files[0]);
                      }
                    }}
                  />
                  <UploadCloud className="w-10 h-10 mx-auto text-[#2563eb] mb-2" />
                  <div className="text-xs font-bold text-[#1a1a1a] dark:text-white">
                    فایل CSV یا JSON را به اینجا بکشید یا برای انتخاب کلیک کنید
                  </div>
                  <div className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 mt-1">
                    پشتیبانی از فایل‌های اکسل خروجی CSV و فایل‌های JSON ساختاریافته پرسنلی
                  </div>
                </div>

                {/* Sample Template Download Button */}
                <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30">
                  <div className="flex items-center gap-2 text-[#2563eb]">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span className="font-bold">قالب استاندارد فایل اکسل اعضای تیم</span>
                  </div>
                  <button
                    onClick={downloadSampleTemplate}
                    className="px-3 py-1 rounded-lg bg-[#2563eb] text-white text-[11px] font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>دانلود فایل نمونه CSV</span>
                  </button>
                </div>

                {/* Text Area for Direct Paste */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1a1a1a] dark:text-white flex items-center justify-between">
                    <span>یا متن داده‌ها را مستقیماً اینجا وارد کنید:</span>
                    <span className="font-mono text-[10px] text-[#1a1a1a]/50 dark:text-white/50">CSV / JSON</span>
                  </label>
                  <textarea
                    rows={4}
                    value={importText}
                    onChange={(e) => {
                      setImportText(e.target.value);
                      parseImportData(e.target.value);
                    }}
                    placeholder={`مثال CSV:\nروژین مرادی,3739812409,DES-TM-1405-09,مددکار اجتماعی,واحد خدمات اجتماعی,کارشناسی ارشد,09187720914,r.moradi@daralehsan.org,اشتغال;توانمندسازی\n\nیا ساختار JSON آرایه اعضا`}
                    className="w-full p-3 text-xs font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#2563eb] text-[#1a1a1a] dark:text-white"
                  />
                </div>

                {/* Parsing Errors */}
                {importErrors.length > 0 && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" />
                      <span>خطاهای اعتبارسنجی ردیف‌ها:</span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                      {importErrors.slice(0, 4).map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Parsed Live Preview Table */}
                {parsedPreview.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        تعداد {parsedPreview.length} عضو آماده بارگذاری:
                      </span>
                    </div>
                    <div className="max-h-40 overflow-y-auto rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-xs">
                      <table className="w-full text-right border-collapse">
                        <thead className="bg-[#fafafa] dark:bg-[#0e1526] sticky top-0 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                          <tr>
                            <th className="p-2">نام و نام خانوادگی</th>
                            <th className="p-2">کد پرسنلی</th>
                            <th className="p-2">نقش / سمت</th>
                            <th className="p-2">واحد سازمانی</th>
                            <th className="p-2">شماره تماس</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[rgba(26,26,26,0.06)] dark:divide-white/5 text-[11px]">
                          {parsedPreview.map((m, idx) => (
                            <tr key={idx} className="hover:bg-black/5 dark:hover:bg-white/5">
                              <td className="p-2 font-bold">{m.fullName}</td>
                              <td className="p-2 font-mono text-[#2563eb]">{m.personnelCode}</td>
                              <td className="p-2">{m.role}</td>
                              <td className="p-2 text-[#1a1a1a]/60 dark:text-white/60">{m.department}</td>
                              <td className="p-2 font-mono">{m.phone}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-4 mt-6 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg"
              >
                انصراف
              </button>

              <button
                type="button"
                disabled={parsedPreview.length === 0}
                onClick={handleConfirmImport}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  parsedPreview.length > 0
                    ? 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-md cursor-pointer'
                    : 'bg-black/10 dark:bg-white/10 text-[#1a1a1a]/40 dark:text-white/40 cursor-not-allowed'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>تایید و بارگذاری {parsedPreview.length} عضو در سامانه</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: ADD / EDIT SINGLE MEMBER MODAL                                  */}
      {/* ========================================================================= */}
      {isAddEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.15)] dark:border-white/15 shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#d60036]/10 text-[#d60036] flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white">
                    {editingMember ? 'ویرایش اطلاعات عضو تیم' : 'افزودن عضو جدید به کادر مؤسسه دارالاحسان'}
                  </h2>
                  <p className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
                    مشخصات هویتی، سمتی و سوابق حرفه‌ای کادر تخصصی را تکمیل فرمایید.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsAddEditModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/60 dark:text-white/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMemberForm} className="mt-5 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">نام و نام خانوادگی *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    defaultValue={editingMember?.fullName || ''}
                    placeholder="مثال: سارا احمدی"
                    className="w-full p-2.5 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* National ID */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">کد ملی (۱۰ رقم) *</label>
                  <input
                    type="text"
                    name="nationalId"
                    required
                    defaultValue={editingMember?.nationalId || ''}
                    placeholder="مثال: 3739812401"
                    className="w-full p-2.5 font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* Personnel Code */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">کد پرسنلی / شناسه خدمت</label>
                  <input
                    type="text"
                    name="personnelCode"
                    defaultValue={editingMember?.personnelCode || `DES-TM-1405-${String(teamMembers.length + 1).padStart(2, '0')}`}
                    className="w-full p-2.5 font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* Role */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">سمت یا نقش تخصصی *</label>
                  <input
                    type="text"
                    name="role"
                    required
                    defaultValue={editingMember?.role || 'مددکار اجتماعی'}
                    placeholder="مثال: مددکار ارشد، روانشناس بالینی، کارشناس اشتغال"
                    className="w-full p-2.5 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* Department */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">واحد سازمانی *</label>
                  <select
                    name="department"
                    defaultValue={editingMember?.department || 'واحد خدمات اجتماعی و تریاژ'}
                    className="w-full p-2.5 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  >
                    {departments.filter(d => d !== 'all').map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                {/* Education */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">مدرک و رشته تحصیلی</label>
                  <input
                    type="text"
                    name="education"
                    defaultValue={editingMember?.education || ''}
                    placeholder="مثال: کارشناسی ارشد مددکاری اجتماعی"
                    className="w-full p-2.5 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">شماره تماس همراه *</label>
                  <input
                    type="text"
                    name="phone"
                    required
                    defaultValue={editingMember?.phone || ''}
                    placeholder="0918..."
                    className="w-full p-2.5 font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">پست الکترونیک (ایمیل)</label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={editingMember?.email || ''}
                    placeholder="example@daralehsan.org"
                    className="w-full p-2.5 font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* License Number */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">شماره نظام / مجوز حرفه‌ای</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    defaultValue={editingMember?.licenseNumber || ''}
                    placeholder="مثال: SW-98412 یا PSY-14029"
                    className="w-full p-2.5 font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>

                {/* Active Cases Count */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1a1a1a] dark:text-white">تعداد پرونده‌های در دست اقدام</label>
                  <input
                    type="number"
                    name="activeCasesCount"
                    min="0"
                    defaultValue={editingMember?.activeCasesCount || 0}
                    className="w-full p-2.5 font-mono bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                  />
                </div>
              </div>

              {/* Specialties */}
              <div className="space-y-1">
                <label className="font-bold text-[#1a1a1a] dark:text-white">
                  حوزه‌های تخصصی (با کاما یا ویرگول جدا فرمایید)
                </label>
                <input
                  type="text"
                  name="specialties"
                  defaultValue={editingMember?.specialties?.join('، ') || ''}
                  placeholder="مثال: توانمندسازی زنان سرپرست، اشتغال خرد، غربالگری FVI"
                  className="w-full p-2.5 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                />
              </div>

              {/* Bio */}
              <div className="space-y-1">
                <label className="font-bold text-[#1a1a1a] dark:text-white">سوابق حرفه‌ای و بیوگرافی</label>
                <textarea
                  rows={3}
                  name="bio"
                  defaultValue={editingMember?.bio || ''}
                  placeholder="توضیحات کوتاه درباره سوابق، پروژه‌ها و تجربیات حرفه‌ای..."
                  className="w-full p-2.5 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:ring-1 focus:ring-[#2563eb]"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsAddEditModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  {editingMember ? 'ذخیره تغییرات' : 'ثبت و افزودن به کادر مؤسسه'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: OFFICIAL PRINTABLE ID CARD MODAL                                */}
      {/* ========================================================================= */}
      {isIdCardModalOpen && selectedProfileMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.15)] dark:border-white/15 shadow-2xl p-6 my-8">
            
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 no-print">
              <span className="text-xs font-bold text-[#1a1a1a]/60 dark:text-white/60">کارت شناسایی پرسنلی استاندارد</span>
              <button
                onClick={() => setIsIdCardModalOpen(false)}
                className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/60 dark:text-white/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Official ID Card Layout */}
            <div className="mt-4 p-5 rounded-2xl bg-linear-to-b from-white to-[#f8f9fa] border-2 border-red-200 text-[#1a1a1a] shadow-md space-y-4">
              
              {/* Card Header with Logo */}
              <div className="flex items-center justify-between border-b pb-3 border-red-100">
                <div className="flex items-center gap-2.5">
                  <DarAlEhsanLogo size="sm" showShadow={false} />
                  <div>
                    <div className="text-[11px] font-black text-[#d60036]">
                      {DAR_AL_EHSAN_NAME_FA}
                    </div>
                    <div className="text-[9px] text-[#1a1a1a]/60 font-medium">
                      کارت پرسنلی کادر تخصصی مدیریت مورد PCM
                    </div>
                  </div>
                </div>
                <div className="text-left font-mono text-[9px] text-red-600 font-bold">
                  {selectedProfileMember.personnelCode}
                </div>
              </div>

              {/* Card Main Info */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-20 rounded-xl bg-linear-to-br from-red-100 to-amber-50 border border-red-200 flex items-center justify-center text-[#d60036] font-black text-2xl shrink-0 shadow-inner">
                  {selectedProfileMember.fullName.charAt(0)}
                </div>
                <div className="space-y-1 text-xs min-w-0">
                  <h3 className="text-sm font-black text-[#1a1a1a]">
                    {selectedProfileMember.fullName}
                  </h3>
                  <div className="text-xs font-bold text-[#2563eb]">
                    {selectedProfileMember.role}
                  </div>
                  <div className="text-[11px] text-[#1a1a1a]/70 truncate">
                    {selectedProfileMember.department}
                  </div>
                  <div className="text-[10px] font-mono text-[#1a1a1a]/60">
                    کد ملی: {selectedProfileMember.nationalId}
                  </div>
                </div>
              </div>

              {/* Card Footer Barcode & Seal */}
              <div className="pt-3 border-t border-red-100 flex items-center justify-between text-[9px]">
                <div>
                  <span className="text-[#1a1a1a]/50 block">تاریخ صدور / اعتبار:</span>
                  <span className="font-mono font-bold text-[#1a1a1a]">{selectedProfileMember.joinDate} — ۱۴۰۶</span>
                </div>
                <div className="text-left">
                  <span className="text-emerald-700 font-bold block">مورد تأیید دبیرخانه PCM</span>
                  <span className="font-mono text-[#1a1a1a]/50">ISO 9001:2015</span>
                </div>
              </div>
            </div>

            {/* Print & Close Buttons */}
            <div className="mt-4 flex items-center justify-between no-print pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>چاپ کارت پرسنلی</span>
              </button>

              <button
                onClick={() => setIsIdCardModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-[#1a1a1a]/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
