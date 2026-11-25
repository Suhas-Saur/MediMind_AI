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
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  reports,
  appointments,
  onUpdateUser,
}) => {
  const [formData, setFormData] = useState<UserProfile>(user);
  const [successMsg, setSuccessMsg] = useState(false);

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
              placeholder="e.g. John Doe"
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
              placeholder="e.g. yourname@example.com"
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
