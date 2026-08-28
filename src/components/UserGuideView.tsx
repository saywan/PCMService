import React, { useState } from 'react';
import { 
  BookOpen, 
  Target, 
  Building, 
  Users, 
  RotateCw, 
  FileSpreadsheet, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Award,
  AlertCircle
} from 'lucide-react';
import { AppSection } from '../types';

interface UserGuideViewProps {
  onSelectSection: (section: AppSection) => void;
}

export const UserGuideView: React.FC<UserGuideViewProps> = ({ onSelectSection }) => {
  const [activeCycleStep, setActiveCycleStep] = useState<number>(1);

  const cycleSteps = [
    {
      step: 1,
      title: '۱. پذیرش و تشکیل پرونده',
      titleEn: 'Intake & Registration',
      color: 'from-blue-600 to-indigo-700',
      description: 'استقبال، احراز هویت با مدارک سجلی، اخذ رضایت‌نامه آگاهانه و صدور کد یکتای پرونده.',
      forms: 'CM-01 تا CM-04 + CM-A1',
      responsible: 'مددکار اجتماعی پذیرش',
      output: 'پرونده فعال دارای کد یکتا با جلد سرمه‌ای'
    },
    {
      step: 2,
      title: '۲. ارزیابی اولیه و غربالگری',
      titleEn: 'Initial Screening & Risk Check',
      color: 'from-indigo-600 to-violet-700',
      description: 'مصاحبه اولیه، غربالگری فوری نیازهای حیاتی، بررسی نشانه‌های خطر و اولویت‌بندی پرونده.',
      forms: 'CM-05 + CM-11 + TOOL-05',
      responsible: 'مددکار اجتماعی مسئول',
      output: 'تفکیک پرونده به مسیر عادی یا پروتکل مداخله بحران'
    },
    {
      step: 3,
      title: '۳. ارزیابی جامع خانواده و محیط',
      titleEn: 'Comprehensive Assessment',
      color: 'from-violet-600 to-purple-700',
      description: 'بررسی در ۱۰ حوزه (اقتصادی، اجتماعی، سلامت، روان، مسکن، آموزش، اشتغال) و ترسیم ژنوگرام و اکومپ.',
      forms: 'CM-05 تا CM-15 + TOOL-01, 02, 03',
      responsible: 'مددکار با همکاری تیم ارزیاب',
      output: 'پروفایل جامع آسیب‌پذیری و محاسبه شاخص FVI'
    },
    {
      step: 4,
      title: '۴. برنامه‌ریزی مدیریت مورد (SMART)',
      titleEn: 'Care Planning (SMART)',
      color: 'from-purple-600 to-pink-700',
      description: 'تنظیم اهداف مشخص، قابل سنجش، دست‌یافتنی، مرتبط و زمان‌بندی‌شده با مشارکت کامل مددجو.',
      forms: 'CM-16 تا CM-20 + TOOL-08',
      responsible: 'مددکار با مشارکت مددجو و تایید سرپرست',
      output: 'سند رسمی برنامه مدیریت مورد (ICP)'
    },
    {
      step: 5,
      title: '۵. اجرای خدمات و مداخلات',
      titleEn: 'Service Delivery & Coordination',
      color: 'from-emerald-600 to-teal-700',
      description: 'ارائه بسته‌های کمک معیشتی، درمان، اشتغال خرد، مشاوره، آموزش و ارجاع هماهنگ به نهادهای همکار.',
      forms: 'CM-21 تا CM-26 + CM-22',
      responsible: 'مددکار، واحد مالی و نهادهای مقصد',
      output: 'تحویل خدمت، ثبت رسیدها و لاگ روزانه اقدامات'
    },
    {
      step: 6,
      title: '۶. پایش مستمر و بازنگری برنامه',
      titleEn: 'Monitoring & Case Review',
      color: 'from-amber-600 to-orange-700',
      description: 'پایش دوره‌ای هفتگی/ماهانه، بازدید میدانی، سنجش پیشرفت اهداف و تعدیل برنامه در صورت بروز تغییرات.',
      forms: 'CM-24, CM-25, CM-27 + TOOL-07',
      responsible: 'مددکار مسئول با نظارت سرپرست',
      output: 'گزارش‌های دوره‌ای پایش و نسخه اصلاح‌شده برنامه'
    },
    {
      step: 7,
      title: '۷. اختتام و پیگیری پس از خروج',
      titleEn: 'Case Closure & Follow-up',
      color: 'from-teal-600 to-emerald-800',
      description: 'ارزیابی نهایی خودکفایی، سنجش رضایت، تغییر جلد به خاکستری و پیگیری‌های ۳، ۶ و ۱۲ ماهه.',
      forms: 'CM-28, CM-29, CM-30 + TOOL-14',
      responsible: 'مددکار و تایید نهایی مدیرعامل',
      output: 'پرونده مختومه رسمی و پایداری خودکفایی خانوار'
    }
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Section Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-indigo-950/80 to-slate-950/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[2px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white">
              <BookOpen className="w-6 h-6 text-indigo-300" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
              بخش اول
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
              راهنمای استفاده و چارچوب اجرایی مدیریت مورد
            </h1>
            <p className="text-xs sm:text-sm text-white/50">
              اصول بنیادین، اهداف، ساختار و چرخه جامع ۷ مرحله‌ای مدیریت مورد (Case Management)
            </p>
          </div>
        </div>

        <p className="text-sm text-white/70 leading-relaxed pt-4 border-t border-white/10">
          این سند، راهنمای رسمی اجرای مدیریت مورد در مؤسسه خیریه دارالاحسان سنندج است و به‌منظور استانداردسازی فرآیند پذیرش، ارزیابی، برنامه‌ریزی، ارائه خدمات، پایش و اختتام پرونده‌های مددکاری تهیه شده است. این راهنما چارچوبی یکپارچه برای تمامی مددکاران اجتماعی، روان‌شناسان، مدیران مورد، سرپرستان و ناظران فراهم می‌کند.
        </p>
      </div>

      {/* Interactive 7-Stage Case Management Cycle */}
      <div className="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs text-indigo-300 font-bold mb-1">
              <RotateCw className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
              فرآیند پیوسته استاندارد
            </div>
            <h2 className="text-xl font-bold text-white">چرخه ۷ مرحله‌ای مدیریت مورد (Case Management Cycle)</h2>
          </div>
          <span className="text-xs text-white/70 bg-white/10 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md">
            برای مشاهده جزئیات هر مرحله کلیک کنید
          </span>
        </div>

        {/* Step Buttons Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {cycleSteps.map((s) => (
            <button
              key={s.step}
              onClick={() => setActiveCycleStep(s.step)}
              className={`p-3 rounded-2xl text-right transition-all flex flex-col justify-between border backdrop-blur-md ${
                activeCycleStep === s.step
                  ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-indigo-400/50 shadow-lg shadow-indigo-500/20 font-bold'
                  : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="text-[10px] opacity-75 mb-1 font-mono">مرحله {s.step}</div>
              <div className="text-xs font-bold leading-tight">{s.title.split('.')[1]}</div>
            </button>
          ))}
        </div>

        {/* Active Step Detailed Card */}
        {(() => {
          const cur = cycleSteps.find(c => c.step === activeCycleStep)!;
          return (
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/15 shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 text-white font-black flex items-center justify-center text-lg shadow-md">
                    {cur.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{cur.title}</h3>
                    <span className="text-xs text-indigo-300 font-medium font-mono">{cur.titleEn}</span>
                  </div>
                </div>
                <div className="text-xs text-white/80 bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-md">
                  مسئول اجرا: <strong className="text-white">{cur.responsible}</strong>
                </div>
              </div>

              <p className="text-sm text-white/80 leading-relaxed">
                {cur.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-white/50 block mb-1">فرم‌ها و ابزارهای مرتبط:</span>
                  <strong className="text-rose-300">{cur.forms}</strong>
                </div>
                <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-white/50 block mb-1">خروجی رسمی این مرحله:</span>
                  <strong className="text-indigo-300">{cur.output}</strong>
                </div>
              </div>
            </div>
          );
        })()}

        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-2 backdrop-blur-md">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
          <span>
            <strong>قاعده طلایی پیوستگی:</strong> هیچ پرونده‌ای نباید بدون ثبت مستند هر مرحله به مرحله بعد منتقل شود، مگر در شرایط بحران که اقدامات فوری باید انجام و سپس مستندسازی بلافاصله تکمیل گردد.
          </span>
        </div>
      </div>

      {/* Scope, Target Groups, and Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Scope of Application */}
        <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-2xl shadow-2xl space-y-4">
          <div className="flex items-center gap-2.5 text-white font-bold">
            <Building className="w-5 h-5 text-indigo-400" />
            <span>دامنه کاربرد سازمانی سند</span>
          </div>
          <p className="text-xs text-white/50">
            این چارچوب برای کلیه مراکز و خدمات حمایتی تحت پوشش تدوین شده است:
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs text-white/80 font-medium">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" /> مؤسسات خیریه
            </div>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" /> مراکز خدمات اجتماعی
            </div>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" /> مراکز نگهداری کودکان
            </div>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" /> مراکز توانبخشی
            </div>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" /> حمایت از زنان سرپرست
            </div>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" /> حمایت از سالمندان
            </div>
          </div>
        </div>

        {/* Roles & Team Responsibilities */}
        <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-2xl shadow-2xl space-y-4">
          <div className="flex items-center gap-2.5 text-white font-bold">
            <Users className="w-5 h-5 text-rose-400" />
            <span>گروه‌های هدف و تفکیک نقش‌ها</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 border border-white/10">
              <span className="font-bold text-white">مددکار اجتماعی</span>
              <span className="text-white/50">تشکیل، ارزیابی، پیگیری و مدیریت پرونده</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 border border-white/10">
              <span className="font-bold text-white">روان‌شناس</span>
              <span className="text-white/50">ارزیابی روانی و مداخلات تخصصی مشاوره‌ای</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 border border-white/10">
              <span className="font-bold text-white">کارشناس اشتغال</span>
              <span className="text-white/50">طراحی برنامه‌های مهارت و توانمندسازی شغلی</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 border border-white/10">
              <span className="font-bold text-white">کارشناس سلامت</span>
              <span className="text-white/50">پیگیری درمان، داروها و کمیسیون‌های پزشکی</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 border border-white/10">
              <span className="font-bold text-white">سرپرست مددکاری</span>
              <span className="text-white/50">نظارت بر کیفیت، بررسی و تصویب برنامه‌ها</span>
            </div>
          </div>
          <button
            onClick={() => onSelectSection('team')}
            className="mt-3 w-full py-2 px-3 rounded-xl bg-[#d60036] hover:bg-[#b0002c] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
          >
            <Users className="w-3.5 h-3.5" />
            <span>مشاهده، مدیریت و بارگذاری کادر تیم مؤسسه</span>
          </button>
        </div>

      </div>

      {/* Core Principles of Case Management */}
      <div className="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-4">
        <div className="flex items-center gap-2.5 text-white font-bold">
          <Award className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold">۱۰ اصل بنیادین مدیریت مورد در مؤسسه دارالاحسان</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          {[
            { title: '۱. کرامت انسانی', desc: 'حفظ شأن و احترام بی‌قید و شرط به شخصیت مراجع' },
            { title: '۲. احترام به حقوق', desc: 'رعایت حقوق شهروندی و خودمختاری مددجو' },
            { title: '۳. مشارکت فعال', desc: 'مشارکت مستقیم خانواده در تمامی تصمیم‌گیری‌ها' },
            { title: '۴. عدالت و عدم تبعیض', desc: 'توزیع عادلانه فرصت‌ها بدون تعصب' },
            { title: '۵. محرمانگی اطلاعات', desc: 'صیانت کامل از اطلاعات شخصی و اسرار خانوار' },
            { title: '۶. پاسخگویی شفاف', desc: 'ثبت مستند وقایع و امکان ممیزی کیفی' },
            { title: '۷. شفافیت مالی', desc: 'مدیریت دقیق منابع و پیوست اسناد مثبته' },
            { title: '۸. توانمندسازی پایدار', desc: 'تمرکز بر خودکفایی و قطع وابستگی حمایتی' },
            { title: '۹. مداخله شواهد‌محور', desc: 'تصمیم‌گیری بر پایه ارزیابی‌های جامع بالینی' },
            { title: '۱۰. همکاری بین‌بخشی', desc: 'هم‌افزایی با بهزیستی، درمان و خیرین' }
          ].map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="font-bold text-indigo-300 text-xs mb-1">{item.title}</div>
              <p className="text-[11px] text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
