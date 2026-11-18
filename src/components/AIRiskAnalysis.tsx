import React, { useState } from 'react';
import {
  Brain,
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Calendar,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { AIHealthRisk, SummaryMetrics } from '../types/health';

interface AIRiskAnalysisProps {
  risks: AIHealthRisk[];
  metrics: SummaryMetrics;
  onScheduleCall: () => void;
  onOpenDoctorChat: () => void;
}

export const AIRiskAnalysis: React.FC<AIRiskAnalysisProps> = ({
  risks,
  metrics,
  onScheduleCall,
  onOpenDoctorChat,
}) => {
  const [expandedRiskId, setExpandedRiskId] = useState<string | null>(risks[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedRiskId(expandedRiskId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs transition-shadow hover:shadow-md mt-4">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-[16.5px] font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              AI-Detected Risk Analysis
            </h2>
            <p className="text-[13px] text-slate-500 mt-0.5">
              Clinical pattern detection & potential health concern identification
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
          {risks.filter((r) => r.severity !== 'normal').length} Concerns Flagged
        </span>
      </div>

      {/* Narrative AI Health Summary Banner */}
      <div className="mt-3.5 p-4 rounded-xl bg-blue-50/60 border border-blue-100">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-[13px] text-blue-950 uppercase tracking-wider mb-1">
              AI Diagnostic Narrative Overview
            </h3>
            <p className="text-[14px] text-slate-800 leading-relaxed font-medium">
              {metrics.narrativeSummary}
            </p>
            <p className="text-[12.5px] text-slate-500 mt-2 italic font-normal">
              Medical Safety Note: Algorithms synthesize pattern correlations for preventative screening.
              Final medical diagnoses and prescriptions require physician oversight.
            </p>
          </div>
        </div>
      </div>

      {/* Risks Accordion List */}
      <div className="mt-4 space-y-3">
        {risks.map((risk) => {
          const isExpanded = expandedRiskId === risk.id;
          const isHigh = risk.severity === 'high';
          const isModerate = risk.severity === 'moderate';
          const isAttention = risk.severity === 'attention';

          const cardBorder = isHigh
            ? 'border-red-200 bg-red-50/20'
            : isModerate
            ? 'border-amber-200 bg-amber-50/20'
            : isAttention
            ? 'border-yellow-200 bg-yellow-50/20'
            : 'border-emerald-200 bg-emerald-50/20';

          const titleColor = isHigh
            ? 'text-red-700'
            : isModerate
            ? 'text-amber-700'
            : isAttention
            ? 'text-yellow-700'
            : 'text-emerald-700';

          return (
            <div
              key={risk.id}
              className={`rounded-xl border transition-all overflow-hidden ${cardBorder}`}
            >
              {/* Header row */}
              <div
                onClick={() => toggleExpand(risk.id)}
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {isHigh ? (
                    <AlertOctagon className="w-5 h-5 text-red-600 shrink-0" />
                  ) : isModerate || isAttention ? (
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}

                  <div>
                    <h4 className={`text-[15px] font-bold ${titleColor} flex items-center gap-2`}>
                      {risk.title}
                    </h4>
                    <p className="text-[13px] text-slate-600 mt-0.5">
                      Measured: <span className="font-bold text-slate-800">{risk.measuredValue}</span> • Ref: {risk.referenceRange}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      isHigh
                        ? 'bg-red-100 text-red-700'
                        : isModerate
                        ? 'bg-amber-100 text-amber-700'
                        : isAttention
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {risk.severity} Concern
                  </span>
                  <button className="text-slate-400 p-0.5">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="p-4 pt-1 border-t border-slate-100 bg-white/80 space-y-3 text-[13.5px]">
                  <div>
                    <p className="font-bold text-slate-800 text-[13px]">Reason for Concern:</p>
                    <p className="text-[13.5px] text-slate-700 mt-1 leading-relaxed">{risk.reason}</p>
                  </div>

                  <div>
                    <p className="font-bold text-slate-800 text-[13px]">Possible Health Implications:</p>
                    <p className="text-[13.5px] text-slate-700 mt-1 leading-relaxed">{risk.implications}</p>
                  </div>

                  {risk.nextSteps.length > 0 && (
                    <div>
                      <p className="font-bold text-slate-800 text-[13px] mb-1.5">
                        Recommended Clinical Next Steps:
                      </p>
                      <ul className="space-y-1.5">
                        {risk.nextSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[13.5px] text-slate-700">
                            <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {risk.doctorConsultRecommended && (
                    <div className="pt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100">
                      <span className="text-[13px] font-bold text-rose-700 flex items-center gap-1.5">
                        <Stethoscope className="w-4 h-4" />
                        Doctor Consultation Recommended for this finding
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={onOpenDoctorChat}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          Chat with Doctor
                        </button>
                        <button
                          onClick={onScheduleCall}
                          className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors flex items-center gap-1.5"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          Schedule Review
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Prominent Action Call Button matching reference image 2 */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs font-medium text-slate-600 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Have qualified doctors review your report directly.</span>
        </div>

        <button
          onClick={onScheduleCall}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <Calendar className="w-4 h-4" />
          Schedule Telehealth Call
        </button>
      </div>
    </div>
  );
};
