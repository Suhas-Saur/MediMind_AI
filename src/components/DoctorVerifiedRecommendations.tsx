import React from 'react';
import {
  ShieldCheck,
  Utensils,
  Dumbbell,
  Moon,
  CalendarCheck2,
  ExternalLink,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import { HealthRecommendation } from '../types/health';

interface DoctorVerifiedRecommendationsProps {
  recommendations: HealthRecommendation[];
  onOpenBooking: () => void;
}

export const DoctorVerifiedRecommendations: React.FC<DoctorVerifiedRecommendationsProps> = ({
  recommendations,
  onOpenBooking,
}) => {
  const doctorApproved = recommendations.filter((r) => r.isDoctorApproved);
  const aiGeneratedOnly = recommendations.filter((r) => !r.isDoctorApproved);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'diet':
        return <Utensils className="w-4 h-4 text-emerald-600" />;
      case 'exercise':
        return <Dumbbell className="w-4 h-4 text-blue-600" />;
      case 'lifestyle':
        return <Moon className="w-4 h-4 text-indigo-600" />;
      case 'followup':
        return <CalendarCheck2 className="w-4 h-4 text-amber-600" />;
      default:
        return <Sparkles className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs transition-shadow hover:shadow-md mt-4">
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div>
          <h2 className="text-[15px] font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            Doctor Verified Recommendations
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tailored nutrition, exercise protocols, and physician-reviewed clinical advice
          </p>
        </div>
      </div>

      {/* Category A: Doctor-Approved Recommendations */}
      <div className="mt-4">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
            Physician-Reviewed Protocols ({doctorApproved.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {doctorApproved.map((rec) => (
            <div
              key={rec.id}
              className="p-4 rounded-xl border border-emerald-200/90 bg-emerald-50/20 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                      {getCategoryIcon(rec.category)}
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{rec.title}</h4>
                  </div>
                  {/* Verified Badge */}
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1 shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                    Doctor Verified
                  </span>
                </div>

                <p className="text-[13px] text-slate-700 mb-2.5 leading-relaxed font-medium">
                  {rec.description}
                </p>

                <ul className="space-y-1.5 text-xs text-slate-700">
                  {rec.details.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5"></span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Doctor Review Attribution Box */}
              {rec.doctorInfo && (
                <div className="mt-3.5 pt-2.5 border-t border-emerald-200/70 bg-white/80 p-3 rounded-lg text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>Approved by {rec.doctorInfo.name}</span>
                    <span className="text-xs text-slate-400 font-normal">
                      {rec.doctorInfo.reviewDate}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                    {rec.doctorInfo.specialization}
                  </p>
                  <p className="text-slate-700 mt-1.5 italic text-xs leading-relaxed">
                    "{rec.doctorInfo.comments}"
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Category B: AI-Generated Suggestions (Unverified fallback) */}
      {aiGeneratedOnly.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
              AI Algorithmic Suggestions (Awaiting Physician Approval)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {aiGeneratedOnly.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 shadow-2xs hover:shadow-xs transition-shadow"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                      {getCategoryIcon(rec.category)}
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{rec.title}</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-700">
                    AI Suggested
                  </span>
                </div>

                <p className="text-[13px] text-slate-700 mb-2 leading-relaxed">{rec.description}</p>

                <ul className="space-y-1 text-xs text-slate-600">
                  {rec.details.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-1.5"></span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onOpenBooking}
                  className="mt-3 text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  Request Doctor Review for this plan <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
