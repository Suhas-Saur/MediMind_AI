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
  const isEmpty = metrics.totalParameters === 0;
  const normalPercent =
    metrics.totalParameters > 0
      ? Math.round((metrics.normalCount / metrics.totalParameters) * 100)
      : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* 1. Total Parameters */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between min-h-[148px]">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-extrabold text-slate-600 uppercase tracking-wider">
            Total Analysed
          </span>
          <div className="w-8.5 h-8.5 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileCheck2 className="w-4.5 h-4.5" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-3xl sm:text-[34px] font-black text-slate-900 tracking-tight leading-none">
            {metrics.totalParameters}
          </div>
          <p className="text-[13px] text-slate-500 font-medium mt-1">
            {isEmpty ? 'No report uploaded' : 'Biomarkers parsed'}
          </p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[13px]">
          <span className="text-slate-500 font-medium">Health Score</span>
          <span className="font-extrabold text-blue-600">
            {isEmpty ? '--/100' : `${metrics.overallHealthScore}/100`}
          </span>
        </div>
      </div>

      {/* 2. Normal Parameters */}
      <div className={`bg-white rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between min-h-[148px] ${
        isEmpty ? 'border border-slate-200' : 'border border-emerald-200 bg-linear-to-b from-white to-emerald-50/20'
      }`}>
        <div className="flex items-center justify-between">
          <span className={`text-[13px] font-extrabold uppercase tracking-wider ${isEmpty ? 'text-slate-600' : 'text-emerald-800'}`}>
            Normal Parameters
          </span>
          <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center ${isEmpty ? 'bg-slate-100 text-slate-500' : 'bg-emerald-100 text-emerald-700'}`}>
            <CheckCircle2 className="w-4.5 h-4.5" />
          </div>
        </div>
        <div className="mt-2">
          <div className={`text-3xl sm:text-[34px] font-black tracking-tight leading-none ${isEmpty ? 'text-slate-400' : 'text-emerald-700'}`}>
            {isEmpty ? '--' : metrics.normalCount}
          </div>
          <p className={`text-[13px] font-medium mt-1 ${isEmpty ? 'text-slate-400' : 'text-emerald-700'}`}>
            {isEmpty ? 'Awaiting data' : `${normalPercent}% in healthy target`}
          </p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[13px]">
          <span className="text-slate-500 font-medium">Standard range</span>
          <span className={`font-extrabold ${isEmpty ? 'text-slate-500' : 'text-emerald-800'}`}>
            {isEmpty ? 'Awaiting Data' : 'Optimal'}
          </span>
        </div>
      </div>

      {/* 3. Abnormal Parameters */}
      <div className={`bg-white rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between min-h-[148px] ${
        isEmpty ? 'border border-slate-200' : 'border border-amber-200 bg-linear-to-b from-white to-amber-50/20'
      }`}>
        <div className="flex items-center justify-between">
          <span className={`text-[13px] font-extrabold uppercase tracking-wider ${isEmpty ? 'text-slate-600' : 'text-amber-800'}`}>
            Moderate Concern
          </span>
          <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center ${isEmpty ? 'bg-slate-100 text-slate-500' : 'bg-amber-100 text-amber-700'}`}>
            <AlertTriangle className="w-4.5 h-4.5" />
          </div>
        </div>
        <div className="mt-2">
          <div className={`text-3xl sm:text-[34px] font-black tracking-tight leading-none ${isEmpty ? 'text-slate-400' : 'text-amber-700'}`}>
            {isEmpty ? '--' : metrics.abnormalCount}
          </div>
          <p className={`text-[13px] font-medium mt-1 ${isEmpty ? 'text-slate-400' : 'text-amber-700'}`}>
            {isEmpty ? 'Awaiting data' : 'Borderline or abnormal'}
          </p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[13px]">
          <span className="text-slate-500 font-medium">Review advised</span>
          <span className={`font-extrabold ${isEmpty ? 'text-slate-500' : 'text-amber-800'}`}>
            {isEmpty ? 'Pending' : 'Attention'}
          </span>
        </div>
      </div>

      {/* 4. High-Risk Parameters */}
      <div className={`bg-white rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between min-h-[148px] ${
        isEmpty ? 'border border-slate-200' : 'border border-red-200 bg-linear-to-b from-white to-red-50/20'
      }`}>
        <div className="flex items-center justify-between">
          <span className={`text-[13px] font-extrabold uppercase tracking-wider ${isEmpty ? 'text-slate-600' : 'text-red-800'}`}>
            High-Risk Factors
          </span>
          <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center ${isEmpty ? 'bg-slate-100 text-slate-500' : 'bg-red-100 text-red-700'}`}>
            <AlertOctagon className="w-4.5 h-4.5" />
          </div>
        </div>
        <div className="mt-2">
          <div className={`text-3xl sm:text-[34px] font-black tracking-tight leading-none ${isEmpty ? 'text-slate-400' : 'text-red-700'}`}>
            {isEmpty ? '--' : metrics.highRiskCount}
          </div>
          <p className={`text-[13px] font-medium mt-1 ${isEmpty ? 'text-slate-400' : 'text-red-700'}`}>
            {isEmpty ? 'Awaiting data' : 'Critical/severe deficiency'}
          </p>
        </div>
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[13px]">
          <span className="text-slate-500 font-medium">Doctor connect</span>
          <span className={`font-extrabold ${isEmpty ? 'text-slate-500' : 'text-red-800'}`}>
            {isEmpty ? 'Standby' : 'Priority'}
          </span>
        </div>
      </div>
    </div>
  );
};
