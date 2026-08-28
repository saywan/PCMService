import React, { useState } from 'react';
import { 
  GitFork, 
  ArrowDown, 
  CheckCircle, 
  FileSpreadsheet, 
  ShieldAlert, 
  Sparkles, 
  UserCheck, 
  FileText,
  Search,
  TableProperties
} from 'lucide-react';
import { SOPS_DATA, RACI_MATRIX_DATA } from '../data/sopsData';
import { SopItem } from '../types';

export const SopsView: React.FC = () => {
  const [selectedSopCode, setSelectedSopCode] = useState<string>('SOP-01');
  const [searchQuery, setSearchQuery] = useState('');
  const [showRaciTab, setShowRaciTab] = useState(false);

  const selectedSop = SOPS_DATA.find(s => s.code === selectedSopCode) || SOPS_DATA[0];

  const filteredSops = SOPS_DATA.filter(s => 
    s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.title.includes(searchQuery) ||
    s.goal.includes(searchQuery)
  );

  return (
    <div className="space-y-8 pb-16">
      
      {/* Section Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-indigo-950/80 to-slate-950/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[2px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white">
                <GitFork className="w-6 h-6 text-indigo-300" />
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
                بخش سوم
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
                فرآیندهای اجرایی استاندارد (SOPs)
              </h1>
              <p className="text-xs sm:text-sm text-white/50">
                دستورالعمل‌های گام‌به‌گام اجرایی از پذیرش تا اختتام و مدیریت بحران
              </p>
            </div>
          </div>

          {/* Toggle between SOP flowcharts & RACI matrix */}
          <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
            <button
              onClick={() => setShowRaciTab(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                !showRaciTab 
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20 border border-indigo-400/30' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              فرآیندهای ۱۵ گانه
            </button>
            <button
              onClick={() => setShowRaciTab(true)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                showRaciTab 
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20 border border-indigo-400/30' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <TableProperties className="w-3.5 h-3.5" />
              ماتریس مسئولیت (RACI)
            </button>
          </div>
        </div>
      </div>

      {!showRaciTab ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* SOP Selector List */}
          <div className="lg:col-span-4 space-y-3">
            <div className="relative">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در SOPها..."
                className="w-full pl-4 pr-10 py-2.5 text-xs bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:bg-white/10 text-white placeholder:text-white/40 backdrop-blur-md transition-all"
              />
            </div>

            <div className="rounded-3xl p-3 bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl space-y-1 max-h-[620px] overflow-y-auto">
              {filteredSops.map((sop) => {
                const isSelected = selectedSopCode === sop.code;
                return (
                  <button
                    key={sop.code}
                    onClick={() => setSelectedSopCode(sop.code)}
                    className={`w-full text-right p-3 rounded-2xl transition-all flex items-center justify-between gap-2 border ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white font-bold border-indigo-400/50 shadow-lg shadow-indigo-500/20'
                        : 'border-transparent text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded-lg font-extrabold ${
                          isSelected ? 'bg-slate-950/80 text-indigo-300' : 'bg-white/10 text-white/80'
                        }`}>
                          {sop.code}
                        </span>
                        <span className="text-xs font-bold truncate max-w-[170px]">{sop.title}</span>
                      </div>
                    </div>
                    <span className="text-[10px] opacity-60 font-mono">{sop.steps.length} گام</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected SOP Detail Card & Step-by-Step Flowchart */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Header info */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-black bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-1 font-mono">
                    {selectedSop.code}
                  </div>
                  <h2 className="text-xl font-black text-white">{selectedSop.title}</h2>
                  <span className="text-xs text-white/40 font-mono">{selectedSop.titleEn}</span>
                </div>

                <div className="text-xs text-white/60 space-y-0.5 text-right">
                  <div>مسئول اجرا: <strong className="text-white">{selectedSop.responsible}</strong></div>
                  <div>مسئول تأیید: <strong className="text-white">{selectedSop.approver}</strong></div>
                </div>
              </div>

              {/* Goal & Scope */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                  <span className="text-white/40 block mb-1 font-semibold">هدف فرآیند:</span>
                  <p className="text-white/90 font-medium">{selectedSop.goal}</p>
                </div>
                <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                  <span className="text-white/40 block mb-1 font-semibold">دامنه شمول:</span>
                  <p className="text-white/90 font-medium">{selectedSop.scope}</p>
                </div>
              </div>

              {/* Step Flowchart */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  مراحل اجرای فرآیند (گام‌به‌گام):
                </div>

                <div className="relative pl-2 pr-2 py-2 space-y-3">
                  {selectedSop.steps.map((st, idx) => (
                    <React.Fragment key={st.stepNumber}>
                      <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all">
                        <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-rose-500 text-white font-black flex items-center justify-center text-sm shrink-0 shadow-md">
                          {st.stepNumber}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-white mb-0.5">
                            {st.title}
                          </div>
                          <p className="text-xs text-white/70 leading-relaxed">
                            {st.description}
                          </p>
                        </div>
                      </div>
                      {idx < selectedSop.steps.length - 1 && (
                        <div className="flex justify-center py-0.5 text-indigo-400/80">
                          <ArrowDown className="w-4 h-4 animate-bounce" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Forms & Quality Indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
                    فرم‌های مرتبط این فرآیند:
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedSop.relatedForms.map((f, i) => (
                      <span key={i} className="px-2.5 py-1 bg-white/10 rounded-lg text-indigo-200 font-semibold border border-white/10 text-[11px]">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md">
                  <div className="font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-indigo-400" />
                    شاخص کنترل کیفیت فرآیند:
                  </div>
                  <p className="text-indigo-200 font-semibold leading-relaxed mt-2">
                    {selectedSop.qualityIndicator}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      ) : (
        /* RACI Responsibility Matrix View */
        <div className="rounded-3xl p-6 sm:p-8 bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">ماتریس مسئولیت‌های فرآیندی (RACI Matrix)</h2>
              <p className="text-xs text-white/50">تفکیک شفاف وظایف مددکار، سرپرست، مدیر مرکز، واحد مالی و روان‌شناس</p>
            </div>
            <div className="text-xs text-white/70 bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl font-medium hidden sm:block backdrop-blur-md">
              مطابق با استاندارد ISO 30401
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs border border-white/10 rounded-2xl overflow-hidden">
              <thead className="bg-white/5 text-white/80 font-bold border-b border-white/10">
                <tr>
                  <th className="p-3">فرآیند و فعالیت</th>
                  <th className="p-3">مددکار اجتماعی</th>
                  <th className="p-3">سرپرست واحد</th>
                  <th className="p-3">مدیر مرکز</th>
                  <th className="p-3">واحد مالی</th>
                  <th className="p-3">روان‌شناس</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {RACI_MATRIX_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5">
                    <td className="p-3 font-bold text-white">{row.activity}</td>
                    <td className="p-3 text-emerald-300 font-bold font-mono">{row.socialWorker}</td>
                    <td className="p-3 text-blue-300 font-bold font-mono">{row.supervisor}</td>
                    <td className="p-3 text-indigo-300 font-semibold font-mono">{row.manager}</td>
                    <td className="p-3 text-white/70 font-mono">{row.finance}</td>
                    <td className="p-3 text-rose-300 font-mono">{row.psychologist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* RACI Legend Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 text-xs backdrop-blur-md">
            <div>
              <strong className="text-emerald-400 font-mono font-black">R (Responsible):</strong>
              <p className="text-white/60 text-[11px] mt-0.5">مسئول مستقیم اجرای عملیات</p>
            </div>
            <div>
              <strong className="text-blue-400 font-mono font-black">A (Accountable):</strong>
              <p className="text-white/60 text-[11px] mt-0.5">مسئول نهایی پاسخگو و تأییدکننده</p>
            </div>
            <div>
              <strong className="text-rose-400 font-mono font-black">C (Consulted):</strong>
              <p className="text-white/60 text-[11px] mt-0.5">فرد یا واحد مشورتی تخصصی</p>
            </div>
            <div>
              <strong className="text-white/70 font-mono font-black">I (Informed):</strong>
              <p className="text-white/60 text-[11px] mt-0.5">فرد یا واحد مطلع از نتایج</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
