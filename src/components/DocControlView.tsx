import React, { useState } from 'react';
import { 
  Layers, 
  ShieldCheck, 
  Search, 
  Filter, 
  FileText, 
  Calendar, 
  UserCheck, 
  Lock, 
  CheckCircle2, 
  History, 
  Sparkles,
  Download,
  Eye,
  FileCheck
} from 'lucide-react';
import { MASTER_DOCUMENT_REGISTER } from '../data/documentControlData';
import { DocumentRecord } from '../types';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

export const DocControlView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedDoc, setSelectedDoc] = useState<DocumentRecord | null>(MASTER_DOCUMENT_REGISTER[0]);

  const filteredDocs = MASTER_DOCUMENT_REGISTER.filter((doc) => {
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    const matchesSearch = 
      doc.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.title.includes(searchQuery) ||
      doc.owner.includes(searchQuery) ||
      doc.responsibleUnit.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: DocumentRecord['status']) => {
    switch (status) {
      case 'approved':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">مصوب و معتبر</span>;
      case 'under_review':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">در دست بازنگری</span>;
      case 'draft':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">پیش‌نویس اولیه</span>;
      case 'obsolete':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">منسوخ‌شده</span>;
    }
  };

  const getConfidentialityBadge = (conf: DocumentRecord['confidentiality']) => {
    switch (conf) {
      case 'public':
        return <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/5 dark:bg-white/10 text-[#1a1a1a]/80 dark:text-white/80 border border-[rgba(26,26,26,0.1)] dark:border-white/10">عمومی</span>;
      case 'internal':
        return <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">داخلی</span>;
      case 'confidential':
        return <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">محرمانه</span>;
      case 'top_secret':
        return <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">به‌کلی سری</span>;
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.15)] dark:border-white/15 p-6 sm:p-8 shadow-xs">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="shrink-0">
              <DarAlEhsanLogo size="lg" showShadow={true} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#2563eb]/10 text-[#2563eb] uppercase tracking-widest font-mono">
                  بخش نهم — ISO 9001:2015 بند ۷.۵
                </span>
                <span className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
                  {DAR_AL_EHSAN_NAME_FA}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-[#1a1a1a] dark:text-white mt-1 tracking-tight">
                نظام کنترل و ردیابی اسناد (Master Document Register)
              </h1>
            </div>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.12)] dark:border-white/10 flex items-center gap-2 text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[#1a1a1a]/80 dark:text-white/80">ممیزی کیفیت: <strong className="text-emerald-600 dark:text-emerald-400">تایید شده</strong></span>
          </div>
        </div>

        <p className="text-xs text-[#1a1a1a]/70 dark:text-white/70 leading-relaxed mt-4 pt-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
          جدول جامع ماتریس کنترل اسناد، تعیین وضعیت اعتبار، شناسنامه کدگذاری، تاریخچه اصلاحات، سطح محرمانگی و واحدهای متولی تولید و نگهداری اسناد سیستم مدیریت مورد PCM.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'تمامی اسناد' },
            { id: 'approved', label: 'اسناد مصوب' },
            { id: 'under_review', label: 'در حال بازنگری' },
            { id: 'draft', label: 'پیش‌نویس‌ها' }
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setStatusFilter(st.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                statusFilter === st.id
                  ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-xs'
                  : 'bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5 border-[rgba(26,26,26,0.1)] dark:border-white/10'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در کد سند، عنوان یا واحد متولی..."
            className="w-full pl-4 pr-9 py-2 text-xs bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.15)] dark:border-white/15 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2563eb] text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/40 dark:placeholder:text-white/40 transition-all"
          />
        </div>
      </div>

      {/* Master Document Table */}
      <div className="rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a]/60 dark:text-white/60 text-xs font-bold">
                <th className="p-3.5">کد شناسایی سند</th>
                <th className="p-3.5">عنوان سند رسمی</th>
                <th className="p-3.5">نوع سند</th>
                <th className="p-3.5">نسخه</th>
                <th className="p-3.5">تاریخ تصویب</th>
                <th className="p-3.5">واحد مسئول</th>
                <th className="p-3.5">محرمانگی</th>
                <th className="p-3.5">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(26,26,26,0.08)] dark:divide-white/5 text-xs text-[#1a1a1a]/80 dark:text-white/80">
              {filteredDocs.map((doc) => {
                const isSelected = selectedDoc?.code === doc.code;
                return (
                  <tr
                    key={doc.code}
                    onClick={() => setSelectedDoc(doc)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#2563eb]/10 text-[#1a1a1a] dark:text-white font-medium' : 'hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <td className="p-3.5 font-mono text-[#2563eb] font-bold whitespace-nowrap">
                      {doc.code}
                    </td>
                    <td className="p-3.5 font-semibold text-[#1a1a1a] dark:text-white">
                      {doc.title}
                    </td>
                    <td className="p-3.5 text-[#1a1a1a]/60 dark:text-white/60">
                      {doc.type}
                    </td>
                    <td className="p-3.5 font-mono font-bold">
                      v{doc.version}
                    </td>
                    <td className="p-3.5 font-mono text-[#1a1a1a]/60 dark:text-white/60">
                      {doc.effectiveDate}
                    </td>
                    <td className="p-3.5 text-[#1a1a1a]/70 dark:text-white/70">
                      {doc.responsibleUnit}
                    </td>
                    <td className="p-3.5">
                      {getConfidentialityBadge(doc.confidentiality)}
                    </td>
                    <td className="p-3.5">
                      {getStatusBadge(doc.status)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Document Details Card */}
      {selectedDoc && (
        <div className="p-6 rounded-xl bg-white dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/12 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <div>
              <span className="text-xs font-mono text-[#2563eb] font-bold">{selectedDoc.code}</span>
              <h3 className="text-base sm:text-lg font-bold text-[#1a1a1a] dark:text-white mt-0.5">{selectedDoc.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              {getStatusBadge(selectedDoc.status)}
              {getConfidentialityBadge(selectedDoc.confidentiality)}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs">
            <div className="p-3 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
              <span className="text-[#1a1a1a]/50 dark:text-white/50 block mb-1">مالک فرآیند</span>
              <strong className="text-[#1a1a1a] dark:text-white">{selectedDoc.owner}</strong>
            </div>
            <div className="p-3 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
              <span className="text-[#1a1a1a]/50 dark:text-white/50 block mb-1">واحد مجری</span>
              <strong className="text-[#1a1a1a] dark:text-white">{selectedDoc.responsibleUnit}</strong>
            </div>
            <div className="p-3 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
              <span className="text-[#1a1a1a]/50 dark:text-white/50 block mb-1">تاریخ ابلاغ</span>
              <strong className="text-[#1a1a1a] dark:text-white font-mono">{selectedDoc.effectiveDate}</strong>
            </div>
            <div className="p-3 rounded-lg bg-[#fafafa] dark:bg-[#0e1526] border border-[rgba(26,26,26,0.1)] dark:border-white/10">
              <span className="text-[#1a1a1a]/50 dark:text-white/50 block mb-1">موعد بازنگری بعدی</span>
              <strong className="text-[#1a1a1a] dark:text-white font-mono">{selectedDoc.reviewDate}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
