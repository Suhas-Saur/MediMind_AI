import React, { useState } from 'react';
import {
  Activity,
  FileText,
  BarChart3,
  Stethoscope,
  Bell,
  HelpCircle,
  Download,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  X,
  User,
  ShieldCheck,
  Home,
  Pill,
  CheckCheck,
} from 'lucide-react';
import { UserProfile, SummaryMetrics, HealthParameter, AIHealthRisk } from '../types/health';
import { PortalNotification } from '../types/doctor';
import { exportHealthSummaryPDF } from '../services/pdfExport';

interface NavbarProps {
  activeTab: 'home' | 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile' | 'doctor-dashboard';
  setActiveTab: (tab: 'home' | 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile' | 'doctor-dashboard') => void;
  userRole: 'patient' | 'doctor';
  onSwitchRole: (role: 'patient' | 'doctor') => void;
  activeDoctorName?: string;
  activeDoctorTitle?: string;
  user: UserProfile;
  doctorUser?: UserProfile;
  metrics: SummaryMetrics;
  parameters: HealthParameter[];
  risks: AIHealthRisk[];
  notifications: PortalNotification[];
  unreadNotificationsCount: number;
  onMarkAllNotificationsRead: () => void;
  onNotificationClick: (notif: PortalNotification) => void;
  onOpenBooking: () => void;
  onOpenGoogleSignIn?: () => void;
  onOpenDoctorGoogleSignIn?: () => void;
  onSignOut?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  onSwitchRole,
  activeDoctorName = 'Dr. Ayesha Khan',
  activeDoctorTitle = 'MD, FACC',
  user,
  doctorUser,
  metrics,
  parameters,
  risks,
  notifications,
  unreadNotificationsCount,
  onMarkAllNotificationsRead,
  onNotificationClick,
  onOpenBooking,
  onOpenGoogleSignIn,
  onOpenDoctorGoogleSignIn,
  onSignOut,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const handleExportPDF = () => {
    exportHealthSummaryPDF(user, parameters, metrics, risks);
  };

  const getInitials = (name?: string, email?: string): string => {
    if (name && name.trim()) {
      const parts = name.trim().split(/\s+/);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      }
      return parts[0].slice(0, 2).toUpperCase();
    }
    if (email && email.trim()) {
      return email.trim().slice(0, 2).toUpperCase();
    }
    return 'PT';
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-2xs">
      <div className="max-w-[1780px] w-full mx-auto px-2.5 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-15 gap-1.5 sm:gap-2.5">
          {/* Brand Logo & Compact Tagline */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2 text-left group transition-transform focus:outline-none"
              title="Return to MediMind AI Home"
            >
              <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform shrink-0">
                <Activity className="w-4 h-4" />
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">MediMind</span>
                  <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 tracking-wide">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 hidden 2xl:block font-medium -mt-0.5">
                  Understand • Predict • Connect
                </p>
              </div>
            </button>
          </div>

          {/* Portal Switcher Toggle (Patient vs Doctor) */}
          <div className="flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/80 text-xs font-bold shrink-0">
            <button
              onClick={() => onSwitchRole('patient')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                userRole === 'patient'
                  ? 'bg-white text-blue-700 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Switch to Patient Portal"
            >
              <User className="w-3.5 h-3.5" />
              <span>Patient</span>
            </button>

            <button
              onClick={() => onSwitchRole('doctor')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                userRole === 'doctor'
                  ? 'bg-emerald-600 text-white shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Switch to Doctor Clinical Dashboard"
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Doctor Portal</span>
              <span className="sm:hidden">Doctor</span>
            </button>
          </div>

          {/* Center Navigation Links (Patient Mode vs Doctor Mode) - hidden on mobile/tablets (<1024px) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/70 shrink min-w-0">
            {/* Common Home Tab */}
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                activeTab === 'home'
                  ? 'bg-white text-blue-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            {userRole === 'patient' ? (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    activeTab === 'dashboard'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('records')}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    activeTab === 'records'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="hidden 2xl:inline">My Health </span>
                  <span>Records</span>
                </button>

                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    activeTab === 'analytics'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Analytics</span>
                </button>

                <button
                  onClick={() => setActiveTab('doctors')}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    activeTab === 'doctors'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span className="hidden 2xl:inline">Doctor Consultation</span>
                  <span className="2xl:hidden">Consult</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('doctor-dashboard')}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    activeTab === 'doctor-dashboard'
                      ? 'bg-white text-emerald-800 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden 2xl:inline">Clinical </span>
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('doctor-dashboard')}
                  className="flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white/60 whitespace-nowrap"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  <span className="hidden 2xl:inline">Patient </span>
                  <span>Triage Alerts</span>
                </button>

                <button
                  onClick={() => setActiveTab('doctors')}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    activeTab === 'doctors'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Consultations</span>
                </button>
              </>
            )}
          </nav>

          {/* Right Action Icons & User / Doctor Profile (Streamlined & Uncrowded) */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Download Summary PDF Button (Compact, visible on 2xl+) */}
            {userRole === 'patient' && (
              <button
                onClick={handleExportPDF}
                title="Download Health Summary PDF"
                className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 h-8.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-2xs transition-colors shrink-0 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Export PDF</span>
              </button>
            )}

            {/* Help / Guide Icon (Hidden on smaller screens to prioritize profile & login) */}
            <button
              onClick={() => setShowHelpModal(true)}
              title="How MediMind AI works"
              className="hidden xl:flex p-1.5 h-8.5 w-8.5 items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {/* Dynamic Notification Bell with Badge (Updated ONLY after actual alerts sent) */}
            <div className="relative shrink-0">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-1.5 h-8.5 w-8.5 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
                title={`${userRole === 'patient' ? 'Patient' : 'Doctor'} Notifications`}
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-600 text-white font-extrabold text-[9px] flex items-center justify-center ring-2 ring-white animate-pulse">
                    {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown Drawer */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-88 bg-white rounded-2xl shadow-xl border border-slate-200 p-3.5 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">
                        {userRole === 'patient' ? 'Patient Notifications' : 'Clinical Alerts Feed'}
                      </span>
                      {unreadNotificationsCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-rose-100 text-rose-700 font-extrabold">
                          {unreadNotificationsCount} new
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {unreadNotificationsCount > 0 && (
                        <button
                          onClick={onMarkAllNotificationsRead}
                          className="text-[11px] text-blue-600 hover:text-blue-800 font-semibold px-1.5 py-0.5 rounded hover:bg-blue-50"
                          title="Mark all as read"
                        >
                          Mark Read
                        </button>
                      )}
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="text-slate-400 hover:text-slate-600 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {notifications.length === 0 ? (
                    <div className="py-7 px-4 text-center">
                      <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-2">
                        <Bell className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-xs text-slate-800">No New Notifications</p>
                      <p className="text-[11px] text-slate-500 mt-1 max-w-[230px] mx-auto leading-relaxed">
                        {userRole === 'patient'
                          ? 'Doctor medical advice and digital e-prescriptions (Rx) will appear here simultaneously when sent.'
                          : 'Patient biomarker triage alerts will appear here simultaneously when patients upload reports.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            if (onNotificationClick) onNotificationClick(n);
                            setShowNotifications(false);
                          }}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                            n.unread
                              ? n.type === 'alert'
                                ? 'bg-rose-50/70 border-rose-200 hover:bg-rose-100/70'
                                : n.type === 'rx'
                                ? 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-100/70'
                                : 'bg-blue-50/70 border-blue-200 hover:bg-blue-100/70'
                              : 'bg-white border-slate-100 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {n.type === 'rx' && <Pill className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                            {n.type === 'advice' && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />}
                            {n.type === 'alert' && <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />}
                            {n.type === 'report' && <FileText className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />}
                            {n.type === 'doctor' && <Stethoscope className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <p className="font-bold text-slate-900 truncate">{n.title}</p>
                                <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                              </div>
                              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{n.desc}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Google Sign In Button for Patient (when not signed in) */}
            {userRole === 'patient' && !user.isSignedIn && onOpenGoogleSignIn && (
              <button
                onClick={onOpenGoogleSignIn}
                className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 h-8.5 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/90 text-blue-700 text-xs font-bold shadow-2xs transition-all shrink-0 active:scale-95 whitespace-nowrap"
                title="Sign in with Google as Patient"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="hidden xl:inline">Google Sign In</span>
                <span className="xl:hidden">Sign In</span>
              </button>
            )}

            {/* Google Sign In Button for Doctor (when doctor not signed in) */}
            {userRole === 'doctor' && (!doctorUser || !doctorUser.isSignedIn) && onOpenDoctorGoogleSignIn && (
              <button
                onClick={onOpenDoctorGoogleSignIn}
                className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 h-8.5 rounded-xl border border-emerald-300 bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-800 text-xs font-bold shadow-2xs transition-all shrink-0 active:scale-95 whitespace-nowrap"
                title="Sign in with Google as Doctor"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="hidden xl:inline">Doctor Sign In</span>
                <span className="xl:hidden">Sign In</span>
              </button>
            )}

            {/* User / Doctor Profile Pill (Guaranteed NOT Cut Off & Single-Line Protected) */}
            {userRole === 'doctor' ? (
              <div
                className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 min-h-[34px] rounded-xl border border-emerald-300 bg-emerald-50/80 text-emerald-950 shrink-0 max-w-[130px] sm:max-w-[160px] md:max-w-[185px]"
                title={`Active Doctor: ${activeDoctorName} (${activeDoctorTitle})`}
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-black text-[10px] shrink-0">
                  DR
                </div>
                <div className="min-w-0 flex-1 text-left overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate leading-tight whitespace-nowrap block">
                    {doctorUser?.isSignedIn ? doctorUser.name : activeDoctorName}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-extrabold truncate leading-tight whitespace-nowrap block">
                    {doctorUser?.isSignedIn ? 'Google Verified MD' : 'Provider Portal'}
                  </p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 min-h-[34px] rounded-xl border transition-all shrink-0 max-w-[120px] sm:max-w-[145px] md:max-w-[165px] ${
                  activeTab === 'profile'
                    ? 'border-blue-500 bg-blue-50/80 ring-2 ring-blue-200'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
                title="View & Edit Patient Profile"
              >
                <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-[10px] shrink-0 shadow-2xs">
                  {getInitials(user.name, user.email)}
                </div>
                <div className="min-w-0 flex-1 text-left overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate leading-tight whitespace-nowrap block">
                    {user.name || (user.email ? user.email.split('@')[0] : 'Guest Patient')}
                  </p>
                  <p className="text-[10px] text-emerald-600 font-bold truncate leading-tight whitespace-nowrap block">
                    {user.isSignedIn ? 'Google Verified' : 'Patient Record'}
                  </p>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Guide / How it Works Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900">How MediMind AI Works</h3>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs text-slate-600 leading-relaxed">
              <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">1</span>
                <div>
                  <h4 className="font-bold text-slate-900">Upload Blood Test Report</h4>
                  <p className="mt-0.5">Upload any lab panel (PDF, JPG, PNG). MediMind AI runs OCR and validates official legal laboratory accreditation (Thyrocare, Pharma Care, CAP, NABL).</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">2</span>
                <div>
                  <h4 className="font-bold text-slate-900">AI Risk Analysis & Visual Health Bars</h4>
                  <p className="mt-0.5">Biomarkers are compared with clinical reference ranges to highlight normal, moderate, and severe risk indicators.</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">3</span>
                <div>
                  <h4 className="font-bold text-slate-900">Doctor Portal & Telehealth Rx</h4>
                  <p className="mt-0.5">Switch to Doctor Portal to triage patient biometric alerts, transmit clinical medical advice, and issue digital medicine prescriptions (e-Rx).</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowHelpModal(false)}
              className="w-full mt-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
            >
              Got it, let's explore
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
