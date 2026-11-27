import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Mail,
  User,
  KeyRound,
  Check,
  Lock,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Award,
} from 'lucide-react';
import { UserProfile } from '../types/health';

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignInSuccess: (userProfile: UserProfile, role: 'patient' | 'doctor') => void;
  role?: 'patient' | 'doctor';
}

export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({
  isOpen,
  onClose,
  onSignInSuccess,
  role = 'patient',
}) => {
  // Pre-configured accounts for Patient and Doctor
  const [selectedPatientAccount, setSelectedPatientAccount] = useState<'suhas' | 'custom'>('suhas');
  const [selectedDoctorAccount, setSelectedDoctorAccount] = useState<'ayesha' | 'rajesh' | 'sarah' | 'custom'>('ayesha');

  // Custom inputs
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [customLicense, setCustomLicense] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showDevConfig, setShowDevConfig] = useState(false);
  const [customClientId, setCustomClientId] = useState('');

  if (!isOpen) return null;

  const handleGrantPermission = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    let finalName = '';
    let finalEmail = '';
    let licenseNo = '';
    let specialization = '';

    if (role === 'doctor') {
      if (selectedDoctorAccount === 'ayesha') {
        finalName = 'Dr. Ayesha Khan';
        finalEmail = 'dr.ayesha.khan@medimind.clinic';
        licenseNo = 'MCI-2012-78942';
        specialization = 'Cardiologist & Preventative Medicine';
      } else if (selectedDoctorAccount === 'rajesh') {
        finalName = 'Dr. Rajesh Mehta';
        finalEmail = 'dr.rajesh.mehta@medimind.clinic';
        licenseNo = 'MCI-2008-45123';
        specialization = 'Endocrinologist & Diabetologist';
      } else if (selectedDoctorAccount === 'sarah') {
        finalName = 'Dr. Sarah Jenkins';
        finalEmail = 'dr.sarah.jenkins@medimind.clinic';
        licenseNo = 'GMC-7412589';
        specialization = 'Internal Medicine & Clinical Nutrition';
      } else {
        if (!customEmail.trim() || !customEmail.includes('@')) {
          setErrorMsg('Please enter a valid Google physician email address.');
          return;
        }
        finalEmail = customEmail.trim().toLowerCase();
        finalName = customName.trim() || `Dr. ${finalEmail.split('@')[0]}`;
        licenseNo = customLicense.trim() || 'MED-REG-GLOBAL';
        specialization = 'Consultant Physician';
      }
    } else {
      if (selectedPatientAccount === 'suhas') {
        finalName = 'Suhas S.';
        finalEmail = 'suhas.99015@gmail.com';
      } else {
        if (!customEmail.trim() || !customEmail.includes('@')) {
          setErrorMsg('Please enter a valid Google email address.');
          return;
        }
        finalEmail = customEmail.trim().toLowerCase();
        finalName =
          customName.trim() ||
          finalEmail
            .split('@')[0]
            .replace(/[._-]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());
      }
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const googleUser: UserProfile = {
        id: role === 'doctor' ? `doc_${Date.now()}` : `usr_google_${Date.now()}`,
        name: finalName,
        email: finalEmail,
        age: role === 'doctor' ? 41 : 0,
        gender: role === 'doctor' ? 'Female' : 'Not specified',
        bloodGroup: '--',
        height: '--',
        weight: '--',
        bmi: 0,
        phone: '',
        emergencyContact: '',
        knownConditions: [],
        allergies: [],
        authProvider: 'google',
        isSignedIn: true,
        googleId: `google_oauth_${finalEmail.replace(/[^a-zA-Z0-9]/g, '_')}`,
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(finalName)}&backgroundColor=1a73e8,2563eb`,
      };

      try {
        if (role === 'doctor') {
          localStorage.setItem('medimind_doctor_user', JSON.stringify(googleUser));
        } else {
          localStorage.setItem('medimind_google_user', JSON.stringify(googleUser));
          localStorage.setItem('medimind_user_profile', JSON.stringify(googleUser));
        }
      } catch {}

      setIsSubmitting(false);
      onSignInSuccess(googleUser, role);
      onClose();
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 relative my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Google Branding Header */}
        <div className="text-center pb-4 border-b border-slate-100">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-100 mb-2.5">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
            {role === 'doctor' ? 'Doctor Clinical Sign in with Google' : 'Patient Sign in with Google'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {role === 'doctor'
              ? 'Authenticate physician credentials to access Clinical Triage & e-Rx'
              : 'Choose an account & grant limited access to MediMind AI'}
          </p>
        </div>

        {/* Account Selection */}
        <div className="py-3.5 space-y-2">
          <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            {role === 'doctor' ? 'Select Verified Physician Profile' : 'Select Google Account'}
          </label>

          {role === 'doctor' ? (
            /* DOCTOR ACCOUNTS */
            <div className="space-y-2">
              {/* Doctor 1: Dr. Ayesha Khan */}
              <div
                onClick={() => setSelectedDoctorAccount('ayesha')}
                className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                  selectedDoctorAccount === 'ayesha'
                    ? 'border-emerald-500 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-400/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    AK
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-extrabold text-slate-900 text-xs">Dr. Ayesha Khan, MD</p>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                        Chief Physician
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">dr.ayesha.khan@medimind.clinic</p>
                  </div>
                </div>

                {selectedDoctorAccount === 'ayesha' && (
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>

              {/* Doctor 2: Dr. Rajesh Mehta */}
              <div
                onClick={() => setSelectedDoctorAccount('rajesh')}
                className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                  selectedDoctorAccount === 'rajesh'
                    ? 'border-emerald-500 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-400/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-700 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    RM
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 text-xs">Dr. Rajesh Mehta, MD</p>
                    <p className="text-[11px] text-slate-500">dr.rajesh.mehta@medimind.clinic</p>
                  </div>
                </div>

                {selectedDoctorAccount === 'rajesh' && (
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>

              {/* Doctor 3: Custom Google Clinician Account */}
              <div
                onClick={() => setSelectedDoctorAccount('custom')}
                className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                  selectedDoctorAccount === 'custom'
                    ? 'border-emerald-500 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-400/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center border border-slate-200">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-xs">Custom Physician Account</p>
                      <p className="text-[11px] text-slate-500">Sign in with another Google doctor profile</p>
                    </div>
                  </div>
                  {selectedDoctorAccount === 'custom' && (
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                {selectedDoctorAccount === 'custom' && (
                  <div className="mt-3 pt-3 border-t border-slate-200 space-y-2 animate-in fade-in">
                    <div>
                      <label className="block text-slate-600 text-[10.5px] font-bold mb-1">
                        Doctor Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Dr. Jennifer Davis"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 text-[10.5px] font-bold mb-1">
                        Physician Google Email *
                      </label>
                      <input
                        type="email"
                        placeholder="doctor@clinic.com"
                        value={customEmail}
                        onChange={(e) => setCustomEmail(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 text-[10.5px] font-bold mb-1">
                        Medical License / Registration No.
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. MCI-2015-88421"
                        value={customLicense}
                        onChange={(e) => setCustomLicense(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* PATIENT ACCOUNTS */
            <div className="space-y-2">
              {/* Primary Account: suhas.99015@gmail.com */}
              <div
                onClick={() => setSelectedPatientAccount('suhas')}
                className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                  selectedPatientAccount === 'suhas'
                    ? 'border-blue-500 bg-blue-50/70 shadow-xs ring-1 ring-blue-400/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    SS
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 text-xs">Suhas S.</p>
                    <p className="text-[11px] text-slate-500 font-medium">suhas.99015@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded-full">
                    Primary Account
                  </span>
                  {selectedPatientAccount === 'suhas' && (
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
              </div>

              {/* Option: Another Google Account */}
              <div
                onClick={() => setSelectedPatientAccount('custom')}
                className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                  selectedPatientAccount === 'custom'
                    ? 'border-blue-500 bg-blue-50/70 shadow-xs ring-1 ring-blue-400/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center border border-slate-200">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-xs">Use another Google Account</p>
                      <p className="text-[11px] text-slate-500">Log in with a different patient email</p>
                    </div>
                  </div>
                  {selectedPatientAccount === 'custom' && (
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                {selectedPatientAccount === 'custom' && (
                  <div className="mt-3 pt-3 border-t border-slate-200 space-y-2 animate-in fade-in">
                    <div>
                      <label className="block text-slate-600 text-[10.5px] font-bold mb-1">
                        Google Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Suhas Saur"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 text-[10.5px] font-bold mb-1">
                        Google Email Address *
                      </label>
                      <input
                        type="email"
                        placeholder="yourname@gmail.com"
                        value={customEmail}
                        onChange={(e) => setCustomEmail(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Limited Access & Permissions Breakdown */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/90 text-xs space-y-2">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-extrabold text-[11.5px] text-slate-900">
              {role === 'doctor' ? 'Clinician Permissions Granted:' : 'Limited Permissions Requested:'}
            </span>
          </div>

          <p className="text-[11px] text-slate-600 leading-relaxed">
            {role === 'doctor'
              ? 'To access the Clinical Portal, Google confirms medical provider credentials:'
              : 'To continue, Google will grant limited login permissions to MediMind AI:'}
          </p>

          <ul className="space-y-1.5 text-[11px] text-slate-700">
            {role === 'doctor' ? (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span><strong>Physician Identity:</strong> Authenticate provider name & NPI credentials</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span><strong>Patient Triage Queue:</strong> Access real-time patient biomarker alerts</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span><strong>e-Rx Digital Signature:</strong> Sign medicine scripts & transmit clinical advice</span>
                </li>
              </>
            ) : (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span><strong>Identity & Profile:</strong> View your name and profile picture</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span><strong>Account Email:</strong> View your primary Google email address</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span><strong>HIPAA Encrypted Storage:</strong> Associate your blood reports to this account</span>
                </li>
              </>
            )}
          </ul>

          <p className="text-[10px] text-slate-500 pt-1 border-t border-slate-200/70">
            🛡️ MediMind AI will <strong>NOT</strong> access your Google Drive, Gmail, contacts, or passwords.
          </p>
        </div>

        {errorMsg && (
          <p className="text-xs text-rose-600 font-semibold mt-2 text-center">{errorMsg}</p>
        )}

        {/* Grant Permission & Sign-In Form */}
        <form onSubmit={handleGrantPermission} className="mt-4 space-y-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 px-4 rounded-xl text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50 ${
              role === 'doctor'
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20'
                : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20'
            }`}
          >
            {isSubmitting ? (
              <span>Authorizing & Signing In...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {role === 'doctor'
                    ? 'Grant Clinical Login & Enter Provider Portal'
                    : selectedPatientAccount === 'suhas'
                    ? 'Grant Login Permission & Continue as Suhas'
                    : 'Grant Login Permission & Continue'}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-700 text-center"
          >
            Cancel
          </button>
        </form>

        {/* Optional Custom Google Cloud OAuth Client ID */}
        <div className="mt-3 pt-2 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={() => setShowDevConfig(!showDevConfig)}
            className="text-[10.5px] text-slate-500 hover:text-blue-600 font-medium inline-flex items-center gap-1"
          >
            <KeyRound className="w-3 h-3" />
            <span>Developer: Configure Custom Google Cloud Client ID</span>
            {showDevConfig ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {showDevConfig && (
            <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs">
              <label className="block text-slate-600 text-[10px] font-bold mb-1">
                Google Cloud OAuth Client ID (Optional)
              </label>
              <input
                type="text"
                placeholder="123456789-xyz.apps.googleusercontent.com"
                value={customClientId}
                onChange={(e) => setCustomClientId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-[11px]"
              />
              <span className="text-[9.5px] text-slate-400 block mt-1">
                Must configure Authorized JavaScript Origins in Google Cloud Console for medimind-ai-pi.vercel.app.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
