import { LabVerificationResult } from '../services/labVerification';

export type RiskLevel = 'normal' | 'attention' | 'moderate' | 'high';
export type ParameterStatus = 'optimal' | 'normal' | 'borderline' | 'low' | 'high' | 'severe_deficiency' | 'critical_high';
export type ParameterCategory = 'blood_sugar' | 'blood_pressure' | 'vitamins' | 'lipids' | 'cbc' | 'renal' | 'thyroid' | 'other';

export interface ReferenceRange {
  min?: number;
  max?: number;
  text: string;
  desired?: string;
  unit: string;
}

export interface HealthParameter {
  id: string;
  reportId?: string;
  name: string;
  category: ParameterCategory;
  value: number;
  unit: string;
  referenceRange: ReferenceRange;
  status: ParameterStatus;
  riskLevel: RiskLevel;
  testDate: string;
  statusLabel: string;
  notes?: string;
  desiredLevelText?: string;
  clinicalSignificance?: string;
  dietarySources?: string[];
  isEmpty?: boolean;
}

export interface HealthReport {
  id: string;
  fileName: string;
  fileType: 'pdf' | 'jpg' | 'jpeg' | 'png';
  fileSize: string;
  uploadDate: string;
  testDate: string;
  labName: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  status: 'processing' | 'extracted' | 'verified';
  extractedCount: number;
  unreadableCount: number;
  confidenceScore: number;
  parameters: HealthParameter[];
  previewUrl?: string;
  summaryText?: string;
  labVerification?: LabVerificationResult;
}

export interface AIHealthRisk {
  id: string;
  title: string;
  severity: RiskLevel;
  parameterName: string;
  measuredValue: string;
  referenceRange: string;
  reason: string;
  implications: string;
  nextSteps: string[];
  doctorConsultRecommended: boolean;
}

export interface HealthRecommendation {
  id: string;
  category: 'diet' | 'exercise' | 'lifestyle' | 'followup';
  title: string;
  description: string;
  details: string[];
  actionLinkText?: string;
  isDoctorApproved: boolean;
  doctorInfo?: {
    name: string;
    specialization: string;
    reviewDate: string;
    comments: string;
    avatarUrl?: string;
  };
}

export interface SummaryMetrics {
  totalParameters: number;
  normalCount: number;
  abnormalCount: number;
  highRiskCount: number;
  overallHealthScore: number; // 0 - 100
  narrativeSummary: string;
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  height: string;
  weight: string;
  bmi: number;
  email: string;
  phone: string;
  emergencyContact: string;
  knownConditions: string[];
  allergies: string[];
  avatarUrl?: string;
  authProvider?: 'google' | 'guest';
  googleId?: string;
  isSignedIn?: boolean;
}
