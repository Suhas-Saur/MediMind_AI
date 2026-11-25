import React from 'react';
import { ShieldCheck, CheckCircle2, Award, QrCode, FileCheck2, Building2 } from 'lucide-react';
import { LabVerificationResult } from '../services/labVerification';

interface LabVerificationBadgeProps {
  labVerification?: LabVerificationResult;
  size?: 'sm' | 'md' | 'lg' | 'banner';
  className?: string;
  showDetails?: boolean;
}

export const LabVerificationBadge: React.FC<LabVerificationBadgeProps> = ({
  labVerification,
  size = 'md',
  className = '',
  showDetails = false,
}) => {
  if (!labVerification) return null;

  const {
    isVerifiedLegalLab,
    labName,
    badgeTitle,
    accreditationBody,
    licenseNumber,
    confidenceScore,
    signoffPathologist,
    sampleAccessionNo,
    brandTheme,
    verifiedFeatures,
  } = labVerification;

  // Visual styling based on lab brand theme
  const getThemeStyles = () => {
    switch (brandTheme) {
      case 'thyrocare':
        return {
          bg: 'bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-900',
          lightBg: 'bg-teal-50 border-teal-200 text-teal-950',
          badgePill: 'bg-teal-500 text-white',
          borderAccent: 'border-teal-500/40',
          accentText: 'text-teal-600',
          glow: 'shadow-teal-500/20',
          brandMark: 'THYROCARE',
        };
      case 'pharmacare':
        return {
          bg: 'bg-gradient-to-r from-cyan-900 via-sky-800 to-blue-900',
          lightBg: 'bg-cyan-50 border-cyan-200 text-cyan-950',
          badgePill: 'bg-cyan-500 text-white',
          borderAccent: 'border-cyan-500/40',
          accentText: 'text-cyan-600',
          glow: 'shadow-cyan-500/20',
          brandMark: 'PHARMA CARE',
        };
      case 'drlal':
        return {
          bg: 'bg-gradient-to-r from-amber-950 via-amber-900 to-orange-950',
          lightBg: 'bg-amber-50 border-amber-200 text-amber-950',
          badgePill: 'bg-amber-500 text-slate-900',
          borderAccent: 'border-amber-500/40',
          accentText: 'text-amber-600',
          glow: 'shadow-amber-500/20',
          brandMark: 'DR LAL',
        };
      case 'metropolis':
        return {
          bg: 'bg-gradient-to-r from-blue-950 via-indigo-900 to-blue-900',
          lightBg: 'bg-indigo-50 border-indigo-200 text-indigo-950',
          badgePill: 'bg-indigo-500 text-white',
          borderAccent: 'border-indigo-500/40',
          accentText: 'text-indigo-600',
          glow: 'shadow-indigo-500/20',
          brandMark: 'METROPOLIS',
        };
      case 'quest':
        return {
          bg: 'bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950',
          lightBg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
          badgePill: 'bg-emerald-500 text-white',
          borderAccent: 'border-emerald-500/40',
          accentText: 'text-emerald-600',
          glow: 'shadow-emerald-500/20',
          brandMark: 'QUEST',
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950',
          lightBg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
          badgePill: 'bg-blue-600 text-white',
          borderAccent: 'border-blue-500/40',
          accentText: 'text-blue-600',
          glow: 'shadow-blue-500/20',
          brandMark: 'VERIFIED',
        };
    }
  };

  const theme = getThemeStyles();

  // Small inline chip (for lists, tables, mini cards)
  if (size === 'sm') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-xs transition-all ${
          isVerifiedLegalLab
            ? `${theme.lightBg} border-emerald-200/90`
            : 'bg-amber-50 text-amber-900 border-amber-200'
        } ${className}`}
        title={`${badgeTitle} • ${accreditationBody}`}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span className="font-extrabold truncate">{badgeTitle}</span>
        {licenseNumber && (
          <span className="opacity-75 font-mono text-[9.5px]">({sampleAccessionNo})</span>
        )}
      </span>
    );
  }

  // Medium card badge (for modals, headers, side panels)
  if (size === 'md') {
    return (
      <div
        className={`rounded-xl border p-3 text-xs transition-all shadow-xs ${
          isVerifiedLegalLab ? theme.lightBg : 'bg-amber-50 border-amber-200 text-amber-950'
        } ${className}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white shadow-xs border border-slate-200/70 flex items-center justify-center shrink-0">
              <ShieldCheck className={`w-5 h-5 ${theme.accentText}`} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-extrabold text-[12.5px] tracking-tight text-slate-900">
                  {badgeTitle}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9.5px] font-black uppercase tracking-wider bg-emerald-600 text-white">
                  ✓ VERIFIED
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5 font-medium">
                {labName} • <span className="font-mono">{sampleAccessionNo}</span>
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-[11px] font-bold text-emerald-700 bg-white/90 px-2 py-1 rounded-md border border-emerald-200 inline-block shadow-2xs">
              {confidenceScore}% Validated
            </span>
          </div>
        </div>

        {showDetails && (
          <div className="mt-2.5 pt-2 border-t border-slate-200/60 text-[11px] space-y-1">
            <div className="flex items-center justify-between text-slate-600">
              <span>Accreditation: <strong>{accreditationBody}</strong></span>
              {licenseNumber && <span className="font-mono">{licenseNumber}</span>}
            </div>
            {signoffPathologist && (
              <div className="text-slate-500 text-[10.5px]">
                Sign-off: {signoffPathologist}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Large or Banner format (Used prominently at the top of the dashboard and in review modals)
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-4 sm:p-5 shadow-md ${
        isVerifiedLegalLab
          ? `${theme.bg} text-white border-white/10 ${theme.glow}`
          : 'bg-amber-900 text-white border-amber-800'
      } ${className}`}
    >
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Main Badge Identity */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
            <ShieldCheck className="w-7 h-7 text-emerald-400" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-extrabold text-[17px] tracking-tight text-white flex items-center gap-2">
                {badgeTitle}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-black uppercase tracking-wider bg-emerald-500/90 text-white border border-emerald-400/40 shadow-xs">
                ✓ AI VERIFIED
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/15 text-white/90 border border-white/20 font-mono">
                {sampleAccessionNo}
              </span>
            </div>

            <p className="text-[12.5px] text-white/80 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-white/95">{labName}</span>
              <span>•</span>
              <span className="text-emerald-300 font-medium">{accreditationBody}</span>
              {licenseNumber && (
                <>
                  <span>•</span>
                  <span className="font-mono text-white/70 text-[11.5px]">({licenseNumber})</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Verification Metadata & Pathologist Review */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-white/10">
          <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 text-right">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-emerald-300 tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Accreditation
            </div>
            <div className="text-[12px] font-extrabold text-white mt-0.5">
              {confidenceScore}% Legal Authenticity
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-white/70 tracking-wider">
              <FileCheck2 className="w-3.5 h-3.5 text-emerald-300" />
              Pathologist Review
            </div>
            <div className="text-[11px] font-semibold text-white/95 mt-0.5 truncate max-w-[220px]" title={signoffPathologist}>
              {signoffPathologist.split(',')[0]}
            </div>
          </div>
        </div>
      </div>

      {/* Feature Pills */}
      {showDetails && verifiedFeatures && verifiedFeatures.length > 0 && (
        <div className="relative z-10 mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
          {verifiedFeatures.map((feat, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 text-[10.5px] bg-white/10 backdrop-blur-xs px-2.5 py-0.5 rounded-md text-white/90 font-medium border border-white/10"
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              {feat}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
