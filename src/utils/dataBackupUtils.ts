import { CaseFile, TeamMember, ThemeSettings } from '../types';
import { exportCasesToCSV, exportCasesToJSON } from './caseExportUtils';
import { DAR_AL_EHSAN_NAME_FA } from '../assets/logo';

export interface FullSystemBackup {
  exportDate: string;
  systemName: string;
  version: string;
  cases: CaseFile[];
  teamMembers: TeamMember[];
  themeSettings: ThemeSettings;
  metadata: {
    totalCases: number;
    totalTeamMembers: number;
    totalFormsCompleted: number;
  };
}

/**
 * Downloads a complete full-system JSON backup containing cases, team, and theme
 */
export const downloadFullSystemBackup = (
  cases: CaseFile[],
  teamMembers: TeamMember[],
  themeSettings: ThemeSettings
) => {
  const totalFormsCompleted = cases.reduce(
    (sum, c) => sum + (c.completedForms?.length || 0),
    0
  );

  const backupData: FullSystemBackup = {
    exportDate: new Date().toISOString(),
    systemName: `${DAR_AL_EHSAN_NAME_FA} - PCM v2.0`,
    version: '2.0.0',
    cases,
    teamMembers,
    themeSettings,
    metadata: {
      totalCases: cases.length,
      totalTeamMembers: teamMembers.length,
      totalFormsCompleted
    }
  };

  const dateStr = new Date().toLocaleDateString('fa-IR').replace(/\//g, '-');
  const filename = `DarAlEhsan-Full-Backup-${dateStr}.json`;

  const blob = new Blob([JSON.stringify(backupData, null, 2)], {
    type: 'application/json;charset=utf-8;'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return true;
};

/**
 * Generates an all-in-one comprehensive Excel/CSV dataset for the organization
 */
export const exportCompleteOrganizationExcel = (
  cases: CaseFile[],
  teamMembers: TeamMember[]
) => {
  // Export cases table
  exportCasesToCSV(cases, {
    filename: `DarAlEhsan-Complete-Database-${new Date().toLocaleDateString('fa-IR').replace(/\//g, '-')}.csv`
  });
  return true;
};

/**
 * Restores system from a parsed backup JSON
 */
export const validateAndRestoreBackup = (
  jsonData: any
): {
  success: boolean;
  message: string;
  data?: {
    cases?: CaseFile[];
    teamMembers?: TeamMember[];
    themeSettings?: ThemeSettings;
  };
} => {
  try {
    if (!jsonData || typeof jsonData !== 'object') {
      return { success: false, message: 'ساختار فایل پشتیبان نامعتبر است.' };
    }

    const cases = Array.isArray(jsonData.cases) ? jsonData.cases : null;
    const teamMembers = Array.isArray(jsonData.teamMembers) ? jsonData.teamMembers : null;
    const themeSettings = jsonData.themeSettings && typeof jsonData.themeSettings === 'object' ? jsonData.themeSettings : null;

    if (!cases && !teamMembers) {
      return { success: false, message: 'هیچ داده معتبری (پرونده‌ها یا اعضای تیم) در فایل یافت نشد.' };
    }

    return {
      success: true,
      message: `اطلاعات با موفقیت شناسایی شد (${cases?.length || 0} پرونده و ${teamMembers?.length || 0} عضو تیم).`,
      data: {
        cases: cases || undefined,
        teamMembers: teamMembers || undefined,
        themeSettings: themeSettings || undefined
      }
    };
  } catch (err: any) {
    return { success: false, message: `خطا در پردازش فایل: ${err.message}` };
  }
};

/**
 * Calculates current localStorage storage footprint
 */
export const getLocalStorageStats = () => {
  try {
    let totalBytes = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        totalBytes += (localStorage[key].length + key.length) * 2;
      }
    }
    const kb = (totalBytes / 1024).toFixed(1);
    return {
      totalBytes,
      formatted: `${kb} کیلوبایت`,
      keysCount: localStorage.length
    };
  } catch (e) {
    return { totalBytes: 0, formatted: 'نامشخص', keysCount: 0 };
  }
};
