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
