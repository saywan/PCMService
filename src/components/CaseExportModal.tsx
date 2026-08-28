import React, { useState } from 'react';
import { 
  X, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Printer, 
  CheckCircle2, 
  FileJson, 
  Filter, 
  Users, 
  ShieldCheck, 
  Award, 
  DollarSign, 
  Activity,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronLeft
} from 'lucide-react';
import { CaseFile, CaseColor } from '../types';
import { exportCasesToCSV, exportCasesToJSON, getCaseTypeLabel, getColorCodeLabel, getRiskLevelLabel, getPriorityLabel } from '../utils/caseExportUtils';
import { DAR_AL_EHSAN_NAME_FA, DAR_AL_EHSAN_NAME_EN, DAR_AL_EHSAN_MOTTO } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface CaseExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  allCases: CaseFile[];
  filteredCases: CaseFile[];
  selectedCase?: CaseFile | null;
  currentFilterName?: string;
}

export const CaseExportModal: React.FC<CaseExportModalProps> = ({
  isOpen,
  onClose,
  allCases,
  filteredCases,
  selectedCase,
  currentFilterName = 'همه پرونده‌ها'
}) => {
  const [activeTab, setActiveTab] = useState<'csv' | 'pdf' | 'dossier' | 'json'>('csv');
  const [exportScope, setExportScope] = useState<'filtered' | 'all' | 'selected'>('filtered');
  const [isExporting, setIsExporting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  // Determine cases to export based on scope
  const targetCases: CaseFile[] = (() => {
    if (exportScope === 'selected' && selectedCase) {
      return [selectedCase];
    }
    if (exportScope === 'all') {
      return allCases;
    }
    return filteredCases;
  })();

  const handleExportCSV = () => {
    setIsExporting(true);
    setTimeout(() => {
      const success = exportCasesToCSV(targetCases, {
        filename: `DarAlEhsan-CaseFiles-${exportScope === 'filtered' ? 'Filtered' : 'All'}-${new Date().toLocaleDateString('fa-IR').replace(/\//g, '-')}.csv`
      });
      setIsExporting(false);
      if (success) {
        setSuccessMessage(`خروجی CSV با موفقیت شامل ${targetCases.length} پرونده ایجاد و ذخیره شد.`);
        setTimeout(() => setSuccessMessage(null), 4000);
      }
    }, 200);
  };

  const handleExportJSON = () => {
    setIsExporting(true);
    setTimeout(() => {
      const success = exportCasesToJSON(targetCases);
      setIsExporting(false);
      if (success) {
        setSuccessMessage(`خروجی JSON با موفقیت شامل ${targetCases.length} پرونده ذخیره شد.`);
        setTimeout(() => setSuccessMessage(null), 4000);
      }
    }, 200);
  };

  const handlePrintPDFReport = () => {
    window.print();
  };

  // Summary Metrics
  const totalCount = targetCases.length;
  const avgProgress = totalCount > 0 
    ? Math.round(targetCases.reduce((sum, c) => sum + (c.progressPercentage || 0), 0) / totalCount)
    : 0;
  const avgFvi = totalCount > 0
    ? (targetCases.reduce((sum, c) => sum + (c.fviScore || 0), 0) / totalCount).toFixed(1)
    : '۰';
  const totalForms = targetCases.reduce((sum, c) => sum + (c.completedForms?.length || 0), 0);

  const getCaseBadgeColor = (color: CaseColor) => {
    switch (color) {
      case 'green':
        return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
      case 'navy':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30';
      case 'orange':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30';
      case 'red':
        return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30';
      case 'gray':
        return 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      
      {/* Printable Area - Formatted Specifically for PDF Print */}
      <div className="hidden print:block fixed inset-0 bg-white text-black p-8 z-9999 font-sans" dir="rtl">
        {/* Print Header */}
        <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border border-slate-400 rounded-lg flex items-center justify-center font-black text-lg bg-slate-100">
              PCM
            </div>
            <div>
              <h1 className="text-xl font-black">{DAR_AL_EHSAN_NAME_FA}</h1>
              <p className="text-xs text-slate-600">سامانه جامع مدیریت و توانمندسازی مددجویان (PCM v2.0)</p>
            </div>
          </div>
          <div className="text-left text-xs space-y-1">
            <div><strong>گزارش رسمی پرونده‌های مددجویان</strong></div>
            <div>تاریخ چاپ: {new Date().toLocaleDateString('fa-IR')}</div>
            <div>تعداد پرونده‌ها: {targetCases.length} مورد</div>
          </div>
        </div>

        {/* Print Table */}
        <table className="w-full text-right text-xs border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-400 font-bold">
              <th className="p-2 border border-slate-300">ردیف</th>
              <th className="p-2 border border-slate-300">شماره پرونده</th>
              <th className="p-2 border border-slate-300">نام و نام خانوادگی</th>
              <th className="p-2 border border-slate-300">کد ملی</th>
              <th className="p-2 border border-slate-300">اولویت</th>
              <th className="p-2 border border-slate-300">وضعیت / جلد</th>
              <th className="p-2 border border-slate-300">مددکار مسئول</th>
              <th className="p-2 border border-slate-300">شاخص FVI</th>
              <th className="p-2 border border-slate-300">خودکفایی</th>
              <th className="p-2 border border-slate-300">پیشرفت</th>
              <th className="p-2 border border-slate-300">فرم‌ها</th>
            </tr>
          </thead>
          <tbody>
            {targetCases.map((c, i) => (
              <tr key={c.id} className="border-b border-slate-200">
                <td className="p-2 border border-slate-300 text-center font-mono">{i + 1}</td>
                <td className="p-2 border border-slate-300 font-mono font-bold">{c.caseNumber}</td>
                <td className="p-2 border border-slate-300 font-bold">{c.fullName}</td>
                <td className="p-2 border border-slate-300 font-mono">{c.nationalId}</td>
                <td className="p-2 border border-slate-300 text-center font-semibold">{getPriorityLabel(c.priority)}</td>
                <td className="p-2 border border-slate-300">{getColorCodeLabel(c.colorCode)}</td>
                <td className="p-2 border border-slate-300">{c.assignedSocialWorker}</td>
                <td className="p-2 border border-slate-300 text-center font-mono">{c.fviScore}</td>
                <td className="p-2 border border-slate-300 text-center font-mono">{c.selfSufficiencyScore}</td>
                <td className="p-2 border border-slate-300 text-center font-mono">{c.progressPercentage}٪</td>
                <td className="p-2 border border-slate-300 text-center font-mono">{c.completedForms?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Print Signatures Footer */}
        <div className="mt-12 pt-6 border-t border-slate-300 grid grid-cols-3 text-center text-xs">
          <div>
            <div className="font-bold mb-8">مددکار اجتماعی مسئول</div>
            <div className="border-t border-dashed border-slate-400 w-32 mx-auto pt-1 text-slate-500">امضا و تاریخ</div>
          </div>
          <div>
            <div className="font-bold mb-8">مسئول کنترل کیفیت و اسناد</div>
            <div className="border-t border-dashed border-slate-400 w-32 mx-auto pt-1 text-slate-500">امضا و تاریخ</div>
          </div>
          <div>
            <div className="font-bold mb-8">مدیر توانمندسازی و معاونت خدمات</div>
            <div className="border-t border-dashed border-slate-400 w-32 mx-auto pt-1 text-slate-500">امضا و مهر مؤسسه</div>
          </div>
        </div>
      </div>

      {/* Main Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#131b2e] rounded-2xl shadow-2xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 overflow-hidden flex flex-col max-h-[90vh] text-right no-print">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono text-[#2563eb] font-bold">CASE EXPORT CENTER</div>
              <h2 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white">
                خروجی پرونده‌ها و گزارش رسمی (CSV / PDF)
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a]/60 dark:text-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-5 pt-3 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
          {[
            { id: 'csv', label: 'خروجی اکسل (CSV)', icon: <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> },
            { id: 'pdf', label: 'گزارش و سند PDF رسمی', icon: <Printer className="w-4 h-4 text-[#2563eb]" /> },
            { id: 'dossier', label: 'شناسنامه مددجوی جاری', icon: <FileText className="w-4 h-4 text-amber-600" /> },
            { id: 'json', label: 'پشتیبان ساختاریافته (JSON)', icon: <FileJson className="w-4 h-4 text-purple-600" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-t-lg text-xs font-bold transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-[#2563eb] text-[#2563eb] bg-white dark:bg-[#131b2e]'
                  : 'border-transparent text-[#1a1a1a]/60 dark:text-white/60 hover:text-[#1a1a1a] dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Scope Selector Bar */}
        <div className="p-4 bg-[#f4f4f5] dark:bg-[#1a233a] border-b border-[rgba(26,26,26,0.08)] dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1a1a1a]/70 dark:text-white/70">دامنه پرونده‌های خروجی:</span>
            <div className="flex items-center gap-1.5 bg-white dark:bg-[#131b2e] p-1 rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10">
              <button
                onClick={() => setExportScope('filtered')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                  exportScope === 'filtered'
                    ? 'bg-[#2563eb] text-white shadow-xs'
                    : 'text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                پرونده‌های فیلترشده ({filteredCases.length} مورد)
              </button>
              <button
                onClick={() => setExportScope('all')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                  exportScope === 'all'
                    ? 'bg-[#2563eb] text-white shadow-xs'
                    : 'text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                کلیه پرونده‌ها ({allCases.length} مورد)
              </button>
              {selectedCase && (
                <button
                  onClick={() => setExportScope('selected')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                    exportScope === 'selected'
                      ? 'bg-[#2563eb] text-white shadow-xs'
                      : 'text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  فقط پرونده انتخابی ({selectedCase.fullName})
                </button>
              )}
            </div>
          </div>

          <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">
            فیلتر فعال: <strong className="text-[#2563eb]">{currentFilterName}</strong>
          </div>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="mx-5 mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* TAB 1: CSV Export */}
          {activeTab === 'csv' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                  <FileSpreadsheet className="w-5 h-5" />
                  <span>خروجی استاندارد سازگار با Microsoft Excel و Google Sheets</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  فایل CSV با انکودینگ <strong>UTF-8 با BOM</strong> تولید می‌شود تا متون فارسی، شماره‌های تماس، کدهای ملی، مقادیر مالی ریالی، شاخص‌های ارزیابی FVI، و لاگ فرم‌ها بدون هیچ‌گونه به‌هم‌ریختگی یا ناخوانایی در اکسل باز شوند.
                </p>
              </div>

              {/* Data Summary Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-center">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">تعداد ردیف‌ها</div>
                  <div className="text-base font-black text-[#1a1a1a] dark:text-white font-mono">{totalCount} پرونده</div>
                </div>
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-center">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">میانگین پیشرفت</div>
                  <div className="text-base font-black text-[#2563eb] font-mono">{avgProgress}٪</div>
                </div>
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-center">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">میانگین FVI</div>
                  <div className="text-base font-black text-rose-600 font-mono">{avgFvi}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 text-center">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">مجموع فرم‌ها</div>
                  <div className="text-base font-black text-emerald-600 font-mono">{totalForms} فرم</div>
                </div>
              </div>

              {/* Included Columns Checklist */}
              <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] space-y-2">
                <div className="text-xs font-bold text-[#1a1a1a] dark:text-white flex items-center justify-between">
                  <span>فیلدهای موجود در فایل CSV خروجی (۳۲ ستون استاندارد):</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">کامل و جامع</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-[#1a1a1a]/70 dark:text-white/70">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>شماره پرونده و کدملی</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>نام، پدر، تولد و تاهل</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>شماره تماس و آدرس</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>رنگ جلد و نوع پرونده</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>مددکار و ناظر مسئول</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>تعداد اعضای خانوار</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>درآمد، هزینه، اجاره، بدهی</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>شاخص FVI و خودکفایی</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>تعداد فرم‌ها، خدمات و اهداف</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={handleExportCSV}
                  disabled={isExporting || targetCases.length === 0}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <FileSpreadsheet className="w-5 h-5" />
                  <span>دانلود مستقیم فایل اکسل (CSV) — {targetCases.length} پرونده</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: PDF Report Generator */}
          {activeTab === 'pdf' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-[#2563eb] font-bold text-sm">
                  <Printer className="w-5 h-5" />
                  <span>چاپ رسمی و ذخیره به عنوان PDF با سربرگ مؤسسه خیریه دارالاحسان</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  با فشردن دکمه زیر، پنجره چاپ مرورگر باز شده و قالب رسمی متناسب با کاغذ A4 شامل سربرگ مؤسسه، جداول تفکیک‌شده، ستون‌های ارزیابی و محل امضای مددکار و مدیر آماده ذخیره به فرمت PDF خواهد بود.
                </p>
              </div>

              {/* Preview of Report Content */}
              <div className="border border-[rgba(26,26,26,0.12)] dark:border-white/12 rounded-xl overflow-hidden">
                <div className="p-3 bg-[#fafafa] dark:bg-[#0e1526] border-b border-[rgba(26,26,26,0.08)] dark:border-white/10 flex items-center justify-between text-xs font-bold">
                  <span>پیش‌نمایش جدول گزارش PDF ({targetCases.length} پرونده):</span>
                  <span className="text-xs text-[#1a1a1a]/50 dark:text-white/50 font-mono">
                    تاریخ: {new Date().toLocaleDateString('fa-IR')}
                  </span>
                </div>

                <div className="max-h-60 overflow-y-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-[#f4f4f5] dark:bg-[#1a233a] text-[#1a1a1a]/70 dark:text-white/70 sticky top-0">
                      <tr>
                        <th className="p-2.5">شماره</th>
                        <th className="p-2.5">نام و نام خانوادگی</th>
                        <th className="p-2.5">کد ملی</th>
                        <th className="p-2.5">اولویت</th>
                        <th className="p-2.5">جلد</th>
                        <th className="p-2.5">مددکار</th>
                        <th className="p-2.5 text-center">FVI</th>
                        <th className="p-2.5 text-center">پیشرفت</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(26,26,26,0.06)] dark:divide-white/5">
                      {targetCases.slice(0, 8).map((c) => (
                        <tr key={c.id} className="hover:bg-black/5 dark:hover:bg-white/5">
                          <td className="p-2.5 font-mono font-bold text-[#2563eb]">{c.caseNumber}</td>
                          <td className="p-2.5 font-bold">{c.fullName}</td>
                          <td className="p-2.5 font-mono text-[11px]">{c.nationalId}</td>
                          <td className="p-2.5 text-xs font-semibold">
                            {c.priority === 'urgent' && <span className="text-rose-600 font-bold">فوری</span>}
                            {c.priority === 'high' && <span className="text-amber-600 font-bold">بالا</span>}
                            {c.priority === 'medium' && <span className="text-indigo-600">متوسط</span>}
                            {(!c.priority || c.priority === 'low') && <span className="text-slate-500">پایین</span>}
                          </td>
                          <td className="p-2.5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getCaseBadgeColor(c.colorCode)}`}>
                              {getColorCodeLabel(c.colorCode).split(' ')[1]}
                            </span>
                          </td>
                          <td className="p-2.5 text-xs text-[#1a1a1a]/80 dark:text-white/80">{c.assignedSocialWorker}</td>
                          <td className="p-2.5 font-mono text-center text-rose-600 font-bold">{c.fviScore}</td>
                          <td className="p-2.5 font-mono text-center text-[#2563eb] font-bold">{c.progressPercentage}٪</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {targetCases.length > 8 && (
                    <div className="p-2 text-center text-xs text-[#1a1a1a]/50 dark:text-white/50 bg-[#fafafa] dark:bg-[#0e1526]">
                      ... و {targetCases.length - 8} پرونده دیگر که در نسخه چاپی PDF درج خواهند شد.
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handlePrintPDFReport}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Printer className="w-5 h-5" />
                  <span>چاپ مستقیم / ذخیره به صورت PDF (Print to PDF)</span>
                </button>
                <button
                  onClick={handleExportCSV}
                  className="py-3 px-4 rounded-xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  <span>دانلود نسخه CSV</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Beneficiary Dossier PDF */}
          {activeTab === 'dossier' && (
            <div className="space-y-4">
              {selectedCase ? (
                <>
                  <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm">
                      <FileText className="w-5 h-5" />
                      <span>شناسنامه و کارنامه توانمندسازی مددجو: {selectedCase.fullName}</span>
                    </div>
                    <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                      پرینت پرونده شامل ارزیابی ۹ بعدی، لاگ فرم‌های استاندارد تکمیل‌شده، اعضای خانوار، اهداف توانمندسازی SMART و خدمات ارائه‌شده.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-[rgba(26,26,26,0.08)] dark:border-white/10">
                      <div>
                        <span className="font-mono font-bold text-xs text-[#2563eb]">{selectedCase.caseNumber}</span>
                        <h3 className="text-base font-black text-[#1a1a1a] dark:text-white">{selectedCase.fullName}</h3>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getCaseBadgeColor(selectedCase.colorCode)}`}>
                        {getColorCodeLabel(selectedCase.colorCode)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      <div>کد ملی: <span className="font-mono font-bold">{selectedCase.nationalId}</span></div>
                      <div>مددکار: <span className="font-bold">{selectedCase.assignedSocialWorker}</span></div>
                      <div>تاریخ تشکیل: <span className="font-mono">{selectedCase.registrationDate}</span></div>
                      <div>شاخص FVI: <span className="font-mono font-bold text-rose-600">{selectedCase.fviScore} / ۵۰</span></div>
                      <div>نمره خودکفایی: <span className="font-mono font-bold text-emerald-600">{selectedCase.selfSufficiencyScore} / ۳۰</span></div>
                      <div>پیشرفت: <span className="font-mono font-bold text-[#2563eb]">{selectedCase.progressPercentage}٪</span></div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <Printer className="w-5 h-5" />
                      <span>چاپ شناسنامه پرونده مددجو (PDF)</span>
                    </button>
                    <button
                      onClick={() => exportCasesToCSV([selectedCase], { filename: `Case-${selectedCase.caseNumber}.csv` })}
                      className="py-3 px-4 rounded-xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                      <span>خروجی تک پرونده (CSV)</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center text-xs text-[#1a1a1a]/60 dark:text-white/60">
                  لطفاً ابتدا یک پرونده را از فهرست انتخاب فرمایید.
                </div>
              )}
            </div>
          )}

          {/* TAB 4: JSON Backup */}
          {activeTab === 'json' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 font-bold text-sm">
                  <FileJson className="w-5 h-5" />
                  <span>پشتیبان‌گیری کامل ساختاریافته پرونده‌ها (JSON Raw Data)</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  فایل JSON شامل کلیه آبجکت‌های تودرتو نظیر ارزیابی‌های ۹ گانه، اهداف SMART، خدمات مالی، مقادیر فیلدهای فرم‌های استاندارد و اطلاعات اعضای خانوار جهت انتقال به سرور، پشتیبان‌گیری دوره‌ای یا بازیابی اطلاعات.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] font-mono text-[11px] text-[#1a1a1a]/70 dark:text-white/70 overflow-x-auto">
                <pre>{JSON.stringify({
                  exportedAt: new Date().toISOString(),
                  organization: DAR_AL_EHSAN_NAME_FA,
                  totalRecords: targetCases.length,
                  sampleRecord: {
                    caseNumber: targetCases[0]?.caseNumber || 'PCM-1405-0001',
                    fullName: targetCases[0]?.fullName || '...',
                    completedFormsCount: targetCases[0]?.completedForms?.length || 0
                  }
                }, null, 2)}</pre>
              </div>

              <button
                onClick={handleExportJSON}
                disabled={isExporting || targetCases.length === 0}
                className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <FileJson className="w-5 h-5" />
                <span>دانلود فایل پشتیبان (JSON) — {targetCases.length} پرونده</span>
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex items-center justify-between text-xs text-[#1a1a1a]/60 dark:text-white/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>خروجی منطبق بر استانداردهای امنیت داده و صیانت از حریم خصوصی مددجویان</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 font-bold transition-colors"
          >
            بستن
          </button>
        </div>

      </div>

    </div>
  );
};
