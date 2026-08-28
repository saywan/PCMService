import React, { useState, useRef } from 'react';
import { 
  X, 
  Database, 
  Download, 
  Upload, 
  RefreshCw, 
  HardDrive, 
  FileSpreadsheet, 
  FileJson, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  FolderArchive,
  Users,
  Sparkles,
  Info
} from 'lucide-react';
import { CaseFile, TeamMember, ThemeSettings } from '../types';
import { 
  downloadFullSystemBackup, 
  exportCompleteOrganizationExcel, 
  validateAndRestoreBackup, 
  getLocalStorageStats 
} from '../utils/dataBackupUtils';
import { exportCasesToCSV } from '../utils/caseExportUtils';
import { exportTeamToCSV } from '../utils/teamExportUtils';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';

interface DataStorageCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  cases: CaseFile[];
  teamMembers: TeamMember[];
  themeSettings: ThemeSettings;
  onRestoreData: (restoredData: { cases?: CaseFile[]; teamMembers?: TeamMember[]; themeSettings?: ThemeSettings }) => void;
  onResetFactoryData: () => void;
}

export const DataStorageCenterModal: React.FC<DataStorageCenterModalProps> = ({
  isOpen,
  onClose,
  cases,
  teamMembers,
  themeSettings,
  onRestoreData,
  onResetFactoryData
}) => {
  const [activeTab, setActiveTab] = useState<'backup' | 'excel' | 'restore' | 'status'>('backup');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const storageStats = getLocalStorageStats();
  const totalCompletedForms = cases.reduce((sum, c) => sum + (c.completedForms?.length || 0), 0);

  const handleDownloadBackup = () => {
    try {
      const ok = downloadFullSystemBackup(cases, teamMembers, themeSettings);
      if (ok) {
        setFeedback({
          type: 'success',
          message: `فایل پشتیبان کامل سیستم با موفقیت دانلود شد (${cases.length} پرونده، ${teamMembers.length} کادر، ${totalCompletedForms} فرم).`
        });
        setTimeout(() => setFeedback(null), 5000);
      }
    } catch (e: any) {
      setFeedback({ type: 'error', message: `خطا در دانلود پشتیبان: ${e.message}` });
    }
  };

  const handleExportAllExcel = () => {
    try {
      exportCompleteOrganizationExcel(cases, teamMembers);
      setFeedback({
        type: 'success',
        message: 'فایل جامع اکسل (CSV UTF-8) شامل کلیه پرونده‌های مددجویی با موفقیت دانلود شد.'
      });
      setTimeout(() => setFeedback(null), 5000);
    } catch (e: any) {
      setFeedback({ type: 'error', message: `خطا در تولید اکسل: ${e.message}` });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const json = JSON.parse(text);
        const result = validateAndRestoreBackup(json);

        if (result.success && result.data) {
          onRestoreData(result.data);
          setFeedback({
            type: 'success',
            message: `اطلاعات با موفقیت بازیابی شد: ${result.message}`
          });
          setTimeout(() => setFeedback(null), 6000);
        } else {
          setFeedback({ type: 'error', message: result.message });
        }
      } catch (err: any) {
        setFeedback({ type: 'error', message: `فایل انتخابی معتبر نیست: ${err.message}` });
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    onResetFactoryData();
    setShowResetConfirm(false);
    setFeedback({
      type: 'info',
      message: 'داده‌ها به حالت پیش‌فرض اولیه مؤسسه بازگردانی شدند.'
    });
    setTimeout(() => setFeedback(null), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto no-print">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#131b2e] rounded-2xl shadow-2xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 overflow-hidden flex flex-col max-h-[90vh] text-right">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono text-[#2563eb] font-bold">LOCAL DATA & STORAGE HUB</div>
              <h2 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white">
                مدیریت ذخیره‌سازی محلی، پشتیبان‌گیری و خروجی اکسل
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

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 px-5 pt-3 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
          {[
            { id: 'backup', label: 'پشتیبان کامل سیستم', icon: <Download className="w-4 h-4 text-[#2563eb]" /> },
            { id: 'excel', label: 'خروجی اکسل (Excel / CSV)', icon: <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> },
            { id: 'restore', label: 'بازیابی اطلاعات (Restore)', icon: <Upload className="w-4 h-4 text-purple-600" /> },
            { id: 'status', label: 'وضعیت حافظه و ریست', icon: <HardDrive className="w-4 h-4 text-amber-600" /> }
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

        {/* Feedback Bar */}
        {feedback && (
          <div className={`mx-5 mt-4 p-3 rounded-xl border text-xs flex items-center gap-2 ${
            feedback.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300' :
            feedback.type === 'error' ? 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300' :
            'bg-blue-500/10 border-blue-500/30 text-[#2563eb] dark:text-blue-300'
          }`}>
            {feedback.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" /> :
             feedback.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" /> :
             <Info className="w-4 h-4 shrink-0 text-[#2563eb]" />}
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
          
          {/* TAB 1: Backup */}
          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-[#2563eb] font-bold text-sm">
                  <ShieldCheck className="w-5 h-5" />
                  <span>پشتیبان‌گیری یکپارچه و آفلاین از کل سامانه</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  این عملیات یک فایل جامع با ساختار استاندارد JSON شامل تمامی پرونده‌های مددجویی، فرم‌های تکمیل‌شده، اهداف توانمندسازی، ارزیابی‌های ۹ بعدی، اطلاعات کادر تیم و تنظیمات دیداری شما را برای استفاده آفلاین یا انتقال به سیستمی دیگر دانلود می‌کند.
                </p>
              </div>

              {/* Data Statistics */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">پرونده‌های فعال</div>
                  <div className="text-lg font-black text-[#1a1a1a] dark:text-white font-mono">{cases.length}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">اعضای کادر مؤسسه</div>
                  <div className="text-lg font-black text-[#d60036] font-mono">{teamMembers.length}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
                  <div className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60">فرم‌های PCM ثبت‌شده</div>
                  <div className="text-lg font-black text-emerald-600 font-mono">{totalCompletedForms}</div>
                </div>
              </div>

              <button
                onClick={handleDownloadBackup}
                className="w-full py-3.5 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                <span>دانلود فوری فایل پشتیبان کامل سیستم (.json)</span>
              </button>
            </div>
          )}

          {/* TAB 2: Excel / CSV Exports */}
          {activeTab === 'excel' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                  <FileSpreadsheet className="w-5 h-5" />
                  <span>خروجی استاندارد اکسل (Excel CSV با انکودینگ UTF-8 BOM)</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  فایل‌های خروجی با استاندارد مایکروسافت اکسل انکود شده و تمام مشخصات مددجویان، شماره‌های تماس، داده‌های مالی، امتیازات FVI و اطلاعات کادر را بدون مشکل حروف فارسی خروجی می‌دهند.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-2 font-bold text-xs text-[#1a1a1a] dark:text-white">
                      <FolderArchive className="w-4 h-4 text-[#2563eb]" />
                      <span>جدول کامل پرونده‌های مددجویی</span>
                    </div>
                    <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mt-1">
                      شامل ۳۲ فیلد کامل (سجلی، ارزیابی، مالی، پیشرفت و خدمات)
                    </p>
                  </div>
                  <button
                    onClick={() => exportCasesToCSV(cases)}
                    className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>دانلود اکسل پرونده‌ها ({cases.length})</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-2 font-bold text-xs text-[#1a1a1a] dark:text-white">
                      <Users className="w-4 h-4 text-[#d60036]" />
                      <span>جدول کادر و پرسنل مؤسسه</span>
                    </div>
                    <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mt-1">
                      شامل کد پرسنلی، سمت، بخش، تحصیلات، تماس و تاریخ شروع
                    </p>
                  </div>
                  <button
                    onClick={() => exportTeamToCSV(teamMembers)}
                    className="w-full py-2 px-3 rounded-lg bg-[#d60036] hover:bg-[#b0002c] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>دانلود اکسل کادر مؤسسه ({teamMembers.length})</span>
                  </button>
                </div>
              </div>

              <button
                onClick={handleExportAllExcel}
                className="w-full py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <FileSpreadsheet className="w-5 h-5" />
                <span>دانلود پکیج یکپارچه دیتابیس در اکسل</span>
              </button>
            </div>
          )}

          {/* TAB 3: Restore */}
          {activeTab === 'restore' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 font-bold text-sm">
                  <Upload className="w-5 h-5" />
                  <span>بازیابی اطلاعات از فایل پشتیبان JSON</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  اگر قبلاً فایل پشتیبان (.json) دانلود کرده‌اید، می‌توانید آن را انتخاب کنید تا تمامی پرونده‌ها و اطلاعات کادر فوراً بازیابی و در سیستم ذخیره شوند.
                </p>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".json,application/json"
                className="hidden"
              />

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-purple-500/40 hover:border-purple-500/80 bg-purple-500/5 rounded-2xl p-8 text-center cursor-pointer transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center mx-auto">
                  <Upload className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-[#1a1a1a] dark:text-white">
                  برای انتخاب فایل پشتیبان کلیک کنید یا فایل JSON را اینجا رها کنید
                </div>
                <p className="text-xs text-[#1a1a1a]/50 dark:text-white/50">
                  فرمت مجاز: .json (تولیدشده توسط سامانه دارالاحسان)
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: Storage Status & Reset */}
          {activeTab === 'status' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 space-y-3 text-xs">
                <div className="font-bold text-sm text-[#1a1a1a] dark:text-white flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-amber-500" />
                  <span>وضعیت پایگاه داده محلی (Browser Local Storage)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#1a1a1a]/70 dark:text-white/70">
                  <div>فضای اشغال‌شده در مرورگر: <strong className="font-mono text-[#2563eb]">{storageStats.formatted}</strong></div>
                  <div>کلیدهای فعال داده: <strong className="font-mono text-emerald-600">{storageStats.keysCount} کلید</strong></div>
                  <div>وضعیت همگام‌سازی: <strong className="text-emerald-600 font-bold">پایدار و ذخیره‌شده</strong></div>
                  <div>امنیت داده: <strong className="text-[#2563eb]">محلی (Zero Cloud Leak)</strong></div>
                </div>
              </div>

              {/* Reset Box */}
              <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>بازنشانی به تنظیمات و داده‌های کارخانه</span>
                </div>
                <p className="text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
                  در صورت نیاز به پاک‌سازی اطلاعات آزمایشی و بازگشت به داده‌های پیش‌فرض اولیه، می‌توانید از دکمه زیر استفاده کنید.
                </p>

                {showResetConfirm ? (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl space-y-2">
                    <div className="text-rose-700 dark:text-rose-300 font-bold text-xs">
                      آیا از بازنشانی داده‌ها به وضعیت کارخانه اطمینان دارید؟
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleConfirmReset}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-xs transition-colors"
                      >
                        بله، بازنشانی کن
                      </button>
                      <button
                        onClick={() => setShowResetConfirm(false)}
                        className="px-3 py-1.5 bg-white dark:bg-[#131b2e] text-[#1a1a1a] dark:text-white rounded-lg border font-bold text-xs"
                      >
                        انصراف
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="px-3 py-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-lg font-bold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>بازنشانی پایگاه داده به حالت اولیه</span>
                  </button>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] flex items-center justify-between text-xs text-[#1a1a1a]/60 dark:text-white/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>پایگاه داده آفلاین دارالاحسان — نسخه ۲.۰ مصوب</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 font-bold transition-colors"
          >
            بستن پنجره
          </button>
        </div>

      </div>
    </div>
  );
};
