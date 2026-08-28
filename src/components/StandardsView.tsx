import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Search, 
  Filter, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Award, 
  BookCheck, 
  FileText, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { STANDARDS_DATA } from '../data/standardsData';
import { StandardItem } from '../types';

export const StandardsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedStandard, setExpandedStandard] = useState<number | null>(1);

  const categories = [
    { id: 'all', label: 'تمامی استانداردها (۱۸ مورد)' },
    { id: 'fundamental', label: 'اصول بنیادین و اخلاقی' },
    { id: 'process', label: 'استانداردهای فرآیندی و اجرایی' },
    { id: 'quality', label: 'کنترل کیفیت و شاخص‌ها' },
    { id: 'governance', label: 'حاکمیت و شایستگی سازمانی' }
  ];

  const filteredStandards = STANDARDS_DATA.filter((std) => {
    const matchesCat = selectedCategory === 'all' || std.category === selectedCategory;
    const matchesSearch = 
      std.title.includes(searchQuery) ||
      (std.titleEn && std.titleEn.toLowerCase().includes(searchQuery.toLowerCase())) ||
      std.principle.includes(searchQuery) ||
      std.requirements.some(r => r.includes(searchQuery));
    return matchesCat && matchesSearch;
  });

  const toggleExpand = (num: number) => {
    setExpandedStandard(expandedStandard === num ? null : num);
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
              <CheckCircle2 className="w-6 h-6 text-indigo-300" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
              بخش دوم
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
              استانداردهای ۱۸گانه مدیریت مورد
            </h1>
            <p className="text-xs sm:text-sm text-white/50">
              چارچوب الزامات حرفه‌ای منطبق با استانداردهای بین‌المللی CMSA و ممیزی ISO 9001:2015
            </p>
          </div>
        </div>
        <p className="text-sm text-white/70 leading-relaxed pt-4 border-t border-white/10">
          این بخش مبنای عملکرد تمامی کارکنان، مدیران مورد و ناظران مؤسسه خیریه دارالاحسان است. هر استاندارد شامل اصل موضوعه، هدف، الزامات اجرایی بدون چشم‌پوشی، شاخص‌های ارزیابی کیفی و خروجی مورد انتظار می‌باشد.
        </p>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Category Pills */}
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

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در متن استانداردها..."
            className="w-full pl-4 pr-10 py-2 text-xs bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:bg-white/10 text-white placeholder:text-white/40 backdrop-blur-md transition-all"
          />
        </div>

      </div>

      {/* Standards List */}
      <div className="space-y-4">
        {filteredStandards.map((std) => {
          const isExpanded = expandedStandard === std.number;
          return (
            <div
              key={std.number}
              className={`rounded-3xl border transition-all overflow-hidden backdrop-blur-2xl ${
                isExpanded 
                  ? 'bg-gradient-to-br from-white/10 to-white/5 border-indigo-500/50 shadow-2xl shadow-indigo-500/10' 
                  : 'bg-white/5 border-white/10 shadow-lg hover:bg-white/10'
              }`}
            >
              {/* Header / Click to Expand */}
              <div
                onClick={() => toggleExpand(std.number)}
                className="p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 text-white font-black flex items-center justify-center text-base shrink-0 shadow-md">
                    {std.number}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base sm:text-lg font-bold text-white">
                        {std.title}
                      </h2>
                      {std.titleEn && (
                        <span className="text-xs text-indigo-300 font-mono hidden sm:inline">
                          ({std.titleEn})
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-white/60 mt-1 line-clamp-1">
                      <strong className="text-indigo-300">اصل:</strong> {std.principle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-indigo-300 font-semibold hidden sm:inline">
                    {isExpanded ? 'بستن جزئیات' : 'مشاهده الزامات'}
                  </span>
                  <div className={`p-1.5 rounded-xl text-white/60 bg-white/10 transition-transform ${isExpanded ? 'rotate-180 text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-5 sm:px-8 pb-6 pt-2 border-t border-white/10 space-y-6 text-xs sm:text-sm">
                  
                  {/* Goal Box */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <div className="font-bold text-white text-xs mb-1 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-400" />
                      هدف استاندارد:
                    </div>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
                      {std.goal}
                    </p>
                  </div>

                  {/* Requirements List */}
                  <div className="space-y-2">
                    <div className="font-bold text-white text-xs flex items-center gap-1.5">
                      <BookCheck className="w-4 h-4 text-emerald-400" />
                      الزامات اجرایی استاندارد (Mandatory Requirements):
                    </div>
                    <ul className="space-y-2">
                      {std.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10 text-white/80 text-xs backdrop-blur-md">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Evaluation Indicators & Outputs Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-md">
                      <div className="font-bold text-white text-xs flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        شاخص‌های ممیزی و ارزیابی کیفیت:
                      </div>
                      <ul className="space-y-1.5 text-xs text-white/70">
                        {std.evaluationIndicators.map((ind, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                            <span>{ind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2 backdrop-blur-md">
                      <div className="font-bold text-indigo-300 text-xs flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-indigo-400" />
                        خروجی و فرم‌های مرتبط سازمانی:
                      </div>
                      <p className="text-xs text-indigo-200 leading-relaxed font-semibold">
                        {std.output}
                      </p>
                    </div>

                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
