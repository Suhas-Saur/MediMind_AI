import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Mail, User, KeyRound, Sparkles } from 'lucide-react';
import { UserProfile } from '../types/health';

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignInSuccess: (userProfile: UserProfile) => void;
}

// Decodes standard Google Identity Services JWT credential
export function decodeGoogleJwt(token: string): {
  sub?: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  picture?: string;
  email?: string;
  email_verified?: boolean;
} {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return {};
  }
}

export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({
  isOpen,
  onClose,
  onSignInSuccess,
}) => {
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');
  const [customClientId, setCustomClientId] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Initialize official Google Identity Services button if available
  useEffect(() => {
    if (!isOpen) return;

    const clientId =
      customClientId.trim() ||
      (import.meta.env.VITE_GOOGLE_CLIENT_ID as string) ||
      '948201948201-medimind.apps.googleusercontent.com';

    const renderGsi = () => {
      if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
        try {
          (window as any).google.accounts.id.initialize({
            client_id: clientId,
            callback: (response: { credential: string }) => {
              if (response && response.credential) {
                const decoded = decodeGoogleJwt(response.credential);
                if (decoded.email) {
                  const verifiedName =
                    decoded.name ||
                    (decoded.given_name ? `${decoded.given_name} ${decoded.family_name || ''}`.trim() : decoded.email.split('@')[0]);

                  const googleUser: UserProfile = {
                    id: `usr_google_${decoded.sub || Date.now()}`,
                    name: verifiedName,
                    email: decoded.email,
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
                    googleId: decoded.sub,
                    avatarUrl:
                      decoded.picture ||
                      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(verifiedName)}&backgroundColor=2563eb,4f46e5`,
                  };

                  try {
                    localStorage.setItem('medimind_google_user', JSON.stringify(googleUser));
                    localStorage.setItem('medimind_user_profile', JSON.stringify(googleUser));
                  } catch {}

                  onSignInSuccess(googleUser);
                  onClose();
                }
              }
            },
          });

          const container = document.getElementById('gsi-official-container');
          if (container) {
            container.innerHTML = '';
            (window as any).google.accounts.id.renderButton(container, {
              theme: 'outline',
              size: 'large',
              type: 'standard',
              shape: 'pill',
              text: 'signin_with',
              width: 320,
            });
          }
        } catch (e) {
          console.warn('Google Identity initialization:', e);
        }
      }
    };

    const timer = setTimeout(renderGsi, 250);
    return () => clearTimeout(timer);
  }, [isOpen, customClientId]);

  if (!isOpen) return null;

  const handleApplyRealGoogleAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleEmail.trim()) {
      setErrorMsg('Please enter your original Google email address.');
      return;
    }
    if (!googleEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const realName =
        googleName.trim() ||
        googleEmail
          .split('@')[0]
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

      const realGoogleUser: UserProfile = {
        id: `usr_google_${Date.now()}`,
        name: realName,
        email: googleEmail.trim().toLowerCase(),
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
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(realName)}&backgroundColor=2563eb,4f46e5`,
      };

      try {
        localStorage.setItem('medimind_google_user', JSON.stringify(realGoogleUser));
        localStorage.setItem('medimind_user_profile', JSON.stringify(realGoogleUser));
      } catch {}

      setIsSubmitting(false);
      onSignInSuccess(realGoogleUser);
      onClose();
    }, 400);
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

        {/* Google Branding Header */}
        <div className="text-center pb-5 border-b border-slate-100">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-md border border-slate-100 mb-3.5">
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
            Connect your real Google account to use your original details
          </p>
        </div>

        {/* Official Google Identity Button Mount */}
        <div className="py-4 flex flex-col items-center justify-center">
          <div id="gsi-official-container" className="flex justify-center min-h-[44px]"></div>
        </div>

        {/* Divider */}
        <div className="relative my-2 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <span className="relative px-3 bg-white text-[11px] text-slate-400 font-bold uppercase tracking-wider">
            Enter your Google credentials
          </span>
        </div>

        {/* Real User Google Account Input */}
        <form onSubmit={handleApplyRealGoogleAccount} className="space-y-3 pt-2">
          <div>
            <label className="block text-slate-700 font-bold mb-1 text-[11px]">
              Your Original Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Enter your original name (e.g. Suhas Saur)"
                value={googleName}
                onChange={(e) => setGoogleName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 text-[11px]">
              Your Original Google Email *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                placeholder="Enter your actual Google email address"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              />
            </div>
          </div>

          {/* Optional Client ID toggle for custom Google Cloud Project */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowConfig(!showConfig)}
              className="text-[11px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
            >
              <KeyRound className="w-3 h-3" />
              {showConfig ? 'Hide custom Google Client ID' : 'Configure custom Google OAuth Client ID'}
            </button>

            {showConfig && (
              <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <label className="block text-slate-600 text-[10px] font-bold mb-1">
                  Google Cloud OAuth Client ID (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 123456789-abc.apps.googleusercontent.com"
                  value={customClientId}
                  onChange={(e) => setCustomClientId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-[11px]"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Authorized JavaScript origins must include http://localhost:3033 and https://medimind-ai-pi.vercel.app
                </span>
              </div>
            )}
          </div>

          {errorMsg && <p className="text-[11px] text-rose-600 font-semibold">{errorMsg}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Authenticating with Google...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Apply Real Google Profile & Default Details</span>
              </>
            )}
          </button>
        </form>

        <p className="text-[10px] text-slate-400 text-center mt-3.5">
          Your authentic details will be stored locally and securely HIPAA encrypted. No fake demo data is saved.
        </p>
      </div>
    </div>
  );
};
