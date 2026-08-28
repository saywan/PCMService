import React, { useState, useEffect } from 'react';
import { AppSection, CaseFile, ThemeSettings, TeamMember } from './types';
import { INITIAL_CASES } from './data/initialCases';
import { INITIAL_TEAM_MEMBERS } from './data/teamData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DocumentCoverView } from './components/DocumentCoverView';
import { UserGuideView } from './components/UserGuideView';
import { StandardsView } from './components/StandardsView';
import { SopsView } from './components/SopsView';
import { FormsDirectoryView } from './components/FormsDirectoryView';
import { AttachmentsView } from './components/AttachmentsView';
import { ToolsView } from './components/ToolsView';
import { KpisDashboardView } from './components/KpisDashboardView';
import { GlossaryView } from './components/GlossaryView';
import { DocControlView } from './components/DocControlView';
import { CaseFilesView } from './components/CaseFilesView';
import { TeamManagementView } from './components/TeamManagementView';
import { NewCaseModal } from './components/NewCaseModal';
import { ThemeCustomizerModal } from './components/ThemeCustomizerModal';
import { DataStorageCenterModal } from './components/DataStorageCenterModal';
import { DAR_AL_EHSAN_NAME_FA } from './assets/logo';
import { DarAlEhsanLogo } from './components/DarAlEhsanLogo';

const DEFAULT_THEME: ThemeSettings = {
  mode: 'day',
  fontColor: '#1a1a1a',
  accentColor: '#2563eb',
  fontSizeScale: 1.0
};

export default function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>('kpis');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Persistent Cases Data
  const [cases, setCases] = useState<CaseFile[]>(() => {
    try {
      const saved = localStorage.getItem('pcm_cases_data_v2');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse saved cases:', e);
    }
    return INITIAL_CASES;
  });

  // Persistent Team Data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem('pcm_team_data_v2');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse saved team data:', e);
    }
    return INITIAL_TEAM_MEMBERS;
  });

  // Persistent Theme Settings
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>(() => {
    try {
      const saved = localStorage.getItem('pcm_theme_settings_v2');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse saved theme:', e);
    }
    return DEFAULT_THEME;
  });

  // Sidebar Collapse state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pcm_sidebar_collapsed') === 'true';
    } catch (e) {
      return false;
    }
  });

  const [isNewCaseModalOpen, setIsNewCaseModalOpen] = useState<boolean>(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(false);
  const [isStorageModalOpen, setIsStorageModalOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Apply Theme CSS variables and attributes to document root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', themeSettings.mode);
    
    if (themeSettings.mode === 'night' || themeSettings.mode === 'frosted-night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    if (themeSettings.fontColor) {
      root.style.setProperty('--ink', themeSettings.fontColor);
    }
    if (themeSettings.accentColor) {
      root.style.setProperty('--accent', themeSettings.accentColor);
    }
    if (themeSettings.fontSizeScale) {
      root.style.setProperty('--font-scale', String(themeSettings.fontSizeScale));
    }

    try {
      localStorage.setItem('pcm_theme_settings_v2', JSON.stringify(themeSettings));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [themeSettings]);

  // Persist cases whenever changed
  useEffect(() => {
    try {
      localStorage.setItem('pcm_cases_data_v2', JSON.stringify(cases));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [cases]);

  // Persist team members whenever changed
  useEffect(() => {
    try {
      localStorage.setItem('pcm_team_data_v2', JSON.stringify(teamMembers));
    } catch (e) {
      console.warn('LocalStorage team save failed:', e);
    }
  }, [teamMembers]);

  // Persist sidebar collapsed state
  const handleToggleSidebarCollapse = () => {
    setIsSidebarCollapsed(prev => {
      const nextVal = !prev;
      try {
        localStorage.setItem('pcm_sidebar_collapsed', String(nextVal));
      } catch (e) {}
      return nextVal;
    });
  };

  const handleAddTeamMember = (member: TeamMember) => {
    setTeamMembers(prev => [member, ...prev]);
  };

  const handleUpdateTeamMember = (updated: TeamMember) => {
    setTeamMembers(prev => prev.map(m => m.id === updated.id ? updated : m));
  };

  const handleDeleteTeamMember = (id: string) => {
    setTeamMembers(prev => prev.filter(m => m.id !== id));
  };

  const handleBatchImportTeamMembers = (newMembers: TeamMember[]) => {
    setTeamMembers(prev => [...newMembers, ...prev]);
  };

  const handleResetTeam = () => {
    setTeamMembers(INITIAL_TEAM_MEMBERS);
  };

  const handleUpdateTheme = (newSettings: Partial<ThemeSettings>) => {
    setThemeSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleResetTheme = () => {
    setThemeSettings(DEFAULT_THEME);
  };

  const handleToggleDayNight = () => {
    setThemeSettings(prev => {
      const isNight = prev.mode === 'night' || prev.mode === 'frosted-night';
      const newMode = isNight ? 'day' : 'night';
      const newFontColor = isNight ? '#1a1a1a' : '#f1f5f9';
      return {
        ...prev,
        mode: newMode,
        fontColor: newFontColor
      };
    });
  };

  const handleSaveNewCase = (newCase: CaseFile) => {
    setCases((prev) => [newCase, ...prev]);
    setCurrentSection('case-files');
  };

  const handleUpdateCase = (updatedCase: CaseFile) => {
    setCases((prev) => prev.map(c => c.id === updatedCase.id ? updatedCase : c));
  };

  // Restore complete backup
  const handleRestoreData = (restored: { cases?: CaseFile[]; teamMembers?: TeamMember[]; themeSettings?: ThemeSettings }) => {
    if (restored.cases && Array.isArray(restored.cases)) {
      setCases(restored.cases);
    }
    if (restored.teamMembers && Array.isArray(restored.teamMembers)) {
      setTeamMembers(restored.teamMembers);
    }
    if (restored.themeSettings) {
      setThemeSettings(restored.themeSettings);
    }
  };

  // Factory reset to default data
  const handleResetFactoryData = () => {
    setCases(INITIAL_CASES);
    setTeamMembers(INITIAL_TEAM_MEMBERS);
    setThemeSettings(DEFAULT_THEME);
    try {
      localStorage.removeItem('pcm_cases_data_v2');
      localStorage.removeItem('pcm_team_data_v2');
      localStorage.removeItem('pcm_theme_settings_v2');
    } catch (e) {}
  };

  const nextCaseNumber = `PCM-1405-${String(cases.length + 125).padStart(6, '0')}`;

  const renderCurrentView = () => {
    switch (currentSection) {
      case 'cover':
        return <DocumentCoverView onSelectSection={setCurrentSection} />;
      case 'guide':
        return <UserGuideView onSelectSection={setCurrentSection} />;
      case 'standards':
        return <StandardsView />;
      case 'sops':
        return <SopsView />;
      case 'forms':
        return <FormsDirectoryView />;
      case 'attachments':
        return <AttachmentsView />;
      case 'tools':
        return <ToolsView />;
      case 'kpis':
        return (
          <KpisDashboardView
            cases={cases}
            teamMembers={teamMembers}
            onSelectSection={setCurrentSection}
            onOpenNewCaseModal={() => setIsNewCaseModalOpen(true)}
            onOpenStorageModal={() => setIsStorageModalOpen(true)}
          />
        );
      case 'glossary':
        return <GlossaryView />;
      case 'doc-control':
        return <DocControlView />;
      case 'case-files':
        return (
          <CaseFilesView
            cases={cases}
            onSelectCase={(c) => {}}
            onOpenNewCaseModal={() => setIsNewCaseModalOpen(true)}
            onUpdateCase={handleUpdateCase}
          />
        );
      case 'team':
        return (
          <TeamManagementView
            teamMembers={teamMembers}
            onAddMember={handleAddTeamMember}
            onUpdateMember={handleUpdateTeamMember}
            onDeleteMember={handleDeleteTeamMember}
            onBatchImport={handleBatchImportTeamMembers}
            onResetTeam={handleResetTeam}
            onSelectSection={setCurrentSection}
          />
        );
      default:
        return (
          <KpisDashboardView
            cases={cases}
            teamMembers={teamMembers}
            onSelectSection={setCurrentSection}
            onOpenNewCaseModal={() => setIsNewCaseModalOpen(true)}
            onOpenStorageModal={() => setIsStorageModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col font-sans selection:bg-[#2563eb] selection:text-white transition-colors duration-200">
      
      {/* Top Header Navigation */}
      <Navbar
        currentSection={currentSection}
        onSelectSection={(sec) => {
          setCurrentSection(sec);
          setIsMobileSidebarOpen(false);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenNewCaseModal={() => setIsNewCaseModalOpen(true)}
        totalCasesCount={cases.length}
        themeSettings={themeSettings}
        onToggleDayNight={handleToggleDayNight}
        onOpenThemeCustomizer={() => setIsThemeModalOpen(true)}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(prev => !prev)}
        isSidebarCollapsed={isSidebarCollapsed}
        onToggleSidebarCollapse={handleToggleSidebarCollapse}
        onOpenStorageModal={() => setIsStorageModalOpen(true)}
      />

      {/* Main Grid/Flex Layout */}
      <div className="flex-1 flex flex-row w-full mx-auto max-w-[1680px]">
        
        {/* Desktop Sidebar Navigation */}
        <Sidebar
          currentSection={currentSection}
          onSelectSection={setCurrentSection}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleSidebarCollapse}
          onOpenStorageModal={() => setIsStorageModalOpen(true)}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Primary Main Content Workspace */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 bg-[var(--bg)] overflow-y-auto transition-all duration-300">
          <div className="w-full max-w-7xl mx-auto">
            {renderCurrentView()}
          </div>
        </main>
      </div>

      {/* Official Standard Footer */}
      <footer className="bg-[#1a1a1a] dark:bg-[#080d1a] text-[#f8f7f4] py-3 px-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs border-t border-[rgba(26,26,26,0.1)] dark:border-white/10 no-print">
        <div className="flex items-center gap-3">
          <DarAlEhsanLogo size="xs" showShadow={false} />
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold">{DAR_AL_EHSAN_NAME_FA}</span>
            <span className="text-white/40">|</span>
            <span className="text-white/70">راهنمای عملیاتی و پرونده استاندارد مدیریت مورد ۱۴۰۵</span>
          </div>
        </div>
        <div className="font-mono text-white/50 text-[11px] flex items-center gap-3">
          <span>PCM-DES-1405-V2</span>
          <span>•</span>
          <span>ISO 9001:2015</span>
          <span>•</span>
          <span>ISO 30401</span>
        </div>
      </footer>

      {/* New Case Creation Modal */}
      <NewCaseModal
        isOpen={isNewCaseModalOpen}
        onClose={() => setIsNewCaseModalOpen(false)}
        onSaveCase={handleSaveNewCase}
        nextCaseNumber={nextCaseNumber}
      />

      {/* Theme & Typography Customizer Modal */}
      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        settings={themeSettings}
        onUpdateSettings={handleUpdateTheme}
        onResetToDefault={handleResetTheme}
      />

      {/* Local Storage, Backup & Excel Center Modal */}
      <DataStorageCenterModal
        isOpen={isStorageModalOpen}
        onClose={() => setIsStorageModalOpen(false)}
        cases={cases}
        teamMembers={teamMembers}
        themeSettings={themeSettings}
        onRestoreData={handleRestoreData}
        onResetFactoryData={handleResetFactoryData}
      />

    </div>
  );
}
