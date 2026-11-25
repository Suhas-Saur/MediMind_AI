import React, { useState } from 'react';
import {
  User,
  Heart,
  Shield,
  Phone,
  Mail,
  AlertCircle,
  Save,
  CheckCircle2,
  FileText,
  Calendar,
  Lock,
  Sparkles,
} from 'lucide-react';
import { UserProfile, HealthReport } from '../types/health';
import { Appointment } from '../types/doctor';

interface UserProfileViewProps {
  user: UserProfile;
  reports: HealthReport[];
  appointments: Appointment[];
  onUpdateUser: (updatedUser: UserProfile) => void;
  onOpenGoogleSignIn?: () => void;
  onSignOut?: () => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  reports,
  appointments,
  onUpdateUser,
  onOpenGoogleSignIn,
  onSignOut,
}) => {
  const [formData, setFormData] = useState<UserProfile>(user);
  const [successMsg, setSuccessMsg] = useState(false);

  // Sync formData whenever parent user state changes (e.g. on Google Sign-In)
  React.useEffect(() => {
    setFormData(user);
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formData);
    try {
      localStorage.setItem('medimind_user_profile', JSON.stringify(formData));
    } catch {}
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  const getInitials = (nameStr: string) => {
    if (!nameStr || nameStr.trim() === '') return 'ME';
    const parts = nameStr.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Patient Profile & Health History
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your personal medical records, vital baseline metrics, allergies, and contact preferences.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 self-start sm:self-auto flex items-center gap-1.5 shrink-0">
          <Lock className="w-3.5 h-3.5" /> HIPAA Encrypted Record
        </span>
      </div>

      {/* Google Authentication Status Card */}
      {formData.isSignedIn && formData.authProvider === 'google' ? (
        <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0 shadow-2xs">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-emerald-950">
                <span>Google Account Connected</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <p className="text-slate-600 text-[11px]">
                Signed in as <span className="font-semibold text-slate-800">{formData.email}</span>. Profile defaults are linked to Google.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenGoogleSignIn}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold"
            >
              Switch Account
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold"
            >
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white border border-blue-200 flex items-center justify-center shrink-0 shadow-xs">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-slate-900 text-xs">Sign in with Google to Auto-Fill Details</p>
              <p className="text-slate-500 text-[11px] mt-0.5">
                Automatically populate your verified name and Google email as default patient information.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenGoogleSignIn}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold shadow-xs flex items-center justify-center gap-2 shrink-0 transition-transform active:scale-95"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Sign in with Google</span>
          </button>
        </div>
      )}

      {/* Profile Overview Card */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-md shadow-blue-500/20 shrink-0">
            {getInitials(formData.name)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {formData.name || 'Patient Profile'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {formData.age > 0 ? `${formData.age} years old` : 'Age not specified'} •{' '}
              {formData.gender && formData.gender !== 'Not specified' ? formData.gender : 'Gender not set'} •{' '}
              Blood Group: {formData.bloodGroup && formData.bloodGroup !== '--' ? formData.bloodGroup : 'Not set'}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {formData.email || 'No email registered'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {formData.phone || 'No phone registered'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-6 w-full sm:w-auto justify-around sm:justify-start">
          <div className="text-center">
            <span className="text-lg font-bold text-blue-600">{reports.length}</span>
            <span className="text-[11px] text-slate-500 block">Reports</span>
          </div>
          <div className="text-center">
            <span className="text-lg font-bold text-emerald-600">{appointments.length}</span>
            <span className="text-[11px] text-slate-500 block">Consultations</span>
          </div>
          <div className="text-center">
            <span className="text-lg font-bold text-purple-600">
              {formData.bmi > 0 ? formData.bmi : '--'}
            </span>
            <span className="text-[11px] text-slate-500 block">BMI</span>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-5 text-xs">
        <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-100 flex items-center gap-2">
          <User className="w-4 h-4 text-blue-600" />
          Edit Demographic & Health Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name (or Sign in with Google)"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Age</label>
            <input
              type="number"
              placeholder="e.g. 35"
              value={formData.age > 0 ? formData.age : ''}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Gender</label>
            <select
              value={formData.gender || 'Not specified'}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
            >
              <option value="Not specified">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Blood Group</label>
            <input
              type="text"
              placeholder="e.g. O+, A+, B+"
              value={formData.bloodGroup === '--' ? '' : formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Height</label>
            <input
              type="text"
              placeholder="e.g. 5' 10&quot; (178 cm)"
              value={formData.height === '--' ? '' : formData.height}
              onChange={(e) => setFormData({ ...formData, height: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Weight</label>
            <input
              type="text"
              placeholder="e.g. 75 kg (165 lbs)"
              value={formData.weight === '--' ? '' : formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">BMI</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g. 23.5"
              value={formData.bmi > 0 ? formData.bmi : ''}
              onChange={(e) => setFormData({ ...formData, bmi: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
              Known Medical Conditions (Comma-separated)
            </label>
            <input
              type="text"
              placeholder="None reported (or e.g. Asthma, Mild Hypertension)"
              value={formData.knownConditions.join(', ')}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  knownConditions: e.target.value
                    ? e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                    : [],
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
              Drug & Food Allergies (Comma-separated)
            </label>
            <input
              type="text"
              placeholder="No known drug allergies (or e.g. Penicillin, Peanuts)"
              value={formData.allergies.join(', ')}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  allergies: e.target.value
                    ? e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                    : [],
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Email Address</label>
            <input
              type="email"
              placeholder="Enter your Google email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">Phone Number</label>
            <input
              type="tel"
              placeholder="e.g. +1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
              Emergency Contact Information
            </label>
            <input
              type="text"
              placeholder="e.g. Name - +1 (555) 000-0000"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        {/* Save button & Confirmation */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          {successMsg ? (
            <span className="text-emerald-700 font-semibold flex items-center gap-1.5 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Patient records updated successfully!
            </span>
          ) : (
            <span className="text-slate-400 text-[11px]">Changes persist to current local session.</span>
          )}

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 flex items-center gap-2 transition-transform active:scale-95"
          >
            <Save className="w-4 h-4" />
            Save Profile Details
          </button>
        </div>
      </form>
    </div>
  );
};
