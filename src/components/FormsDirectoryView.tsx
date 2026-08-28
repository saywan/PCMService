import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Search, 
  CheckSquare, 
  Printer, 
  Sparkles, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Download,
  Eye,
  FileCheck
} from 'lucide-react';
import { FORMS_DATA } from '../data/formsData';
import { FormItem } from '../types';

export const FormsDirectoryView: React.FC = () => {
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFormCode, setActiveFormCode] = useState<string>('CM-01');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const chapters = [
    { num: 'all', title: 'تمامی ۳۰ فرم استاندارد' },
    { num: 1, title: 'فصل ۱: اطلاعات پایه پرونده (CM-01 تا CM-04)' },
    { num: 2, title: 'فصل ۲: ارزیابی جامع (CM-05 تا CM-10)' },
    { num: 3, title: 'فصل ۳: ارزیابی تخصصی (CM-11 تا CM-15)' },
    { num: 4, title: 'فصل ۴: برنامه مدیریت مورد (CM-16 تا CM-20)' },
    { num: 5, title: 'فصل ۵: اجرای خدمات (CM-21 تا CM-26)' },
    { num: 6, title: 'فصل ۶: پایش و اختتام (CM-27 تا CM-30)' }
  ];

  const filteredForms = FORMS_DATA.filter((form) => {
    const matchesChapter = selectedChapter === 'all' || form.chapterNumber === selectedChapter;
    const matchesSearch = 
      form.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      form.title.includes(searchQuery) ||
      form.goal.includes(searchQuery);
    return matchesChapter && matchesSearch;
  });

  const activeForm = FORMS_DATA.find(f => f.code === activeFormCode) || FORMS_DATA[0];

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleFillSample = () => {
    const sample: Record<string, string> = {};
    activeForm.fields.forEach(f => {
      if (f.placeholder) {
        sample[f.id] = f.placeholder.replace('مثال: ', '');
      } else if (f.options && f.options.length > 0) {
        sample[f.id] = f.options[0];
      } else {
        sample[f.id] = 'نمونه ثبت‌شده بر اساس استاندارد PCM';
      }
    });
    setFormData(sample);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage(`فرم ${activeForm.code} با موفقیت اعتبارسنجی و در حافظه موقت سیستم ذخیره شد.`);
    setTimeout(() => setSubmittedMessage(null), 4000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Section Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-indigo-950/80 to-slate-950/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[2px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white">
              <FileSpreadsheet className="w-6 h-6 text-indigo-300" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
              بخش چهارم
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
              بانک جامع فرم‌های استاندارد (CM-01 تا CM-30)
            </h1>
            <p className="text-xs sm:text-sm text-white/50">
              مجموعه کامل ۳۰ فرم سازمانی همراه با راهنمای تکمیل، چک‌لیست کنترل کیفیت و قابلیت ثبت الکترونیک
            </p>
          </div>
        </div>
        <p className="text-sm text-white/70 leading-relaxed pt-4 border-t border-white/10">
          در نسخه ۲.۰ تمامی فرم‌های مدیریت مورد بازطراحی شده‌اند و علاوه بر نسخه فیزیکی، دارای فرم الکترونیکی استاندارد، فیلدهای یکنواخت، بدون ثبت اطلاعات تکراری و مجهز به کنترل کیفیت درونی می‌باشند.
        </p>
      </div>

      {/* Chapter Tabs & Search */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {chapters.map((ch) => (
            <button
              key={ch.num.toString()}
              onClick={() => setSelectedChapter(ch.num as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border backdrop-blur-md ${
                selectedChapter === ch.num
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white border-indigo-400/50 shadow-lg shadow-indigo-500/20'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border-white/10'
              }`}
            >
              {ch.title.split(':')[0]}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو با کد فرم یا عنوان..."
            className="w-full pl-4 pr-10 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:bg-white/10 text-white placeholder:text-white/40 backdrop-blur-md transition-all"
          />
        </div>
      </div>

      {/* Main Grid: Form Catalog on Left, Interactive Form on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Catalog */}
        <div className="lg:col-span-4 space-y-2 max-h-[750px] overflow-y-auto pr-1">
          {filteredForms.map((form) => {
            const isSelected = activeFormCode === form.code;
            return (
              <button
                key={form.code}
                onClick={() => {
                  setActiveFormCode(form.code);
                  setFormData({});
                }}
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
                    {form.code}
                  </span>
                  <span className="text-[11px] text-white/40 font-semibold">{form.chapter.split(' ')[0]}</span>
                </div>
                <div className="text-xs font-bold text-white leading-snug">
                  {form.title}
                </div>
                <p className="text-[11px] text-white/50 line-clamp-1">
                  {form.goal}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Form Workspace */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
            
            {/* Form Title & Metadata Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono font-black text-xs">
                    {activeForm.code}
                  </span>
                  <span className="text-xs text-white/40 font-bold">{activeForm.chapter}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{activeForm.title}</h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFillSample}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors backdrop-blur-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  تکمیل خودکار نمونه
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl transition-colors no-print"
                  title="چاپ فرم خام"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Goal, Timing, and Responsible */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <span className="text-white/40 block mb-0.5 font-semibold">هدف فرم:</span>
                <p className="text-white/90 font-medium">{activeForm.goal}</p>
              </div>
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <span className="text-white/40 block mb-0.5 font-semibold">زمان استفاده:</span>
                <p className="text-white/90 font-medium">{activeForm.usageTiming}</p>
              </div>
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                <span className="text-white/40 block mb-0.5 font-semibold">مسئول تکمیل:</span>
                <p className="text-indigo-300 font-bold">{activeForm.responsible}</p>
              </div>
            </div>

            {/* Completion Instructions Alert */}
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs space-y-1.5 backdrop-blur-md">
              <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-indigo-400" />
                دستورالعمل تکمیل صحیح این فرم:
              </div>
              <ul className="list-disc list-inside space-y-1 text-white/80 pr-1">
                {activeForm.instructions.map((ins, i) => (
                  <li key={i}>{ins}</li>
                ))}
              </ul>
            </div>

            {/* Interactive Electronic Form Body */}
            <form onSubmit={handleSaveForm} className="space-y-4 pt-2">
              <div className="text-xs font-bold text-white flex items-center gap-2 pb-1 border-b border-white/10">
                <FileCheck className="w-4 h-4 text-indigo-400" />
                فیلدهای اطلاعاتی فرم الکترونیک:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeForm.fields.map((field) => (
                  <div key={field.id} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                    <label className="block text-xs font-bold text-white/80 mb-1">
                      {field.label} {field.required && <span className="text-rose-400">*</span>}
                    </label>

                    {field.type === 'text' || field.type === 'date' || field.type === 'number' ? (
                      <input
                        type={field.type}
                        value={formData[field.id] || ''}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="w-full px-3.5 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 text-white placeholder:text-white/30 backdrop-blur-md"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={formData[field.id] || ''}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        required={field.required}
                        className="w-full px-3.5 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 text-white backdrop-blur-md"
                      >
                        <option value="" className="bg-slate-900">-- انتخاب نمایید --</option>
                        {field.options?.map((opt, oIdx) => (
                          <option key={oIdx} value={opt} className="bg-slate-900">{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <textarea
                        rows={3}
                        value={formData[field.id] || ''}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        placeholder={field.placeholder || 'توضیحات و مستندات را وارد کنید...'}
                        required={field.required}
                        className="w-full px-3.5 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 text-white placeholder:text-white/30 backdrop-blur-md"
                      />
                    )}
                  </div>
                ))}
              </div>

              {submittedMessage && (
                <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs flex items-center gap-2 font-bold backdrop-blur-md">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  {submittedMessage}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-rose-500 hover:from-indigo-600 hover:to-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all active:scale-95 border border-white/20"
                >
                  <Send className="w-4 h-4" />
                  ثبت و اعتبارسنجی فرم
                </button>
              </div>
            </form>

            {/* Quality Checklist at bottom of Form */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-2 backdrop-blur-md">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                چک‌لیست کنترل کیفیت پیش از تأیید این فرم:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/70">
                {activeForm.qualityChecklist.map((chk, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{chk}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
