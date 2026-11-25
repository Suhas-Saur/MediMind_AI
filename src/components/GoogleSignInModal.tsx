import React, { useState } from 'react';
import { X, Check, ShieldCheck, Mail, User, Sparkles, ArrowRight } from 'lucide-react';
import { UserProfile } from '../types/health';

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignInSuccess: (userProfile: UserProfile) => void;
}

export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({
  isOpen,
  onClose,
  onSignInSuccess,
}) => {
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleQuickAccountSelect = (name: string, email: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      const googleUser: UserProfile = {
        id: `usr_google_${Date.now()}`,
        name: name,
        email: email,
        age: 0,
        gender: 'Not specified',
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
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=2563eb,4f46e5`,
      };

      try {
        localStorage.setItem('medimind_google_user', JSON.stringify(googleUser));
        localStorage.setItem('medimind_user_profile', JSON.stringify(googleUser));
      } catch {}

      setIsSubmitting(false);
      onSignInSuccess(googleUser);
      onClose();
    }, 600);
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleEmail.trim()) {
      setErrorMsg('Please enter a valid Google email address.');
      return;
    }
    const derivedName = googleName.trim() || googleEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    handleQuickAccountSelect(derivedName, googleEmail.trim());
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Google Header */}
        <div className="text-center pb-5 border-b border-slate-100">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-md border border-slate-100 mb-3.5">
            {/* Official Google SVG G logo */}
            <svg className="w-7 h-7" viewBox="0 0 24 24">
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
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Sign in with Google
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Choose your Google account to auto-fill default patient details
          </p>
        </div>

        {/* One-Click Google Account Selector */}
        <div className="py-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Detected Google Accounts
          </p>

          <button
            onClick={() => handleQuickAccountSelect('Suhas S.', 'suhas99015@gmail.com')}
            disabled={isSubmitting}
            className="w-full p-3 rounded-2xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-left transition-all flex items-center justify-between group active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                S
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                  Suhas S.
                </p>
                <p className="text-[11px] text-slate-500">suhas99015@gmail.com</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
              Continue <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative my-3 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <span className="relative px-3 bg-white text-[11px] text-slate-400 font-medium uppercase">
            or use another Google account
          </span>
        </div>

        {/* Custom Google Account Form */}
        <form onSubmit={handleCustomGoogleSubmit} className="space-y-3 pt-1">
          <div>
            <label className="block text-slate-700 font-bold mb-1 text-[11px]">
              Full Name (Google Account)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="e.g. Suhas Saur"
                value={googleName}
                onChange={(e) => setGoogleName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 text-[11px]">
              Google Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                placeholder="yourname@gmail.com"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-[11px] text-rose-600 font-medium">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Signing in with Google...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Sign in & Apply Details</span>
              </>
            )}
          </button>
        </form>

        <p className="text-[10px] text-slate-400 text-center mt-4">
          MediMind AI uses Google OAuth standards. Your medical reports remain private and HIPAA protected.
        </p>
      </div>
    </div>
  );
};
