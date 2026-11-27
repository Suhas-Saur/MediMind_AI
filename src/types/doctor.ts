export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialization: string;
  qualifications: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  currency: string;
  avatar: string;
  status: 'online' | 'busy' | 'offline';
  hospital: string;
  about: string;
  nextAvailableSlot: string;
  availableDays: string[];
  languages: string[];
  licenseNo?: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  doctorAvatar: string;
  date: string;
  time: string;
  consultationType: 'video' | 'chat' | 'in_person';
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
  fee: number;
  reportAttached?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'doctor';
  recipientId?: string;
  senderName?: string;
  text: string;
  timestamp: string;
  isDoctorVerified?: boolean;
  attachedReportId?: string;
  recommendations?: string[];
  suggestedActions?: { label: string; action: string }[];
}

export interface PrescriptionItem {
  id: string;
  medicineName: string;
  dosage: string;
  form: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Drops' | 'Sachet';
  frequency: string;
  duration: string;
  instructions: string;
}

export interface Prescription {
  id: string;
  rxNumber: string;
  patientId: string;
  patientName: string;
  patientEmail?: string;
  patientAge?: number;
  patientGender?: string;
  doctorId: string;
  doctorName: string;
  doctorTitle: string;
  doctorSpecialization: string;
  doctorHospital: string;
  doctorLicenseNo: string;
  doctorSignatureDate: string;
  diagnosis: string;
  clinicalNotes: string;
  items: PrescriptionItem[];
  refillCount: number;
  createdAt: string;
}

export interface DoctorAdvice {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorTitle: string;
  doctorSpecialization: string;
  category: 'diet' | 'exercise' | 'supplementation' | 'lifestyle' | 'followup';
  title: string;
  adviceText: string;
  urgency: 'high' | 'moderate' | 'routine';
  followUpWeeks: number;
  createdAt: string;
}

export interface PatientTriageAlert {
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientAge: number;
  patientGender: string;
  bloodGroup: string;
  reportId?: string;
  reportFileName?: string;
  labName?: string;
  badgeTitle?: string;
  urgency: 'high' | 'moderate' | 'stable';
  criticalBiomarkers: {
    name: string;
    value: string;
    refRange: string;
    status: string;
    level: 'high' | 'moderate' | 'normal';
  }[];
  aiRiskSummary: string;
  consultStatus: 'pending_review' | 'advice_sent' | 'rx_issued';
  lastUpdated: string;
}

export interface PortalNotification {
  id: string;
  recipientRole: 'patient' | 'doctor';
  title: string;
  desc: string;
  time: string;
  type: 'doctor' | 'alert' | 'report' | 'rx' | 'advice';
  unread: boolean;
  actionTab?: 'dashboard' | 'records' | 'doctor-dashboard' | 'doctors';
  patientId?: string;
  doctorId?: string;
  senderName?: string;
  meta?: {
    rxNumber?: string;
    adviceTitle?: string;
    reportName?: string;
    biomarkerName?: string;
  };
}

