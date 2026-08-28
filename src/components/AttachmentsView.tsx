import React, { useState } from 'react';
import { 
  Paperclip, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  Heart, 
  UserPlus, 
  CheckCircle, 
  Printer,
  Sparkles,
  Sliders,
  Send
} from 'lucide-react';
import { ATTACHMENTS_DATA } from '../data/attachmentsData';
import { AttachmentItem } from '../types';

export const AttachmentsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAttachCode, setActiveAttachCode] = useState<string>('CM-A1');

  // Interactive state for Child Assessment (CM-A4)
  const [childAnswers, setChildAnswers] = useState<Record<string, boolean>>({
    violence: false,
    childLabor: false,
    malnutrition: false,
    dropout: false,
    missingId: false,
    urgentCare: false
  });

  // Interactive state for Elderly ADL (CM-A5)
  const [adlScores, setAdlScores] = useState<Record<string, 'independent' | 'assisted' | 'dependent'>>({
    eating: 'independent',
    bathing: 'assisted',
    dressing: 'assisted',
    walking: 'independent',
    medication: 'assisted'
  });

  // Interactive state for Satisfaction (CM-A8)
  const [satisfaction, setSatisfaction] = useState<Record<string, number>>({
    respect: 4,
    speed: 4,
    quality: 5,
    access: 4,
    justice: 5
  });

  const categories = [
    { id: 'all', label: 'تمامی ۲۰ ضمیمه' },
    { id: 'legal', label: 'حقوقی و محرمانگی' },
    { id: 'assessment', label: 'ارزیابی‌های تخصصی (کودک، سالمند، معلولیت)' },
    { id: 'crisis', label: 'بحران و فوریت' },
    { id: 'planning', label: 'برنامه‌ریزی و توانمندسازی' },
    { id: 'evaluation', label: 'نظرسنجی و شکایات' },
    { id: 'management', label: 'مدیریت اسناد و ممیزی' }
  ];

  const filteredAttachments = ATTACHMENTS_DATA.filter((att) => {
    const matchesCat = selectedCategory === 'all' || att.type === selectedCategory;
    const matchesSearch = 
      att.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      att.title.includes(searchQuery) ||
      att.goal.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  const activeAtt = ATTACHMENTS_DATA.find(a => a.code === activeAttachCode) || ATTACHMENTS_DATA[0];

  // Calculate Child Risk
  const childRiskCount = Object.values(childAnswers).filter(Boolean).length;
  const childRiskLevel = 
    childRiskCount === 0 ? 'کم‌خطر' : 
    childRiskCount <= 2 ? 'متوسط' : 
    childRiskCount <= 4 ? 'پرخطر' : 'بحرانی (مداخله فوری)';

  return (
    <div className="space-y-8 pb-16">
      
      {/* Section Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-indigo-950/80 to-slate-950/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[2px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white">
              <Paperclip className="w-6 h-6 text-indigo-300" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
              بخش پنجم
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
              ضمایم استاندارد و تکمیلی (CM-A1 تا CM-A20)
            </h1>
            <p className="text-xs sm:text-sm text-white/50">
              مجموعه فرم‌ها، پروتکل‌های حمایتی کودک، سالمند، معلولیت، بحران و اسناد کنترل کیفیت
            </p>
          </div>
        </div>
        <p className="text-sm text-white/70 leading-relaxed pt-4 border-t border-white/10">
          ضمایم استاندارد به عنوان پیوست‌های حرفه‌ای در کنار پرونده اصلی استفاده می‌شوند. استفاده از این ضمایم بر اساس نوع پرونده، سطح خطر و آسیب‌پذیری مددجو تعیین می‌گردد.
        </p>
      </div>

      {/* Categories & Search */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border backdrop-blur-md ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white border-indigo-400/50 shadow-lg shadow-indigo-500/20'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در ضمایم..."
            className="w-full pl-4 pr-10 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:bg-white/10 text-white placeholder:text-white/40 backdrop-blur-md transition-all"
          />
        </div>
      </div>

      {/* Main Grid: Attachments List on Left, Active Template on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Attachment Cards Sidebar */}
        <div className="lg:col-span-4 space-y-2 max-h-[750px] overflow-y-auto pr-1">
          {filteredAttachments.map((att) => {
            const isSelected = activeAttachCode === att.code;
            return (
              <button
                key={att.code}
                onClick={() => setActiveAttachCode(att.code)}
                className={`w-full text-right p-4 rounded-2xl transition-all border flex flex-col gap-1.5 backdrop-blur-xl ${
                  isSelected
                    ? 'bg-gradient-to-br from-indigo-500/20 to-purple-500/10 border-indigo-500/60 shadow-xl shadow-indigo-500/10'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono font-black px-2 py-0.5 rounded-lg ${
                    isSelected ? 'bg-indigo-500 text-white shadow-md' : 'bg-white/10 text-white/70'
                  }`}>
                    {att.code}
                  </span>
                  <span className="text-[11px] text-indigo-300 font-semibold">{att.type}</span>
                </div>
                <div className="text-xs font-bold text-white leading-snug">
                  {att.title}
                </div>
                <p className="text-[11px] text-white/50 line-clamp-1">
                  {att.goal}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Attachment Interactive Workspace */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono font-black text-xs">
                    {activeAtt.code}
                  </span>
                  {activeAtt.titleEn && (
                    <span className="text-xs text-white/40 font-mono font-medium">({activeAtt.titleEn})</span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-white">{activeAtt.title}</h2>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl transition-colors no-print"
                title="چاپ ضمیمه"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>

            {/* Goal, Timing, and Responsible */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <span className="text-white/40 block mb-0.5 font-semibold">هدف ضمیمه:</span>
                <p className="text-white/90 font-medium">{activeAtt.goal}</p>
              </div>
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <span className="text-white/40 block mb-0.5 font-semibold">زمان استفاده:</span>
                <p className="text-white/90 font-medium">{activeAtt.usageTiming}</p>
              </div>
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <span className="text-white/40 block mb-0.5 font-semibold">مسئول تکمیل:</span>
                <p className="text-indigo-300 font-bold">{activeAtt.responsible}</p>
              </div>
            </div>

            {/* Specialized Interactive Templates based on Active Attachment */}
            
            {/* CM-A1: Informed Consent Agreement */}
            {activeAtt.code === 'CM-A1' && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-xs backdrop-blur-md">
                <div className="font-bold text-white flex items-center gap-2 text-sm">
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                  متن رسمی رضایت‌نامه آگاهانه و توافق‌نامه محرمانگی
                </div>
                <p className="text-white/80 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
                  اینجانب با آگاهی کامل از اهداف فرآیند مدیریت مورد در مؤسسه خیریه دارالاحسان، رضایت خود را جهت تشکیل پرونده، مصاحبه‌های مددکاری، بازدید از منزل، ثبت اطلاعات هویتی و سلامت، و هماهنگی خدمات تخصصی با نهادهای مربوطه اعلام می‌دارم. مؤسسه متعهد گردیده است که کلیه اطلاعات را محرمانه نگه داشته و صرفاً در جهت بهبود وضعیت خانواده استفاده نماید.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <label className="block text-white/50 mb-1 font-semibold">نام مددجو / ولی قانونی:</label>
                    <input type="text" placeholder="نام و نام خانوادگی" className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-400" />
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <label className="block text-white/50 mb-1 font-semibold">تأییدیه رضایت:</label>
                    <div className="flex items-center gap-2 pt-1 font-bold text-emerald-400">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      امضا و اثر انگشت الکترونیکی ثبت گردید
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CM-A4: Child Protection Assessment */}
            {activeAtt.code === 'CM-A4' && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-xs backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white flex items-center gap-2 text-sm">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                    ارزیابی و غربالگری خطر کودک (Child Protection)
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-black ${
                    childRiskLevel === 'بحرانی (مداخله فوری)' ? 'bg-rose-600 text-white animate-pulse' :
                    childRiskLevel === 'پرخطر' ? 'bg-amber-500 text-slate-950' :
                    childRiskLevel === 'متوسط' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    سطح خطر: {childRiskLevel}
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  {[
                    { id: 'violence', label: 'کودک در معرض خشونت خانگی یا تنبیه بدنی شدید است' },
                    { id: 'childLabor', label: 'کودک مشغول به کار خیابانی یا کار در مشاغل سخت است' },
                    { id: 'malnutrition', label: 'کودک دچار سوءتغذیه شدید، لاغری مفرط یا فقر غذایی است' },
                    { id: 'dropout', label: 'کودک ترک تحصیل کرده یا از مدرسه بازمانده است' },
                    { id: 'missingId', label: 'کودک فاقد شناسنامه یا اوراق هویتی معتبر است' },
                    { id: 'urgentCare', label: 'کودک نیازمند خدمات درمانی و دارویی اورژانسی است' }
                  ].map((item) => (
                    <label key={item.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                      <span className="text-white/90 font-medium">{item.label}</span>
                      <input
                        type="checkbox"
                        checked={childAnswers[item.id]}
                        onChange={(e) => setChildAnswers(prev => ({ ...prev, [item.id]: e.target.checked }))}
                        className="w-4 h-4 rounded accent-indigo-500"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* CM-A5: Elderly ADL Assessment */}
            {activeAtt.code === 'CM-A5' && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-xs backdrop-blur-md">
                <div className="font-bold text-white flex items-center gap-2 text-sm">
                  <Heart className="w-5 h-5 text-rose-400" />
                  ارزیابی استقلال عملکردی سالمند در فعالیت‌های روزمره (ADL)
                </div>

                <div className="space-y-2 pt-2">
                  {[
                    { key: 'eating', label: '۱. غذا خوردن و نوشیدن مستقل' },
                    { key: 'bathing', label: '۲. استحمام و شستشو' },
                    { key: 'dressing', label: '۳. تعویض و پوشیدن لباس' },
                    { key: 'walking', label: '۴. تحرک و راه رفتن داخل منزل' },
                    { key: 'medication', label: '۵. مصرف صحیح داروها سر وقت' }
                  ].map((row) => (
                    <div key={row.key} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 gap-2">
                      <span className="text-white/90 font-semibold">{row.label}</span>
                      <div className="flex items-center gap-1">
                        {(['independent', 'assisted', 'dependent'] as const).map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setAdlScores(prev => ({ ...prev, [row.key]: lvl }))}
                            className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                              adlScores[row.key] === lvl
                                ? lvl === 'independent' ? 'bg-emerald-500 text-slate-950 font-black' :
                                  lvl === 'assisted' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-rose-500 text-white font-black'
                                : 'bg-white/10 text-white/70 hover:bg-white/20'
                            }`}
                          >
                            {lvl === 'independent' ? 'مستقل' : lvl === 'assisted' ? 'نیازمند کمک' : 'وابسته کامل'}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CM-A8: Service Satisfaction Survey */}
            {activeAtt.code === 'CM-A8' && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-xs backdrop-blur-md">
                <div className="font-bold text-white flex items-center gap-2 text-sm">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  فرم سنجش رضایت مددجو از کیفیت خدمات
                </div>

                <div className="space-y-3 pt-1">
                  {[
                    { key: 'respect', label: '۱. احترام و حفظ کرامت انسانی توسط پرسنل' },
                    { key: 'speed', label: '۲. سرعت عمل در پاسخگویی و رسیدگی' },
                    { key: 'quality', label: '۳. کیفیت و اثربخشی خدمات دریافتی' },
                    { key: 'access', label: '۴. سهولت دسترسی و ارتباط با مددکار' },
                    { key: 'justice', label: '۵. رعایت انصاف، عدالت و شفافیت' }
                  ].map((dim) => (
                    <div key={dim.key} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-white/90 font-semibold">{dim.label}</span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type="button"
                            onClick={() => setSatisfaction(prev => ({ ...prev, [dim.key]: score }))}
                            className={`w-8 h-8 rounded-xl text-xs font-bold transition-all ${
                              satisfaction[dim.key] === score
                                ? 'bg-gradient-to-tr from-indigo-500 to-rose-500 text-white shadow-lg shadow-indigo-500/30 scale-105'
                                : 'bg-white/10 text-white/60 hover:bg-white/20'
                            }`}
                          >
                            {score}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quality Checklist */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-2 backdrop-blur-md">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                چک‌لیست کنترل کیفیت و الزامات این ضمیمه:
              </div>
              <ul className="space-y-1 text-white/70">
                {activeAtt.qualityChecklist.map((chk, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
