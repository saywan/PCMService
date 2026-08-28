import React, { useState } from 'react';
import { 
  X, 
  PlusCircle, 
  ShieldCheck, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Layers, 
  AlertTriangle, 
  CheckCircle,
  Sparkles,
  Flame,
  Clock,
  Zap,
  AlertCircle
} from 'lucide-react';
import { CaseFile, CaseColor, CasePriority } from '../types';

interface NewCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveCase: (newCase: CaseFile) => void;
  nextCaseNumber: string;
}

export const NewCaseModal: React.FC<NewCaseModalProps> = ({
  isOpen,
  onClose,
  onSaveCase,
  nextCaseNumber
}) => {
  const [fullName, setFullName] = useState('');
  const [familyHeadName, setFamilyHeadName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phone, setPhone] = useState('');
  const [birthYear, setBirthYear] = useState<number>(1370);
  const [address, setAddress] = useState('');
  const [caseType, setCaseType] = useState<CaseFile['caseType']>('empowerment');
  const [colorCode, setColorCode] = useState<CaseColor>('green');
  const [priority, setPriority] = useState<CasePriority>('medium');
  const [riskLevel, setRiskLevel] = useState<CaseFile['riskLevel']>('medium');
  const [assignedSocialWorker, setAssignedSocialWorker] = useState('سارا احمدی (مددکار ارشد)');
  const [needsSummary, setNeedsSummary] = useState('');
  const [familyMembersCount, setFamilyMembersCount] = useState<number>(3);
  const [intakeNotes, setIntakeNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !nationalId) return;

    const newCase: CaseFile = {
      id: `case-${Date.now()}`,
      caseNumber: nextCaseNumber,
      nationalId,
      fullName,
      familyHeadName: familyHeadName || fullName,
      birthYear,
      phone: phone || '09180000000',
      address: address || 'سنندج، محله بهاران',
      registrationDate: '۱۴۰۵/۰۲/۰۱',
      caseType,
      colorCode,
      priority,
      riskLevel,
      assignedSocialWorker,
      supervisor: 'مهندس حسینی (معاونت اجتماعی)',
      needsSummary: needsSummary || 'پرونده جدید مددجویی ثبت‌شده بر پایه فرم استاندارد CM-01',
      fviScore: riskLevel === 'critical' ? 35 : riskLevel === 'high' ? 26 : 16,
      selfSufficiencyScore: 18,
      progressPercentage: 15,
      familyMembersCount,
      intakeNotes: intakeNotes || 'احراز هویت انجام و رضایت‌نامه آگاهانه CM-A1 اخذ گردید.',
      smartGoals: [
        {
          id: `g-${Date.now()}-1`,
          goal: 'تکمیل فرم ارزیابی جامع CM-05 ظرف ۷ روز کاری',
          targetDate: '۱۴۰۵/۰۲/۰۸',
          responsible: assignedSocialWorker,
          status: 'in_progress'
        },
        {
          id: `g-${Date.now()}-2`,
          goal: 'تدوین سند رسمی برنامه مدیریت مورد (ICP) با مشارکت مددجو',
          targetDate: '۱۴۰۵/۰۲/۱۸',
          responsible: assignedSocialWorker,
          status: 'pending'
        }
      ],
      servicesProvided: [
        {
          id: `s-${Date.now()}-1`,
          serviceType: 'پذیرش، ثبت‌نام و تشکیل پرونده فیزیکی و الکترونیک',
          date: '۱۴۰۵/۰۲/۰۱',
          provider: 'واحد پذیرش دارالاحسان',
          cost: 0
        }
      ]
    };

    onSaveCase(newCase);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-900/90 border border-white/15 p-6 sm:p-8 backdrop-blur-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Glow background */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[2px] shadow-md">
              <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white">
                <PlusCircle className="w-5 h-5 text-indigo-300" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">تشکیل پرونده استاندارد مددکاری</h3>
              <p className="text-xs text-white/50">ثبت پرونده جدید در نظام کدگذاری یکتای PCM v2.0</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="relative z-10 mt-6 space-y-4 text-xs">
          
          {/* Case Number and Color Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <label className="text-white/50 block mb-1">شماره پرونده سیستمی</label>
              <div className="text-sm font-mono font-bold text-indigo-300">{nextCaseNumber}</div>
            </div>

            <div>
              <label className="text-white/70 block mb-1 font-semibold">رنگ و نوع پرونده *</label>
              <select
                value={colorCode}
                onChange={(e) => {
                  const val = e.target.value as CaseColor;
                  setColorCode(val);
                  if (val === 'green') {
                    setCaseType('empowerment');
                  } else if (val === 'navy') {
                    setCaseType('active');
                  } else if (val === 'red') {
                    setCaseType('crisis');
                    setPriority('urgent');
                  } else if (val === 'orange') {
                    setCaseType('monitoring');
                  } else {
                    setCaseType('closed');
                  }
                }}
                className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-400 backdrop-blur-md"
              >
                <option value="green" className="bg-slate-900 text-white">جلد سبز: توانمندسازی و اشتغال</option>
                <option value="navy" className="bg-slate-900 text-white">جلد سرمه‌ای: پرونده فعال در جریان</option>
                <option value="red" className="bg-slate-900 text-white">جلد قرمز: بحرانی و پرخطر فوری</option>
                <option value="orange" className="bg-slate-900 text-white">جلد نارنجی: پایش و استقلال</option>
                <option value="gray" className="bg-slate-900 text-white">جلد خاکستری: مختومه</option>
              </select>
            </div>
          </div>

          {/* Priority Level Selection (Low, Medium, High, Urgent) */}
          <div>
            <label className="text-white/70 block mb-1.5 font-semibold">
              اولویت رسیدگی به پرونده (Priority) *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { 
                  id: 'urgent' as CasePriority, 
                  label: 'فوری / اضطراری', 
                  desc: 'اقدام آنی ۲۴ ساعته',
                  activeClass: 'bg-rose-500/20 border-rose-500 text-rose-300 ring-1 ring-rose-500',
                  icon: <Flame className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                },
                { 
                  id: 'high' as CasePriority, 
                  label: 'اولویت بالا', 
                  desc: 'رسیدگی ۴۸ ساعته',
                  activeClass: 'bg-amber-500/20 border-amber-500 text-amber-300 ring-1 ring-amber-500',
                  icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                },
                { 
                  id: 'medium' as CasePriority, 
                  label: 'اولویت متوسط', 
                  desc: 'روال معمول PCM',
                  activeClass: 'bg-indigo-500/20 border-indigo-500 text-indigo-300 ring-1 ring-indigo-500',
                  icon: <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                },
                { 
                  id: 'low' as CasePriority, 
                  label: 'عادی / پایین', 
                  desc: 'پایش دوره‌ای',
                  activeClass: 'bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500',
                  icon: <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                }
              ].map((p) => {
                const isSelected = priority === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPriority(p.id)}
                    className={`p-2.5 rounded-xl border text-right transition-all flex flex-col justify-between ${
                      isSelected 
                        ? p.activeClass 
                        : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="font-bold text-xs">{p.label}</span>
                      {p.icon}
                    </div>
                    <span className="text-[10px] opacity-60 line-clamp-1">{p.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full Name & National ID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-white/70 block mb-1 font-semibold">نام و نام خانوادگی مددجو *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: پروانه مرادی"
                className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-400 backdrop-blur-md"
              />
            </div>
            <div>
              <label className="text-white/70 block mb-1 font-semibold">کد ملی ۱۰ رقمی *</label>
              <input
                type="text"
                required
                maxLength={10}
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                placeholder="مثال: 3731984201"
                className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-400 font-mono backdrop-blur-md"
              />
            </div>
          </div>

          {/* Phone & Family Members */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-white/70 block mb-1 font-semibold">شماره همراه</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09181234567"
                className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-400 font-mono backdrop-blur-md"
              />
            </div>
            <div>
              <label className="text-white/70 block mb-1 font-semibold">تعداد اعضای خانوار</label>
              <input
                type="number"
                min={1}
                max={15}
                value={familyMembersCount}
                onChange={(e) => setFamilyMembersCount(Number(e.target.value))}
                className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-400 backdrop-blur-md"
              />
            </div>
            <div>
              <label className="text-white/70 block mb-1 font-semibold">مددکار مسئول</label>
              <select
                value={assignedSocialWorker}
                onChange={(e) => setAssignedSocialWorker(e.target.value)}
                className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-400 backdrop-blur-md"
              >
                <option value="سارا احمدی (مددکار ارشد)" className="bg-slate-900">سارا احمدی</option>
                <option value="امید سعیدی (مددکار کشیک بحران)" className="bg-slate-900">امید سعیدی</option>
                <option value="رویا کریمی (مددکار توانمندسازی)" className="bg-slate-900">رویا کریمی</option>
                <option value="علی رستمی (مددکار درمانی)" className="bg-slate-900">علی رستمی</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="text-white/70 block mb-1 font-semibold">نشانی کامل منزل</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="مثال: سنندج، خیابان فردوسی، کوچه طلوع ۲، پلاک ۵"
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-400 backdrop-blur-md"
            />
          </div>

          {/* Needs Summary */}
          <div>
            <label className="text-white/70 block mb-1 font-semibold">خلاصه وضعیت و اولویت نیازها</label>
            <textarea
              rows={2}
              value={needsSummary}
              onChange={(e) => setNeedsSummary(e.target.value)}
              placeholder="شرح کوتاه از وضعیت معیشت، سلامت و توانمندی‌های خانوار..."
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-400 backdrop-blur-md resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-rose-500 hover:from-indigo-600 hover:to-rose-600 text-white font-bold shadow-lg shadow-indigo-500/30 border border-white/20 transition-all backdrop-blur-md"
            >
              ثبت و صدور پرونده
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
