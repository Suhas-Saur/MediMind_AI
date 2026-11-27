import React from 'react';
import {
  Activity,
  User,
  Stethoscope,
  ShieldCheck,
  FileText,
  AlertTriangle,
  Bell,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
  Pill,
  BarChart3,
  Building2,
  Clock,
} from 'lucide-react';
import { UserProfile } from '../types/health';

interface LandingPageViewProps {
  onEnterPatientPortal: () => void;
  onEnterDoctorPortal: () => void;
  onOpenPatientGoogleSignIn: () => void;
  onOpenDoctorGoogleSignIn: () => void;
  patientUser: UserProfile;
  doctorUser: UserProfile;
  unreadPatientAlertsCount: number;
  unreadDoctorAlertsCount: number;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  onEnterPatientPortal,
  onEnterDoctorPortal,
  onOpenPatientGoogleSignIn,
  onOpenDoctorGoogleSignIn,
  patientUser,
  doctorUser,
  unreadPatientAlertsCount,
  unreadDoctorAlertsCount,
}) => {
  return (
    <div className="w-full min-h-[calc(100vh-64px)] bg-gradient-to-b from-slate-50 via-blue-50/20 to-white pb-16">
      {/* Hero Introduction Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-8 sm:pb-12 text-center">
        {/* Accreditation & Badge Banner */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-800 text-xs font-bold mb-5 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span>Next-Generation Clinical AI Intelligence & Connected Telehealth</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-blue-500" />
          <span className="hidden sm:inline-block text-[11px] font-semibold text-blue-700">Thyrocare & Pharma Care Accredited</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Understand Your Health.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-emerald-600">
            Predict Risks.
          </span>{' '}
          Connect with Doctors.
        </h1>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          MediMind AI bridges patients and licensed medical specialists. Analyze blood reports with AI, review verified legal laboratory accreditations, and exchange real-time clinical advice and digital medicine scripts (Rx).
        </p>

        {/* Dual Portal Switcher Gateway Cards */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-left max-w-4xl mx-auto">
          {/* Card 1: Patient Portal */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white border border-blue-100 shadow-md shadow-blue-500/5 hover:shadow-lg hover:border-blue-300 transition-all flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                  <User className="w-6 h-6" />
                </div>
                {patientUser.isSignedIn ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Google Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">
                    <Lock className="w-3 h-3 text-slate-400" />
                    Login Required
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Patient Health Portal
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Upload your blood test reports (PDF, JPG, PNG). View accredited lab verification badges, visual biomarker reference bars, chronic risk predictions, and receive doctor clinical guidance.
              </p>

              {/* Status info if signed in */}
              {patientUser.isSignedIn && (
                <div className="mt-4 p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 flex items-center justify-between">
                  <div>
                    <p className="font-bold">{patientUser.name}</p>
                    <p className="text-[11px] text-blue-700">{patientUser.email}</p>
                  </div>
                  {unreadPatientAlertsCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white flex items-center gap-1">
                      <Bell className="w-2.5 h-2.5" /> {unreadPatientAlertsCount} new alerts
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={onEnterPatientPortal}
                className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-transform active:scale-98"
              >
                <span>Enter Patient Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {!patientUser.isSignedIn && (
                <button
                  onClick={onOpenPatientGoogleSignIn}
                  className="py-3 px-3.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors shrink-0"
                  title="Sign in with Google as Patient"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Google Sign In</span>
                </button>
              )}
            </div>
          </div>

          {/* Card 2: Doctor Portal */}
          <div className="rounded-3xl p-6 sm:p-7 bg-white border border-emerald-100 shadow-md shadow-emerald-500/5 hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-100/50 to-transparent rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                  <Stethoscope className="w-6 h-6" />
                </div>
                {doctorUser.isSignedIn ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Clinician Authenticated
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    <ShieldCheck className="w-3 h-3 text-amber-600" />
                    Doctor Sign-In
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Doctor Clinical Portal
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Dedicated physician dashboard for triaging high-concern biometric alerts (severe Vitamin D deficiency, stage 1 BP, fasting glucose). Transmit medical advice and sign digital e-prescriptions (Rx).
              </p>

              {/* Status info if doctor signed in */}
              {doctorUser.isSignedIn && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-950 flex items-center justify-between">
                  <div>
                    <p className="font-bold">{doctorUser.name}</p>
                    <p className="text-[11px] text-emerald-700">{doctorUser.email}</p>
                  </div>
                  {unreadDoctorAlertsCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white flex items-center gap-1">
                      <AlertTriangle className="w-2.5 h-2.5" /> {unreadDoctorAlertsCount} patient alerts
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={onEnterDoctorPortal}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition-transform active:scale-98"
              >
                <span>Enter Doctor Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {!doctorUser.isSignedIn && (
                <button
                  onClick={onOpenDoctorGoogleSignIn}
                  className="py-3 px-3.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors shrink-0"
                  title="Sign in with Google as Doctor"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Doctor Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of MediMind AI */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Telehealth Architecture
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Engineered for clinical accuracy, strict privacy, and immediate doctor-patient connectivity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Lab Legal Verification</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Automated OCR detection verifies accreditation from Thyrocare, Pharma Care, CAP, and NABL certified labs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-emerald-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Biomarker Health Bars</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Dynamic range bars visually pinpoint severe deficiencies, borderline elevations, and optimal clinical targets.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-amber-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
              <Bell className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Simultaneous Cross Alerts</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Patient test uploads instantly alert the Doctor triage queue; physician scripts instantly notify the patient.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-indigo-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-3">
              <Pill className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Official Digital e-Rx</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Licensed physicians sign digital prescriptions (Rx) with telemedicine letterhead, dosage instructions, and print slips.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works Step-by-Step Flow */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-6 text-center">
            How MediMind AI Operates in Real Time
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="w-7 h-7 rounded-full bg-blue-500 text-white text-xs font-black flex items-center justify-center mb-3">
                1
              </span>
              <h4 className="font-bold text-sm text-white mb-1">Patient Uploads Report</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Patient signs in with Google, uploads an accredited blood test, and AI extracts 10+ vital biomarkers with verification badges.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-black flex items-center justify-center mb-3">
                2
              </span>
              <h4 className="font-bold text-sm text-white mb-1">Simultaneous Doctor Alert</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Critical biomarkers (e.g. Vit D 7.9 ng/mL) immediately ring the Doctor Portal triage queue with red severity indicators.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs font-black flex items-center justify-center mb-3">
                3
              </span>
              <h4 className="font-bold text-sm text-white mb-1">Advice & Digital Rx Slip</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Doctor transmits clinical advice and issues an e-Rx script. Patient receives an immediate notification and printable prescription slip.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={onEnterPatientPortal}
              className="py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/25 transition-transform active:scale-95 inline-flex items-center gap-2"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
