import React from 'react';
import { HealthParameter } from '../types/health';
import { ChevronRight } from 'lucide-react';

interface ParameterRiskCardProps {
  parameter: HealthParameter;
  onClickDetails: (parameter: HealthParameter) => void;
}

export const ParameterRiskCard: React.FC<ParameterRiskCardProps> = ({
  parameter,
  onClickDetails,
}) => {
  const { name, value, unit, referenceRange, riskLevel, statusLabel, desiredLevelText, notes } =
    parameter;

  const isHighRisk = riskLevel === 'high';
  const isModerateRisk = riskLevel === 'moderate' || riskLevel === 'attention';

  // Badge styling
  const badgeClass = isHighRisk
    ? 'bg-red-50 text-red-600 border border-red-200'
    : isModerateRisk
    ? 'bg-amber-50 text-amber-600 border border-amber-200'
    : 'bg-emerald-50 text-emerald-600 border border-emerald-200';

  // Value color
  const valueColorClass = isHighRisk
    ? 'text-red-600'
    : isModerateRisk
    ? 'text-amber-600'
    : 'text-emerald-700';

  // Calculate percentage along a 0-100 gauge for the visual range bar
  let barFillPercent = 50;
  let barColor = 'bg-emerald-500';

  if (referenceRange.min !== undefined && referenceRange.max !== undefined) {
    const min = referenceRange.min;
    const max = referenceRange.max;
    const rangeSpan = max - min;
    const lowerBound = Math.max(0, min - rangeSpan * 0.5);
    const upperBound = max + rangeSpan * 0.5;

    const clampedVal = Math.max(lowerBound, Math.min(upperBound, value));
    barFillPercent = Math.round(((clampedVal - lowerBound) / (upperBound - lowerBound)) * 100);

    if (value < min) {
      barColor = value < min * 0.6 ? 'bg-red-500' : 'bg-amber-500';
    } else if (value > max) {
      barColor = value > max * 1.3 ? 'bg-red-500' : 'bg-amber-500';
    } else {
      barColor = 'bg-emerald-500';
    }
  } else if (referenceRange.max !== undefined) {
    const ratio = value / referenceRange.max;
    barFillPercent = Math.min(100, Math.round(ratio * 60));
    barColor = ratio > 1.2 ? 'bg-red-500' : ratio > 1.0 ? 'bg-amber-500' : 'bg-emerald-500';
  } else if (referenceRange.min !== undefined) {
    const ratio = value / referenceRange.min;
    barFillPercent = Math.min(100, Math.round(ratio * 70));
    barColor = ratio < 0.7 ? 'bg-red-500' : ratio < 1.0 ? 'bg-amber-500' : 'bg-emerald-500';
  }

  return (
    <div
      onClick={() => onClickDetails(parameter)}
      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group relative overflow-hidden"
    >
      {/* Top row: Name + Badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-extrabold text-slate-900 text-base tracking-tight group-hover:text-blue-600 transition-colors">
          {name}
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-[13px] font-extrabold tracking-wide shrink-0 ${badgeClass}`}
        >
          {statusLabel || (isHighRisk ? 'Critical' : isModerateRisk ? 'Attention' : 'Optimal')}
        </span>
      </div>

      {/* Big measured value & unit */}
      <div className="flex items-baseline gap-2 my-2">
        <span className={`text-4xl font-black tracking-tight ${valueColorClass}`}>
          {value}
        </span>
        <span className="text-base font-bold text-slate-500">{unit}</span>
      </div>

      {/* Clinical Desired / Reference Range Note */}
      <p className="text-sm text-slate-700 mt-2 leading-relaxed font-medium">
        {desiredLevelText ||
          (referenceRange.text
            ? `Laboratory reference target: ${referenceRange.text}`
            : 'Reference range unavailable for this assay.')}
      </p>

      {/* Visual Health Range Bar */}
      <div className="mt-4">
        {/* The 3-zone color background track */}
        <div className="w-full bg-slate-100 rounded-full h-3.5 relative overflow-hidden flex">
          {/* Deficient / Low zone */}
          <div className="w-1/4 h-full bg-red-100/70 border-r border-white"></div>
          {/* Borderline zone */}
          <div className="w-1/4 h-full bg-amber-100/70 border-r border-white"></div>
          {/* Healthy Normal target zone */}
          <div className="w-1/3 h-full bg-emerald-100/70 border-r border-white"></div>
          {/* High zone */}
          <div className="flex-1 h-full bg-red-100/70"></div>

          {/* Actual measurement fill bar */}
          <div
            className={`absolute top-0 left-0 h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
            style={{ width: `${Math.max(8, barFillPercent)}%` }}
          ></div>
        </div>

        {/* Marker & Range labels */}
        <div className="flex justify-between items-center text-[13px] text-slate-500 mt-2 font-bold">
          <span>Lower limit</span>
          <span className="text-slate-800 font-extrabold">
            {referenceRange.text || 'Normal Zone'}
          </span>
          <span>Upper limit</span>
        </div>
      </div>

      {/* Explanatory footnote */}
      <p className="text-[13px] text-slate-500 mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between font-normal">
        <span className="truncate pr-1">
          {notes || 'Bars compare your results with reference thresholds, not percentage of deficiency.'}
        </span>
        <span className="text-blue-600 font-bold text-sm shrink-0 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
          Details <ChevronRight className="w-4 h-4" />
        </span>
      </p>
    </div>
  );
};
