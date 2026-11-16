import React from 'react';
import {
  X,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Utensils,
  HelpCircle,
  Stethoscope,
  Info,
  Calendar,
} from 'lucide-react';
import { HealthParameter } from '../types/health';

interface ParameterDetailModalProps {
  parameter: HealthParameter | null;
  isOpen: boolean;
  onClose: () => void;
  onConsultDoctor: (param: HealthParameter) => void;
}

export const ParameterDetailModal: React.FC<ParameterDetailModalProps> = ({
  parameter,
  isOpen,
  onClose,
  onConsultDoctor,
}) => {
  if (!isOpen || !parameter) return null;

  const isHigh = parameter.riskLevel === 'high';
  const isModerate = parameter.riskLevel === 'moderate' || parameter.riskLevel === 'attention';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-slate-100">
          <div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide inline-block mb-1.5 ${
                isHigh
                  ? 'bg-red-100 text-red-700'
                  : isModerate
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {parameter.statusLabel}
            </span>
            <h3 className="font-bold text-base text-slate-900">{parameter.name}</h3>
            <p className="text-xs text-slate-500">Test Date: {parameter.testDate}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big Value Display */}
        <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Your Measured Level
            </p>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span
                className={`text-3xl font-extrabold ${
                  isHigh ? 'text-red-600' : isModerate ? 'text-amber-600' : 'text-emerald-700'
                }`}
              >
                {parameter.value}
              </span>
              <span className="text-sm font-semibold text-slate-600">{parameter.unit}</span>
            </div>
          </div>

          <div className="text-right text-xs">
            <span className="text-[11px] font-semibold text-slate-500 block">Reference Target</span>
            <span className="font-mono font-bold text-slate-800 text-xs">
              {parameter.referenceRange.text}
            </span>
          </div>
        </div>

        {/* Clinical Breakdown */}
        <div className="space-y-3.5 text-xs text-slate-700">
          {/* Clinical Significance */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5 mb-1">
              <Info className="w-3.5 h-3.5 text-blue-600" />
              Clinical Significance
            </h4>
            <p className="text-slate-600 leading-relaxed">
              {parameter.clinicalSignificance ||
                `This biomarker measures key physiological metabolic state and cellular balance. Deviations outside laboratory limits indicate altered homeostatic regulation.`}
            </p>
          </div>

          {/* Desired Target Level */}
          {parameter.desiredLevelText && (
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-blue-900">
              <h5 className="font-bold text-[11px] mb-0.5">Target Guideline</h5>
              <p className="text-xs">{parameter.desiredLevelText}</p>
            </div>
          )}

          {/* Dietary Sources / Nutritional Tips */}
          {parameter.dietarySources && parameter.dietarySources.length > 0 && (
            <div>
              <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5 mb-1.5">
                <Utensils className="w-3.5 h-3.5 text-emerald-600" />
                Recommended Nutritional & Dietary Sources
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {parameter.dietarySources.map((source, i) => (
                  <li
                    key={i}
                    className="p-1.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-[11px] text-emerald-900 flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span>{source}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Questions to ask doctor */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5 mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              Questions to Discuss with Your Doctor
            </h4>
            <ul className="space-y-1 text-slate-600 text-[11px]">
              <li>• "What therapeutic dosage or lifestyle protocol do you recommend for this level?"</li>
              <li>• "What is the recommended re-testing interval to ensure progress?"</li>
              <li>• "Are any additional confirmatory diagnostic tests indicated?"</li>
            </ul>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-medium text-xs hover:bg-slate-50"
          >
            Close
          </button>
          <button
            onClick={() => {
              onConsultDoctor(parameter);
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5"
          >
            <Stethoscope className="w-4 h-4" />
            Discuss with Doctor
          </button>
        </div>
      </div>
    </div>
  );
};
