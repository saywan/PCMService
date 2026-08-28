import React, { useState } from 'react';
import { 
  X, 
  FileText, 
  Printer, 
  CheckCircle2, 
  ShieldCheck, 
  Save, 
  AlertCircle 
} from 'lucide-react';
import { CaseFile, CaseCompletedForm } from '../types';
import { FORMS_DATA } from '../data/formsData';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface StandardFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseItem: CaseFile;
  completedForm?: CaseCompletedForm | null;
  onSaveForm: (caseId: string, form: CaseCompletedForm) => void;
}

export const StandardFormModal: React.FC<StandardFormModalProps> = ({
  isOpen,
  onClose,
  caseItem,
  completedForm,
  onSaveForm
}) => {
  const [selectedFormCode, setSelectedFormCode] = useState<string>(
    completedForm?.formCode || 'CM-01'
  );
  
  const formDefinition = FORMS_DATA.find(f => f.code === selectedFormCode) || FORMS_DATA[0];

  const [formValues, setFormValues] = useState<Record<string, string | number | boolean>>(() => {
    if (completedForm?.values) {
      return completedForm.values;
    }
    const initial: Record<string, string | number | boolean> = {
      caseId: caseItem.caseNumber,
      clientName: caseItem.fullName,
      fullName: caseItem.fullName,
      nationalId: caseItem.nationalId,
      socialWorker: caseItem.assignedSocialWorker,
      notes: ''
    };
    return initial;
  });

  const [status, setStatus] = useState<'draft' | 'approved' | 'in_review'>(
    completedForm?.status || 'approved'
  );

  const [notes, setNotes] = useState<string>(completedForm?.notes || '');

  if (!isOpen) return null;

  const handleSave = () => {
    const newCompletedForm: CaseCompletedForm = {
      id: completedForm?.id || `cf-${Date.now()}`,
      formCode: formDefinition.code,
      formTitle: formDefinition.title,
      chapter: formDefinition.chapter,
      completedDate: completedForm?.completedDate || '۱۴۰۵/۰۲/۲۲',
      filledBy: caseItem.assignedSocialWorker,
      verifiedBy: caseItem.supervisor,
      status: status,
      values: formValues,
      notes: notes
    };

    onSaveForm(caseItem.id, newCompletedForm);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#131b2e] rounded-2xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] no-print">
          <div className="flex items-center gap-3">
            <DarAlEhsanLogo size="sm" showShadow={false} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#2563eb]/10 text-[#2563eb]">
                  {formDefinition.code}
                </span>
                <span className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
                  {DAR_AL_EHSAN_NAME_FA} — پرونده: <strong className="text-[#1a1a1a] dark:text-white">{caseItem.fullName}</strong> ({caseItem.caseNumber})
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white mt-0.5">
                {formDefinition.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white transition-colors"
              title="چاپ فرم رسمی"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white transition-colors"
              title="بستن"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Form Selector (If creating new form) */}
          {!completedForm && (
            <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] space-y-2 no-print">
              <label className="text-xs font-bold text-[#1a1a1a] dark:text-white block">
                انتخاب فرم استاندارد از بانک فرم‌های ۲۹ گانه PCM:
              </label>
              <select
                value={selectedFormCode}
                onChange={(e) => setSelectedFormCode(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-white dark:bg-[#131b2e] text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
              >
                {FORMS_DATA.map((f) => (
                  <option key={f.code} value={f.code}>
                    {f.code} — {f.title} ({f.chapter})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Form Purpose & Scope */}
          <div className="p-3.5 rounded-lg bg-[#2563eb]/5 dark:bg-[#2563eb]/10 border border-[#2563eb]/20 flex items-start gap-2.5 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#2563eb] font-bold">شرح و هدف فرم: </strong>
              <span className="text-[#1a1a1a]/80 dark:text-white/80 leading-relaxed">
                {formDefinition.goal} (زمان مصرف: {formDefinition.usageTiming})
              </span>
            </div>
          </div>

          {/* Beneficiary Header Quick Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] text-xs">
            <div>
              <span className="text-[#1a1a1a]/60 dark:text-white/60 block mb-0.5">نام و نام خانوادگی مددجو:</span>
              <strong className="text-sm font-black">{caseItem.fullName}</strong>
            </div>
            <div>
              <span className="text-[#1a1a1a]/60 dark:text-white/60 block mb-0.5">کد ملی:</span>
              <span className="font-mono font-bold">{caseItem.nationalId}</span>
            </div>
            <div>
              <span className="text-[#1a1a1a]/60 dark:text-white/60 block mb-0.5">مددکار مسئول:</span>
              <span>{caseItem.assignedSocialWorker}</span>
            </div>
            <div>
              <span className="text-[#1a1a1a]/60 dark:text-white/60 block mb-0.5">وضعیت ریسک و جلد:</span>
              <span className="font-bold text-[#2563eb]">{caseItem.caseType}</span>
            </div>
          </div>

          {/* Form Dynamic Fields */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 pb-2">
              بخش‌های اصلی و فیلدهای ثبت اطلاعات فرم استاندارد ({formDefinition.code})
            </h4>

            <div className="space-y-3">
              {formDefinition.fields.map((field, idx) => {
                const currentVal = formValues[field.id] !== undefined ? String(formValues[field.id]) : '';
                return (
                  <div key={field.id} className="p-3.5 rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-white dark:bg-[#131b2e] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#1a1a1a] dark:text-white flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-[#2563eb]/10 text-[#2563eb] text-[10px] flex items-center justify-center font-mono font-bold">
                          {idx + 1}
                        </span>
                        {field.label}
                      </label>
                      {field.required && (
                        <span className="text-[10px] text-rose-500 font-mono">الزامی</span>
                      )}
                    </div>

                    {field.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        value={currentVal || (field.id === 'mainReason' ? caseItem.needsSummary : '')}
                        onChange={(e) => {
                          setFormValues(prev => ({ ...prev, [field.id]: e.target.value }));
                        }}
                        placeholder={field.placeholder || `شرح ${field.label}...`}
                        className="w-full p-2.5 text-xs rounded-md border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
                      />
                    ) : field.type === 'select' && field.options ? (
                      <select
                        value={currentVal || field.options[0]}
                        onChange={(e) => {
                          setFormValues(prev => ({ ...prev, [field.id]: e.target.value }));
                        }}
                        className="w-full px-3 py-2 text-xs rounded-md border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
                      >
                        {field.options.map((opt, i) => (
                          <option key={i} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type === 'number' ? 'number' : 'text'}
                        value={currentVal || (field.id === 'fullName' ? caseItem.fullName : field.id === 'nationalId' ? caseItem.nationalId : field.id === 'caseId' ? caseItem.caseNumber : '')}
                        onChange={(e) => {
                          setFormValues(prev => ({ ...prev, [field.id]: e.target.value }));
                        }}
                        placeholder={field.placeholder || `ورود ${field.label}...`}
                        className="w-full px-3 py-2 text-xs rounded-md border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Social Worker Assessment Notes */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1a1a1a]/80 dark:text-white/80">
              ملاحظات تخصصی مددکار و توصیه‌های نظارتی ناظر پرونده:
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="نکات تکمیلی مددکار، نتایج مصاحبه حضوری، توافقات توانمندسازی یا ارجاعات تخصصی..."
              className="w-full p-3 text-xs rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
            />
          </div>

          {/* Approval & Signature Block */}
          <div className="p-4 rounded-xl border border-[rgba(26,26,26,0.12)] dark:border-white/12 bg-[#fafafa] dark:bg-[#0e1526] space-y-3">
            <h5 className="text-xs font-bold text-[#1a1a1a] dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              تأییدیه، امضا و مسئولیت اجرایی فرم
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white dark:bg-[#131b2e] rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10">
                <span className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 block">تنظیم‌کننده (مددکار):</span>
                <strong className="block mt-1">{caseItem.assignedSocialWorker}</strong>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-2 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> امضای الکترونیک ثبت شد
                </div>
              </div>

              <div className="p-3 bg-white dark:bg-[#131b2e] rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10">
                <span className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 block">ناظر علمی و ارزیاب کیفیت:</span>
                <strong className="block mt-1">{caseItem.supervisor}</strong>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-2 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> تایید با مهر نظارتی
                </div>
              </div>

              <div className="p-3 bg-white dark:bg-[#131b2e] rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10">
                <span className="text-[11px] text-[#1a1a1a]/50 dark:text-white/50 block">وضعیت اعتبار فرم:</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="mt-1 w-full p-1.5 text-xs rounded border border-[rgba(26,26,26,0.15)] dark:border-white/15 bg-[#fafafa] dark:bg-[#0e1526] text-[#1a1a1a] dark:text-white font-bold"
                >
                  <option value="approved">تأیید شده نهایی</option>
                  <option value="in_review">در حال بررسی ناظر</option>
                  <option value="draft">پیش‌نویس اولیه</option>
                </select>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526] no-print">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold rounded-lg border border-[rgba(26,26,26,0.15)] dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a] dark:text-white transition-colors"
          >
            انصراف
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-xs transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>ذخیره و ثبت در پرونده الکترونیک</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
