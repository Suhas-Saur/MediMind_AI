import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { LandingPageView } from './pages/LandingPageView';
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
import { Doctor, Appointment, Prescription, DoctorAdvice, PortalNotification } from './types/doctor';

// Initial Clinical Prescriptions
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
  // Navigation State & Role Switching (Patient vs Doctor) - Starts at Introductory Home Page
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile' | 'doctor-dashboard'>('home');
  const [userRole, setUserRole] = useState<'patient' | 'doctor'>('patient');
  const [activeDoctorId, setActiveDoctorId] = useState<string>('doc_khan');

  // INDEPENDENT AUTHENTICATION STATE: Patient vs Doctor
  const [patientUser, setPatientUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('medimind_google_user') || localStorage.getItem('medimind_user_profile');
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

  const [doctorUser, setDoctorUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('medimind_doctor_user');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      id: 'doc_ayesha_khan',
      name: 'Dr. Ayesha Khan',
      email: 'dr.ayesha.khan@medimind.clinic',
      age: 41,
      gender: 'Female',
      bloodGroup: 'B+',
      height: '5\' 6"',
      weight: '62 kg',
      bmi: 21.8,
      phone: '+1 (555) 349-1100',
      emergencyContact: '',
      knownConditions: [],
      allergies: [],
      authProvider: 'google',
      isSignedIn: false, // Individual doctor sign-in required!
      avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    };
  });

  // REAL-TIME CROSS-PORTAL NOTIFICATIONS (Starts empty; populates ONLY after alerts/scripts are sent!)
  const [patientNotifications, setPatientNotifications] = useState<PortalNotification[]>([]);
  const [doctorNotifications, setDoctorNotifications] = useState<PortalNotification[]>([]);

  // Health data states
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
  const [googleModalRole, setGoogleModalRole] = useState<'patient' | 'doctor'>('patient');

  // Active doctor
  const activeDoctor = useMemo(
    () => doctors.find((d) => d.id === activeDoctorId) || doctors[0],
    [doctors, activeDoctorId]
  );

  // Unread notification counts
  const unreadPatientAlertsCount = useMemo(
    () => patientNotifications.filter((n) => n.unread).length,
    [patientNotifications]
  );

  const unreadDoctorAlertsCount = useMemo(
    () => doctorNotifications.filter((n) => n.unread).length,
    [doctorNotifications]
  );

  // Portal Switcher Handler with Individual Sign-In Requirement
  const handleSwitchRole = (newRole: 'patient' | 'doctor') => {
    if (newRole === 'doctor') {
      if (!doctorUser.isSignedIn) {
        // Require Google Sign-In as Doctor first!
        setGoogleModalRole('doctor');
        setGoogleModalOpen(true);
        return;
      }
      setUserRole('doctor');
      setActiveTab('doctor-dashboard');
    } else {
      setUserRole('patient');
      if (activeTab === 'doctor-dashboard') {
        setActiveTab('dashboard');
      }
    }
  };

  // Google Sign-In handlers for individual Patient vs Doctor
  const handleSignInSuccess = (userProfile: UserProfile, role: 'patient' | 'doctor') => {
    if (role === 'doctor') {
      setDoctorUser(userProfile);
      setUserRole('doctor');
      setActiveTab('doctor-dashboard');
      try {
        localStorage.setItem('medimind_doctor_user', JSON.stringify(userProfile));
      } catch {}
    } else {
      setPatientUser(userProfile);
      setUserRole('patient');
      if (activeTab === 'home') {
        setActiveTab('dashboard');
      }
      try {
        localStorage.setItem('medimind_user_profile', JSON.stringify(userProfile));
        localStorage.setItem('medimind_google_user', JSON.stringify(userProfile));
      } catch {}
    }
  };

  const handlePatientSignOut = () => {
    setPatientUser(defaultUserProfile);
    try {
      localStorage.removeItem('medimind_google_user');
      localStorage.removeItem('medimind_user_profile');
    } catch {}
  };

  const handleDoctorSignOut = () => {
    setDoctorUser((prev) => ({ ...prev, isSignedIn: false }));
    try {
      localStorage.removeItem('medimind_doctor_user');
    } catch {}
    setUserRole('patient');
    setActiveTab('home');
  };

  // Notification action handlers
  const handleNotificationClick = (notif: PortalNotification) => {
    if (notif.recipientRole === 'patient') {
      setPatientNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
      );
      if (notif.actionTab) {
        setUserRole('patient');
        setActiveTab(notif.actionTab);
      }
    } else {
      setDoctorNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
      );
      if (notif.actionTab) {
        setUserRole('doctor');
        setActiveTab(notif.actionTab);
      }
    }
  };

  const handleMarkAllNotificationsRead = () => {
    if (userRole === 'patient') {
      setPatientNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    } else {
      setDoctorNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    }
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

    // SIMULTANEOUS CROSS-PORTAL ALERT DISPATCHED TO DOCTOR QUEUE:
    const newDocAlert: PortalNotification = {
      id: `notif_doc_demo_${Date.now()}`,
      recipientRole: 'doctor',
      title: `🚨 Urgent Patient Triage Alert: ${patientUser.name || 'Suhas S.'}`,
      desc: `Critical biomarkers flagged: Vitamin D (7.9 ng/mL - Severe Deficiency), BP (134/86 mmHg - Stage 1). Report: Thyrocare Comprehensive Panel.`,
      time: 'Just now',
      type: 'alert',
      unread: true,
      actionTab: 'doctor-dashboard',
      patientId: patientUser.id,
      senderName: patientUser.name || 'Suhas S.',
      meta: {
        reportName: 'Thyrocare Comprehensive Panel',
        biomarkerName: 'Vitamin D (25-OH)',
      },
    };
    setDoctorNotifications((prev) => [newDocAlert, ...prev]);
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

    // SIMULTANEOUS CROSS-PORTAL ALERT TO DOCTOR:
    const criticalBiomarkers = newParams.filter(
      (p) => p.status === 'severe_deficiency' || p.status === 'critical_high' || p.riskLevel === 'high'
    );

    const docAlert: PortalNotification = {
      id: `notif_doc_rep_${Date.now()}`,
      recipientRole: 'doctor',
      title: `🚨 Urgent Patient Triage Alert: ${patientUser.name || 'Patient'}`,
      desc: criticalBiomarkers.length > 0
        ? `${patientUser.name || 'Patient'} uploaded ${report.fileName} (${report.labName || 'Verified Lab'}). Critical biomarkers: ${criticalBiomarkers.map((c) => `${c.name}: ${c.value} ${c.unit}`).join(', ')}.`
        : `${patientUser.name || 'Patient'} uploaded ${report.fileName} (${report.labName || 'Verified Lab'}) with ${newParams.length} extracted parameters ready for clinical evaluation.`,
      time: 'Just now',
      type: 'alert',
      unread: true,
      actionTab: 'doctor-dashboard',
      patientId: patientUser.id,
      senderName: patientUser.name || 'Patient',
      meta: {
        reportName: report.fileName,
      },
    };
    setDoctorNotifications((prev) => [docAlert, ...prev]);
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

  // ========================================================
  // SIMULTANEOUS CROSS-PORTAL PRESCRIPTION & ADVICE TRANSMISSION
  // ========================================================
  const handleIssuePrescription = (newPrescription: Prescription) => {
    setPrescriptions((prev) => [newPrescription, ...prev]);

    // SIMULTANEOUS NOTIFICATION TO PATIENT:
    const patientAlert: PortalNotification = {
      id: `notif_pt_rx_${Date.now()}`,
      recipientRole: 'patient',
      title: `💊 Official e-Prescription (Rx) Issued: ${newPrescription.rxNumber}`,
      desc: `${newPrescription.doctorName} prescribed ${newPrescription.items.map((i) => i.medicineName).join(', ')} for ${newPrescription.diagnosis}. Click to view Rx slip.`,
      time: 'Just now',
      type: 'rx',
      unread: true,
      actionTab: 'records',
      doctorId: newPrescription.doctorId,
      senderName: newPrescription.doctorName,
      meta: {
        rxNumber: newPrescription.rxNumber,
      },
    };
    setPatientNotifications((prev) => [patientAlert, ...prev]);
  };

  const handleSendAdvice = (newAdvice: DoctorAdvice) => {
    setDoctorAdvices((prev) => [newAdvice, ...prev]);

    // SIMULTANEOUS NOTIFICATION TO PATIENT:
    const patientAlert: PortalNotification = {
      id: `notif_pt_adv_${Date.now()}`,
      recipientRole: 'patient',
      title: `🩺 Medical Advice: ${newAdvice.title}`,
      desc: `${newAdvice.doctorName} (${newAdvice.doctorSpecialization}) sent clinical guidance: "${newAdvice.adviceText.slice(0, 95)}..."`,
      time: 'Just now',
      type: 'advice',
      unread: true,
      actionTab: 'records',
      doctorId: newAdvice.doctorId,
      senderName: newAdvice.doctorName,
      meta: {
        adviceTitle: newAdvice.title,
      },
    };
    setPatientNotifications((prev) => [patientAlert, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-8 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Interactive Top Navigation Bar (With Patient/Doctor Switcher) */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        onSwitchRole={handleSwitchRole}
        activeDoctorName={doctorUser.isSignedIn ? doctorUser.name : activeDoctor.name}
        activeDoctorTitle={activeDoctor.title}
        user={patientUser}
        doctorUser={doctorUser}
        metrics={metrics}
        parameters={parameters}
        risks={risks}
        notifications={userRole === 'patient' ? patientNotifications : doctorNotifications}
        unreadNotificationsCount={userRole === 'patient' ? unreadPatientAlertsCount : unreadDoctorAlertsCount}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        onNotificationClick={handleNotificationClick}
        onOpenBooking={() => handleOpenBooking()}
        onOpenGoogleSignIn={() => {
          setGoogleModalRole('patient');
          setGoogleModalOpen(true);
        }}
        onOpenDoctorGoogleSignIn={() => {
          setGoogleModalRole('doctor');
          setGoogleModalOpen(true);
        }}
        onSignOut={userRole === 'patient' ? handlePatientSignOut : handleDoctorSignOut}
      />

      {/* Main View Display */}
      <main className="flex-1">
        {/* 1. INTRODUCTORY HOME PAGE */}
        {activeTab === 'home' && (
          <LandingPageView
            onEnterPatientPortal={() => {
              setUserRole('patient');
              setActiveTab('dashboard');
            }}
            onEnterDoctorPortal={() => {
              if (!doctorUser.isSignedIn) {
                setGoogleModalRole('doctor');
                setGoogleModalOpen(true);
              } else {
                setUserRole('doctor');
                setActiveTab('doctor-dashboard');
              }
            }}
            onOpenPatientGoogleSignIn={() => {
              setGoogleModalRole('patient');
              setGoogleModalOpen(true);
            }}
            onOpenDoctorGoogleSignIn={() => {
              setGoogleModalRole('doctor');
              setGoogleModalOpen(true);
            }}
            patientUser={patientUser}
            doctorUser={doctorUser}
            unreadPatientAlertsCount={unreadPatientAlertsCount}
            unreadDoctorAlertsCount={unreadDoctorAlertsCount}
          />
        )}

        {/* 2. DOCTOR PORTAL DASHBOARD */}
        {activeTab !== 'home' && (userRole === 'doctor' || activeTab === 'doctor-dashboard') && (
          <DoctorDashboardView
            doctors={doctors}
            activeDoctorId={activeDoctorId}
            onSelectDoctor={setActiveDoctorId}
            currentUser={patientUser}
            parameters={parameters}
            reports={reports}
            metrics={metrics}
            prescriptions={prescriptions}
            doctorAdvices={doctorAdvices}
            onIssuePrescription={handleIssuePrescription}
            onSendAdvice={handleSendAdvice}
            onSwitchToPatientView={() => handleSwitchRole('patient')}
          />
        )}

        {/* 3. PATIENT PORTAL VIEWS */}
        {activeTab !== 'home' && userRole === 'patient' && activeTab !== 'doctor-dashboard' && (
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
                userName={patientUser.name}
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
                user={patientUser}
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
                user={patientUser}
                reports={reports}
                appointments={appointments}
                onUpdateUser={setPatientUser}
                onOpenGoogleSignIn={() => {
                  setGoogleModalRole('patient');
                  setGoogleModalOpen(true);
                }}
                onSignOut={handlePatientSignOut}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={(t) => {
          if (t === 'home') {
            setActiveTab('home');
          } else if (userRole === 'doctor') {
            setActiveTab('doctor-dashboard');
          } else {
            setActiveTab(t);
          }
        }}
        userRole={userRole}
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
        user={patientUser}
        metrics={metrics}
        risks={risks}
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
      />

      {/* 3. Live Doctor Chat Modal */}
      <DoctorChatModal
        doctor={activeChatDoctor}
        activeReport={activeReport}
        userName={patientUser.name}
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
        userName={patientUser.name}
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

      {/* 7. Google Sign-In Modal (Dual Role Support: Patient vs Doctor) */}
      <GoogleSignInModal
        isOpen={googleModalOpen}
        onClose={() => setGoogleModalOpen(false)}
        onSignInSuccess={handleSignInSuccess}
        role={googleModalRole}
      />
    </div>
  );
}

export default App;
