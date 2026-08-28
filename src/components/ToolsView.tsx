import React, { useState } from 'react';
import { 
  Wrench, 
  Users, 
  Network, 
  Calculator, 
  Grid, 
  TrendingUp, 
  Award, 
  Target, 
  FileCheck2, 
  Home, 
  Layers, 
  GitPullRequest, 
  AlertOctagon, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw,
  Sparkles,
  BarChart2,
  Check,
  Plus,
  Trash2
} from 'lucide-react';

export const ToolsView: React.FC = () => {
  const [activeToolTab, setActiveToolTab] = useState<string>('tool-03');

  // TOOL-03: FVI Calculator State
  const [fviSelections, setFviSelections] = useState<Record<string, boolean>>({
    lowIncome: true,
    unemployment: true,
    chronicDisease: false,
    disability: false,
    childUnder5: true,
    dependentElderly: false,
    femaleHead: true,
    homelessness: false,
    addiction: false,
    domesticViolence: false,
    dropout: false,
    malnutrition: false
  });

  const fviItems = [
    { id: 'lowIncome', label: 'درآمد ناکافی و فقر معیشتی', weight: 5 },
    { id: 'unemployment', label: 'بیکاری سرپرست یا نان‌آور خانوار', weight: 4 },
    { id: 'chronicDisease', label: 'بیماری مزمن و صعب‌العلاج در خانواده', weight: 4 },
    { id: 'disability', label: 'وجود فرد دارای معلولیت شدید', weight: 4 },
    { id: 'childUnder5', label: 'کودک زیر ۵ سال در خانوار', weight: 3 },
    { id: 'dependentElderly', label: 'سالمند وابسته و نیازمند مراقب', weight: 3 },
    { id: 'femaleHead', label: 'زن سرپرست خانوار (فاقد همسر)', weight: 3 },
    { id: 'homelessness', label: 'بی‌خانمانی یا سکونت در بافت ناایمن', weight: 5 },
    { id: 'addiction', label: 'اعتیاد فعال و سوءمصرف مواد', weight: 5 },
    { id: 'domesticViolence', label: 'خشونت خانگی شدید علیه اعضا', weight: 5 },
    { id: 'dropout', label: 'ترک تحصیل یا کار کودک', weight: 4 },
    { id: 'malnutrition', label: 'سوءتغذیه حاد در کودکان خانوار', weight: 4 }
  ];

  const totalFviScore = fviItems.reduce((acc, item) => {
    return acc + (fviSelections[item.id] ? item.weight : 0);
  }, 0);

  const fviClassification = 
    totalFviScore <= 10 ? { level: 'کم', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30', desc: 'پیگیری عادی و خدمات حمایتی روتین' } :
    totalFviScore <= 20 ? { level: 'متوسط', color: 'text-blue-300 bg-blue-500/20 border-blue-500/30', desc: 'مداخله حمایتی و توانمندسازی میان‌مدت' } :
    totalFviScore <= 30 ? { level: 'زیاد', color: 'text-amber-300 bg-amber-500/20 border-amber-500/30', desc: 'ارجاع تخصصی و برنامه فشرده مراقبت' } :
    { level: 'بسیار زیاد (بحرانی)', color: 'text-rose-300 bg-rose-500/20 border-rose-500/30', desc: 'مداخله اورژانسی و اقدام همان‌روزه' };

  // TOOL-04: Risk Matrix 4x4 State
  const [riskProb, setRiskProb] = useState<'low' | 'med' | 'high' | 'veryHigh'>('med');
  const [riskSev, setRiskSev] = useState<'low' | 'med' | 'high' | 'critical'>('high');

  const riskMatrixTable: Record<string, Record<string, { level: string; action: string; color: string }>> = {
    low: {
      low: { level: 'کم', action: 'پایش معمول', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      med: { level: 'کم', action: 'پایش معمول', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      high: { level: 'متوسط', action: 'برنامه حمایتی', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
      critical: { level: 'متوسط', action: 'برنامه حمایتی', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' }
    },
    med: {
      low: { level: 'کم', action: 'پایش معمول', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      med: { level: 'متوسط', action: 'برنامه حمایتی', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
      high: { level: 'زیاد', action: 'ارجاع تخصصی', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      critical: { level: 'زیاد', action: 'ارجاع تخصصی', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' }
    },
    high: {
      low: { level: 'متوسط', action: 'برنامه حمایتی', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
      med: { level: 'زیاد', action: 'ارجاع تخصصی', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      high: { level: 'بسیار زیاد', action: 'مداخله فوری', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30 font-bold' },
      critical: { level: 'بحرانی', action: 'اقدام اورژانسی همان روز', color: 'bg-rose-600 text-white font-black animate-pulse' }
    },
    veryHigh: {
      low: { level: 'زیاد', action: 'ارجاع تخصصی', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      med: { level: 'بسیار زیاد', action: 'مداخله فوری', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30 font-bold' },
      high: { level: 'بحرانی', action: 'اقدام اورژانسی همان روز', color: 'bg-rose-600 text-white font-black animate-pulse' },
      critical: { level: 'بحرانی', action: 'اقدام اورژانسی همان روز', color: 'bg-rose-600 text-white font-black animate-pulse' }
    }
  };

  const currentRiskOutcome = riskMatrixTable[riskProb][riskSev];

  // TOOL-06: Self-Sufficiency Scale (7 domains)
  const [selfSufficiency, setSelfSufficiency] = useState<Record<string, number>>({
    income: 3,
    job: 4,
    health: 3,
    education: 4,
    housing: 2,
    familyRelations: 4,
    socialParticipation: 3
  });

  const ssDomains = [
    { key: 'income', label: 'درآمد و ثبات مالی' },
    { key: 'job', label: 'اشتغال و مهارت شغلی' },
    { key: 'health', label: 'سلامت جسمی و روانی' },
    { key: 'education', label: 'آموزش و تحصیلات اعضا' },
    { key: 'housing', label: 'ایمنی و پایداری مسکن' },
    { key: 'familyRelations', label: 'روابط و انسجام خانوادگی' },
    { key: 'socialParticipation', label: 'مشارکت و شبکه اجتماعی' }
  ];

  const avgSelfSufficiency = (
    (Object.values(selfSufficiency) as number[]).reduce((a: number, b: number) => a + b, 0) / ssDomains.length
  ).toFixed(1);

  const ssStatus = 
    Number(avgSelfSufficiency) < 2 ? { label: 'وضعیت بحران', color: 'text-rose-300 bg-rose-500/20 border-rose-500/30' } :
    Number(avgSelfSufficiency) < 3 ? { label: 'نیازمند حمایت مستمر', color: 'text-amber-300 bg-amber-500/20 border-amber-500/30' } :
    Number(avgSelfSufficiency) < 4 ? { label: 'در حال توانمندسازی', color: 'text-blue-300 bg-blue-500/20 border-blue-500/30' } :
    { label: 'خودکفا و پایدار', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30' };

  // TOOL-09: 100-Point Quality Audit
  const [qualityScores, setQualityScores] = useState({
    formsComplete: 20,
    assessmentQuality: 18,
    planQuality: 18,
    documentation: 19,
    monitoring: 9,
    closure: 9
  });

  const totalQualityScore = 
    qualityScores.formsComplete +
    qualityScores.assessmentQuality +
    qualityScores.planQuality +
    qualityScores.documentation +
    qualityScores.monitoring +
    qualityScores.closure;

  const qualityVerdict = 
    totalQualityScore >= 90 ? { grade: 'عالی (مطابق ISO 9001)', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30' } :
    totalQualityScore >= 80 ? { grade: 'خوب و معتبر', color: 'text-blue-300 bg-blue-500/20 border-blue-500/30' } :
    totalQualityScore >= 70 ? { grade: 'قابل قبول (با رفع نواقص)', color: 'text-amber-300 bg-amber-500/20 border-amber-500/30' } :
    { grade: 'نیازمند اصلاح فوری و ممیزی مجدد', color: 'text-rose-300 bg-rose-500/20 border-rose-500/30' };

  // TOOL-01: Genogram Interactive Members
  const [genogramMembers, setGenogramMembers] = useState([
    { id: 1, name: 'مادربزرگ (پدری)', gen: 1, gender: 'female', alive: false, condition: 'فوت شده در سن ۷۲ سالگی' },
    { id: 2, name: 'پدربزرگ (پدری)', gen: 1, gender: 'male', alive: false, condition: 'سابقه بیماری قلبی' },
    { id: 3, name: 'پدر (سرپرست)', gen: 2, gender: 'male', alive: true, condition: 'ازکارافتاده جسمی / بیماری ریوی' },
    { id: 4, name: 'مادر', gen: 2, gender: 'female', alive: true, condition: 'قالیباف / دیابت' },
    { id: 5, name: 'فرزند پسر (۱۴ ساله)', gen: 3, gender: 'male', alive: true, condition: 'دانش‌آموز کوشا' },
    { id: 6, name: 'فرزند دختر (۸ ساله)', gen: 3, gender: 'female', alive: true, condition: 'کلاس دوم دبستان' }
  ]);

  // TOOL-02: Eco-map Sources
  const [ecoConnections, setEcoConnections] = useState([
    { source: 'مؤسسه خیریه دارالاحسان', type: 'strong', label: '════ حمایت قوی معیشتی و درمانی' },
    { source: 'بهزیستی / کمیته امداد', type: 'medium', label: '──── مستمری ماهانه پایه' },
    { source: 'مدرسه و کادر آموزشی', type: 'strong', label: '════ حمایت تحصیلی کودکان' },
    { source: 'مرکز بهداشت و درمان توحید', type: 'twoWay', label: '⇄ پیگیری دارویی و ویزیت' },
    { source: 'بستگان و شبکه اقوام', type: 'conflict', label: '//// رابطه تنش‌آلود و تعارض مالی' },
    { source: 'مسجد و معتمدین محلی', type: 'weak', label: '- - - کمک‌های فصلی مقطعی' }
  ]);

  // TOOL-14: Closure Decision criteria
  const [closureChecks, setClosureChecks] = useState({
    goalsAchieved: true,
    familyStable: true,
    noImmediateRisk: true,
    essentialServicesDone: true,
    followupPlanReady: true
  });

  const isReadyForClosure = Object.values(closureChecks).every(Boolean);

  const toolsList = [
    { id: 'tool-01', code: 'TOOL-01', title: 'ژنوگرام استاندارد ۳ نسلی (Genogram)' },
    { id: 'tool-02', code: 'TOOL-02', title: 'اکومپ و شبکه حمایت اجتماعی (Eco-map)' },
    { id: 'tool-03', code: 'TOOL-03', title: 'شاخص آسیب‌پذیری خانواده (FVI Calculator)' },
    { id: 'tool-04', code: 'TOOL-04', title: 'ماتریس ارزیابی خطر ۴×۴ (Risk Matrix)' },
    { id: 'tool-05', code: 'TOOL-05', title: 'ابزار اولویت‌بندی پرونده‌ها (Priority Scorer)' },
    { id: 'tool-06', code: 'TOOL-06', title: 'مقیاس خودکفایی خانواده (Self-Sufficiency)' },
    { id: 'tool-08', code: 'TOOL-08', title: 'ماتریس اهداف هوشمند (SMART Goals)' },
    { id: 'tool-09', code: 'TOOL-09', title: 'ابزار ارزیابی کیفیت پرونده (Quality Audit 100)' },
    { id: 'tool-11', code: 'TOOL-11', title: 'چک‌لیست هوشمند بازدید منزل (Home Visit)' },
    { id: 'tool-13', code: 'TOOL-13', title: 'نقشه تعاملی مسیر مدیریت مورد (Case Pathway)' },
    { id: 'tool-14', code: 'TOOL-14', title: 'ماتریس تصمیم اختتام پرونده (Case Closure)' },
    { id: 'tool-15', code: 'TOOL-15', title: 'سیستم هشدار زودهنگام (Early Warning)' }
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
              <Wrench className="w-6 h-6 text-indigo-300" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
              بخش ششم
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
              ابزارهای تخصصی و محاسباتی مدیریت مورد
            </h1>
            <p className="text-xs sm:text-sm text-white/50">
              ۱۵ ابزار هوشمند ارزیابی، تصمیم‌یار، ماتریس‌های ریسک، ژنوگرام، اکومپ و خودکفایی
            </p>
          </div>
        </div>
        <p className="text-sm text-white/70 leading-relaxed pt-4 border-t border-white/10">
          این ابزارها به مددکاران، سرپرستان و تیم‌های چندرشته‌ای (MDT) امکان می‌دهند تا تصمیمات خود را بر پایه ارزیابی‌های دقیق، فرمول‌های استاندارد، محاسبات خودکار و شواهد عینی اتخاذ نمایند.
        </p>
      </div>

      {/* Tools Horizontal Pill Selector */}
      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 min-w-max">
          {toolsList.map((t) => {
            const isSelected = activeToolTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveToolTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border backdrop-blur-md ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-500 to-rose-500 text-white border-indigo-400/50 shadow-lg shadow-indigo-500/25 scale-102'
                    : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border-white/10'
                }`}
              >
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  isSelected ? 'bg-slate-950/60 text-white' : 'bg-white/10 text-white/60'
                }`}>
                  {t.code}
                </span>
                <span>{t.title.split('(')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TOOL 03: Family Vulnerability Index (FVI) */}
      {activeToolTab === 'tool-03' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-03</span>
              <h2 className="text-xl font-bold text-white mt-1">شاخص ارزیابی آسیب‌پذیری خانواده (Family Vulnerability Index)</h2>
              <p className="text-xs text-white/50">محاسبه خودکار ضریب بحران خانواده بر مبنای ۱۲ فاکتور استاندارد</p>
            </div>
            
            {/* Live Result Badge */}
            <div className={`p-4 rounded-2xl border text-center ${fviClassification.color} backdrop-blur-md shrink-0`}>
              <div className="text-xs font-semibold">مجموع نمره FVI:</div>
              <div className="text-2xl font-black font-mono">{totalFviScore} <span className="text-xs font-normal">از ۵۱</span></div>
              <div className="text-xs font-bold mt-0.5">سطح آسیب‌پذیری: {fviClassification.level}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {fviItems.map((item) => {
              const isChecked = fviSelections[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => setFviSelections(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                  className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between gap-3 backdrop-blur-md ${
                    isChecked
                      ? 'bg-gradient-to-br from-rose-500/20 to-purple-500/10 border-rose-500/50 shadow-lg shadow-rose-500/10'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-white">{item.label}</div>
                    <span className="text-[11px] text-white/50 font-mono">ضریب اثر: +{item.weight} امتیاز</span>
                  </div>
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                    isChecked ? 'bg-rose-500 text-white shadow-md' : 'bg-white/10 text-white/40'
                  }`}>
                    {isChecked ? <Check className="w-4 h-4" /> : null}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Recommendation Box */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-1 backdrop-blur-md">
            <span className="font-bold text-indigo-300">دستورالعمل مداخله پیشنهادی:</span>
            <p className="text-white/80 leading-relaxed font-medium">
              {fviClassification.desc}
            </p>
          </div>
        </div>
      )}

      {/* TOOL 04: Risk Assessment Matrix (4x4) */}
      {activeToolTab === 'tool-04' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-04</span>
              <h2 className="text-xl font-bold text-white mt-1">ماتریس ارزیابی خطر و سطح‌بندی بحران (Risk Matrix 4×4)</h2>
              <p className="text-xs text-white/50">تلاقی احتمال وقوع و شدت پیامد جهت اتخاذ فوری‌ترین اقدام</p>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${currentRiskOutcome.color} backdrop-blur-md shrink-0`}>
              <div className="text-xs">نتیجه ارزیابی خطر:</div>
              <div className="text-xl font-black">{currentRiskOutcome.level}</div>
              <div className="text-xs font-bold mt-0.5">اقدام: {currentRiskOutcome.action}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Probability Controls */}
            <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-3 text-xs backdrop-blur-md">
              <div className="font-bold text-white text-sm">۱. احتمال وقوع خطر (Probability):</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'low', label: 'کم (احتمال ناچیز)' },
                  { id: 'med', label: 'متوسط (احتمال محتمل)' },
                  { id: 'high', label: 'زیاد (بسیار محتمل)' },
                  { id: 'veryHigh', label: 'بسیار زیاد (قریب‌الوقوع)' }
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setRiskProb(p.id as any)}
                    className={`p-3 rounded-xl font-bold text-right transition-all border backdrop-blur-md ${
                      riskProb === p.id
                        ? 'bg-gradient-to-r from-rose-500 to-indigo-500 text-white border-rose-400/50 shadow-lg shadow-rose-500/20'
                        : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Severity Controls */}
            <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-3 text-xs backdrop-blur-md">
              <div className="font-bold text-white text-sm">۲. شدت پیامد و خسارت (Severity):</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'low', label: 'شدت کم (آسیب جزیی)' },
                  { id: 'med', label: 'شدت متوسط (آسیب موقت)' },
                  { id: 'high', label: 'شدت زیاد (آسیب پایدار)' },
                  { id: 'critical', label: 'بحرانی (تهدید جانی/اورژانسی)' }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setRiskSev(s.id as any)}
                    className={`p-3 rounded-xl font-bold text-right transition-all border backdrop-blur-md ${
                      riskSev === s.id
                        ? 'bg-gradient-to-r from-rose-500 to-indigo-500 text-white border-rose-400/50 shadow-lg shadow-rose-500/20'
                        : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Action Protocol Notice */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1 text-amber-200 backdrop-blur-md">
            <span className="font-bold">پروتکل الزام‌آور اقدام:</span>
            <p>
              در صورت احراز سطح <strong>زیاد یا بحرانی</strong>، طبق دستورالعمل SOP-04 و SOP-11، مراتب باید ظرف حداکثر ۲ تا ۴ ساعت به سرپرست و اورژانس اجتماعی گزارش شده و اقدامات تأمین امنیت و اسکان موقت آغاز گردد.
            </p>
          </div>
        </div>
      )}

      {/* TOOL 06: Family Self-Sufficiency Scale */}
      {activeToolTab === 'tool-06' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-06</span>
              <h2 className="text-xl font-bold text-white mt-1">مقیاس خودکفایی خانواده (Family Self-Sufficiency Scale)</h2>
              <p className="text-xs text-white/50">سنجش درجه استقلال در ۷ بعد اصلی از ۱ (بحران) تا ۵ (خودکفای کامل)</p>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${ssStatus.color} backdrop-blur-md shrink-0`}>
              <div className="text-xs">میانگین نمره خودکفایی:</div>
              <div className="text-2xl font-black font-mono">{avgSelfSufficiency} <span className="text-xs font-normal">از ۵</span></div>
              <div className="text-xs font-bold mt-0.5">{ssStatus.label}</div>
            </div>
          </div>

          <div className="space-y-3">
            {ssDomains.map((dom) => (
              <div key={dom.key} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs backdrop-blur-md">
                <div className="font-bold text-white text-sm">
                  {dom.label}
                </div>

                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      onClick={() => setSelfSufficiency(prev => ({ ...prev, [dom.key]: score }))}
                      className={`w-9 h-9 rounded-xl font-bold text-xs transition-all ${
                        selfSufficiency[dom.key] === score
                          ? 'bg-gradient-to-tr from-indigo-500 to-rose-500 text-white shadow-lg shadow-indigo-500/30 scale-105'
                          : 'bg-white/10 text-white/70 border border-white/10 hover:bg-white/20'
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-2 text-center">
            <div className="p-2.5 bg-rose-500/10 text-rose-300 rounded-xl border border-rose-500/20 font-medium backdrop-blur-md">کمتر از ۲: بحران شدید</div>
            <div className="p-2.5 bg-amber-500/10 text-amber-300 rounded-xl border border-amber-500/20 font-medium backdrop-blur-md">۲ تا ۳: نیازمند حمایت</div>
            <div className="p-2.5 bg-blue-500/10 text-blue-300 rounded-xl border border-blue-500/20 font-medium backdrop-blur-md">۳ تا ۴: در حال توانمندسازی</div>
            <div className="p-2.5 bg-emerald-500/10 text-emerald-300 rounded-xl border border-emerald-500/20 font-bold backdrop-blur-md">بیش از ۴: خودکفا</div>
          </div>
        </div>
      )}

      {/* TOOL 01: Interactive Genogram */}
      {activeToolTab === 'tool-01' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-01</span>
              <h2 className="text-xl font-bold text-white mt-1">ژنوگرام استاندارد سه نسلی (Genogram Tool)</h2>
              <p className="text-xs text-white/50">ترسیم ساختار خانواده، الگوهای بین‌نسلی، بیماری‌ها و روابط عاطفی</p>
            </div>
            <span className="text-xs bg-white/10 text-white/80 border border-white/10 px-3 py-1 rounded-full font-bold backdrop-blur-md">
              مطابق نمادهای بین‌المللی
            </span>
          </div>

          {/* Standard Symbol Legend */}
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-white/80 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center font-bold text-[10px]">○</span>
              <span>زن (دایره)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-white flex items-center justify-center font-bold text-[10px]">▢</span>
              <span>مرد (مربع)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white text-slate-950 flex items-center justify-center font-bold text-[10px]">◐</span>
              <span>فوت شده (توپر/نیمه‌پر)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-rose-400 text-sm">////</span>
              <span>تعارض شدید خانوادگی</span>
            </div>
          </div>

          {/* 3 Generations Visual Cards */}
          <div className="space-y-4">
            {[1, 2, 3].map((gen) => {
              const members = genogramMembers.filter(m => m.gen === gen);
              return (
                <div key={gen} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-md">
                  <div className="text-xs font-bold text-indigo-300">
                    نسل {gen === 1 ? 'اول (پدربزرگ و مادربزرگ)' : gen === 2 ? 'دوم (والدین و سرپرست)' : 'سوم (فرزندان و نوه‌ها)'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {members.map((m) => (
                      <div key={m.id} className="p-3.5 bg-white/5 rounded-xl border border-white/10 text-xs space-y-1 backdrop-blur-md">
                        <div className="flex items-center justify-between font-bold">
                          <span className="text-white">{m.name}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                            m.alive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-white/10 text-white/60'
                          }`}>
                            {m.alive ? (m.gender === 'female' ? '○ زن در قید حیات' : '▢ مرد در قید حیات') : '◐ متوفی'}
                          </span>
                        </div>
                        <p className="text-white/50 text-[11px]">{m.condition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TOOL 02: Eco-map Tool */}
      {activeToolTab === 'tool-02' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-02</span>
              <h2 className="text-xl font-bold text-white mt-1">اکومپ و شبکه حمایت اجتماعی (Eco-Map)</h2>
              <p className="text-xs text-white/50">تحلیل اتصالات خانوار با محیط بیرونی، نهادهای حمایتی و کیفیت پیوندها</p>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full font-bold backdrop-blur-md">
              ارزیابی بوم‌شناختی
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ecoConnections.map((con, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-1 backdrop-blur-md">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>{con.source}</span>
                  <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold ${
                    con.type === 'strong' ? 'bg-emerald-500/20 text-emerald-300' :
                    con.type === 'medium' ? 'bg-blue-500/20 text-blue-300' :
                    con.type === 'conflict' ? 'bg-rose-500/20 text-rose-300' : 'bg-white/10 text-white/70'
                  }`}>
                    {con.type}
                  </span>
                </div>
                <p className="text-white/70 font-medium pt-1">{con.label}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center justify-between backdrop-blur-md">
            <span className="font-bold">جمع‌بندی اکومپ:</span>
            <span>شبکه حمایتی پایدار با محوریت دارالاحسان و مدرسه برقرار است.</span>
          </div>
        </div>
      )}

      {/* TOOL 09: 100-Point Quality Audit */}
      {activeToolTab === 'tool-09' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-09</span>
              <h2 className="text-xl font-bold text-white mt-1">ابزار ارزیابی کیفیت پرونده (Case Quality Scoring - 100)</h2>
              <p className="text-xs text-white/50">نمره‌دهی ممیزی کیفی پرونده در ۶ محور استاندارد بر اساس ISO 9001</p>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${qualityVerdict.color} backdrop-blur-md shrink-0`}>
              <div className="text-xs">امتیاز ممیزی پرونده:</div>
              <div className="text-2xl font-black font-mono">{totalQualityScore} <span className="text-xs font-normal">از ۱۰۰</span></div>
              <div className="text-xs font-bold mt-0.5">{qualityVerdict.grade}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">۱. کامل بودن تمامی فرم‌های الزامی</span>
                <span className="font-mono font-bold text-indigo-300">{qualityScores.formsComplete} / ۲۰</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="20" 
                value={qualityScores.formsComplete}
                onChange={(e) => setQualityScores(prev => ({ ...prev, formsComplete: Number(e.target.value) }))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">۲. کیفیت و عمق ارزیابی جامع</span>
                <span className="font-mono font-bold text-indigo-300">{qualityScores.assessmentQuality} / ۲۰</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="20" 
                value={qualityScores.assessmentQuality}
                onChange={(e) => setQualityScores(prev => ({ ...prev, assessmentQuality: Number(e.target.value) }))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">۳. کیفیت برنامه مدیریت مورد (SMART)</span>
                <span className="font-mono font-bold text-indigo-300">{qualityScores.planQuality} / ۲۰</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="20" 
                value={qualityScores.planQuality}
                onChange={(e) => setQualityScores(prev => ({ ...prev, planQuality: Number(e.target.value) }))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">۴. مستندسازی خدمات و اسناد مالی</span>
                <span className="font-mono font-bold text-indigo-300">{qualityScores.documentation} / ۲۰</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="20" 
                value={qualityScores.documentation}
                onChange={(e) => setQualityScores(prev => ({ ...prev, documentation: Number(e.target.value) }))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">۵. پایش منظم و رعایت تقویم سرکشی</span>
                <span className="font-mono font-bold text-indigo-300">{qualityScores.monitoring} / ۱۰</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={qualityScores.monitoring}
                onChange={(e) => setQualityScores(prev => ({ ...prev, monitoring: Number(e.target.value) }))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">۶. مستندات اختتام و پیگیری تثبیت</span>
                <span className="font-mono font-bold text-indigo-300">{qualityScores.closure} / ۱۰</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={qualityScores.closure}
                onChange={(e) => setQualityScores(prev => ({ ...prev, closure: Number(e.target.value) }))}
                className="w-full accent-rose-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* TOOL 14: Case Closure Decision Matrix */}
      {activeToolTab === 'tool-14' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">TOOL-14</span>
              <h2 className="text-xl font-bold text-white mt-1">ماتریس تصمیم برای اختتام پرونده (Case Closure Matrix)</h2>
              <p className="text-xs text-white/50">بررسی ۵ معیار حیاتی برای بستن رسمی پرونده و انتقال به بایگانی راکد</p>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${
              isReadyForClosure ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
            } backdrop-blur-md shrink-0`}>
              <div className="text-xs">وضعیت آمادگی اختتام:</div>
              <div className="text-lg font-black mt-0.5">
                {isReadyForClosure ? 'مجاز برای اختتام و بایگانی' : 'غیرمجاز - نواقص حیاتی'}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { id: 'goalsAchieved', label: '۱. اهداف اصلی و توافق‌شده برنامه مدیریت مورد محقق شده است.' },
              { id: 'familyStable', label: '۲. وضعیت درآمدی و معیشتی خانواده به سطح پایداری رسیده است.' },
              { id: 'noImmediateRisk', label: '۳. هیچ خطر فوری یا تهدید حادی برای اعضای خانوار وجود ندارد.' },
              { id: 'essentialServicesDone', label: '۴. کلیه خدمات ضروری و درمانی برنامه‌ریزی‌شده تکمیل شده است.' },
              { id: 'followupPlanReady', label: '۵. برنامه پیگیری‌های پس از اختتام (۳، ۶ و ۱۲ ماهه) تدوین شده است.' }
            ].map((crit) => (
              <label
                key={crit.id}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer select-none transition-all backdrop-blur-md ${
                  (closureChecks as any)[crit.id]
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                }`}
              >
                <span className="text-xs sm:text-sm">{crit.label}</span>
                <input
                  type="checkbox"
                  checked={(closureChecks as any)[crit.id]}
                  onChange={(e) => setClosureChecks(prev => ({ ...prev, [crit.id]: e.target.checked }))}
                  className="w-5 h-5 rounded accent-emerald-500"
                />
              </label>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed backdrop-blur-md">
            <strong>قاعده ممیزی:</strong> اگر حتی یکی از معیارهای فوق برقرار نباشد، اختتام پرونده باید با نظر مستقیم سرپرست و ثبت مستندات کافی در فرم CM-28 بررسی شود.
          </div>
        </div>
      )}

      {/* Fallback / Other Tools info */}
      {(activeToolTab === 'tool-05' || activeToolTab === 'tool-08' || activeToolTab === 'tool-11' || activeToolTab === 'tool-13' || activeToolTab === 'tool-15') && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono font-black text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 rounded-full">{activeToolTab.toUpperCase()}</span>
            <h2 className="text-xl font-bold text-white mt-1">
              {toolsList.find(t => t.id === activeToolTab)?.title}
            </h2>
            <p className="text-xs text-white/50">ابزار استاندارد سازمانی دارالاحسان مبتنی بر استانداردهای مدیریت مورد</p>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-3 text-xs backdrop-blur-md">
            <div className="font-bold text-white">شرح عملکرد ابزار:</div>
            <p className="text-white/70 leading-relaxed">
              این ابزار تخصصی در فرآیندهای غربالگری، نظارت میدانی و تصمیم‌گیری‌های تیمی استفاده می‌شود و خروجی‌های آن مستقیماً در پرونده الکترونیک و فرم‌های مربوطه ثبت می‌گردد.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
