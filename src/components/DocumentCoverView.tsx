import React, { useState } from 'react';
import { 
  CheckCircle, 
  Lock, 
  Copy, 
  Check, 
  ExternalLink,
  HeartHandshake,
  Hash,
  Stamp,
  Building2
} from 'lucide-react';
import { AppSection } from '../types';
import { DAR_AL_EHSAN_NAME_FA, DAR_AL_EHSAN_NAME_EN, DAR_AL_EHSAN_MOTTO } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface DocumentCoverViewProps {
  onSelectSection: (section: AppSection) => void;
}

export const DocumentCoverView: React.FC<DocumentCoverViewProps> = ({ onSelectSection }) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [testCaseNum, setTestCaseNum] = useState('000125');

  const copyDocCode = () => {
    navigator.clipboard.writeText('PCM-DES-1405-V2');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const sampleCaseId = `PCM-1405-${testCaseNum.padStart(6, '0')}`;

  return (
    <div className="space-y-8 pb-12">
      
      {/* Official Header Banner with Dar al-Ehsan Logo */}
      <div className="relative overflow-hidden rounded-2xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-white dark:bg-[#131b2e] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <div className="shrink-0">
              <DarAlEhsanLogo size="xl" showShadow={true} />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 bg-[#d60036]/10 text-[#d60036] text-[11px] font-black rounded">
                  سند رسمی مصوب — استانداردهای CMSA / ISO 9001:2015
                </span>
                <span className="text-[11px] font-mono text-[#1a1a1a]/50 dark:text-white/50">
                  {DAR_AL_EHSAN_NAME_EN}
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-black text-[#1a1a1a] dark:text-white leading-tight tracking-tight">
                راهنمای عملیاتی و پرونده استاندارد مدیریت مورد
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="font-bold text-[#d60036]">
                  {DAR_AL_EHSAN_NAME_FA}
                </span>
                <span className="text-[#1a1a1a]/40 dark:text-white/40">•</span>
                <span className="text-[#1a1a1a]/70 dark:text-white/70 font-serif italic">
                  «{DAR_AL_EHSAN_MOTTO}»
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto flex md:flex-col items-center md:items-end justify-between md:justify-center pt-4 md:pt-0 border-t md:border-t-0 border-[rgba(26,26,26,0.1)] dark:border-white/10 shrink-0 text-left">
            <span className="text-[10px] font-mono text-[#1a1a1a]/50 dark:text-white/50 uppercase tracking-wider">
              Document Status
            </span>
            <div className="text-xs sm:text-sm font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
              <CheckCircle className="w-4 h-4" /> مصوب و لازم‌الاجرا ۱۴۰۵
            </div>
            <span className="text-[11px] font-mono text-[#1a1a1a]/60 dark:text-white/60 mt-1">
              ISO 9001 • ISO 30401
            </span>
          </div>
        </div>
      </div>

      {/* Meta Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-[rgba(26,26,26,0.12)] dark:bg-white/10 border border-[rgba(26,26,26,0.12)] dark:border-white/10 rounded-xl overflow-hidden shadow-xs">
        <div className="bg-white dark:bg-[#131b2e] p-4 sm:p-5">
          <div className="text-[10px] sm:text-xs font-bold font-mono uppercase text-[#1a1a1a]/50 dark:text-white/50 mb-1">
            شناسه سند
          </div>
          <div className="text-sm sm:text-base font-black font-mono text-[#1a1a1a] dark:text-white flex items-center justify-between">
            <span>PCM-DES-1405-V2</span>
            <button 
              onClick={copyDocCode}
              className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded text-[#1a1a1a]/60 dark:text-white/60 transition-colors"
              title="کپی شناسه"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-[#1a1a1a]/50" />}
            </button>
          </div>
        </div>
        <div className="bg-white dark:bg-[#131b2e] p-4 sm:p-5">
          <div className="text-[10px] sm:text-xs font-bold text-[#1a1a1a]/50 dark:text-white/50 mb-1">
            وضعیت اعتبار
          </div>
          <div className="text-sm sm:text-base font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4" /> مصوب و لازم‌الاجرا
          </div>
        </div>
        <div className="bg-white dark:bg-[#131b2e] p-4 sm:p-5">
          <div className="text-[10px] sm:text-xs font-bold text-[#1a1a1a]/50 dark:text-white/50 mb-1">
            سطح محرمانگی
          </div>
          <div className="text-sm sm:text-base font-black text-[#1a1a1a] dark:text-white flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-amber-500" /> داخلی / محرمانه
          </div>
        </div>
        <div className="bg-white dark:bg-[#131b2e] p-4 sm:p-5">
          <div className="text-[10px] sm:text-xs font-bold text-[#1a1a1a]/50 dark:text-white/50 mb-1">
            مالک سند
          </div>
          <div className="text-sm sm:text-base font-black text-[#1a1a1a] dark:text-white">
            معاونت خدمات اجتماعی
          </div>
        </div>
      </div>

      {/* Case Color Coding Section */}
      <div>
        <div className="flex items-baseline gap-3 mb-4 pb-2 border-b-2 border-[#1a1a1a] dark:border-white/20">
          <h2 className="text-lg sm:text-xl font-black text-[#1a1a1a] dark:text-white">
            رنگ‌بندی استاندارد پرونده‌ها
          </h2>
          <span className="text-xs font-mono text-[#1a1a1a]/50 dark:text-white/50">
            Case Color Coding System
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-4 sm:p-5 rounded-xl flex flex-col gap-2 shadow-xs">
            <div className="h-1.5 w-10 rounded-full bg-[#1e3a8a] mb-1" />
            <div className="text-sm font-black text-[#1a1a1a] dark:text-white">جلد سرمه‌ای</div>
            <div className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
              پرونده‌های فعال (Active) تحت ارائه خدمات منظم مددکاری.
            </div>
          </div>

          <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-4 sm:p-5 rounded-xl flex flex-col gap-2 shadow-xs">
            <div className="h-1.5 w-10 rounded-full bg-[#059669] mb-1" />
            <div className="text-sm font-black text-[#1a1a1a] dark:text-white">جلد سبز</div>
            <div className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
              ورود به مرحله توانمندسازی و استقلال شغلی پایدار.
            </div>
          </div>

          <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-4 sm:p-5 rounded-xl flex flex-col gap-2 shadow-xs">
            <div className="h-1.5 w-10 rounded-full bg-[#d97706] mb-1" />
            <div className="text-sm font-black text-[#1a1a1a] dark:text-white">جلد نارنجی</div>
            <div className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
              پرونده‌های پایش با مراجعات دوره‌ای و نظارت ۶ ماهه.
            </div>
          </div>

          <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-4 sm:p-5 rounded-xl flex flex-col gap-2 shadow-xs">
            <div className="h-1.5 w-10 rounded-full bg-[#64748b] mb-1" />
            <div className="text-sm font-black text-[#1a1a1a] dark:text-white">جلد خاکستری</div>
            <div className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
              پرونده‌های مختومه، خودکفا شده و بایگانی راکد.
            </div>
          </div>

          <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 p-4 sm:p-5 rounded-xl flex flex-col gap-2 shadow-xs">
            <div className="h-1.5 w-10 rounded-full bg-[#dc2626] mb-1 animate-pulse" />
            <div className="text-sm font-black text-rose-700 dark:text-rose-300">جلد قرمز</div>
            <div className="text-xs text-rose-700/80 dark:text-rose-300/80 leading-relaxed">
              بحران و مداخله فوری (اقدام همان‌روزه و نجات جان).
            </div>
          </div>
        </div>
      </div>

      {/* Case ID Generator and Naming Standard */}
      <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-5 sm:p-6 rounded-xl shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2 text-[#2563eb] font-bold text-xs">
              <Hash className="w-4 h-4" /> نظام کدگذاری یکتای پرونده‌ها
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white">
              فرمول ساخت شماره پرونده استاندارد دارالاحسان
            </h3>
            <p className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
              الگوی مصوب: <span className="font-mono font-bold text-[#1a1a1a] dark:text-white">PCM-[سال تشکیل]-[شماره شش رقمی]</span>
              <br />
              نمونه رسمی: <code className="bg-[#fafafa] dark:bg-[#0e1526] px-2 py-0.5 rounded text-[#2563eb] font-mono border border-[rgba(26,26,26,0.1)] dark:border-white/10">PCM-1405-000125</code>
            </p>
          </div>

          <div className="bg-[#fafafa] dark:bg-[#0e1526] p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 w-full lg:w-auto">
            <div className="text-xs text-[#1a1a1a]/60 dark:text-white/60 mb-2 font-medium">تولیدکننده و آزمایش کد پرونده:</div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-sm text-[#1a1a1a] dark:text-white">PCM-1405-</span>
              <input
                type="text"
                maxLength={6}
                value={testCaseNum}
                onChange={(e) => setTestCaseNum(e.target.value.replace(/\D/g, ''))}
                placeholder="000125"
                className="w-24 px-2 py-1 bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.2)] dark:border-white/20 rounded text-[#1a1a1a] dark:text-white font-mono text-sm text-center focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
              />
            </div>
            <div className="mt-2 text-[11px] text-[#1a1a1a]/70 dark:text-white/70">
              خروجی استاندارد: <span className="font-mono font-black text-[#2563eb]">{sampleCaseId}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Document Revision & Approval History */}
      <div>
        <div className="flex items-baseline gap-3 mb-4 pb-2 border-b-2 border-[#1a1a1a] dark:border-white/20">
          <h2 className="text-lg sm:text-xl font-black text-[#1a1a1a] dark:text-white">
            مشخصات تصویب و کنترل سند
          </h2>
          <span className="text-xs font-mono text-[#1a1a1a]/50 dark:text-white/50">
            Document Revision History
          </span>
        </div>

        <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="bg-[#fafafa] dark:bg-[#0e1526] border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 text-[#1a1a1a] dark:text-white font-bold">
                  <th className="p-3.5">سمت سازمانی</th>
                  <th className="p-3.5">نام و مسئولیت</th>
                  <th className="p-3.5">تاریخ</th>
                  <th className="p-3.5">وضعیت امضا</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(26,26,26,0.06)] dark:divide-white/5 text-[#1a1a1a] dark:text-white">
                <tr>
                  <td className="p-3.5 font-bold">تهیه‌کننده سند</td>
                  <td className="p-3.5 text-[#1a1a1a]/80 dark:text-white/80">کارگروه مددکاری اجتماعی مؤسسه</td>
                  <td className="p-3.5 font-mono text-[#1a1a1a]/70 dark:text-white/70">۱۴۰۵/۰۱/۱۰</td>
                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle className="w-4 h-4" /> تأیید شده
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold">بازبین علمی</td>
                  <td className="p-3.5 text-[#1a1a1a]/80 dark:text-white/80">دکترای مددکاری اجتماعی و روان‌شناسی</td>
                  <td className="p-3.5 font-mono text-[#1a1a1a]/70 dark:text-white/70">۱۴۰۵/۰۱/۱۲</td>
                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle className="w-4 h-4" /> تأیید شده
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold">مسئول کنترل کیفیت (QC)</td>
                  <td className="p-3.5 text-[#1a1a1a]/80 dark:text-white/80">کارشناس ایزو و تضمین کیفیت</td>
                  <td className="p-3.5 font-mono text-[#1a1a1a]/70 dark:text-white/70">۱۴۰۵/۰۱/۱۳</td>
                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle className="w-4 h-4" /> تأیید شده
                    </div>
                  </td>
                </tr>
                <tr className="bg-emerald-50/50 dark:bg-emerald-950/20">
                  <td className="p-3.5 font-black text-[#1a1a1a] dark:text-white">مدیرعامل</td>
                  <td className="p-3.5 font-bold text-emerald-800 dark:text-emerald-300">مدیرعامل مؤسسه خیریه دارالاحسان</td>
                  <td className="p-3.5 font-mono font-bold text-[#1a1a1a] dark:text-white">۱۴۰۵/۰۱/۱۵</td>
                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-black">
                      <Stamp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> مصوب با مهر رسمی
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Ethics & Legal Statement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Ethical Charter */}
        <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-5 sm:p-6 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-[#1a1a1a] dark:text-white font-black text-sm">
            <HeartHandshake className="w-4 h-4 text-[#2563eb]" />
            <span>بیانیه اخلاق حرفه‌ای مددکاری اجتماعی</span>
          </div>
          <p className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
            تمامی کارکنان و مددکاران مؤسسه دارالاحسان متعهد می‌شوند:
          </p>
          <ul className="space-y-2 text-xs text-[#1a1a1a]/80 dark:text-white/80">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-1.5 shrink-0" />
              <span>کرامت ذاتی، شأن انسانی و خودمختاری مددجو را در تمام مراحل حفظ نمایند.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-1.5 shrink-0" />
              <span>خدمات را بدون هیچ‌گونه تبعیض مذهبی، جنسیتی یا قومیتی ارائه دهند.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-1.5 shrink-0" />
              <span>اصل توانمندسازی و استقلال پایدار را بر کمک‌های صرفاً مصرفی ترجیح دهند.</span>
            </li>
          </ul>
        </div>

        {/* Confidentiality Statement */}
        <div className="bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.1)] dark:border-white/10 p-5 sm:p-6 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-[#1a1a1a] dark:text-white font-black text-sm">
            <Lock className="w-4 h-4 text-amber-500" />
            <span>بیانیه حقوقی محرمانگی و حفاظت از داده‌ها</span>
          </div>
          <p className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed">
            کلیه اطلاعات هویتی و پرونده‌ای محرمانه بوده و صرفاً با اجازه مراجع قانونی یا شرایط حاد بحرانی قابل استناد است.
          </p>
          <div className="p-3 bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10 rounded-lg text-[11px] text-[#1a1a1a]/80 dark:text-white/80">
            <strong>قانون افشای استثنایی:</strong> تنها با رضایت کتبی مددجو، حکم رسمی قضایی، یا فوریت‌های حاد خطر جانی.
          </div>
        </div>

      </div>

      {/* Quick Launch Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => onSelectSection('guide')}
          className="p-4 rounded-xl bg-white dark:bg-[#131b2e] hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10 shadow-xs flex items-center justify-between text-right group transition-all"
        >
          <div>
            <div className="text-[10px] text-[#1a1a1a]/40 dark:text-white/40 font-mono font-bold mb-0.5">SECTION 01</div>
            <div className="text-xs font-bold text-[#1a1a1a] dark:text-white group-hover:text-[#2563eb]">
              راهنمای استفاده و چرخه ۷ مرحله‌ای
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40 group-hover:text-[#2563eb]" />
        </button>

        <button
          onClick={() => onSelectSection('standards')}
          className="p-4 rounded-xl bg-white dark:bg-[#131b2e] hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10 shadow-xs flex items-center justify-between text-right group transition-all"
        >
          <div>
            <div className="text-[10px] text-[#1a1a1a]/40 dark:text-white/40 font-mono font-bold mb-0.5">SECTION 02</div>
            <div className="text-xs font-bold text-[#1a1a1a] dark:text-white group-hover:text-[#2563eb]">
              استانداردهای ۱۸گانه مدیریت مورد
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40 group-hover:text-[#2563eb]" />
        </button>

        <button
          onClick={() => onSelectSection('case-files')}
          className="p-4 rounded-xl bg-white dark:bg-[#131b2e] hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10 shadow-xs flex items-center justify-between text-right group transition-all"
        >
          <div>
            <div className="text-[10px] text-[#1a1a1a]/40 dark:text-white/40 font-mono font-bold mb-0.5">OPERATIONAL</div>
            <div className="text-xs font-bold text-[#1a1a1a] dark:text-white group-hover:text-[#2563eb]">
              پرونده‌های فعال و فرم‌های مددجویی
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40 group-hover:text-[#2563eb]" />
        </button>

        <button
          onClick={() => onSelectSection('team')}
          className="p-4 rounded-xl bg-white dark:bg-[#131b2e] hover:bg-black/5 dark:hover:bg-white/5 border border-[rgba(26,26,26,0.1)] dark:border-white/10 shadow-xs flex items-center justify-between text-right group transition-all"
        >
          <div>
            <div className="text-[10px] text-[#d60036] font-mono font-bold mb-0.5">HR & TEAM</div>
            <div className="text-xs font-bold text-[#1a1a1a] dark:text-white group-hover:text-[#d60036]">
              اعضا و بارگذاری تیم مؤسسه
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40 group-hover:text-[#d60036]" />
        </button>
      </div>

    </div>
  );
};
