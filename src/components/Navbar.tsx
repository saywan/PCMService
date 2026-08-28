import React from 'react';
import { 
  PlusCircle, 
  Search, 
  Printer, 
  FolderOpen,
  Sun,
  Moon,
  Palette,
  Menu,
  Database,
  BarChart3,
  PanelLeftClose,
  PanelLeft,
  Users
} from 'lucide-react';
import { AppSection, ThemeSettings } from '../types';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface NavbarProps {
  currentSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenNewCaseModal: () => void;
  totalCasesCount: number;
  themeSettings: ThemeSettings;
  onToggleDayNight: () => void;
  onOpenThemeCustomizer: () => void;
  onToggleMobileSidebar: () => void;
  isSidebarCollapsed?: boolean;
  onToggleSidebarCollapse?: () => void;
  onOpenStorageModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  onOpenNewCaseModal,
  totalCasesCount,
  themeSettings,
  onToggleDayNight,
  onOpenThemeCustomizer,
  onToggleMobileSidebar,
  isSidebarCollapsed = false,
  onToggleSidebarCollapse,
  onOpenStorageModal
}) => {
  const isNight = themeSettings.mode === 'night' || themeSettings.mode === 'frosted-night';

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#0e1526] border-b border-[rgba(26,26,26,0.12)] dark:border-white/10 px-3 sm:px-6 py-2.5 shadow-xs no-print transition-colors">
      <div className="max-w-[1680px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left Side: Sidebar Toggle + Mobile Menu + Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Mobile Drawer Button */}
          <button
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-lg border border-[rgba(26,26,26,0.12)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a] dark:text-white"
            title="منوی ناوبری"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Sidebar Collapse Toggle */}
          {onToggleSidebarCollapse && (
            <button
              onClick={onToggleSidebarCollapse}
              className="hidden lg:flex p-2 rounded-lg border border-[rgba(26,26,26,0.12)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a] dark:text-white transition-colors"
              title={isSidebarCollapsed ? 'گسترش منوی سایدبار' : 'جمع‌کردن و مخفی‌سازی سایدبار'}
            >
              {isSidebarCollapsed ? (
                <PanelLeft className="w-4 h-4 text-[#2563eb]" />
              ) : (
                <PanelLeftClose className="w-4 h-4 text-[#1a1a1a]/70 dark:text-white/70" />
              )}
            </button>
          )}

          {/* Logo and Brand */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            onClick={() => onSelectSection('kpis')}
          >
            <DarAlEhsanLogo size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-black text-[#1a1a1a] dark:text-white tracking-tight group-hover:text-[#2563eb] transition-colors">
                  سامانه مدیریت مورد PCM
                </h1>
                <span className="hidden sm:inline-block px-1.5 py-0.2 text-[9px] font-mono font-bold bg-[#2563eb]/10 text-[#2563eb] rounded">
                  v2.0
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#1a1a1a]/60 dark:text-white/60 font-medium hidden md:block">
                {DAR_AL_EHSAN_NAME_FA} — پایگاه عملیاتی و کنترل کیفیت
              </p>
            </div>
          </div>
        </div>

        {/* Global Search Input */}
        <div className="hidden lg:flex items-center flex-1 max-w-xs xl:max-w-sm mx-2">
          <div className="relative w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/40 dark:text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="جستجو در پرونده‌ها، استانداردها، فرم‌ها..."
              className="w-full pl-3 pr-9 py-1.5 text-xs bg-[#fafafa] dark:bg-[#131b2e] border border-[rgba(26,26,26,0.12)] dark:border-white/10 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2563eb] text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/40 dark:placeholder:text-white/40 transition-colors"
            />
          </div>
        </div>

        {/* Primary Functional Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Dashboard Navigation Pill */}
          <button
            onClick={() => onSelectSection('kpis')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              currentSection === 'kpis'
                ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-xs'
                : 'bg-[#fafafa] dark:bg-[#131b2e] text-[#1a1a1a] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 border-[rgba(26,26,26,0.12)] dark:border-white/10'
            }`}
            title="داشبورد جامع شاخص‌ها و آمار"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">داشبورد</span>
          </button>

          {/* Active Cases Navigation Pill */}
          <button
            onClick={() => onSelectSection('case-files')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              currentSection === 'case-files'
                ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-xs'
                : 'bg-[#fafafa] dark:bg-[#131b2e] text-[#1a1a1a] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 border-[rgba(26,26,26,0.12)] dark:border-white/10'
            }`}
            title="پرونده‌های فعال مددجویان"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">پرونده‌ها</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
              currentSection === 'case-files' ? 'bg-white/20 text-white' : 'bg-[#2563eb]/10 text-[#2563eb]'
            }`}>
              {totalCasesCount}
            </span>
          </button>

          {/* Team Pill */}
          <button
            onClick={() => onSelectSection('team')}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              currentSection === 'team'
                ? 'bg-[#d60036] text-white border-[#d60036] shadow-xs'
                : 'bg-[#fafafa] dark:bg-[#131b2e] text-[#1a1a1a] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 border-[rgba(26,26,26,0.12)] dark:border-white/10'
            }`}
            title="کادر و پرسنل مؤسسه"
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">اعضای تیم</span>
          </button>

          {/* Local Storage & Excel Data Hub Button */}
          {onOpenStorageModal && (
            <button
              onClick={onOpenStorageModal}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold transition-all"
              title="مرکز ذخیره‌سازی محلی، پشتیبان‌گیری و خروجی اکسل"
            >
              <Database className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden xl:inline">ذخیره و اکسل</span>
            </button>
          )}

          {/* New Case Creation Main Action Button */}
          <button
            onClick={onOpenNewCaseModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-98"
            title="تشکیل پرونده جدید مددجویی"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">تشکیل پرونده</span>
            <span className="sm:hidden">جدید</span>
          </button>

          {/* Utility Tools Group: Day/Night + Theme Customizer */}
          <div className="flex items-center gap-1 border-r border-[rgba(26,26,26,0.12)] dark:border-white/10 pr-1 mr-0.5">
            <button
              onClick={onToggleDayNight}
              className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white transition-colors"
              title={isNight ? 'تغییر به تم روز' : 'تغییر به تم شب'}
            >
              {isNight ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            <button
              onClick={onOpenThemeCustomizer}
              className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1a1a] dark:text-white transition-colors"
              title="تنظیمات قلم و تم رنگی"
            >
              <Palette className="w-4 h-4 text-[#2563eb]" />
            </button>
          </div>

        </div>

      </div>
    </header>
  );
};
