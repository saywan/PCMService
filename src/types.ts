export type AppSection = 
  | 'cover'
  | 'guide'
  | 'standards'
  | 'sops'
  | 'forms'
  | 'attachments'
  | 'tools'
  | 'kpis'
  | 'glossary'
  | 'doc-control'
  | 'case-files'
  | 'team';

export interface TeamMember {
  id: string;
  fullName: string;
  nationalId: string;
  personnelCode: string;
  role: string;
  department: string;
  education: string;
  phone: string;
  email?: string;
  status: 'active' | 'leave' | 'inactive';
  joinDate: string;
  activeCasesCount: number;
  specialties: string[];
  licenseNumber?: string;
  bio?: string;
}

export interface TeamImportResult {
  totalParsed: number;
  successCount: number;
  errorCount: number;
  errors: string[];
  importedMembers: TeamMember[];
}

export type CaseColor = 'navy' | 'green' | 'orange' | 'gray' | 'red';
export type CasePriority = 'low' | 'medium' | 'high' | 'urgent';

export interface FamilyMember {
  id: string;
  fullName: string;
  relation: string;
  age: number;
  education: string;
  jobStatus: string;
  healthStatus: string;
}

export interface CaseCompletedForm {
  id: string;
  formCode: string; // e.g. CM-01, CM-04, CM-08
  formTitle: string;
  chapter: string;
  completedDate: string;
  filledBy: string;
  verifiedBy?: string;
  status: 'draft' | 'approved' | 'in_review';
  values: Record<string, string | number | boolean>;
  notes?: string;
}

export interface CaseDocumentItem {
  id: string;
  title: string;
  type: 'identity' | 'medical' | 'court' | 'rental' | 'financial' | 'other';
  documentNumber?: string;
  issueDate?: string;
  isVerified: boolean;
  verifiedBy?: string;
  notes?: string;
}

export interface CaseAssessmentDomain {
  domainKey: string;
  domainFa: string;
  score: number; // 0 to 5 (0 = excellent/independent, 5 = severe crisis)
  maxScore: number;
  status: 'low_risk' | 'moderate' | 'high_risk' | 'critical';
  findings: string;
  priorityAction: string;
}

export interface CaseFile {
  id: string;
  caseNumber: string; // e.g. PCM-1405-000125
  nationalId: string;
  fullName: string;
  fatherName?: string;
  birthYear: number;
  maritalStatus?: string;
  education?: string;
  phone: string;
  secondaryPhone?: string;
  address: string;
  neighborhood?: string;
  registrationDate: string;
  caseType: 'active' | 'empowerment' | 'monitoring' | 'closed' | 'crisis';
  colorCode: CaseColor;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  priority?: CasePriority;
  assignedSocialWorker: string;
  supervisor: string;
  familyHeadName: string;
  familyMembersCount: number;
  familyMembers?: FamilyMember[];
  needsSummary: string;
  fviScore: number; // 0 - 50
  selfSufficiencyScore: number; // 0 - 30
  progressPercentage: number;
  intakeNotes: string;
  housingType?: string; // ملکی، استیجاری، سکونت با اقوام، بی‌خانمان
  monthlyRent?: number;
  monthlyIncome?: number;
  monthlyExpenses?: number;
  debtsAmount?: number;
  otherInstitutionsSupport?: string[]; // بهزیستی، کمیته امداد و ...
  skillSets?: string[];
  smartGoals: Array<{
    id: string;
    goal: string;
    targetDate: string;
    responsible: string;
    status: 'pending' | 'in_progress' | 'completed';
    milestones?: string[];
  }>;
  servicesProvided: Array<{
    id: string;
    serviceType: string;
    date: string;
    provider: string;
    cost?: number;
    receiptNumber?: string;
    category?: 'financial' | 'medical' | 'education' | 'equipment' | 'counseling' | 'housing';
  }>;
  completedForms?: CaseCompletedForm[];
  documents?: CaseDocumentItem[];
  assessmentDomains?: CaseAssessmentDomain[];
}

export interface ThemeSettings {
  mode: 'day' | 'night' | 'sepia' | 'frosted-night';
  fontColor: string;
  accentColor: string;
  fontSizeScale: number; // 0.85, 1.0, 1.15, 1.3
}

export interface StandardItem {
  number: number;
  title: string;
  titleEn?: string;
  principle: string;
  goal: string;
  requirements: string[];
  evaluationIndicators: string[];
  output: string;
  category: 'fundamental' | 'process' | 'quality' | 'governance';
}

export interface SopItem {
  code: string; // SOP-01
  title: string;
  titleEn: string;
  goal: string;
  scope: string;
  responsible: string;
  approver: string;
  inputs: string[];
  steps: Array<{
    stepNumber: number;
    title: string;
    description: string;
    iconName?: string;
  }>;
  relatedForms: string[];
  qualityIndicator: string;
  output: string;
}

export interface FormItem {
  code: string; // CM-01
  title: string;
  chapter: string;
  chapterNumber: number;
  goal: string;
  usageTiming: string;
  responsible: string;
  instructions: string[];
  qualityChecklist: string[];
  sampleValues?: Record<string, string>;
  fields: Array<{
    id: string;
    label: string;
    type: 'text' | 'textarea' | 'select' | 'checkbox' | 'date' | 'number';
    options?: string[];
    required?: boolean;
    placeholder?: string;
  }>;
}

export interface AttachmentItem {
  code: string; // CM-A1
  title: string;
  titleEn?: string;
  goal: string;
  usageTiming: string;
  responsible: string;
  qualityChecklist: string[];
  attachmentsList?: string[];
  type: 'assessment' | 'legal' | 'crisis' | 'planning' | 'evaluation' | 'management';
}

export interface GlossaryTerm {
  termFa: string;
  termEn: string;
  definition: string;
  category: 'core' | 'assessment' | 'planning' | 'service' | 'quality' | 'social_work' | 'target_group' | 'abbreviation' | 'legal_ethics' | 'risk';
  crossReference?: string;
}

export interface DocumentRecord {
  code: string;
  title: string;
  type: string;
  version: string;
  effectiveDate: string;
  reviewDate: string;
  status: 'draft' | 'under_review' | 'approved' | 'obsolete';
  confidentiality: 'public' | 'internal' | 'confidential' | 'top_secret';
  owner: string;
  responsibleUnit: string;
}
