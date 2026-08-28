import React, { useState } from 'react';
import { 
  SpellCheck, 
  Search, 
  BookOpen, 
  Layers, 
  Sparkles, 
  Tag, 
  Copy, 
  Check, 
  ExternalLink 
} from 'lucide-react';
import { GLOSSARY_DATA } from '../data/glossaryData';
import { GlossaryTerm } from '../types';

export const GlossaryView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedTerm, setCopiedTerm] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'تمامی واژگان' },
    { id: 'core', label: 'مفاهیم پایه مدیریت مورد' },
    { id: 'assessment', label: 'ارزیابی و سنجش نیاز' },
    { id: 'planning', label: 'طرح مراقبت و اهداف' },
    { id: 'service', label: 'خدمات و توانمندسازی' },
    { id: 'quality', label: 'کیفیت و استانداردهای ISO' },
    { id: 'social_work', label: 'اصول مددکاری اجتماعی' },
    { id: 'target_group', label: 'گروه‌های هدف و آسیب‌دیده' },
    { id: 'abbreviation', label: 'اختصارات تخصصی' },
    { id: 'legal_ethics', label: 'حقوقی و اخلاق حرفه‌ای' },
    { id: 'risk', label: 'مدیریت خطر و بحران' }
  ];

  const filteredTerms = GLOSSARY_DATA.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = 
      item.termFa.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.termEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTerm(id);
    setTimeout(() => setCopiedTerm(null), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-purple-950/80 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[2px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white">
                <SpellCheck className="w-6 h-6 text-indigo-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
                  بخش هشتم
                </span>
                <span className="text-xs text-white/50">استاندارد CMSA & ISO 9001</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
                واژه‌نامه تخصصی و اصطلاحات کلیدی مدیریت مورد
              </h1>
            </div>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2 text-white/80 text-xs">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>مجموع اصطلاحات: <strong className="text-white font-mono">{GLOSSARY_DATA.length}</strong> واژه</span>
          </div>
        </div>

        <p className="text-sm text-white/70 leading-relaxed mt-4 pt-4 border-t border-white/10">
          مرجع اصطلاحات تخصصی، تعاریف رسمی بین‌المللی و واژگان مصوب فرآیند مدیریت مورد به زبان‌های فارسی و انگلیسی با ارجاع به استانداردهای CMSA، NASW و ممیزی‌های کیفیت.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border backdrop-blur-md ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white border-indigo-400/50 shadow-lg shadow-indigo-500/20'
                    : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border-white/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در نام فارسی، انگلیسی یا تعریف..."
            className="w-full pl-4 pr-10 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:bg-white/10 text-white placeholder:text-white/40 backdrop-blur-md transition-all"
          />
        </div>
      </div>

      {/* Glossary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTerms.map((term, index) => {
          const isCopied = copiedTerm === `${term.termFa}-${index}`;
          return (
            <div
              key={index}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-xl shadow-lg transition-all flex flex-col justify-between group hover:bg-white/8"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-white/60">
                    {categories.find(c => c.id === term.category)?.label || term.category}
                  </span>
                  <button
                    onClick={() => handleCopy(`${term.termFa} (${term.termEn}): ${term.definition}`, `${term.termFa}-${index}`)}
                    className="p-1 text-white/40 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                    title="کپی تعریف"
                  >
                    {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {term.termFa}
                </h3>
                <div className="text-xs font-mono text-indigo-400/90 tracking-wide mb-3">
                  {term.termEn}
                </div>

                <p className="text-xs text-white/70 leading-relaxed text-justify">
                  {term.definition}
                </p>
              </div>

              {term.crossReference && (
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-white/50">
                  <Tag className="w-3 h-3 text-rose-400" />
                  <span>ارجاع متقابل: <span className="text-rose-300 font-medium">{term.crossReference}</span></span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredTerms.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
          <SpellCheck className="w-12 h-12 mx-auto text-white/30 mb-3" />
          <h3 className="text-base font-bold text-white mb-1">واژه‌ای یافت نشد</h3>
          <p className="text-xs text-white/50">عبارت دیگری را جستجو کنید یا فیلتر دسته‌بندی را تغییر دهید.</p>
        </div>
      )}
    </div>
  );
};
