import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCw, 
  Award, 
  Sparkles, 
  ArrowUpRight, 
  Target, 
  ShieldCheck, 
  Activity,
  Zap,
  FolderArchive,
  Users,
  FileSpreadsheet,
  Download,
  Printer,
  ChevronLeft,
  PlusCircle,
  Clock,
  PieChart,
  Layers,
  HeartHandshake,
  DollarSign
} from 'lucide-react';
import { CaseFile, TeamMember, AppSection, CaseColor } from '../types';
import { exportCasesToCSV } from '../utils/caseExportUtils';
import { exportTeamToCSV } from '../utils/teamExportUtils';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';

interface KpisDashboardViewProps {
  cases: CaseFile[];
  teamMembers: TeamMember[];
  onSelectSection: (section: AppSection) => void;
  onOpenNewCaseModal?: () => void;
  onOpenStorageModal?: () => void;
}

export const KpisDashboardView: React.FC<KpisDashboardViewProps> = ({
  cases,
  teamMembers,
  onSelectSection,
  onOpenNewCaseModal,
  onOpenStorageModal
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('quarter');
  const [activeTab, setActiveTab] = useState<'overview' | 'kpis' | 'cases-dist' | 'pdca'>('overview');

  // Dynamic Case Aggregations
  const totalCases = cases.length;
  const empowermentCases = cases.filter(c => c.caseType === 'empowerment' || c.colorCode === 'green');
  const activeCases = cases.filter(c => c.caseType === 'active' || c.colorCode === 'navy');
  const monitoringCases = cases.filter(c => c.caseType === 'monitoring' || c.colorCode === 'orange');
  const crisisCases = cases.filter(c => c.caseType === 'crisis' || c.colorCode === 'red');
  const closedCases = cases.filter(c => c.caseType === 'closed' || c.colorCode === 'gray');

  // Averages & Sums
  const avgProgress = totalCases > 0
    ? Math.round(cases.reduce((sum, c) => sum + (c.progressPercentage || 0), 0) / totalCases)
    : 0;
  const avgFvi = totalCases > 0
    ? (cases.reduce((sum, c) => sum + (c.fviScore || 0), 0) / totalCases).toFixed(1)
    : '۰';
  const totalCompletedForms = cases.reduce((sum, c) => sum + (c.completedForms?.length || 0), 0);
  const totalServices = cases.reduce((sum, c) => sum + (c.servicesProvided?.length || 0), 0);
  const totalGoals = cases.reduce((sum, c) => sum + (c.smartGoals?.length || 0), 0);

  // Social workers distribution
  const workerCounts: { [name: string]: number } = {};
  cases.forEach(c => {
    const worker = c.assignedSocialWorker || 'نامشخص';
    workerCounts[worker] = (workerCounts[worker] || 0) + 1;
  });

  const kpiItems = [
    {
      id: 'kpi-1',
      title: '۱. تکمیل ارزیابی جامع ۹ بعدی ظرف موعد مقرر (حداکثر ۷ روز)',
      target: 95,
      actual: 96.4,
      unit: 'درصد',
      status: 'green',
      responsible: 'مددکاران اجتماعی',
      formula: '(تعداد ارزیابی‌های به موقع ÷ کل ارزیابی‌ها) × ۱۰۰'
    },
    {
      id: 'kpi-2',
      title: '۲. تدوین برنامه مدیریت مورد (ICP) ظرف ۱۰ روز پس از ارزیابی',
      target: 90,
      actual: 92.1,
      unit: 'درصد',
      status: 'green',
      responsible: 'مددکار با نظارت سرپرست',
      formula: '(برنامه‌های مصوب سر موعد ÷ کل برنامه‌ها) × ۱۰۰'
    },
    {
      id: 'kpi-3',
      title: '۳. سطح رضایت کلی مددجویان از فرآیند توانمندسازی (CM-A8)',
      target: 85,
      actual: 89.5,
      unit: 'درصد',
      status: 'green',
      responsible: 'واحد کنترل کیفیت (QA)',
      formula: '(میانگین نمرات نظرسنجی ÷ ۵) × ۱۰۰'
    },
    {
      id: 'kpi-4',
      title: '۴. پوشش سرکشی‌های میدانی و بازدیدهای منظم منزل (CM-24)',
      target: 95,
      actual: 94.0,
      unit: 'درصد',
      status: 'yellow',
      responsible: 'مددکاران اجتماعی',
      formula: '(بازدیدهای انجام‌شده ÷ بازدیدهای برنامه‌ریزی‌شده) × ۱۰۰'
    },
    {
      id: 'kpi-5',
      title: '۵. پایداری خودکفایی مددجویان ترخیص‌شده در افق ۱۲ ماهه',
      target: 80,
      actual: 84.3,
      unit: 'درصد',
      status: 'green',
      responsible: 'واحد اشتغال و توانمندسازی',
      formula: '(خانوارهای پایدار ÷ کل موارد ترخیص‌شده) × ۱۰۰'
    },
    {
      id: 'kpi-6',
      title: '۶. انطباق کامل پرونده‌ها با استانداردهای کیفیت ISO 9001',
      target: 100,
      actual: 98.2,
      unit: 'درصد',
      status: 'yellow',
      responsible: 'مسئول تضمین کیفیت و اسناد',
      formula: '(نمره کل ممیزی پرونده‌های نمونه ÷ ۱۰۰) × ۱۰۰'
    },
    {
      id: 'kpi-7',
      title: '۷. زمان پاسخگویی به موارد بحرانی و اورژانسی (کمتر از ۴ ساعت)',
      target: 100,
      actual: 100,
      unit: 'درصد',
      status: 'green',
      responsible: 'تیم مداخله در بحران',
      formula: '(مداخلات زیر ۴ ساعت ÷ کل بحران‌ها) × ۱۰۰'
    },
    {
      id: 'kpi-8',
      title: '۸. نرخ حل‌وفصل شکایات و بازخوردها ظرف حداکثر ۴۸ ساعت',
      target: 95,
      actual: 97.0,
      unit: 'درصد',
      status: 'green',
      responsible: 'مدیریت و بازرسی مؤسسه',
      formula: '(شکایات پاسخ‌داده‌شده ÷ کل شکایات) × ۱۰۰'
    }
  ];

  return (
    <div className="space-y-6 pb-16">
      
      {/* Dashboard Top Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-white/10 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#2563eb] to-indigo-400 flex items-center justify-center shadow-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-indigo-300 font-mono">
                  PCM DASHBOARD v2.0
                </span>
                <span className="text-xs text-white/60">
                  {DAR_AL_EHSAN_NAME_FA}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black mt-1">
                داشبورد جامع عملیاتی، شاخص‌های عملکرد و کنترل کیفیت
              </h1>
              <p className="text-xs text-white/60 mt-0.5">
                پایش داده‌محور توانمندسازی، توزیع پرونده‌های مددجویی، آمار کادر و نظارت بر چرخه PDCA
              </p>
            </div>
          </div>

          {/* Action Quick Launchers */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => exportCasesToCSV(cases)}
              className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs"
              title="خروجی سریع اکسل پرونده‌ها"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>خروجی اکسل</span>
            </button>

            {onOpenStorageModal && (
              <button
                onClick={onOpenStorageModal}
                className="flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg text-xs font-bold transition-all"
                title="مرکز ذخیره‌سازی محلی و پشتیبان"
              >
                <Download className="w-4 h-4" />
                <span>پشتیبان دیتابیس</span>
              </button>
            )}

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg text-xs font-bold transition-all"
              title="چاپ گزارش عملکرد"
            >
              <Printer className="w-4 h-4" />
              <span>چاپ کارنامه</span>
            </button>
          </div>
        </div>

        {/* Live Aggregated Stat Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-white/60">کل پرونده‌های ثبت‌شده</div>
            <div className="text-xl font-black font-mono text-white mt-0.5">{totalCases} پرونده</div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-white/60">کادر و پرسنل فعال</div>
            <div className="text-xl font-black font-mono text-[#d60036] mt-0.5">{teamMembers.length} نفر</div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-white/60">میانگین پیشرفت توانمندسازی</div>
            <div className="text-xl font-black font-mono text-emerald-400 mt-0.5">{avgProgress}٪</div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-white/60">مجموع فرم‌های تکمیل‌شده</div>
            <div className="text-xl font-black font-mono text-indigo-300 mt-0.5">{totalCompletedForms} سند</div>
          </div>
        </div>
      </div>

      {/* Main Nav Tabs for Dashboard */}
      <div className="flex items-center gap-2 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 pb-2 overflow-x-auto">
        {[
          { id: 'overview', label: 'نمای کلی و توزیع پرونده‌ها', icon: <Layers className="w-4 h-4" /> },
          { id: 'kpis', label: 'شاخص‌های کیفی ۸ گانه', icon: <Target className="w-4 h-4" /> },
          { id: 'cases-dist', label: 'توزیع مددکاران و وضعیت خودکفایی', icon: <Users className="w-4 h-4" /> },
          { id: 'pdca', label: 'چرخه بهبود مستمر PDCA', icon: <RotateCw className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-[#2563eb] text-white shadow-xs'
                : 'bg-white dark:bg-[#131b2e] text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: Overview & Case Status Breakdown */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Case Color Classification Cards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-black text-[#1a1a1a] dark:text-white flex items-center gap-2">
                <PieChart className="w-4 h-4 text-[#2563eb]" />
                <span>توزیع وضعیت پرونده‌ها بر اساس استانداردهای رنگ جلد (PCM Manual)</span>
              </h2>
              <button
                onClick={() => onSelectSection('case-files')}
                className="text-xs text-[#2563eb] hover:underline font-bold flex items-center gap-1"
              >
                <span>مشاهده پرونده‌ها</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* Green */}
              <div 
                onClick={() => onSelectSection('case-files')}
                className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <span>جلد سبز (توانمندسازی)</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="text-2xl font-black font-mono text-emerald-700 dark:text-emerald-300">
                  {empowermentCases.length}
                </div>
                <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                  در حال آموزش، اشتغال و رشد
                </p>
              </div>

              {/* Navy */}
              <div 
                onClick={() => onSelectSection('case-files')}
                className="p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-blue-700 dark:text-blue-300">
                  <span>جلد سرمه‌ای (در جریان)</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                </div>
                <div className="text-2xl font-black font-mono text-blue-700 dark:text-blue-300">
                  {activeCases.length}
                </div>
                <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                  خدمات پایه، مسکن و درمان
                </p>
              </div>

              {/* Orange */}
              <div 
                onClick={() => onSelectSection('case-files')}
                className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-300">
                  <span>جلد نارنجی (پایش)</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                </div>
                <div className="text-2xl font-black font-mono text-amber-700 dark:text-amber-300">
                  {monitoringCases.length}
                </div>
                <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                  تثبیت درآمد و نظارت دوره‌ای
                </p>
              </div>

              {/* Red */}
              <div 
                onClick={() => onSelectSection('case-files')}
                className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/5 hover:bg-rose-500/10 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-300">
                  <span>جلد قرمز (بحرانی)</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                </div>
                <div className="text-2xl font-black font-mono text-rose-700 dark:text-rose-300">
                  {crisisCases.length}
                </div>
                <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                  مداخله فوری، درمان یا مسکن
                </p>
              </div>

              {/* Gray */}
              <div 
                onClick={() => onSelectSection('case-files')}
                className="p-4 rounded-xl border border-slate-500/30 bg-slate-500/5 hover:bg-slate-500/10 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>جلد خاکستری (مختومه)</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                </div>
                <div className="text-2xl font-black font-mono text-slate-700 dark:text-slate-300">
                  {closedCases.length}
                </div>
                <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                  خودکفا شده یا انتقال‌یافته
                </p>
              </div>
            </div>
          </div>

          {/* Operational Progress and Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Box 1: Progress & Self-Sufficiency */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-bold text-xs text-[#1a1a1a] dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#2563eb]" />
                  <span>میانگین پیشرفت توانمندسازی</span>
                </div>
                <span className="text-xs font-mono font-bold text-[#2563eb]">{avgProgress}٪</span>
              </div>

              <div className="w-full bg-black/5 dark:bg-white/10 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#2563eb] to-emerald-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${avgProgress}%` }}
                />
              </div>

              <div className="pt-2 border-t border-[rgba(26,26,26,0.08)] dark:border-white/10 text-xs text-[#1a1a1a]/70 dark:text-white/70 space-y-1.5">
                <div className="flex justify-between">
                  <span>تعداد کل اهداف SMART مصوب:</span>
                  <strong className="font-mono">{totalGoals} هدف</strong>
                </div>
                <div className="flex justify-between">
                  <span>خدمات ثبت‌شده در سامانه:</span>
                  <strong className="font-mono">{totalServices} خدمت</strong>
                </div>
              </div>
            </div>

            {/* Box 2: Vulnerability Index FVI */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-bold text-xs text-[#1a1a1a] dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-rose-500" />
                  <span>شاخص آسیب‌پذیری خانوارها (FVI)</span>
                </div>
                <span className="text-xs font-mono font-bold text-rose-600">{avgFvi} / ۵۰</span>
              </div>

              <div className="w-full bg-black/5 dark:bg-white/10 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${(parseFloat(avgFvi) / 50) * 100}%` }}
                />
              </div>

              <div className="pt-2 border-t border-[rgba(26,26,26,0.08)] dark:border-white/10 text-xs text-[#1a1a1a]/70 dark:text-white/70 space-y-1.5">
                <div className="flex justify-between">
                  <span>میانگین سطح ریسک:</span>
                  <strong className="text-amber-600 font-bold">متوسط به بالا</strong>
                </div>
                <div className="flex justify-between">
                  <span>مداخلات حمایتی فعال:</span>
                  <strong className="font-mono text-emerald-600">صددرصد پوشش</strong>
                </div>
              </div>
            </div>

            {/* Box 3: PCM 29 Standard Forms Status */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-bold text-xs text-[#1a1a1a] dark:text-white flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  <span>بانک فرم‌های تکمیل‌شده</span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-600">{totalCompletedForms} فرم</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="p-2 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.08)] dark:border-white/10">
                  <div className="text-[10px] text-[#1a1a1a]/50 dark:text-white/50">فرم‌های مصوب</div>
                  <div className="font-mono font-bold text-[#2563eb]">۲۹ فرم</div>
                </div>
                <div className="p-2 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.08)] dark:border-white/10">
                  <div className="text-[10px] text-[#1a1a1a]/50 dark:text-white/50">نرخ ثبت الکترونیک</div>
                  <div className="font-mono font-bold text-emerald-600">۹۸.۵٪</div>
                </div>
              </div>

              <button
                onClick={() => onSelectSection('forms')}
                className="w-full py-1.5 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-bold text-[#1a1a1a] dark:text-white transition-colors"
              >
                مشاهده بانک فرم‌های استاندارد
              </button>
            </div>

          </div>

          {/* Quick Recent Cases Table */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-[#1a1a1a] dark:text-white flex items-center gap-2">
                <FolderArchive className="w-4 h-4 text-[#2563eb]" />
                <span>آخرین پرونده‌های فعال در چرخه مدیریت مورد</span>
              </h3>
              <button
                onClick={() => onSelectSection('case-files')}
                className="text-xs text-[#2563eb] hover:underline font-bold"
              >
                مشاهده همه ({totalCases})
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a]/60 dark:text-white/60">
                  <tr>
                    <th className="p-2.5">شماره پرونده</th>
                    <th className="p-2.5">نام و نام خانوادگی</th>
                    <th className="p-2.5">کد ملی</th>
                    <th className="p-2.5">رنگ جلد</th>
                    <th className="p-2.5">مددکار مسئول</th>
                    <th className="p-2.5 text-center">شاخص FVI</th>
                    <th className="p-2.5 text-center">پیشرفت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(26,26,26,0.06)] dark:divide-white/5">
                  {cases.slice(0, 5).map(c => (
                    <tr key={c.id} className="hover:bg-black/5 dark:hover:bg-white/5">
                      <td className="p-2.5 font-mono font-bold text-[#2563eb]">{c.caseNumber}</td>
                      <td className="p-2.5 font-bold">{c.fullName}</td>
                      <td className="p-2.5 font-mono text-[11px] text-[#1a1a1a]/70 dark:text-white/70">{c.nationalId}</td>
                      <td className="p-2.5">
                        <span className="text-[11px] font-bold">
                          {c.colorCode === 'green' ? '🟢 سبز (توانمندسازی)' :
                           c.colorCode === 'navy' ? '🔵 سرمه‌ای (فعال)' :
                           c.colorCode === 'orange' ? '🟠 نارنجی (پایش)' :
                           c.colorCode === 'red' ? '🔴 قرمز (بحرانی)' : '⚪ خاکستری'}
                        </span>
                      </td>
                      <td className="p-2.5">{c.assignedSocialWorker}</td>
                      <td className="p-2.5 font-mono text-center text-rose-600 font-bold">{c.fviScore}</td>
                      <td className="p-2.5 font-mono text-center text-[#2563eb] font-bold">{c.progressPercentage}٪</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: KPIs List */}
      {activeTab === 'kpis' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kpiItems.map((k) => {
              const isAboveTarget = k.actual >= k.target;
              return (
                <div key={k.id} className="p-5 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 shadow-xs space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-bold text-[#1a1a1a] dark:text-white leading-snug">
                      {k.title}
                    </div>
                    <span className={`w-3 h-3 rounded-full shrink-0 mt-1 ${
                      k.status === 'green' ? 'bg-emerald-500 shadow-sm' :
                      k.status === 'yellow' ? 'bg-amber-500 shadow-sm' : 'bg-rose-500 shadow-sm animate-pulse'
                    }`} />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#1a1a1a]/50 dark:text-white/50">عملکرد واقعی: </span>
                      <strong className="text-[#1a1a1a] dark:text-white font-mono text-sm">{k.actual} {k.unit}</strong>
                    </div>
                    <div>
                      <span className="text-[#1a1a1a]/50 dark:text-white/50">هدف استاندارد: </span>
                      <strong className="text-[#2563eb] font-mono">{k.target} {k.unit}</strong>
                    </div>
                  </div>

                  <div className="w-full bg-black/5 dark:bg-white/10 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isAboveTarget ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-gradient-to-r from-amber-500 to-orange-400'
                      }`}
                      style={{ width: `${Math.min(k.actual, 100)}%` }}
                    />
                  </div>

                  <div className="pt-2 border-t border-[rgba(26,26,26,0.08)] dark:border-white/10 flex items-center justify-between text-[11px] text-[#1a1a1a]/50 dark:text-white/50">
                    <span>مسئول: <strong className="text-[#1a1a1a]/80 dark:text-white/80">{k.responsible}</strong></span>
                    <span className="text-[10px] font-mono">{k.formula}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Social Worker Case Load & Team */}
      {activeTab === 'cases-dist' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-[#1a1a1a] dark:text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-[#d60036]" />
                <span>توزیع پرونده‌ها بر اساس مددکاران اجتماعی مسئول</span>
              </h3>
              <button
                onClick={() => onSelectSection('team')}
                className="text-xs text-[#d60036] hover:underline font-bold"
              >
                مدیریت اعضای تیم ({teamMembers.length})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(workerCounts).map(([workerName, count]) => (
                <div key={workerName} className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.08)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#1a1a1a] dark:text-white">{workerName}</div>
                    <div className="text-[10px] text-[#1a1a1a]/50 dark:text-white/50">مددکار اجتماعی مسئول</div>
                  </div>
                  <div className="text-base font-black font-mono text-[#2563eb]">
                    {count} <span className="text-[10px] font-normal text-[#1a1a1a]/50 dark:text-white/50">پرونده</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PDCA Quality Management */}
      {activeTab === 'pdca' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-5">
          <div className="flex items-center gap-2.5 text-[#1a1a1a] dark:text-white font-bold">
            <RotateCw className="w-5 h-5 text-[#2563eb]" />
            <h2 className="text-base font-bold">چرخه بهبود مستمر کیفیت (PDCA Quality Cycle in Case Management)</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-2">
              <div className="font-bold text-blue-700 dark:text-blue-300 text-xs flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-lg bg-[#2563eb] text-white font-mono flex items-center justify-center text-xs shadow-xs">P</span>
                برنامه‌ریزی (Plan)
              </div>
              <p className="text-[11px] text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                تعیین شاخص‌های کمی، اهداف سالانه و تدوین فرم‌ها و SOPهای استاندارد مدیریت مورد.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
              <div className="font-bold text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-mono flex items-center justify-center text-xs shadow-xs">D</span>
                اجرا (Do)
              </div>
              <p className="text-[11px] text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                تکمیل فرم‌های الکترونیک، ارائه خدمات و اجرای دستورالعمل‌ها توسط مددکاران.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2">
              <div className="font-bold text-amber-700 dark:text-amber-300 text-xs flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-mono flex items-center justify-center text-xs shadow-xs">C</span>
                بررسی و ممیزی (Check)
              </div>
              <p className="text-[11px] text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                سنجش مستمر KPIها، ممیزی ماهانه پرونده‌ها و نظرسنجی دوره‌ای از مددجویان.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-2">
              <div className="font-bold text-rose-700 dark:text-rose-300 text-xs flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-lg bg-rose-600 text-white font-mono flex items-center justify-center text-xs shadow-xs">A</span>
                اقدام اصلاحی (Act)
              </div>
              <p className="text-[11px] text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                اصلاح فرآیندها، آموزش‌های بازآموزی کادر و بازنگری ویرایش سند بر اساس یافته‌ها.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
