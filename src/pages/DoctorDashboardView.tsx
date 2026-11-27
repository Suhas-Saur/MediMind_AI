import React, { useState } from 'react';
import {
  Stethoscope,
  AlertTriangle,
  FileText,
  Send,
  Plus,
  Trash2,
  CheckCircle2,
  User,
  Activity,
  Calendar,
  Pill,
  Printer,
  Sparkles,
  ShieldCheck,
  Clock,
  ChevronRight,
  Eye,
  HeartPulse,
} from 'lucide-react';
import { Doctor, Prescription, PrescriptionItem, DoctorAdvice, PatientTriageAlert } from '../types/doctor';
import { HealthParameter, UserProfile, HealthReport, SummaryMetrics } from '../types/health';
import { PrescriptionSlipModal } from '../components/PrescriptionSlipModal';

interface DoctorDashboardViewProps {
  doctors: Doctor[];
  activeDoctorId: string;
  onSelectDoctor: (doctorId: string) => void;
  currentUser: UserProfile;
  parameters: HealthParameter[];
  reports: HealthReport[];
  metrics: SummaryMetrics;
  prescriptions: Prescription[];
  doctorAdvices: DoctorAdvice[];
  onIssuePrescription: (prescription: Prescription) => void;
  onSendAdvice: (advice: DoctorAdvice) => void;
  onSwitchToPatientView: () => void;
}

export const DoctorDashboardView: React.FC<DoctorDashboardViewProps> = ({
  doctors,
  activeDoctorId,
  onSelectDoctor,
  currentUser,
  parameters,
  reports,
  metrics,
  prescriptions,
  doctorAdvices,
  onIssuePrescription,
  onSendAdvice,
  onSwitchToPatientView,
}) => {
  const activeDoctor = doctors.find((d) => d.id === activeDoctorId) || doctors[0];

  // Active Selected Patient for Review
  const [selectedPatientId, setSelectedPatientId] = useState<string>('curr_patient');

  // Active Action Tab: 'advice' | 'prescription' | 'history'
  const [activeActionTab, setActiveActionTab] = useState<'advice' | 'prescription' | 'history'>('advice');

  // Medical Advice Form State
  const [adviceCategory, setAdviceCategory] = useState<'diet' | 'exercise' | 'supplementation' | 'lifestyle' | 'followup'>('supplementation');
  const [adviceTitle, setAdviceTitle] = useState('High-Dose Vitamin D3 & Metabolic Repletion Protocol');
  const [adviceText, setAdviceText] = useState(
    'Based on your diagnostic panel indicating Severe Vitamin D Deficiency (7.9 ng/mL) and prediabetic glycemic values (HbA1c 5.8%), please initiate therapeutic supplementation with 60,000 IU Cholecalciferol once weekly with food for 8 weeks. Pair this with 30 minutes of daily Zone 2 walking post-meals and reduce refined carbohydrates to restore peripheral insulin sensitivity. Schedule follow-up retesting in 8-10 weeks.'
  );
  const [adviceUrgency, setAdviceUrgency] = useState<'high' | 'moderate' | 'routine'>('high');
  const [adviceFollowUpWeeks, setAdviceFollowUpWeeks] = useState(8);
  const [adviceSentSuccess, setAdviceSentSuccess] = useState(false);

  // e-Prescription (Rx) Form State
  const [rxDiagnosis, setRxDiagnosis] = useState('Severe Vitamin D Deficiency (E55.9) & Impaired Fasting Glucose (R73.01)');
  const [rxClinicalNotes, setRxClinicalNotes] = useState('Take Vitamin D3 with a fat-containing meal for optimal absorption. Avoid co-administering antacids within 2 hours. Monitor blood pressure weekly.');
  const [rxItems, setRxItems] = useState<PrescriptionItem[]>([
    {
      id: 'med_1',
      medicineName: 'Cholecalciferol (Vitamin D3)',
      dosage: '60,000 IU',
      form: 'Capsule',
      frequency: 'Once weekly on Sundays after breakfast',
      duration: '8 Weeks',
      instructions: 'Take with warm milk or high-fat meal for enhanced bioavailability',
    },
    {
      id: 'med_2',
      medicineName: 'Methylcobalamin (Active B12)',
      dosage: '1,500 mcg',
      form: 'Tablet',
      frequency: 'Once daily in the morning',
      duration: '30 Days',
      instructions: 'Sublingual tablet, dissolve under tongue before swallowing',
    },
  ]);

  // Modal to preview generated Prescription Slip
  const [previewPrescription, setPreviewPrescription] = useState<Prescription | null>(null);
  const [rxSuccessMessage, setRxSuccessMessage] = useState<string | null>(null);

  // Dynamic Patient Triage Queue
  const currentPatientName = currentUser.name || (currentUser.email ? currentUser.email.split('@')[0] : 'Suhas S.');
  const currentPatientEmail = currentUser.email || 'suhas.99015@gmail.com';

  const patientAlerts: PatientTriageAlert[] = [
    {
      patientId: 'curr_patient',
      patientName: currentPatientName,
      patientEmail: currentPatientEmail,
      patientAge: currentUser.age || 38,
      patientGender: currentUser.gender || 'Male',
      bloodGroup: currentUser.bloodGroup || 'O+',
      reportId: reports[0]?.id,
      reportFileName: reports[0]?.fileName || 'Thyrocare_Aarogyam_Complete_Report.pdf',
      labName: reports[0]?.labName || 'Thyrocare Technologies Limited',
      badgeTitle: reports[0]?.labVerification?.badgeTitle || 'Thyrocare Verified Blood Report',
      urgency: metrics.highRiskCount > 0 ? 'high' : metrics.abnormalCount > 0 ? 'moderate' : 'stable',
      criticalBiomarkers: parameters.length > 0
        ? parameters
            .filter((p) => p.riskLevel === 'high' || p.riskLevel === 'moderate')
            .slice(0, 4)
            .map((p) => ({
              name: p.name,
              value: `${p.value} ${p.unit}`,
              refRange: p.referenceRange.text,
              status: p.statusLabel,
              level: p.riskLevel as any,
            }))
        : [
            { name: 'Vitamin D (25-OH)', value: '7.9 ng/mL', refRange: '30.0 - 100.0 ng/mL', status: 'Severe deficiency', level: 'high' },
            { name: 'HbA1c', value: '5.8 %', refRange: '4.0 - 5.6 %', status: 'Pre-diabetic Range', level: 'moderate' },
            { name: 'Vitamin B12', value: '192 pg/mL', refRange: '211 - 911 pg/mL', status: 'Low', level: 'moderate' },
            { name: 'Fasting Blood Sugar', value: '104 mg/dL', refRange: '70 - 99 mg/dL', status: 'Impaired Glucose', level: 'moderate' },
          ],
      aiRiskSummary: 'Critical Vitamin D depletion (< 10 ng/mL) with borderline cardiometabolic glycemic indicators.',
      consultStatus: 'pending_review',
      lastUpdated: '10 minutes ago',
    },
    {
      patientId: 'patient_priya',
      patientName: 'Priya Sharma',
      patientEmail: 'priya.sharma@example.com',
      patientAge: 44,
      patientGender: 'Female',
      bloodGroup: 'B+',
      reportFileName: 'PharmaCare_Lipid_Profile.pdf',
      labName: 'Pharma Care / PharmEasy Diagnostics',
      badgeTitle: 'Pharma Care Verified Blood Report',
      urgency: 'high',
      criticalBiomarkers: [
        { name: 'Total Cholesterol', value: '236 mg/dL', refRange: '< 200 mg/dL', status: 'High', level: 'high' },
        { name: 'LDL Cholesterol', value: '154 mg/dL', refRange: '< 100 mg/dL', status: 'High', level: 'high' },
        { name: 'hs-CRP', value: '3.2 mg/L', refRange: '< 1.0 mg/L', status: 'Inflammation Flag', level: 'high' },
      ],
      aiRiskSummary: 'Cardiovascular risk elevation with atherogenic dyslipidemia and active vascular inflammation marker.',
      consultStatus: 'pending_review',
      lastUpdated: '45 minutes ago',
    },
    {
      patientId: 'patient_marcus',
      patientName: 'Marcus Vance',
      patientEmail: 'marcus.v@example.com',
      patientAge: 52,
      patientGender: 'Male',
      bloodGroup: 'A+',
      reportFileName: 'Labcorp_Metabolic_Followup.pdf',
      labName: 'Labcorp Clinical Laboratories',
      badgeTitle: 'Labcorp Verified Blood Report',
      urgency: 'stable',
      criticalBiomarkers: [
        { name: 'HbA1c', value: '5.4 %', refRange: '4.0 - 5.6 %', status: 'Normal Target', level: 'normal' },
        { name: 'Fasting Glucose', value: '92 mg/dL', refRange: '70 - 99 mg/dL', status: 'Optimal', level: 'normal' },
      ],
      aiRiskSummary: 'Excellent glycemic control follow-up; prediabetic reversal verified by lab tests.',
      consultStatus: 'advice_sent',
      lastUpdated: '2 hours ago',
    },
  ];

  const selectedPatient = patientAlerts.find((p) => p.patientId === selectedPatientId) || patientAlerts[0];

  // Prescription builders
  const handleAddRxItem = () => {
    setRxItems((prev) => [
      ...prev,
      {
        id: `med_${Date.now()}`,
        medicineName: '',
        dosage: '',
        form: 'Tablet',
        frequency: 'Once daily after meals',
        duration: '14 Days',
        instructions: '',
      },
    ]);
  };

  const handleRemoveRxItem = (id: string) => {
    setRxItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleUpdateRxItem = (id: string, field: keyof PrescriptionItem, val: string) => {
    setRxItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: val } : i))
    );
  };

  // Submit Prescription
  const handleGeneratePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (rxItems.length === 0 || !rxItems[0].medicineName.trim()) {
      alert('Please add at least one medication with a valid name.');
      return;
    }

    const newPrescription: Prescription = {
      id: `rx_${Date.now()}`,
      rxNumber: `RX-MM-${Math.floor(100000 + Math.random() * 900000)}`,
      patientId: selectedPatient.patientId,
      patientName: selectedPatient.patientName,
      patientEmail: selectedPatient.patientEmail,
      patientAge: selectedPatient.patientAge,
      patientGender: selectedPatient.patientGender,
      doctorId: activeDoctor.id,
      doctorName: activeDoctor.name,
      doctorTitle: activeDoctor.title,
      doctorSpecialization: activeDoctor.specialization,
      doctorHospital: activeDoctor.hospital,
      doctorLicenseNo: activeDoctor.licenseNo || 'MCI-REG-2012-9841',
      doctorSignatureDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      diagnosis: rxDiagnosis,
      clinicalNotes: rxClinicalNotes,
      items: rxItems,
      refillCount: 1,
      createdAt: new Date().toISOString(),
    };

    onIssuePrescription(newPrescription);
    setPreviewPrescription(newPrescription);
    setRxSuccessMessage(`Digital e-Prescription ${newPrescription.rxNumber} successfully signed & issued to ${selectedPatient.patientName}.`);
    setTimeout(() => setRxSuccessMessage(null), 5000);
  };

  // Submit Medical Advice
  const handleSendMedicalAdvice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adviceTitle.trim() || !adviceText.trim()) return;

    const newAdvice: DoctorAdvice = {
      id: `adv_${Date.now()}`,
      patientId: selectedPatient.patientId,
      patientName: selectedPatient.patientName,
      doctorId: activeDoctor.id,
      doctorName: activeDoctor.name,
      doctorTitle: activeDoctor.title,
      doctorSpecialization: activeDoctor.specialization,
      category: adviceCategory,
      title: adviceTitle,
      adviceText: adviceText,
      urgency: adviceUrgency,
      followUpWeeks: adviceFollowUpWeeks,
      createdAt: new Date().toISOString(),
    };

    onSendAdvice(newAdvice);
    setAdviceSentSuccess(true);
    setTimeout(() => setAdviceSentSuccess(false), 4000);
  };

  // Template Quick Fills
  const applyTemplate = (type: 'vitD' | 'preDiabetes' | 'cardio') => {
    if (type === 'vitD') {
      setAdviceCategory('supplementation');
      setAdviceTitle('Therapeutic Vitamin D3 Repletion Regimen');
      setAdviceText('Clinical recommendation: Initiate Cholecalciferol 60,000 IU once weekly for 8 continuous weeks. Take capsule with lunch or a meal containing healthy fats for optimal absorption. Maintain hydration and schedule 25-OH retesting in 8 weeks.');
      setRxDiagnosis('Severe Vitamin D Deficiency (ICD-10: E55.9)');
      setRxItems([
        {
          id: 'med_v1',
          medicineName: 'Cholecalciferol (Vitamin D3)',
          dosage: '60,000 IU',
          form: 'Capsule',
          frequency: 'Once weekly on Sundays',
          duration: '8 Weeks',
          instructions: 'Take with warm milk or a meal containing healthy dietary fats',
        },
      ]);
    } else if (type === 'preDiabetes') {
      setAdviceCategory('diet');
      setAdviceTitle('Pre-Diabetes Glycemic Reversal Protocol');
      setAdviceText('Target fasting glucose < 100 mg/dL and HbA1c < 5.7%. Shift meals toward low-glycemic, high-soluble-fiber complex carbs (chia seeds, oats, lentils, non-starchy vegetables). Incorporate 30-minute brisk walks following dinner.');
      setRxDiagnosis('Pre-diabetes & Impaired Fasting Glucose (ICD-10: R73.03)');
      setRxItems([
        {
          id: 'med_p1',
          medicineName: 'Metformin Hydrochloride (Extended Release)',
          dosage: '500 mg',
          form: 'Tablet',
          frequency: 'Once daily with dinner',
          duration: '60 Days',
          instructions: 'Swallow whole with food. Avoid skipping meals.',
        },
      ]);
    } else if (type === 'cardio') {
      setAdviceCategory('lifestyle');
      setAdviceTitle('Cardiometabolic Risk Reduction & DASH Protocol');
      setAdviceText('Initiate DASH diet protocol with sodium restriction < 1,800 mg/day. Increase dietary potassium via leafy greens and avocados. Record morning resting blood pressure twice weekly in your MediMind log.');
      setRxDiagnosis('Essential Stage 1 Hypertension (ICD-10: I10)');
      setRxItems([
        {
          id: 'med_c1',
          medicineName: 'Telmisartan',
          dosage: '40 mg',
          form: 'Tablet',
          frequency: 'Once daily in the morning',
          duration: '30 Days',
          instructions: 'Take consistently at the same time each morning',
        },
      ]);
    }
  };

  return (
    <div className="max-w-[1780px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-6">
      {/* Top Doctor Workstation Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-5 sm:p-6 text-white shadow-xl border border-indigo-900/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Active Doctor Profile */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={activeDoctor.avatar}
                alt={activeDoctor.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-400/50 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  {activeDoctor.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-black uppercase tracking-wider bg-indigo-500/80 text-white border border-indigo-400/40">
                  {activeDoctor.title}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Licensed Practitioner
                </span>
              </div>

              <p className="text-xs sm:text-sm text-indigo-200 mt-1 font-medium">
                {activeDoctor.specialization} • {activeDoctor.hospital}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                License: <span className="font-mono text-slate-300">{activeDoctor.licenseNo || 'MCI-REG-2012-9841'}</span> • Provider ID: {activeDoctor.id}
              </p>
            </div>
          </div>

          {/* Practice Controls & Mode Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Switch Doctor Profile Select */}
            <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/15 text-xs">
              <span className="text-[10px] text-indigo-300 block font-semibold uppercase tracking-wider">
                Switch Practitioner:
              </span>
              <select
                value={activeDoctorId}
                onChange={(e) => onSelectDoctor(e.target.value)}
                className="bg-transparent text-white font-bold text-xs focus:outline-none cursor-pointer mt-0.5"
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.id} className="bg-slate-900 text-white">
                    {d.name} ({d.specialization.split('&')[0]})
                  </option>
                ))}
              </select>
            </div>

            {/* Switch back to Patient Portal button */}
            <button
              onClick={onSwitchToPatientView}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md shadow-blue-600/30 flex items-center gap-2 transition-transform active:scale-95"
            >
              <User className="w-4 h-4" />
              <span>Switch to Patient Portal</span>
            </button>
          </div>
        </div>

        {/* Clinical Statistics Strip */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
            <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Critical Triage Alerts</span>
            <span className="text-xl font-black text-rose-400 mt-0.5 block">2 High Priority</span>
            <span className="text-[10px] text-slate-400">Severe Vit D & Lipid risks</span>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
            <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Active Patients Queue</span>
            <span className="text-xl font-black text-white mt-0.5 block">{patientAlerts.length} Monitored</span>
            <span className="text-[10px] text-slate-400">Real-time biometric sync</span>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
            <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Prescriptions Issued</span>
            <span className="text-xl font-black text-emerald-400 mt-0.5 block">{prescriptions.length + 3} Scripts</span>
            <span className="text-[10px] text-slate-400">Digital e-Rx validated</span>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
            <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Clinical Guidance Sent</span>
            <span className="text-xl font-black text-indigo-300 mt-0.5 block">{doctorAdvices.length + 5} Plans</span>
            <span className="text-[10px] text-slate-400">Diet & lifestyle protocols</span>
          </div>
        </div>
      </div>

      {/* Main Clinical Workstation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (5 Cols): Patient Triage Queue & Critical Alerts */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Patient Biometric Triage Queue ({patientAlerts.length})
            </h2>
            <span className="text-xs text-slate-500 font-semibold">Live Monitor</span>
          </div>

          {/* Patient Cards List */}
          <div className="space-y-3">
            {patientAlerts.map((patient) => {
              const isSelected = selectedPatientId === patient.patientId;
              return (
                <div
                  key={patient.patientId}
                  onClick={() => setSelectedPatientId(patient.patientId)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/70 shadow-md ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white shadow-2xs hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shadow-xs shrink-0">
                        {patient.patientName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-sm text-slate-900">{patient.patientName}</h3>
                          {patient.patientId === 'curr_patient' && (
                            <span className="px-1.5 py-0.2 rounded text-[9.5px] font-black bg-blue-100 text-blue-800">
                              YOU (ACTIVE)
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {patient.patientAge} Y • {patient.patientGender} • Blood: {patient.bloodGroup} • {patient.lastUpdated}
                        </p>
                      </div>
                    </div>

                    {/* Urgency Badge */}
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shrink-0 border ${
                        patient.urgency === 'high'
                          ? 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse'
                          : patient.urgency === 'moderate'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {patient.urgency === 'high' ? '🔴 High Alert' : patient.urgency === 'moderate' ? '🟠 Moderate' : '🟢 Stable'}
                    </span>
                  </div>

                  {/* Lab Verification Issuer Badge */}
                  {patient.badgeTitle && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {patient.badgeTitle}
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">
                        {patient.reportFileName}
                      </span>
                    </div>
                  )}

                  {/* Flagged Critical Biomarkers */}
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {patient.criticalBiomarkers.map((bio, bIdx) => (
                      <div
                        key={bIdx}
                        className={`p-1.5 rounded-lg text-[10.5px] font-medium border flex items-center justify-between ${
                          bio.level === 'high'
                            ? 'bg-rose-50/70 border-rose-200 text-rose-900'
                            : bio.level === 'moderate'
                            ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                            : 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        }`}
                      >
                        <span className="truncate pr-1">{bio.name}</span>
                        <span className="font-extrabold font-mono shrink-0">{bio.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* AI Risk Summary Preview */}
                  <p className="mt-2 text-[11px] text-slate-600 italic leading-relaxed">
                    "{patient.aiRiskSummary}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (7 Cols): Clinical Review & Action Center (Send Advice / Issue Rx) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
          {/* Active Review Patient Header */}
          <div className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 font-black text-sm flex items-center justify-center shrink-0">
                {selectedPatient.patientName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-slate-900">
                    Clinical Chart: {selectedPatient.patientName}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    ID: {selectedPatient.patientId}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Email: <span className="font-medium text-slate-700">{selectedPatient.patientEmail}</span> • Lab Source: {selectedPatient.labName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setActiveActionTab('advice')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeActionTab === 'advice'
                    ? 'bg-white text-blue-700 shadow-2xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Send Medical Advice
              </button>
              <button
                onClick={() => setActiveActionTab('prescription')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeActionTab === 'prescription'
                    ? 'bg-blue-600 text-white shadow-2xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. Write Medicine Script (Rx)
              </button>
              <button
                onClick={() => setActiveActionTab('history')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeActionTab === 'history'
                    ? 'bg-white text-blue-700 shadow-2xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                History ({prescriptions.length + doctorAdvices.length})
              </button>
            </div>
          </div>

          {/* Quick 1-Click Clinical Pre-Fill Templates */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
            <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              1-Click Clinical Protocol Templates (Auto-fills advice & medication):
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyTemplate('vitD')}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-blue-400 hover:text-blue-700 font-bold text-slate-700 transition-colors shadow-2xs flex items-center gap-1"
              >
                💊 Vit D3 60,000 IU High-Dose
              </button>
              <button
                type="button"
                onClick={() => applyTemplate('preDiabetes')}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-blue-400 hover:text-blue-700 font-bold text-slate-700 transition-colors shadow-2xs flex items-center gap-1"
              >
                🥗 Pre-Diabetes Reversal & Metformin
              </button>
              <button
                type="button"
                onClick={() => applyTemplate('cardio')}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-blue-400 hover:text-blue-700 font-bold text-slate-700 transition-colors shadow-2xs flex items-center gap-1"
              >
                🫀 DASH Diet & Anti-Hypertensive
              </button>
            </div>
          </div>

          {/* ACTION TAB 1: SEND MEDICAL ADVICE */}
          {activeActionTab === 'advice' && (
            <form onSubmit={handleSendMedicalAdvice} className="space-y-4 animate-in fade-in">
              {adviceSentSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Medical Advice successfully transmitted to {selectedPatient.patientName}! Patient record updated.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1 text-[11px]">
                    Recommendation Category
                  </label>
                  <select
                    value={adviceCategory}
                    onChange={(e) => setAdviceCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
                  >
                    <option value="supplementation">Nutraceutical & Supplementation</option>
                    <option value="diet">Dietary Nutrition Protocol</option>
                    <option value="exercise">Exercise & Physical Activity</option>
                    <option value="lifestyle">Lifestyle & Sleep Hygiene</option>
                    <option value="followup">Diagnostic Re-Test Follow-up</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1 text-[11px]">
                    Clinical Urgency
                  </label>
                  <select
                    value={adviceUrgency}
                    onChange={(e) => setAdviceUrgency(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
                  >
                    <option value="high">High Priority (Immediate Action)</option>
                    <option value="moderate">Moderate Concern (Recommended)</option>
                    <option value="routine">Routine Wellness Guideline</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1 text-[11px]">
                  Clinical Advice Title
                </label>
                <input
                  type="text"
                  value={adviceTitle}
                  onChange={(e) => setAdviceTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                  placeholder="e.g. Therapeutic Vitamin D Repletion & Insulin Sensitivity Protocol"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1 text-[11px]">
                  Detailed Physician Advice & Instructions
                </label>
                <textarea
                  rows={4}
                  value={adviceText}
                  onChange={(e) => setAdviceText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs leading-relaxed"
                  placeholder="Write comprehensive instructions for the patient..."
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-slate-500 font-medium">
                  Follow-up recommended in: <strong className="text-slate-800">{adviceFollowUpWeeks} weeks</strong>
                </div>

                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Advice to Patient</span>
                </button>
              </div>
            </form>
          )}

          {/* ACTION TAB 2: WRITE MEDICINE SCRIPT (E-PRESCRIPTION) */}
          {activeActionTab === 'prescription' && (
            <form onSubmit={handleGeneratePrescription} className="space-y-4 animate-in fade-in">
              {rxSuccessMessage && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{rxSuccessMessage}</span>
                  </div>
                  {previewPrescription && (
                    <button
                      type="button"
                      onClick={() => setPreviewPrescription(previewPrescription)}
                      className="px-2.5 py-1 bg-white border border-emerald-300 rounded-lg text-emerald-800 text-xs font-bold hover:bg-emerald-100"
                    >
                      View Rx Slip
                    </button>
                  )}
                </div>
              )}

              <div>
                <label className="block text-slate-700 font-bold mb-1 text-[11px]">
                  Clinical Diagnosis (ICD-10 / Pathology Rationale)
                </label>
                <input
                  type="text"
                  value={rxDiagnosis}
                  onChange={(e) => setRxDiagnosis(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                  placeholder="e.g. Severe Vitamin D Deficiency & Pre-diabetic Impaired Fasting Glucose"
                  required
                />
              </div>

              {/* Medication Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-slate-700 font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Pill className="w-4 h-4 text-blue-600" />
                    Prescribed Medicines ({rxItems.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddRxItem}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Another Medicine
                  </button>
                </div>

                <div className="space-y-2.5">
                  {rxItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-extrabold text-slate-700 font-mono text-[11px]">
                          Item #{idx + 1}
                        </span>
                        {rxItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveRxItem(item.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="Remove Medicine"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                            Medicine Brand / Generic Name *
                          </label>
                          <input
                            type="text"
                            value={item.medicineName}
                            onChange={(e) => handleUpdateRxItem(item.id, 'medicineName', e.target.value)}
                            placeholder="e.g. Cholecalciferol (Vitamin D3) / Metformin ER"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                            Dosage (mg / IU)
                          </label>
                          <input
                            type="text"
                            value={item.dosage}
                            onChange={(e) => handleUpdateRxItem(item.id, 'dosage', e.target.value)}
                            placeholder="e.g. 60,000 IU / 500 mg"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium text-xs"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Form</label>
                          <select
                            value={item.form}
                            onChange={(e) => handleUpdateRxItem(item.id, 'form', e.target.value as any)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          >
                            <option value="Capsule">Capsule</option>
                            <option value="Tablet">Tablet</option>
                            <option value="Syrup">Syrup</option>
                            <option value="Drops">Drops</option>
                            <option value="Injection">Injection</option>
                            <option value="Sachet">Sachet</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Frequency</label>
                          <input
                            type="text"
                            value={item.frequency}
                            onChange={(e) => handleUpdateRxItem(item.id, 'frequency', e.target.value)}
                            placeholder="e.g. Once weekly / Twice daily"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Duration</label>
                          <input
                            type="text"
                            value={item.duration}
                            onChange={(e) => handleUpdateRxItem(item.id, 'duration', e.target.value)}
                            placeholder="e.g. 8 Weeks / 30 Days"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                          Patient Instructions / Timing Notes
                        </label>
                        <input
                          type="text"
                          value={item.instructions}
                          onChange={(e) => handleUpdateRxItem(item.id, 'instructions', e.target.value)}
                          placeholder="e.g. Take with high-fat meal for optimal absorption"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1 text-[11px]">
                  Clinical Precautions & Physician Instructions
                </label>
                <textarea
                  rows={2}
                  value={rxClinicalNotes}
                  onChange={(e) => setRxClinicalNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  placeholder="Precautions regarding contraindications, food interactions, or blood monitoring..."
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  Practitioner Digital Signature: <strong>{activeDoctor.name} ({activeDoctor.licenseNo || 'MCI-REG-2012-9841'})</strong>
                </div>

                <button
                  type="submit"
                  className="py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/25 flex items-center gap-2 transition-all active:scale-95"
                >
                  <Pill className="w-4 h-4" />
                  <span>Sign & Issue Digital e-Prescription (Rx)</span>
                </button>
              </div>
            </form>
          )}

          {/* ACTION TAB 3: ISSUED SCRIPTS & ADVICE HISTORY */}
          {activeActionTab === 'history' && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                Issued Medical Prescriptions & Advice for {selectedPatient.patientName}
              </h3>

              {prescriptions.length === 0 && doctorAdvices.length === 0 ? (
                <div className="p-8 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <FileText className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                  <p className="text-xs font-semibold">No prescriptions or advice issued yet for this patient.</p>
                  <p className="text-[11px] mt-0.5">Use tabs 1 or 2 above to create a digital prescription or guidance plan.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Prescriptions List */}
                  {prescriptions.map((rx) => (
                    <div
                      key={rx.id}
                      className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-emerald-800 text-xs">{rx.rxNumber}</span>
                          <span className="px-2 py-0.5 rounded-full text-[9.5px] font-black bg-emerald-600 text-white uppercase">
                            ✓ Issued Rx
                          </span>
                        </div>
                        <p className="font-bold text-slate-900 mt-1">{rx.diagnosis}</p>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          {rx.items.length} Medications • Issued by {rx.doctorName} on {rx.doctorSignatureDate}
                        </p>
                      </div>

                      <button
                        onClick={() => setPreviewPrescription(rx)}
                        className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 font-bold rounded-xl hover:bg-emerald-100 flex items-center gap-1.5 shadow-2xs self-start sm:self-auto shrink-0"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View / Print Rx Slip</span>
                      </button>
                    </div>
                  ))}

                  {/* Advices List */}
                  {doctorAdvices.map((adv) => (
                    <div
                      key={adv.id}
                      className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-blue-900">{adv.title}</span>
                        <span className="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-blue-100 text-blue-800 uppercase">
                          {adv.category}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-relaxed font-medium mt-1">
                        {adv.adviceText}
                      </p>
                      <p className="text-[10.5px] text-slate-400 mt-2">
                        Transmitted by {adv.doctorName} ({adv.doctorSpecialization})
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Prescription Slip Modal (Printable/Downloadable) */}
      <PrescriptionSlipModal
        prescription={previewPrescription}
        isOpen={Boolean(previewPrescription)}
        onClose={() => setPreviewPrescription(null)}
      />
    </div>
  );
};
