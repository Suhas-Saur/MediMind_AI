import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Activity,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  PieChart as PieChartIcon,
  Layers,
} from 'lucide-react';
import { HealthCharts } from '../components/HealthCharts';
import { HealthSummaryCards } from '../components/HealthSummaryCards';
import { HealthParameter, HealthReport, SummaryMetrics } from '../types/health';
import { historicalTrendData } from '../data/demoHealthData';

interface AnalyticsViewProps {
  parameters: HealthParameter[];
  reports: HealthReport[];
  metrics: SummaryMetrics;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  parameters,
  reports,
  metrics,
}) => {
  return (
    <div className="max-w-[1720px] w-full mx-auto px-3 sm:px-5 lg:px-6 py-5 space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Clinical Analytics & Biometric Trends
          </h1>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-700">
            Multi-Assay Engine
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Evaluate historical trajectories, physiological zone distributions, and biomarker correlations.
        </p>
      </div>

      {/* Summary Cards */}
      <HealthSummaryCards metrics={metrics} />

      {/* Main Interactive Charts Component */}
      <HealthCharts parameters={parameters} reports={reports} />

      {/* Multi-Report Longitudinal Comparison Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
        <div className="pb-3 border-b border-slate-100 mb-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            Longitudinal Report Comparison Matrix
          </h2>
          <p className="text-xs text-slate-500">
            Side-by-side historical tracking across multiple dated diagnostic reports
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200 text-[11px]">
                <th className="py-2.5 px-3">Biomarker</th>
                <th className="py-2.5 px-3">Standard Reference</th>
                <th className="py-2.5 px-3 text-center">Jan 16, 2026</th>
                <th className="py-2.5 px-3 text-center">Jun 12, 2026</th>
                <th className="py-2.5 px-3 text-center bg-blue-50/60 text-blue-900 font-bold">
                  Oct 24, 2026 (Latest)
                </th>
                <th className="py-2.5 px-3 text-right">Trend Direction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-900">Vitamin D (25-OH)</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">30.0 - 100.0 ng/mL</td>
                <td className="py-2.5 px-3 text-center text-slate-600">14.5 ng/mL</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-medium">11.2 ng/mL</td>
                <td className="py-2.5 px-3 text-center font-bold text-red-600 bg-blue-50/30">7.9 ng/mL</td>
                <td className="py-2.5 px-3 text-right text-red-600 font-semibold">Declining (Severe) ↓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-900">Vitamin B12</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">211 - 911 pg/mL</td>
                <td className="py-2.5 px-3 text-center text-slate-600">245 pg/mL</td>
                <td className="py-2.5 px-3 text-center text-slate-600 font-medium">218 pg/mL</td>
                <td className="py-2.5 px-3 text-center font-bold text-amber-600 bg-blue-50/30">192 pg/mL</td>
                <td className="py-2.5 px-3 text-right text-amber-600 font-semibold">Deficit ↓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-900">Fasting Blood Sugar (FBS)</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">70 - 99 mg/dL</td>
                <td className="py-2.5 px-3 text-center text-emerald-600">96 mg/dL</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-medium">102 mg/dL</td>
                <td className="py-2.5 px-3 text-center font-bold text-amber-600 bg-blue-50/30">108 mg/dL</td>
                <td className="py-2.5 px-3 text-right text-amber-600 font-semibold">Rising (Prediabetic) ↑</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-900">HbA1c</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">4.0 - 5.6 %</td>
                <td className="py-2.5 px-3 text-center text-emerald-600">5.5 %</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-medium">5.7 %</td>
                <td className="py-2.5 px-3 text-center font-bold text-amber-600 bg-blue-50/30">5.9 %</td>
                <td className="py-2.5 px-3 text-right text-amber-600 font-semibold">Rising ↑</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-900">Systolic Blood Pressure</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">&lt; 120 mmHg</td>
                <td className="py-2.5 px-3 text-center text-slate-600">122 mmHg</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-medium">128 mmHg</td>
                <td className="py-2.5 px-3 text-center font-bold text-amber-600 bg-blue-50/30">134 mmHg</td>
                <td className="py-2.5 px-3 text-right text-amber-600 font-semibold">Stage 1 HTN ↑</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-900">Total Cholesterol</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">&lt; 200 mg/dL</td>
                <td className="py-2.5 px-3 text-center text-emerald-600">188 mg/dL</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-medium">205 mg/dL</td>
                <td className="py-2.5 px-3 text-center font-bold text-amber-600 bg-blue-50/30">218 mg/dL</td>
                <td className="py-2.5 px-3 text-right text-amber-600 font-semibold">Elevated ↑</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
