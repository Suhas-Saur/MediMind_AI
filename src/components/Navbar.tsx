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
} from 'lucide-react';
import { UserProfile, SummaryMetrics, HealthParameter, AIHealthRisk } from '../types/health';
import { exportHealthSummaryPDF } from '../services/pdfExport';

interface NavbarProps {
  activeTab: 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile';
  setActiveTab: (tab: 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile') => void;
  user: UserProfile;
  metrics: SummaryMetrics;
  parameters: HealthParameter[];
  risks: AIHealthRisk[];
  onOpenBooking: () => void;
  onOpenGoogleSignIn?: () => void;
  onSignOut?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  metrics,
  parameters,
  risks,
  onOpenBooking,
  onOpenGoogleSignIn,
  onSignOut,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'Doctor Recommendation Verified',
      time: '15m ago',
      desc: 'Dr. Ayesha Khan reviewed and approved your metabolic dietary protocol.',
      type: 'doctor',
      unread: true,
    },
    {
      id: 2,
      title: 'High Concern Biomarker Flagged',
      time: '1h ago',
      desc: 'Severe deficiency detected for Vitamin D (7.9 ng/mL). Consult advised.',
      type: 'alert',
      unread: true,
    },
    {
      id: 3,
      title: 'Report Processed Successfully',
      time: '2h ago',
      desc: '16 clinical parameters extracted from Quest Diagnostics report.',
      type: 'report',
      unread: false,
    },
  ];

  const handleExportPDF = () => {
    exportHealthSummaryPDF(user, parameters, metrics, risks);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
      <div className="max-w-[1780px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-3 text-left group transition-transform focus:outline-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl text-slate-900 tracking-tight">MediMind</span>
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded-sm bg-blue-100 text-blue-700 tracking-wide">
                    AI
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block font-medium">
                  Understand • Predict Risks • Connect
                </p>
              </div>
            </button>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/70">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 text-[14.5px] font-bold rounded-lg transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Activity className="w-4 h-4" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('records')}
              className={`flex items-center gap-2 px-4 py-2 text-[14.5px] font-bold rounded-lg transition-all ${
                activeTab === 'records'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <FileText className="w-4 h-4" />
              My Health Records
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-4 py-2 text-[14.5px] font-bold rounded-lg transition-all ${
                activeTab === 'analytics'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </button>

            <button
              onClick={() => setActiveTab('doctors')}
              className={`flex items-center gap-2 px-4 py-2 text-[14.5px] font-bold rounded-lg transition-all ${
                activeTab === 'doctors'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Stethoscope className="w-4 h-4" />
              Doctor Consultation
            </button>
          </nav>

          {/* Right Action Icons & User Profile */}
          <div className="flex items-center gap-3">
            {/* Download Summary PDF Button */}
            <button
              onClick={handleExportPDF}
              title="Download Health Summary PDF"
              className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold shadow-2xs transition-colors"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Export PDF</span>
            </button>

            {/* Help / Guide Icon */}
            <button
              onClick={() => setShowHelpModal(true)}
              title="How MediMind AI works"
              className="p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <HelpCircle className="w-4.5 h-4.5" />
            </button>

            {/* Notification Bell with Badge */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
                title="Notifications"
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
              </button>

              {/* Notification Dropdown Drawer */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-3.5 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">Notifications</span>
                      <span className="px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700 font-bold">
                        2 new
                      </span>
                    </div>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-400 hover:text-slate-600 p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-xl border transition-colors ${
                          n.unread
                            ? 'bg-blue-50/50 border-blue-100'
                            : 'bg-white border-slate-100 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {n.type === 'doctor' && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {n.type === 'alert' && (
                            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          {n.type === 'report' && (
                            <FileText className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 text-left">
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-bold text-slate-900">{n.title}</p>
                              <span className="text-xs text-slate-400">{n.time}</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <button
                      onClick={onOpenBooking}
                      className="text-blue-600 font-bold hover:underline flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Book Telehealth
                    </button>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-500 hover:text-slate-700"
                    >
                      Mark all as read
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Google Sign In Button when not signed in */}
            {!user.isSignedIn && onOpenGoogleSignIn && (
              <button
                onClick={onOpenGoogleSignIn}
                className="flex items-center gap-2 px-3 py-1.5 h-10 max-h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-2xs transition-all shrink-0 active:scale-95"
                title="Sign in with Google"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="hidden sm:inline">Sign in with Google</span>
                <span className="sm:hidden">Sign In</span>
              </button>
            )}

            {/* User Profile Pill */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 px-3 py-1.5 h-10 max-h-10 rounded-xl border transition-all shrink-0 whitespace-nowrap overflow-hidden ${
                activeTab === 'profile'
                  ? 'border-blue-500 bg-blue-50/80 ring-2 ring-blue-200'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
              title="View & Edit Patient Profile"
            >
              <div className="w-7 h-7 rounded-lg bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                {user.name
                  ? user.name.slice(0, 2).toUpperCase()
                  : user.email
                  ? user.email.slice(0, 2).toUpperCase()
                  : 'ME'}
              </div>
              <div className="text-left hidden md:block max-w-[130px] overflow-hidden leading-tight">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {user.name || (user.email ? user.email.split('@')[0] : 'Guest Patient')}
                </p>
                <p className="text-[11px] text-emerald-600 font-semibold truncate mt-0.5">
                  {user.isSignedIn ? 'Google Verified' : 'Patient Record'}
                </p>
              </div>
            </button>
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

            <div className="mt-4 space-y-3.5 text-xs text-slate-600 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  1
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Upload Your Diagnostic Report</h4>
                  <p className="text-slate-600 mt-0.5">
                    Drag and drop your lab report (PDF, JPG, or PNG). Our medical extraction engine parses
                    biomarkers, units, and laboratory-specific reference ranges.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  2
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Clinical Risk Prediction & Visualization</h4>
                  <p className="text-slate-600 mt-0.5">
                    Every parameter is visualized across 3 color zones (Normal, Moderate Concern, High Concern).
                    Interactive Recharts track your blood glucose, blood pressure, and vitamin trends over time.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  3
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">AI Assistant & Doctor Connect</h4>
                  <p className="text-slate-600 mt-0.5">
                    Ask the MediMind AI Assistant anything about your report. If risks are detected, connect with
                    credentialed doctors for live chat or video consultations and get doctor-verified recommendations.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                <strong>Clinical Safety Notice:</strong> MediMind AI is an educational health management platform.
                Laboratory screening insights never replace personalized medical diagnosis by a qualified doctor.
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-xs shadow-md shadow-blue-500/20"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
