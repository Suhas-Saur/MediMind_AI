import React from 'react';
import {
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
} from 'lucide-react';
import { SummaryMetrics } from '../types/health';

interface HealthSummaryCardsProps {
  metrics: SummaryMetrics;
}

export const HealthSummaryCards: React.FC<HealthSummaryCardsProps> = ({ metrics }) => {
  const normalPercent =
    metrics.totalParameters > 0
      ? Math.round((metrics.normalCount / metrics.totalParameters) * 100)
      : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* 1. Total Parameters */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
            Total Analysed
          </span>
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileCheck2 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {metrics.totalParameters}
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Biomarkers parsed</p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Health Score</span>
          <span className="font-extrabold text-blue-600">{metrics.overallHealthScore}/100</span>
        </div>
      </div>

      {/* 2. Normal Parameters */}
      <div className="bg-white rounded-2xl border border-emerald-200 p-4 sm:p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between bg-linear-to-b from-white to-emerald-50/20">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
            Normal Parameters
          </span>
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-emerald-700 tracking-tight">
            {metrics.normalCount}
          </div>
          <p className="text-xs text-emerald-700 font-medium mt-0.5">
            {normalPercent}% in healthy target
          </p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-emerald-100/80 flex items-center justify-between text-xs">
          <span className="text-emerald-700 font-medium">Standard range</span>
          <span className="font-extrabold text-emerald-800">Optimal</span>
        </div>
      </div>

      {/* 3. Abnormal Parameters */}
      <div className="bg-white rounded-2xl border border-amber-200 p-4 sm:p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between bg-linear-to-b from-white to-amber-50/20">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-amber-800 uppercase tracking-wider">
            Moderate Concern
          </span>
          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-amber-700 tracking-tight">
            {metrics.abnormalCount}
          </div>
          <p className="text-xs text-amber-700 font-medium mt-0.5">Borderline or abnormal</p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-amber-100/80 flex items-center justify-between text-xs">
          <span className="text-amber-700 font-medium">Review advised</span>
          <span className="font-extrabold text-amber-800">Attention</span>
        </div>
      </div>

      {/* 4. High-Risk Parameters */}
      <div className="bg-white rounded-2xl border border-red-200 p-4 sm:p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between bg-linear-to-b from-white to-red-50/20">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-red-800 uppercase tracking-wider">
            High-Risk Factors
          </span>
          <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 flex items-center justify-center">
            <AlertOctagon className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2.5">
          <div className="text-3xl font-extrabold text-red-700 tracking-tight">
            {metrics.highRiskCount}
          </div>
          <p className="text-xs text-red-700 font-medium mt-0.5">Critical/severe deficiency</p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-red-100/80 flex items-center justify-between text-xs">
          <span className="text-red-700 font-medium">Doctor connect</span>
          <span className="font-extrabold text-red-800">Priority</span>
        </div>
      </div>
    </div>
  );
};
