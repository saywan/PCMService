import React from 'react';
import { 
  FileCheck2, 
  BookOpen, 
  CheckCircle2, 
  GitFork, 
  FileSpreadsheet, 
  Paperclip, 
  Wrench, 
  BarChart3, 
  SpellCheck, 
  Layers, 
  FolderArchive,
  Users,
  ChevronRight,
  ChevronLeft,
  Database,
  LayoutDashboard
} from 'lucide-react';
import { AppSection } from '../types';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';
import { DarAlEhsanLogo } from './DarAlEhsanLogo';

interface SidebarProps {
  currentSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onOpenStorageModal?: () => void;
}

interface NavItem {
  id: AppSection;
  title: string;
  badge?: string;
  icon: React.ReactNode;
  description: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSection,
  onSelectSection,
  isOpenMobile,
  onCloseMobile,
  isCollapsed = false,
  onToggleCollapse,
  onOpenStorageModal
}) => {
  const navItems: NavItem[] = [
    {
      id: 'kpis',
      title: 'داشبورد جامع و شاخص‌ها',
      badge: 'عملیاتی',
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'شاخص‌های کلیدی عملکرد و پایش زنده'
    },
    {
      id: 'case-files',
      title: 'پرونده‌های فعال مددجویان',
      badge: 'اصلی',
      icon: <FolderArchive className="w-4 h-4" />,
      description: 'مدیریت و صدور پرونده الکترونیک و فرم‌ها'
    },
    {
      id: 'team',
      title: 'کادر و اعضای تیم مؤسسه',
      badge: 'پرسنلی',
      icon: <Users className="w-4 h-4" />,
      description: 'پایگاه اطلاعات و فایل پرسنل و مددکاران'
    },
    {
      id: 'cover',
      title: 'جلد و کنترل سند',
      badge: 'v2.0',
      icon: <FileCheck2 className="w-4 h-4" />,
      description: 'کد سند، شناسنامه و مشخصات مصوب'
    },
    {
      id: 'guide',
      title: 'بخش ۱: راهنمای استفاده',
      badge: '۷ گام',
      icon: <BookOpen className="w-4 h-4" />,
      description: 'اهداف، دامنه، اصول اخلاقی و فرآیند'
    },
    {
      id: 'standards',
      title: 'بخش ۲: استانداردهای ۱۸گانه',
      badge: '۱۸ مورد',
      icon: <CheckCircle2 className="w-4 h-4" />,
      description: 'کرامت انسانی، ارزیابی، پایش و توانمندسازی'
    },
    {
      id: 'sops',
      title: 'بخش ۳: فرآیندهای اجرایی SOP',
      badge: '۱۵ فرآیند',
      icon: <GitFork className="w-4 h-4" />,
      description: 'دستورالعمل‌های گام‌به‌گام و ماتریس RACI'
    },
    {
      id: 'forms',
      title: 'بخش ۴: بانک فرم‌های CM',
      badge: '۳۰ فرم',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      description: 'فرم‌های CM-01 تا CM-30 با راهنمای تکمیل'
    },
    {
      id: 'attachments',
      title: 'بخش ۵: ضمایم استاندارد',
      badge: '۲۰ ضمیمه',
      icon: <Paperclip className="w-4 h-4" />,
      description: 'ضمایم حقوقی، ارزیابی کودک، سالمند و بحران'
    },
    {
      id: 'tools',
      title: 'بخش ۶: ابزارهای تخصصی',
      badge: '۱۵ ابزار',
      icon: <Wrench className="w-4 h-4" />,
      description: 'ژنوگرام، اکومپ، FVI، ماتریس خطر و خودکفایی'
    },
    {
      id: 'glossary',
      title: 'بخش ۸: واژه‌نامه تخصصی',
      badge: 'دوزبانه',
      icon: <SpellCheck className="w-4 h-4" />,
      description: 'تعاریف تخصصی فارسی و انگلیسی'
    },
    {
      id: 'doc-control',
      title: 'بخش ۹: نظام کنترل اسناد',
      badge: 'ISO 9001',
      icon: <Layers className="w-4 h-4" />,
      description: 'فهرست اسناد، لاگ گردش و ماتریس دسترسی'
    }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className={`hidden lg:flex flex-col bg-white dark:bg-[#0e1526] h-[calc(100vh-4.5rem)] sticky top-16 select-none overflow-y-auto border-l border-[rgba(26,26,26,0.1)] dark:border-white/10 no-print transition-all duration-300 ${
          isCollapsed ? 'w-[72px] p-2' : 'w-[280px] p-3'
        }`}
      >
        {/* Toggle Collapse Button */}
        <div className={`flex items-center mb-2 px-1 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!isCollapsed && (
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/50 dark:text-white/50">
              فهرست بخش‌های مرجع PCM
            </span>
          )}
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="p-1.5 rounded-lg border border-[rgba(26,26,26,0.1)] dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/70 dark:text-white/70 transition-colors"
              title={isCollapsed ? 'گسترش سایدبار' : 'جمع‌کردن سایدبار جهت فضای کاری عریض‌تر'}
            >
              {isCollapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          )}
        </div>
        
        {/* Navigation Items */}
        <div className="space-y-1 flex-1">
          {navItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectSection(item.id)}
                title={isCollapsed ? item.title : undefined}
                className={`w-full text-right flex items-center gap-2.5 rounded-xl transition-all ${
                  isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5'
                } ${
                  isActive
                    ? 'bg-[#2563eb] text-white shadow-xs font-bold'
                    : 'text-[#1a1a1a] dark:text-white hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span className={`shrink-0 ${isActive ? 'text-white' : 'text-[#2563eb] dark:text-blue-400'}`}>
                  {item.icon}
                </span>

                {!isCollapsed && (
                  <div className="flex-1 min-w-0 flex items-center justify-between">
                    <span className="text-xs truncate">{item.title}</span>
                    {item.badge && (
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-black/5 dark:bg-white/10 text-[#1a1a1a]/60 dark:text-white/60'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Local Storage Quick Action */}
        {onOpenStorageModal && (
          <div className="pt-2 mt-2 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
            <button
              onClick={onOpenStorageModal}
              title={isCollapsed ? 'مرکز ذخیره‌سازی و اکسل' : undefined}
              className={`w-full flex items-center gap-2 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all ${
                isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5'
              }`}
            >
              <Database className="w-4 h-4 shrink-0 text-emerald-600" />
              {!isCollapsed && <span>ذخیره‌سازی و اکسل</span>}
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />

          <div className="relative w-72 max-w-[80vw] bg-white dark:bg-[#0e1526] h-full shadow-2xl flex flex-col p-4 z-10 text-right overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(26,26,26,0.1)] dark:border-white/10 mb-3">
              <div className="flex items-center gap-2">
                <DarAlEhsanLogo size="sm" />
                <span className="font-bold text-xs text-[#1a1a1a] dark:text-white">بخش‌های سامانه PCM</span>
              </div>
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#1a1a1a]/60 dark:text-white/60"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1 flex-1">
              {navItems.map((item) => {
                const isActive = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectSection(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={`w-full text-right flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                      isActive
                        ? 'bg-[#2563eb] text-white shadow-xs font-bold'
                        : 'text-[#1a1a1a] dark:text-white hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={isActive ? 'text-white' : 'text-[#2563eb]'}>{item.icon}</span>
                      <span className="text-xs">{item.title}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        isActive ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10 text-[#1a1a1a]/60 dark:text-white/60'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {onOpenStorageModal && (
              <div className="pt-3 mt-2 border-t border-[rgba(26,26,26,0.1)] dark:border-white/10">
                <button
                  onClick={() => {
                    onOpenStorageModal();
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all"
                >
                  <Database className="w-4 h-4 text-emerald-600" />
                  <span>مدیریت ذخیره‌سازی و اکسل</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
