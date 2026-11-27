import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DashboardView } from './pages/DashboardView';
import { HealthRecordsView } from './pages/HealthRecordsView';
import { AnalyticsView } from './pages/AnalyticsView';
import { DoctorConsultationView } from './pages/DoctorConsultationView';
import { UserProfileView } from './pages/UserProfileView';
import { DoctorDashboardView } from './pages/DoctorDashboardView';

import { ExtractionReviewModal } from './components/ExtractionReviewModal';
import { ReportViewerModal } from './components/ReportViewerModal';
import { DoctorChatModal } from './components/DoctorChatModal';
import { VideoConsultationModal } from './components/VideoConsultationModal';
import { AppointmentSchedulerModal } from './components/AppointmentSchedulerModal';
import { ParameterDetailModal } from './components/ParameterDetailModal';
import { GoogleSignInModal } from './components/GoogleSignInModal';

import {
  defaultUserProfile,
  demoUserProfile,
  initialHealthParameters,
  demoReportsList,
} from './data/demoHealthData';
import { demoDoctors, initialAppointments } from './data/demoDoctors';
import {
  calculateSummaryMetrics,
  generateAIRiskAnalysis,
  generateHealthRecommendations,
} from './services/healthAnalysis';
import { ExtractedReportResult } from './services/reportExtraction';
import { HealthParameter, HealthReport, UserProfile } from './types/health';
import { Doctor, Appointment, Prescription, DoctorAdvice } from './types/doctor';

// Initial e-Prescriptions for Clinical Workflow Demo
const initialPrescriptions: Prescription[] = [
  {
    id: 'rx_demo_1',
    rxNumber: 'RX-MM-749201',
    patientId: 'curr_patient',
    patientName: 'Suhas S.',
    patientEmail: 'suhas.99015@gmail.com',
    patientAge: 38,
    patientGender: 'Male',
    doctorId: 'doc_khan',
    doctorName: 'Dr. Ayesha Khan',
    doctorTitle: 'MD, FACC',
    doctorSpecialization: 'Cardiologist & Preventative Medicine',
    doctorHospital: 'Apex Heart & Vascular Institute',
    doctorLicenseNo: 'MCI-REG-2012-9841',
    doctorSignatureDate: 'Nov 27, 2026',
    diagnosis: 'Severe Vitamin D Deficiency (E55.9) & Stage 1 Systolic Hypertension (I10)',
    clinicalNotes: 'Take Vitamin D3 with a fat-containing meal for maximum intestinal absorption. Log resting blood pressure twice weekly.',
    items: [
      {
        id: 'med_init_1',
        medicineName: 'Cholecalciferol (Vitamin D3)',
        dosage: '60,000 IU',
        form: 'Capsule',
        frequency: 'Once weekly on Sundays',
        duration: '8 Weeks',
        instructions: 'Take with warm milk or after main meal',
      },
      {
        id: 'med_init_2',
        medicineName: 'Methylcobalamin (Active B12)',
        dosage: '1,500 mcg',
        form: 'Tablet',
        frequency: 'Once daily after breakfast',
        duration: '30 Days',
        instructions: 'Sublingual tablet, dissolve under tongue',
      },
    ],
    refillCount: 1,
    createdAt: new Date().toISOString(),
  },
];

const initialDoctorAdvices: DoctorAdvice[] = [
  {
    id: 'adv_demo_1',
    patientId: 'curr_patient',
    patientName: 'Suhas S.',
    doctorId: 'doc_khan',
    doctorName: 'Dr. Ayesha Khan',
    doctorTitle: 'MD, FACC',
    doctorSpecialization: 'Cardiologist & Preventative Medicine',
    category: 'supplementation',
    title: 'Vitamin D3 60,000 IU Repletion & Cardiometabolic Plan',
    adviceText: 'Due to severe Vitamin D depletion (7.9 ng/mL) and borderline glycemic markers (HbA1c 5.8%), please follow the 8-week weekly 60,000 IU regimen. Pair this with 30-minute daily Zone 2 brisk walks post-dinner to enhance cellular glucose uptake. Re-check 25-OH Vitamin D in 8 weeks.',
    urgency: 'high',
    followUpWeeks: 8,
    createdAt: new Date().toISOString(),
  },
];

export function App() {
  // Navigation State & Role Switching (Patient vs Doctor)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile' | 'doctor-dashboard'>('dashboard');
  const [userRole, setUserRole] = useState<'patient' | 'doctor'>('patient');
  const [activeDoctorId, setActiveDoctorId] = useState<string>('doc_khan');

  // Application Data State - Defaults to clean empty state before user upload
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('medimind_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.name && (parsed.name.includes('Johnathan') || parsed.name.includes('Miller') || parsed.id === 'usr_001')) {
          localStorage.removeItem('medimind_user_profile');
          localStorage.removeItem('medimind_google_user');
          return defaultUserProfile;
        }
        return parsed;
      }
    } catch {}
    return defaultUserProfile;
  });

  const [reports, setReports] = useState<HealthReport[]>([]);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [parameters, setParameters] = useState<HealthParameter[]>([]);
  const [doctors] = useState<Doctor[]>(demoDoctors);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(initialPrescriptions);
  const [doctorAdvices, setDoctorAdvices] = useState<DoctorAdvice[]>(initialDoctorAdvices);

  // Modals State
  const [extractionModalOpen, setExtractionModalOpen] = useState(false);
  const [currentExtractionResult, setCurrentExtractionResult] = useState<ExtractedReportResult | null>(null);

  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedReportForPreview, setSelectedReportForPreview] = useState<HealthReport | null>(null);

  const [chatModalOpen, setChatModalOpen] = useState(false);
  const [activeChatDoctor, setActiveChatDoctor] = useState<Doctor | null>(null);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideoDoctor, setActiveVideoDoctor] = useState<Doctor | null>(null);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [activeBookingDoctor, setActiveBookingDoctor] = useState<Doctor | null>(null);

  const [paramDetailModalOpen, setParamDetailModalOpen] = useState(false);
  const [selectedParamForDetail, setSelectedParamForDetail] = useState<HealthParameter | null>(null);

  const [googleModalOpen, setGoogleModalOpen] = useState(false);

  // Active doctor
  const activeDoctor = useMemo(
    () => doctors.find((d) => d.id === activeDoctorId) || doctors[0],
    [doctors, activeDoctorId]
  );

  // Role Switcher Handler
  const handleSwitchRole = (newRole: 'patient' | 'doctor') => {
    setUserRole(newRole);
    if (newRole === 'doctor') {
      setActiveTab('doctor-dashboard');
    } else {
      setActiveTab('dashboard');
    }
  };

  // Google Sign-In handlers
  const handleSignInSuccess = (googleUser: UserProfile) => {
    setUser(googleUser);
    try {
      localStorage.setItem('medimind_user_profile', JSON.stringify(googleUser));
    } catch {}
  };

  const handleSignOut = () => {
    setUser(defaultUserProfile);
    try {
      localStorage.removeItem('medimind_google_user');
      localStorage.removeItem('medimind_user_profile');
    } catch {}
  };

  // Dynamically calculate clinical metrics & risks
  const metrics = useMemo(() => calculateSummaryMetrics(parameters), [parameters]);
  const risks = useMemo(() => generateAIRiskAnalysis(parameters), [parameters]);
  const recommendations = useMemo(() => generateHealthRecommendations(parameters), [parameters]);

  // Demo loader and dashboard reset controls
  const handleLoadDemoReport = () => {
    setReports(demoReportsList);
    setActiveReportId('rep_001');
    setParameters(initialHealthParameters);
  };

  const handleClearDashboard = () => {
    setReports([]);
    setActiveReportId(null);
    setParameters([]);
  };

  // Current active report
  const activeReport = useMemo(
    () => reports.find((r) => r.id === activeReportId) || reports[0] || null,
    [reports, activeReportId]
  );

  // Handlers
  const handleSelectReport = (reportId: string) => {
    setActiveReportId(reportId);
    const selected = reports.find((r) => r.id === reportId);
    if (selected && selected.parameters.length > 0) {
      setParameters(selected.parameters);
    }
  };

  const handleReportExtracted = (result: ExtractedReportResult) => {
    setCurrentExtractionResult(result);
    setExtractionModalOpen(true);
  };

  const handleSaveExtractedParameters = (report: HealthReport, newParams: HealthParameter[]) => {
    setReports((prev) => [report, ...prev]);
    setActiveReportId(report.id);
    setParameters(newParams);
  };

  const handleDeleteReport = (reportId: string) => {
    setReports((prev) => {
      const remaining = prev.filter((r) => r.id !== reportId);
      if (activeReportId === reportId) {
        if (remaining.length > 0) {
          setActiveReportId(remaining[0].id);
          setParameters(remaining[0].parameters);
        } else {
          setActiveReportId(null);
          setParameters([]);
        }
      }
      return remaining;
    });
  };

  const handlePreviewReport = (report: HealthReport) => {
    setSelectedReportForPreview(report);
    setPreviewModalOpen(true);
  };

  const handleAddOrUpdateParameters = (newParams: HealthParameter[]) => {
    setParameters((prev) => {
      const existingMap = new Map(prev.map((p) => [p.name.toLowerCase(), p]));
      newParams.forEach((np) => {
        existingMap.set(np.name.toLowerCase(), np);
      });
      return Array.from(existingMap.values());
    });
  };

  const handleClickParameterDetails = (param: HealthParameter) => {
    setSelectedParamForDetail(param);
    setParamDetailModalOpen(true);
  };

  const handleOpenDoctorChat = (doctor?: Doctor) => {
    setActiveChatDoctor(doctor || doctors[0]);
    setChatModalOpen(true);
  };

  const handleOpenVideo = (doctor?: Doctor) => {
    setActiveVideoDoctor(doctor || doctors[0]);
    setVideoModalOpen(true);
  };

  const handleOpenBooking = (doctor?: Doctor) => {
    setActiveBookingDoctor(doctor || doctors[0]);
    setBookingModalOpen(true);
  };

  const handleBookAppointment = (appointment: Appointment) => {
    setAppointments((prev) => [appointment, ...prev]);
  };

  const handleConsultDoctorFromParam = (param: HealthParameter) => {
    const isEndo = param.category === 'vitamins' || param.category === 'blood_sugar';
    const chosenDoc = isEndo ? doctors[1] || doctors[0] : doctors[0];
    handleOpenDoctorChat(chosenDoc);
  };

  // Prescription & Advice handlers
  const handleIssuePrescription = (newPrescription: Prescription) => {
    setPrescriptions((prev) => [newPrescription, ...prev]);
  };

  const handleSendAdvice = (newAdvice: DoctorAdvice) => {
    setDoctorAdvices((prev) => [newAdvice, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-8 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Interactive Top Navigation Bar (With Patient/Doctor Switcher) */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        onSwitchRole={handleSwitchRole}
        activeDoctorName={activeDoctor.name}
        activeDoctorTitle={activeDoctor.title}
        user={user}
        metrics={metrics}
        parameters={parameters}
        risks={risks}
        onOpenBooking={() => handleOpenBooking()}
        onOpenGoogleSignIn={() => setGoogleModalOpen(true)}
        onSignOut={handleSignOut}
      />

      {/* Main View Display */}
      <main className="flex-1">
        {/* DOCTOR PORTAL DASHBOARD */}
        {userRole === 'doctor' || activeTab === 'doctor-dashboard' ? (
          <DoctorDashboardView
            doctors={doctors}
            activeDoctorId={activeDoctorId}
            onSelectDoctor={setActiveDoctorId}
            currentUser={user}
            parameters={parameters}
            reports={reports}
            metrics={metrics}
            prescriptions={prescriptions}
            doctorAdvices={doctorAdvices}
            onIssuePrescription={handleIssuePrescription}
            onSendAdvice={handleSendAdvice}
            onSwitchToPatientView={() => handleSwitchRole('patient')}
          />
        ) : (
          /* PATIENT PORTAL VIEWS */
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                reports={reports}
                activeReportId={activeReportId}
                parameters={parameters}
                metrics={metrics}
                risks={risks}
                recommendations={recommendations}
                doctors={doctors}
                userName={user.name}
                onSelectReport={handleSelectReport}
                onReportExtracted={handleReportExtracted}
                onPreviewReport={handlePreviewReport}
                onDeleteReport={handleDeleteReport}
                onAddOrUpdateParameters={handleAddOrUpdateParameters}
                onClickParameterDetails={handleClickParameterDetails}
                onOpenDoctorChat={handleOpenDoctorChat}
                onOpenVideo={handleOpenVideo}
                onOpenBooking={handleOpenBooking}
                onLoadDemoReport={handleLoadDemoReport}
                onClearDashboard={handleClearDashboard}
              />
            )}

            {activeTab === 'records' && (
              <HealthRecordsView
                reports={reports}
                parameters={parameters}
                user={user}
                metrics={metrics}
                risks={risks}
                prescriptions={prescriptions}
                doctorAdvices={doctorAdvices}
                activeReportId={activeReportId || undefined}
                onPreviewReport={handlePreviewReport}
                onDeleteReport={handleDeleteReport}
                onSelectReport={handleSelectReport}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView
                parameters={parameters}
                reports={reports}
                metrics={metrics}
              />
            )}

            {activeTab === 'doctors' && (
              <DoctorConsultationView
                doctors={doctors}
                appointments={appointments}
                onOpenDoctorChat={handleOpenDoctorChat}
                onOpenVideo={handleOpenVideo}
                onOpenBooking={handleOpenBooking}
              />
            )}

            {activeTab === 'profile' && (
              <UserProfileView
                user={user}
                reports={reports}
                appointments={appointments}
                onUpdateUser={setUser}
                onOpenGoogleSignIn={() => setGoogleModalOpen(true)}
                onSignOut={handleSignOut}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        activeTab={activeTab === 'doctor-dashboard' ? 'doctors' : activeTab}
        setActiveTab={(t) => {
          if (userRole === 'doctor') {
            setActiveTab('doctor-dashboard');
          } else {
            setActiveTab(t);
          }
        }}
      />

      {/* ======================================================== */}
      {/* MODAL DIALOGS */}
      {/* ======================================================== */}

      {/* 1. Extraction Review Modal */}
      <ExtractionReviewModal
        extractionResult={currentExtractionResult}
        isOpen={extractionModalOpen}
        onClose={() => setExtractionModalOpen(false)}
        onSaveParameters={handleSaveExtractedParameters}
      />

      {/* 2. Original Report PDF Viewer Modal */}
      <ReportViewerModal
        report={selectedReportForPreview}
        user={user}
        metrics={metrics}
        risks={risks}
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
      />

      {/* 3. Live Doctor Chat Modal */}
      <DoctorChatModal
        doctor={activeChatDoctor}
        activeReport={activeReport}
        userName={user.name}
        isOpen={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
        onStartVideo={handleOpenVideo}
        onOpenBooking={handleOpenBooking}
      />

      {/* 4. Telehealth Video Consultation Modal */}
      <VideoConsultationModal
        doctor={activeVideoDoctor}
        activeReport={activeReport}
        parameters={parameters}
        userName={user.name}
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />

      {/* 5. Appointment Scheduler Modal */}
      <AppointmentSchedulerModal
        doctors={doctors}
        selectedDoctor={activeBookingDoctor}
        activeReport={activeReport}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onBookAppointment={handleBookAppointment}
      />

      {/* 6. Parameter Detail Modal */}
      <ParameterDetailModal
        parameter={selectedParamForDetail}
        isOpen={paramDetailModalOpen}
        onClose={() => setParamDetailModalOpen(false)}
        onConsultDoctor={handleConsultDoctorFromParam}
      />

      {/* 7. Google Sign-In & Limited Access Permission Modal */}
      <GoogleSignInModal
        isOpen={googleModalOpen}
        onClose={() => setGoogleModalOpen(false)}
        onSignInSuccess={handleSignInSuccess}
      />
    </div>
  );
}

export default App;
