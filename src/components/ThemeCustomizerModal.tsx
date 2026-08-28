import React from 'react';
import { 
  X, 
  Sun, 
  Moon, 
  BookOpen, 
  Sparkles, 
  Palette, 
  Type, 
  RotateCcw, 
  Check, 
  Sliders, 
  Eye
} from 'lucide-react';
import { ThemeSettings } from '../types';

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ThemeSettings;
  onUpdateSettings: (newSettings: Partial<ThemeSettings>) => void;
  onResetToDefault: () => void;
}

export const ThemeCustomizerModal: React.FC<ThemeCustomizerModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetToDefault
}) => {
  if (!isOpen) return null;

  const THEME_MODES: Array<{ id: ThemeSettings['mode']; nameFa: string; nameEn: string; icon: React.ReactNode; desc: string }> = [
    {
      id: 'day',
      nameFa: 'حالت روز (تحریریه‌ای)',
      nameEn: 'Editorial Daylight',
      icon: <Sun className="w-5 h-5 text-amber-500" />,
      desc: 'پس‌زمینه عاجی/سفید تمیز با کنتراست بالای اداری'
    },
    {
      id: 'night',
      nameFa: 'حالت شب (ذغالی عمیق)',
      nameEn: 'Obsidian Night',
      icon: <Moon className="w-5 h-5 text-indigo-400" />,
      desc: 'کاهش حداکثری خستگی چشم در محیط‌های تاریک'
    },
    {
      id: 'sepia',
      nameFa: 'حالت کتابخوان (سپیا)',
      nameEn: 'Warm Sepia / Eye Care',
      icon: <BookOpen className="w-5 h-5 text-amber-700" />,
      desc: 'کاغذی و گرم جهت مطالعه طولانی پرونده‌ها و متون'
    },
    {
      id: 'frosted-night',
      nameFa: 'شب شیشه‌ای (بلورین)',
      nameEn: 'Frosted Midnight',
      icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
      desc: 'محیط تاریک با مرزهای بلورین مدرن'
    }
  ];

  const FONT_COLOR_PRESETS_DAY = [
    { label: 'مشکی کلاسیک', value: '#1a1a1a' },
    { label: 'سرمه‌ای عمیق', value: '#0f172a' },
    { label: 'گرافیتی تیره', value: '#334155' },
    { label: 'بادمجانی نفیس', value: '#2e1065' },
    { label: 'قهوه‌ای چرمی', value: '#3b2512' },
    { label: 'یشمی تیره', value: '#064e3b' }
  ];

  const FONT_COLOR_PRESETS_NIGHT = [
    { label: 'سفید یخی', value: '#f8fafc' },
    { label: 'کرم ابریشمی', value: '#fef08a' },
    { label: 'آبی فیروزه‌ای روشن', value: '#e0e7ff' },
    { label: 'سبز روشن پسته‌ای', value: '#dcfce7' },
    { label: 'نقره‌ای ملایم', value: '#cbd5e1' }
  ];

  const ACCENT_COLOR_PRESETS = [
    { label: 'آبی سلطنتی سازمانی', value: '#2563eb' },
    { label: 'سبز زمردی توانمندسازی', value: '#059669' },
    { label: 'بنفش رویال مدیریتی', value: '#7c3aed' },
    { label: 'زرشکی یاقوتی', value: '#e11d48' },
    { label: 'کهربایی / نارنجی گرم', value: '#d97706' },
    { label: 'فیروزه‌ای سنتی', value: '#0891b2' }
  ];

  const isNightLike = settings.mode === 'night' || settings.mode === 'frosted-night';
  const currentFontPresets = isNightLike ? FONT_COLOR_PRESETS_NIGHT : FONT_COLOR_PRESETS_DAY;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#131b2e] rounded-xl border border-[rgba(26,26,26,0.15)] dark:border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#2563eb]/10 text-[#2563eb]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#1a1a1a] dark:text-white">
                شخصی‌سازی هوشمند پوسته، تم و رنگ فونت‌ها
              </h2>
              <p className="text-xs text-[#1a1a1a]/60 dark:text-white/60">
                پیکربندی حالت روز/شب، اندازه قلم و پالت رنگی متن و نشان‌ها
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a]/60 dark:text-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Theme Mode Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-[#2563eb]" />
              انتخاب حالت تم کلی (Theme Mode)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {THEME_MODES.map((t) => {
                const isSelected = settings.mode === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      // Adjust default font color when switching between day and night if currently using default
                      let newFontColor = settings.fontColor;
                      if ((t.id === 'night' || t.id === 'frosted-night') && (!settings.fontColor || settings.fontColor === '#1a1a1a')) {
                        newFontColor = '#f1f5f9';
                      } else if ((t.id === 'day' || t.id === 'sepia') && (settings.fontColor === '#f1f5f9' || settings.fontColor === '#f8fafc')) {
                        newFontColor = t.id === 'sepia' ? '#2c2518' : '#1a1a1a';
                      }
                      onUpdateSettings({ mode: t.id, fontColor: newFontColor });
                    }}
                    className={`p-3.5 rounded-lg border text-right transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'border-[#2563eb] bg-[#2563eb]/5 dark:bg-[#2563eb]/20 shadow-xs'
                        : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="p-2 rounded-md bg-white dark:bg-black/20 shadow-xs shrink-0">
                      {t.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#1a1a1a] dark:text-white">{t.nameFa}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#2563eb]" />}
                      </div>
                      <p className="text-[11px] text-[#1a1a1a]/60 dark:text-white/60 mt-0.5 leading-relaxed">
                        {t.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smart Font Color Section */}
          <div className="space-y-3 pt-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
                <Type className="w-4 h-4 text-[#2563eb]" />
                رنگ اصلی فونت‌ها و متون (Typography Ink)
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#1a1a1a]/60 dark:text-white/60">{settings.fontColor}</span>
                <input
                  type="color"
                  value={settings.fontColor}
                  onChange={(e) => onUpdateSettings({ fontColor: e.target.value })}
                  className="w-6 h-6 rounded cursor-pointer border-0 p-0"
                  title="انتخاب رنگ دلخواه متن"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentFontPresets.map((preset) => {
                const isSelected = settings.fontColor.toLowerCase() === preset.value.toLowerCase();
                return (
                  <button
                    key={preset.value}
                    onClick={() => onUpdateSettings({ fontColor: preset.value })}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-2 border transition-all ${
                      isSelected
                        ? 'border-[#2563eb] bg-[#2563eb]/10 font-black'
                        : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-black/20 shadow-xs shrink-0" 
                      style={{ backgroundColor: preset.value }}
                    />
                    <span className="text-[#1a1a1a] dark:text-white">{preset.label}</span>
                    {isSelected && <Check className="w-3 h-3 text-[#2563eb]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accent Brand Color */}
          <div className="space-y-3 pt-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-[#2563eb]" />
                رنگ شاخص دکمه‌ها و نشان‌ها (Accent Color)
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#1a1a1a]/60 dark:text-white/60">{settings.accentColor}</span>
                <input
                  type="color"
                  value={settings.accentColor}
                  onChange={(e) => onUpdateSettings({ accentColor: e.target.value })}
                  className="w-6 h-6 rounded cursor-pointer border-0 p-0"
                  title="انتخاب رنگ دلخواه شاخص"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ACCENT_COLOR_PRESETS.map((accent) => {
                const isSelected = settings.accentColor.toLowerCase() === accent.value.toLowerCase();
                return (
                  <button
                    key={accent.value}
                    onClick={() => onUpdateSettings({ accentColor: accent.value })}
                    className={`p-2 rounded-md text-xs font-semibold flex items-center gap-2 border transition-all ${
                      isSelected
                        ? 'border-[#2563eb] bg-[#2563eb]/10 font-bold shadow-xs'
                        : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span 
                      className="w-4 h-4 rounded-full shadow-xs shrink-0" 
                      style={{ backgroundColor: accent.value }}
                    />
                    <span className="truncate text-[#1a1a1a] dark:text-white">{accent.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Size Scaling */}
          <div className="space-y-3 pt-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]/70 dark:text-white/70 flex items-center gap-1.5">
                <Type className="w-4 h-4 text-[#2563eb]" />
                مقیاس اندازه قلم (Font Size Scale)
              </label>
              <span className="text-xs font-mono font-bold text-[#2563eb]">
                {Math.round(settings.fontSizeScale * 100)}٪
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                { scale: 0.85, label: 'فشرده (85%)' },
                { scale: 1.0, label: 'استاندارد (100%)' },
                { scale: 1.15, label: 'درشت (115%)' },
                { scale: 1.3, label: 'خوانایی بالا (130%)' }
              ].map((item) => (
                <button
                  key={item.scale}
                  onClick={() => onUpdateSettings({ fontSizeScale: item.scale })}
                  className={`py-2 px-1 rounded-md text-xs font-semibold border transition-all text-center ${
                    settings.fontSizeScale === item.scale
                      ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-xs'
                      : 'border-[rgba(26,26,26,0.1)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a] dark:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="pt-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <div className="text-xs font-bold text-[#1a1a1a]/60 dark:text-white/60 mb-2 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              پیش‌نمایش زنده و خوانایی متن:
            </div>
            <div 
              className="p-4 rounded-lg border shadow-xs transition-colors"
              style={{
                backgroundColor: settings.mode === 'night' ? '#131b2e' : settings.mode === 'sepia' ? '#fdfbf7' : settings.mode === 'frosted-night' ? '#0c142b' : '#ffffff',
                borderColor: settings.accentColor,
                color: settings.fontColor
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span 
                  className="px-2 py-0.5 text-[11px] font-bold rounded"
                  style={{ backgroundColor: `${settings.accentColor}25`, color: settings.accentColor }}
                >
                  پرونده استاندارد PCM-1405-000125
                </span>
                <span className="text-xs opacity-70">۱۴۰۵/۰۲/۲۰</span>
              </div>
              <h4 className="text-sm font-black mb-1">
                راهنمای عملیاتی و پرونده مدیریت مورد مؤسسه دارالاحسان
              </h4>
              <p className="text-xs opacity-80 leading-relaxed">
                این متن نمونه نشان‌دهنده میزان کنتراست، وضوح قلم و هماهنگی رنگ پس‌زمینه با رنگ انتخاب‌شده قلم می‌باشد.
              </p>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 bg-[#fafafa] dark:bg-[#0e1526]">
          <button
            onClick={onResetToDefault}
            className="flex items-center gap-1.5 text-xs text-[#1a1a1a]/60 dark:text-white/60 hover:text-red-500 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازنشانی به حالت پیش‌فرض</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
          >
            تأیید و ذخیره تنظیمات
          </button>
        </div>

      </div>
    </div>
  );
};
