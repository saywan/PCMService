import React, { useState } from 'react';
import { 
  FolderArchive, 
  Search, 
  PlusCircle, 
  User, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Award, 
  Printer, 
  Briefcase, 
  Home, 
  Users, 
  ShieldCheck, 
  AlertTriangle, 
  Plus, 
  FileCheck, 
  DollarSign, 
  Activity, 
  Eye, 
  ExternalLink,
  Sliders,
  ChevronLeft,
  Download,
  FileSpreadsheet,
  FileJson,
  Share2,
  Flame,
  ArrowUpDown,
  SlidersHorizontal,
  Zap
} from 'lucide-react';
import { CaseFile, CaseColor, CasePriority, CaseCompletedForm } from '../types';
import { StandardFormModal } from './StandardFormModal';
import { CaseExportModal } from './CaseExportModal';
import { exportCasesToCSV, exportSingleCaseToCSV, exportCasesToJSON } from '../utils/caseExportUtils';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface CaseFilesViewProps {
  cases: CaseFile[];
  onSelectCase: (caseItem: CaseFile) => void;
  onOpenNewCaseModal: () => void;
  onUpdateCase?: (updatedCase: CaseFile) => void;
}

export const CaseFilesView: React.FC<CaseFilesViewProps> = ({
  cases,
  onSelectCase,
  onOpenNewCaseModal,
  onUpdateCase
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'urgent' | 'high' | 'medium' | 'low'>('all');
  const [sortBy, setSortBy] = useState<'priority_desc' | 'newest' | 'fvi_desc' | 'progress_desc' | 'name'>('priority_desc');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'forms' | 'household' | 'assessment' | 'goals_services' | 'documents'>('forms');
  
  // Standard Form Modal State
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [activeFormToView, setActiveFormToView] = useState<CaseCompletedForm | null>(null);

  // Case Export Modal State
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  const selectedCase = cases.find(c => c.id === selectedCaseId) || cases[0];

  const priorityScore = (p?: CasePriority): number => {
    switch (p) {
      case 'urgent': return 4;
      case 'high': return 3;
      case 'medium': return 2;
      case 'low': return 1;
      default: return 2;
    }
  };

  const filteredCases = cases.filter((c) => {
    const matchesType = typeFilter === 'all' || c.caseType === typeFilter;
    const matchesPriority = priorityFilter === 'all' || (c.priority || 'medium') === priorityFilter;
    const matchesSearch = 
      c.fullName.includes(searchQuery) ||
      c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nationalId.includes(searchQuery) ||
      c.assignedSocialWorker.includes(searchQuery) ||
      c.needsSummary.includes(searchQuery);
    return matchesType && matchesPriority && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'priority_desc') {
      return priorityScore(b.priority) - priorityScore(a.priority);
    }
    if (sortBy === 'fvi_desc') {
      return (b.fviScore || 0) - (a.fviScore || 0);
    }
    if (sortBy === 'progress_desc') {
      return (b.progressPercentage || 0) - (a.progressPercentage || 0);
    }
    if (sortBy === 'name') {
      return a.fullName.localeCompare(b.fullName, 'fa');
    }
    // 'newest' default
    return b.caseNumber.localeCompare(a.caseNumber);
  });

  const getCasePriorityBadge = (priority?: CasePriority) => {
    switch (priority) {
      case 'urgent':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30 flex items-center gap-1">
            <Flame className="w-3 h-3 text-rose-500 animate-pulse" />
            <span>فوری / اضطراری</span>
          </span>
        );
      case 'high':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-500" />
            <span>اولویت بالا</span>
          </span>
        );
      case 'medium':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 flex items-center gap-1">
            <Clock className="w-3 h-3 text-indigo-500" />
            <span>اولویت متوسط</span>
          </span>
        );
      case 'low':
      default:
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span>عادی / پایین</span>
          </span>
        );
    }
  };

  const getCaseColorBadge = (color: CaseColor) => {
    switch (color) {
      case 'green':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            جلد سبز (توانمندسازی)
          </span>
        );
      case 'navy':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            جلد سرمه‌ای (فعال / در جریان)
          </span>
        );
      case 'orange':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            جلد نارنجی (پایش و تثبیت)
          </span>
        );
      case 'red':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
            جلد قرمز (بحرانی / فوری)
          </span>
        );
      case 'gray':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            جلد خاکستری (مختومه / خودکفا)
          </span>
        );
    }
  };

  const handleUpdatePriority = (newPriority: CasePriority) => {
    if (!onUpdateCase || !selectedCase) return;
    const updated = {
      ...selectedCase,
      priority: newPriority
    };
    onUpdateCase(updated);
  };

  const handleSaveForm = (caseId: string, form: CaseCompletedForm) => {
    if (!onUpdateCase || !selectedCase) return;

    const existingForms = selectedCase.completedForms || [];
    const index = existingForms.findIndex(f => f.id === form.id);
    let updatedForms: CaseCompletedForm[];

    if (index >= 0) {
      updatedForms = [...existingForms];
      updatedForms[index] = form;
    } else {
      updatedForms = [form, ...existingForms];
    }

    const updatedCase: CaseFile = {
      ...selectedCase,
      completedForms: updatedForms
    };

    onUpdateCase(updatedCase);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner - Editorial & Theme Adaptive */}
      <div className="relative overflow-hidden rounded-2xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-white dark:bg-[#131b2e] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="shrink-0">
              <DarAlEhsanLogo size="lg" showShadow={true} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#2563eb]/10 text-[#2563eb] uppercase tracking-widest font-mono">
                  PCM v2.0 CASEFILES
                </span>
                <span className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
                  {DAR_AL_EHSAN_NAME_FA} — پرونده الکترونیک و فرم‌های استاندارد
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-[#1a1a1a] dark:text-white mt-1 tracking-tight">
                پرونده‌های فعال و فرم‌های استاندارد مددجویان
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Direct CSV Export */}
            <button
              onClick={() => {
                const ok = exportCasesToCSV(filteredCases, {
                  filename: `DarAlEhsan-CaseFiles-${new Date().toLocaleDateString('fa-IR').replace(/\//g, '-')}.csv`
                });
                if (ok) {
                  setExportFeedback(`فایل اکسل با موفقیت برای ${filteredCases.length} پرونده دانلود شد.`);
                  setTimeout(() => setExportFeedback(null), 3500);
                }
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
              title="دانلود مستقیم خروجی اکسل (CSV) از پرونده‌های منطبق"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>خروجی اکسل (CSV)</span>
            </button>

            {/* Comprehensive PDF / Export Center */}
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-[#1a233a] border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a] dark:text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
              title="مرکز خروجی و گزارش‌های چاپی رسمی PDF و اکسل"
            >
              <Download className="w-4 h-4 text-[#2563eb]" />
              <span>گزارش جامع و چاپ PDF</span>
            </button>

            <button
              onClick={onOpenNewCaseModal}
              className="flex items-center gap-2 px-4 py-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>تشکیل پرونده جدید</span>
            </button>
          </div>
        </div>

        {/* Feedback Alert if exported */}
        {exportFeedback && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>{exportFeedback}</span>
          </div>
        )}

        <p className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed mt-3 pt-3 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
          تکمیل کامل پرونده هر مددجو بر اساس استانداردهای ۲۹ گانه فرم‌های PCM، ثبت لاگ خدمات، برنامه‌ریزی اهداف SMART، ارزیابی ۹ بعدی، و پایش خودکفایی.
        </p>
      </div>

      {/* Filter, Sort and Search Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 shadow-xs space-y-3">
        {/* Tier 1: Case Type Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-xs font-bold text-[#1a1a1a]/60 dark:text-white/60 ml-1 shrink-0">دسته پرونده:</span>
            {[
              { id: 'all', label: 'همه دسته‌ها' },
              { id: 'empowerment', label: 'توانمندسازی (سبز)' },
              { id: 'active', label: 'در جریان (سرمه‌ای)' },
              { id: 'crisis', label: 'بحرانی (قرمز)' },
              { id: 'monitoring', label: 'پایش (نارنجی)' },
              { id: 'closed', label: 'مختومه (خاکستری)' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTypeFilter(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                  typeFilter === item.id
                    ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-xs'
                    : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در نام، کدملی، شماره پرونده یا مددکار..."
              className="w-full pl-3 pr-9 py-1.5 text-xs bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2563eb] text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/40 dark:placeholder:text-white/40"
            />
          </div>
        </div>

        {/* Tier 2: Priority Filter & Sort By Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[rgba(26,26,26,0.08)] dark:border-white/8">
          {/* Priority Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-xs font-bold text-[#1a1a1a]/60 dark:text-white/60 ml-1 shrink-0 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#2563eb]" />
              اولویت:
            </span>
            {[
              { id: 'all' as const, label: 'همه اولویت‌ها', badgeColor: 'border-[rgba(26,26,26,0.1)] dark:border-white/10' },
              { id: 'urgent' as const, label: 'فوری / اضطراری', icon: <Flame className="w-3 h-3 text-rose-500 animate-pulse" /> },
              { id: 'high' as const, label: 'اولویت بالا', icon: <AlertTriangle className="w-3 h-3 text-amber-500" /> },
              { id: 'medium' as const, label: 'متوسط', icon: <Clock className="w-3 h-3 text-indigo-500" /> },
              { id: 'low' as const, label: 'عادی / پایین', icon: <CheckCircle2 className="w-3 h-3 text-emerald-500" /> }
            ].map((item) => {
              const count = item.id === 'all' 
                ? cases.length 
                : cases.filter(c => (c.priority || 'medium') === item.id).length;
              const isSelected = priorityFilter === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setPriorityFilter(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs'
                      : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                    isSelected
                      ? 'bg-white/20 dark:bg-black/20 text-white dark:text-slate-950'
                      : 'bg-black/5 dark:bg-white/10 text-[#1a1a1a]/60 dark:text-white/60'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 text-xs text-[#1a1a1a]/70 dark:text-white/70">
            <span className="font-semibold whitespace-nowrap flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#2563eb]" />
              مرتب‌سازی:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-1 px-2.5 text-xs bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb] cursor-pointer"
            >
              <option value="priority_desc">اولویت (اضطراری به عادی)</option>
              <option value="fvi_desc">بیشترین شاخص آسیب‌پذیری (FVI)</option>
              <option value="progress_desc">بیشترین پیشرفت اهداف (٪)</option>
              <option value="newest">جدیدترین شماره پرونده</option>
              <option value="name">نام مددجو (الفبا)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Beneficiary List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs text-[#1a1a1a]/60 dark:text-white/60 px-1 flex justify-between items-center">
            <span>تعداد پرونده‌های منطبق: <strong className="font-mono font-bold text-[#2563eb]">{filteredCases.length}</strong></span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  const ok = exportCasesToCSV(filteredCases);
                  if (ok) {
                    setExportFeedback(`خروجی اکسل ${filteredCases.length} پرونده دانلود شد.`);
                    setTimeout(() => setExportFeedback(null), 3000);
                  }
                }}
                className="text-[11px] text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-0.5 hover:underline"
                title="دانلود اکسل پرونده‌های این لیست"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>اکسل</span>
              </button>
              <span className="text-black/20 dark:text-white/20">|</span>
              <button
                onClick={() => setIsExportModalOpen(true)}
                className="text-[11px] text-[#2563eb] hover:underline font-bold flex items-center gap-0.5"
                title="چاپ و خروجی PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 max-h-[850px] overflow-y-auto pr-1">
            {filteredCases.map((caseItem) => {
              const isSelected = selectedCase?.id === caseItem.id;
              const formsCount = caseItem.completedForms?.length || 0;

              return (
                <div
                  key={caseItem.id}
                  onClick={() => setSelectedCaseId(caseItem.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer text-right ${
                    isSelected
                      ? 'border-[#2563eb] bg-[#2563eb]/5 dark:bg-[#2563eb]/15 shadow-xs'
                      : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-white dark:bg-[#131b2e] hover:border-[rgba(26,26,26,0.25)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <span className="text-[11px] font-mono font-bold text-[#2563eb]">{caseItem.caseNumber}</span>
                      <h3 className="text-sm font-black text-[#1a1a1a] dark:text-white">{caseItem.fullName}</h3>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {getCasePriorityBadge(caseItem.priority)}
                      {getCaseColorBadge(caseItem.colorCode)}
                    </div>
                  </div>

                  <p className="text-xs text-[#1a1a1a]/60 dark:text-white/60 line-clamp-2 mb-2.5">
                    {caseItem.needsSummary}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-[#1a1a1a]/60 dark:text-white/60 pt-2 border-t border-[rgba(26,26,26,0.08)] dark:border-white/10">
                    <span className="flex items-center gap-1 font-semibold text-[#1a1a1a]/80 dark:text-white/80">
                      <FileCheck className="w-3.5 h-3.5 text-[#2563eb]" />
                      {formsCount} فرم تکمیل‌شده
                    </span>
                    <span className="font-mono font-bold text-[#2563eb]">
                      پیشرفت: {caseItem.progressPercentage}٪
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredCases.length === 0 && (
              <div className="p-8 text-center rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-xs text-[#1a1a1a]/50 dark:text-white/50">
                پرونده‌ای با این مشخصات و اولویت یافت نشد.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Comprehensive Case File Workspace */}
        <div className="lg:col-span-8">
          {selectedCase ? (
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.15)] dark:border-white/15 shadow-xs space-y-6">
              
              {/* Profile Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-[#2563eb]/10 text-[#2563eb]">
                      {selectedCase.caseNumber}
                    </span>
                    {getCasePriorityBadge(selectedCase.priority)}
                    {getCaseColorBadge(selectedCase.colorCode)}
                    
                    {/* Inline Quick Priority Changer */}
                    {onUpdateCase && (
                      <div className="flex items-center gap-1 text-[11px] text-[#1a1a1a]/60 dark:text-white/60 bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded-lg border border-[rgba(26,26,26,0.08)] dark:border-white/10">
                        <span>تغییر اولویت:</span>
                        <select
                          value={selectedCase.priority || 'medium'}
                          onChange={(e) => handleUpdatePriority(e.target.value as CasePriority)}
                          className="bg-transparent text-[11px] font-bold text-[#2563eb] cursor-pointer focus:outline-none"
                        >
                          <option value="urgent" className="bg-slate-900 text-white">فوری / اضطراری</option>
                          <option value="high" className="bg-slate-900 text-white">اولویت بالا</option>
                          <option value="medium" className="bg-slate-900 text-white">اولویت متوسط</option>
                          <option value="low" className="bg-slate-900 text-white">عادی / پایین</option>
                        </select>
                      </div>
                    )}

                    <span className="text-xs text-[#1a1a1a]/50 dark:text-white/50">
                      ثبت: <span className="font-mono">{selectedCase.registrationDate}</span>
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1a1a1a] dark:text-white">
                    {selectedCase.fullName}
                  </h2>
                  <div className="text-xs text-[#1a1a1a]/60 dark:text-white/60 mt-0.5">
                    نام پدر: {selectedCase.fatherName || 'رحمان'} | کدملی: <span className="font-mono font-bold">{selectedCase.nationalId}</span> | وضعیت تاهل: {selectedCase.maritalStatus || 'سرپرست خانوار'}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Single Case Export & Print Button */}
                  <button
                    onClick={() => setIsExportModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white text-xs font-bold transition-colors"
                    title="مرکز خروجی CSV و گزارش رسمی PDF برای این پرونده یا همه پرونده‌ها"
                  >
                    <Download className="w-3.5 h-3.5 text-[#2563eb]" />
                    <span className="hidden sm:inline">خروجی و چاپ</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveFormToView(null);
                      setIsFormModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>افزودن فرم جدید</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="p-2 rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white transition-colors"
                    title="چاپ پرونده مددجو"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mb-0.5">شاخص آسیب‌پذیری FVI</div>
                  <div className="text-base font-black text-rose-600 dark:text-rose-400 font-mono">{selectedCase.fviScore} / ۵۰</div>
                </div>
                <div className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mb-0.5">نمره خودکفایی</div>
                  <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">{selectedCase.selfSufficiencyScore} / ۳۰</div>
                </div>
                <div className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mb-0.5">پیشرفت اهداف توانمندسازی</div>
                  <div className="text-base font-black text-[#2563eb] font-mono">{selectedCase.progressPercentage}٪</div>
                </div>
                <div className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mb-0.5">فرم‌های استاندارد مصوب</div>
                  <div className="text-base font-black text-[#1a1a1a] dark:text-white font-mono">{selectedCase.completedForms?.length || 0} فرم</div>
                </div>
              </div>

              {/* Navigation Tabs for Case Breakdown */}
              <div className="flex items-center gap-2 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 pb-2 overflow-x-auto scrollbar-none">
                {[
                  { id: 'forms', label: 'فرم‌های استاندارد تکمیل‌شده', icon: <FileText className="w-4 h-4" /> },
                  { id: 'household', label: 'اعضای خانوار و سکونت', icon: <Users className="w-4 h-4" /> },
                  { id: 'assessment', label: 'ارزیابی ۹ بعدی و ریسک', icon: <Activity className="w-4 h-4" /> },
                  { id: 'goals_services', label: 'اهداف SMART و خدمات', icon: <Award className="w-4 h-4" /> },
                  { id: 'documents', label: 'مدارک و تاییدیه‌ها', icon: <ShieldCheck className="w-4 h-4" /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#2563eb] text-white shadow-xs'
                        : 'text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab 1: Completed Standard Forms */}
              {activeTab === 'forms' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70">
                        فهرست فرم‌های رسمی تکمیل‌شده پرونده بر اساس استاندارد PCM
                      </h4>
                      <p className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 mt-0.5">
                        کلیک روی هر فرم جهت مشاهده متن کامل، امضاها، تایید ناظر و چاپ رسمی
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveFormToView(null);
                        setIsFormModalOpen(true);
                      }}
                      className="text-xs text-[#2563eb] hover:underline font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      فرم جدید
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(selectedCase.completedForms || []).map((form) => (
                      <div
                        key={form.id}
                        onClick={() => {
                          setActiveFormToView(form);
                          setIsFormModalOpen(true);
                        }}
                        className="p-4 rounded-xl border border-[rgba(26,26,26,0.12)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] hover:border-[#2563eb] hover:shadow-xs transition-all cursor-pointer space-y-2 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-[#2563eb]/10 text-[#2563eb]">
                            {form.formCode}
                          </span>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            تایید شده
                          </span>
                        </div>

                        <h5 className="text-xs font-black text-[#1a1a1a] dark:text-white group-hover:text-[#2563eb] transition-colors">
                          {form.formTitle}
                        </h5>

                        <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 flex items-center justify-between pt-2 border-t border-[rgba(26,26,26,0.08)] dark:border-white/10">
                          <span>تنظیم: {form.filledBy.split('(')[0]}</span>
                          <span className="font-mono">{form.completedDate}</span>
                        </div>
                      </div>
                    ))}

                    {(!selectedCase.completedForms || selectedCase.completedForms.length === 0) && (
                      <div className="col-span-2 p-8 text-center rounded-xl border border-dashed border-[rgba(26,26,26,0.2)] dark:border-white/20 text-xs text-[#1a1a1a]/60 dark:text-white/60">
                        هنوز فرم استانداردی برای این مددجو تکمیل نشده است.
                        <button
                          onClick={() => {
                            setActiveFormToView(null);
                            setIsFormModalOpen(true);
                          }}
                          className="mt-2 block mx-auto text-[#2563eb] font-bold"
                        >
                          + تکمیل اولین فرم استاندارد (CM-01)
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 2: Household & Living Profile */}
              {activeTab === 'household' && (
                <div className="space-y-5">
                  {/* Family Members Table */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#2563eb]" />
                      جدول اعضای خانوار و وضعیت سلامت/اشتغال
                    </h4>

                    <div className="overflow-x-auto border border-[rgba(26,26,26,0.1)] dark:border-white/10 rounded-xl">
                      <table className="w-full text-right text-xs">
                        <thead className="bg-[#fafafa] dark:bg-[#0e1526] border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 font-bold text-[#1a1a1a]/80 dark:text-white/80">
                          <tr>
                            <th className="p-2.5">نام و نام خانوادگی</th>
                            <th className="p-2.5">نسبت</th>
                            <th className="p-2.5">سن</th>
                            <th className="p-2.5">تحصیلات</th>
                            <th className="p-2.5">وضعیت اشتغال</th>
                            <th className="p-2.5">وضعیت سلامت</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[rgba(26,26,26,0.06)] dark:divide-white/5">
                          {(selectedCase.familyMembers || []).map((fm) => (
                            <tr key={fm.id} className="hover:bg-black/5 dark:hover:bg-white/5">
                              <td className="p-2.5 font-bold">{fm.fullName}</td>
                              <td className="p-2.5">{fm.relation}</td>
                              <td className="p-2.5 font-mono">{fm.age} سال</td>
                              <td className="p-2.5">{fm.education}</td>
                              <td className="p-2.5">{fm.jobStatus}</td>
                              <td className="p-2.5 font-medium text-[#2563eb]">{fm.healthStatus}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Housing & Economic Profile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] space-y-2 text-xs">
                      <h5 className="font-bold flex items-center gap-1.5 text-[#1a1a1a] dark:text-white border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 pb-1.5">
                        <Home className="w-4 h-4 text-[#2563eb]" />
                        وضعیت سکونت و مسکن
                      </h5>
                      <div className="flex justify-between">
                        <span className="text-[#1a1a1a]/60 dark:text-white/60">نوع مالکیت:</span>
                        <strong className="text-right">{selectedCase.housingType || 'استیجاری'}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#1a1a1a]/60 dark:text-white/60">اجاره‌بهای ماهانه:</span>
                        <span className="font-mono font-bold">{(selectedCase.monthlyRent || 2500000).toLocaleString('fa-IR')} ریال</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#1a1a1a]/60 dark:text-white/60">محله سکونت:</span>
                        <span>{selectedCase.neighborhood || 'سنندج'}</span>
                      </div>
                      <div className="pt-1 text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                        نشانی کامل: {selectedCase.address}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] space-y-2 text-xs">
                      <h5 className="font-bold flex items-center gap-1.5 text-[#1a1a1a] dark:text-white border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 pb-1.5">
                        <DollarSign className="w-4 h-4 text-[#2563eb]" />
                        پروفایل اقتصادی و معیشت
                      </h5>
                      <div className="flex justify-between">
                        <span className="text-[#1a1a1a]/60 dark:text-white/60">درآمد ماهانه خانوار:</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{(selectedCase.monthlyIncome || 6500000).toLocaleString('fa-IR')} ریال</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#1a1a1a]/60 dark:text-white/60">مخارج ضروری ماهانه:</span>
                        <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{(selectedCase.monthlyExpenses || 8000000).toLocaleString('fa-IR')} ریال</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#1a1a1a]/60 dark:text-white/60">میزان دیون و بدهی:</span>
                        <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{(selectedCase.debtsAmount || 12000000).toLocaleString('fa-IR')} ریال</span>
                      </div>
                      <div className="pt-1 text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
                        مهارت‌ها: {(selectedCase.skillSets || ['خیاطی']).join('، ')}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: 9-Domain Assessment & Vulnerability */}
              {activeTab === 'assessment' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70">
                      ارزیابی ابعاد ۹ گانه آسیب‌پذیری و توانمندسازی (ISO 9001 Domain Assessment)
                    </h4>
                  </div>

                  <div className="space-y-2.5">
                    {(selectedCase.assessmentDomains || []).map((dom) => (
                      <div key={dom.domainKey} className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <strong className="font-black text-[#1a1a1a] dark:text-white flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                            {dom.domainFa}
                          </strong>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#2563eb]">نمره ریسک: {dom.score} از ۵</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              dom.score <= 1 
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                                : dom.score <= 3 
                                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' 
                                : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                            }`}>
                              {dom.status === 'low_risk' ? 'کم‌خطر' : dom.status === 'moderate' ? 'ریسک متوسط' : 'بحرانی'}
                            </span>
                          </div>
                        </div>

                        <p className="text-[11px] text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                          <strong>یافته‌های مددکار:</strong> {dom.findings}
                        </p>
                        <div className="text-[11px] text-[#2563eb] font-semibold bg-[#2563eb]/5 dark:bg-[#2563eb]/10 p-2 rounded-lg">
                          اقدام اولویت‌دار: {dom.priorityAction}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: SMART Goals & Services Provided */}
              {activeTab === 'goals_services' && (
                <div className="space-y-6">
                  {/* SMART Goals */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-500" />
                      اهداف برنامه مدیریت مورد (SMART Goals)
                    </h4>

                    <div className="space-y-2">
                      {selectedCase.smartGoals.map((g) => (
                        <div key={g.id} className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${g.status === 'completed' ? 'text-emerald-500' : 'text-amber-500'}`} />
                            <div>
                              <p className="font-bold text-[#1a1a1a] dark:text-white">{g.goal}</p>
                              <div className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 mt-0.5">
                                مسئول اقدام: {g.responsible} | تاریخ هدف: <span className="font-mono">{g.targetDate}</span>
                              </div>
                            </div>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                            g.status === 'completed' 
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
                              : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                          }`}>
                            {g.status === 'completed' ? 'محقق شده' : 'در حال اجرا'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Services Provided */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-[#2563eb]" />
                      لاگ خدمات، اقلام و تسهیلات حمایتی
                    </h4>

                    <div className="space-y-2">
                      {selectedCase.servicesProvided.map((s) => (
                        <div key={s.id} className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex items-center justify-between gap-3 text-xs">
                          <div>
                            <div className="font-bold text-[#1a1a1a] dark:text-white">{s.serviceType}</div>
                            <div className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 mt-0.5">
                              واحد ارائه‌دهنده: {s.provider} | تاریخ: <span className="font-mono">{s.date}</span> | قبض: <span className="font-mono">{s.receiptNumber}</span>
                            </div>
                          </div>
                          {s.cost !== undefined && (
                            <div className="text-left font-mono">
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{s.cost.toLocaleString('fa-IR')}</span>
                              <span className="text-[10px] text-[#1a1a1a]/50 dark:text-white/50 mr-1">ریال</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 5: Documents Checklist */}
              {activeTab === 'documents' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70">
                    چک‌لیست مدارک قانونی و مستندات هویتی تاییدشده
                  </h4>

                  <div className="space-y-2">
                    {(selectedCase.documents || []).map((doc) => (
                      <div key={doc.id} className="p-3.5 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                          <div>
                            <p className="font-bold text-[#1a1a1a] dark:text-white">{doc.title}</p>
                            <div className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 mt-0.5">
                              شماره سند: <span className="font-mono">{doc.documentNumber}</span> | تاریخ صدور: <span className="font-mono">{doc.issueDate}</span>
                            </div>
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          تایید شده توسط {doc.verifiedBy}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[#1a1a1a]/50 dark:text-white/50 text-xs">
              پرونده‌ای انتخاب نشده است.
            </div>
          )}
        </div>

      </div>

      {/* Standard Form Modal */}
      {selectedCase && (
        <StandardFormModal
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          caseItem={selectedCase}
          completedForm={activeFormToView}
          onSaveForm={handleSaveForm}
        />
      )}

      {/* Case Export (CSV / PDF / JSON) Center Modal */}
      <CaseExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        allCases={cases}
        filteredCases={filteredCases}
        selectedCase={selectedCase}
        currentFilterName={
          typeFilter === 'all' ? 'همه پرونده‌ها' :
          typeFilter === 'empowerment' ? 'توانمندسازی (سبز)' :
          typeFilter === 'active' ? 'در جریان (سرمه‌ای)' :
          typeFilter === 'crisis' ? 'بحرانی (قرمز)' :
          typeFilter === 'monitoring' ? 'پایش (نارنجی)' : 'مختومه (خاکستری)'
        }
      />

    </div>
  );
};
