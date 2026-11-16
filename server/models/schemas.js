import mongoose from 'mongoose';

// 1. User Schema
export const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  bloodGroup: { type: String },
  height: { type: String },
  weight: { type: String },
  bmi: { type: Number },
  emergencyContact: { type: String },
  knownConditions: [{ type: String }],
  allergies: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

// 2. HealthReport Schema
export const HealthReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  fileType: { type: String, enum: ['pdf', 'jpg', 'jpeg', 'png'], required: true },
  fileSize: { type: String },
  fileUrl: { type: String },
  uploadDate: { type: Date, default: Date.now },
  testDate: { type: Date, required: true },
  labName: { type: String, required: true },
  extractionStatus: { type: String, enum: ['processing', 'extracted', 'verified'], default: 'extracted' },
  extractedCount: { type: Number, default: 0 },
  confidenceScore: { type: Number, default: 98.0 },
  summaryText: { type: String },
});

// 3. HealthParameter Schema
export const HealthParameterSchema = new mongoose.Schema({
  reportId: { type: mongoose.Schema.Types.ObjectId, ref: 'HealthReport' },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['blood_sugar', 'blood_pressure', 'vitamins', 'lipids', 'cbc', 'renal', 'thyroid', 'other'],
    required: true,
  },
  value: { type: Number, required: true },
  unit: { type: String, required: true },
  referenceRange: {
    min: Number,
    max: Number,
    text: String,
    desired: String,
  },
  status: { type: String, enum: ['optimal', 'normal', 'borderline', 'low', 'high', 'severe_deficiency', 'critical_high'], required: true },
  riskLevel: { type: String, enum: ['normal', 'attention', 'moderate', 'high'], required: true },
  statusLabel: { type: String },
  testDate: { type: Date, default: Date.now },
  notes: { type: String },
});

// 4. AIAnalysis Schema
export const AIAnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reportId: { type: mongoose.Schema.Types.ObjectId, ref: 'HealthReport' },
  identifiedConcerns: [
    {
      title: String,
      severity: String,
      parameterName: String,
      measuredValue: String,
      referenceRange: String,
      reason: String,
      implications: String,
      nextSteps: [String],
      doctorConsultRecommended: Boolean,
    },
  ],
  healthSummary: { type: String, required: true },
  aiRecommendations: [
    {
      category: String,
      title: String,
      description: String,
      details: [String],
      isDoctorApproved: Boolean,
    },
  ],
  analysisTimestamp: { type: Date, default: Date.now },
});

// 5. Doctor Schema
export const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String },
  specialization: { type: String, required: true },
  qualifications: { type: String, required: true },
  experienceYears: { type: Number, required: true },
  rating: { type: Number, default: 5.0 },
  reviewCount: { type: Number, default: 0 },
  consultationFee: { type: Number, required: true },
  currency: { type: String, default: '$' },
  avatar: { type: String },
  status: { type: String, enum: ['online', 'busy', 'offline'], default: 'online' },
  hospital: { type: String },
  about: { type: String },
  availableDays: [{ type: String }],
});

// 6. Appointment Schema
export const AppointmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  doctorName: { type: String },
  date: { type: String, required: true },
  time: { type: String, required: true },
  consultationType: { type: String, enum: ['video', 'chat', 'in_person'], default: 'video' },
  status: { type: String, enum: ['upcoming', 'completed', 'cancelled'], default: 'upcoming' },
  notes: { type: String },
  fee: { type: Number },
  reportAttached: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// 7. Consultation / Messages Schema
export const ConsultationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  messages: [
    {
      sender: { type: String, enum: ['user', 'doctor', 'assistant'] },
      text: String,
      timestamp: { type: Date, default: Date.now },
      isDoctorVerified: Boolean,
    },
  ],
  consultationStatus: { type: String, enum: ['active', 'concluded'], default: 'active' },
  doctorNotes: { type: String },
  updatedAt: { type: Date, default: Date.now },
});
