import React, { useRef, useState } from 'react';
import { HealthReport, HealthParameter, AIHealthRisk, HealthRecommendation, SummaryMetrics } from '../types/health';
import { Doctor } from '../types/doctor';
import { ReportUploader } from '../components/ReportUploader';
import { ManualHealthEntry } from '../components/ManualHealthEntry';
import { HealthSummaryCards } from '../components/HealthSummaryCards';
import { ParameterRiskCard } from '../components/ParameterRiskCard';
import { HealthCharts } from '../components/HealthCharts';
import { AIRiskAnalysis } from '../components/AIRiskAnalysis';
import { DoctorVerifiedRecommendations } from '../components/DoctorVerifiedRecommendations';
import { AIChatbot } from '../components/AIChatbot';
import { DoctorConnect } from '../components/DoctorConnect';
import { ExtractedReportResult } from '../services/reportExtraction';
import { emptyBaselineParameters } from '../data/demoHealthData';
import { Stethoscope, Sparkles, RotateCcw, Filter, CheckCircle2, ShieldCheck } from 'lucide-react';

interface DashboardViewProps {
  reports: HealthReport[];
  activeReportId?: string | null;
  parameters: HealthParameter[];
  metrics: SummaryMetrics;
  risks: AIHealthRisk[];
  recommendations: HealthRecommendation[];
  doctors: Doctor[];
  userName: string;
  onSelectReport: (reportId: string) => void;
  onReportExtracted: (result: ExtractedReportResult) => void;
  onPreviewReport: (report: HealthReport) => void;
  onDeleteReport: (reportId: string) => void;
  onAddOrUpdateParameters: (newParams: HealthParameter[]) => void;
  onClickParameterDetails: (param: HealthParameter) => void;
  onOpenDoctorChat: (doctor?: Doctor) => void;
  onOpenVideo: (doctor?: Doctor) => void;
  onOpenBooking: (doctor?: Doctor) => void;
  onLoadDemoReport?: () => void;
  onClearDashboard?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  reports,
  activeReportId,
  parameters,
  metrics,
  risks,
  recommendations,
  doctors,
  userName,
  onSelectReport,
  onReportExtracted,
  onPreviewReport,
  onDeleteReport,
  onAddOrUpdateParameters,
  onClickParameterDetails,
  onOpenDoctorChat,
  onOpenVideo,
  onOpenBooking,
  onLoadDemoReport,
  onClearDashboard,
}) => {
  const recommendationsRef = useRef<HTMLDivElement>(null);
  const [paramCategoryFilter, setParamCategoryFilter] = useState<'all' | 'vitamins' | 'blood_sugar' | 'blood_pressure' | 'lipids' | 'renal_thyroid'>('all');

  const isEmpty = parameters.length === 0;

  const handleScrollToRecommendations = () => {
    recommendationsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter parameters based on selected category tab
  const getFilteredParameters = (): HealthParameter[] => {
    if (isEmpty) {
      return emptyBaselineParameters;
    }
    if (paramCategoryFilter === 'all') {
      return parameters;
    }
    if (paramCategoryFilter === 'vitamins') {
      return parameters.filter((p) => p.category === 'vitamins');
    }
    if (paramCategoryFilter === 'blood_sugar') {
      return parameters.filter((p) => p.category === 'blood_sugar');
    }
    if (paramCategoryFilter === 'blood_pressure') {
      return parameters.filter((p) => p.category === 'blood_pressure');
    }
    if (paramCategoryFilter === 'lipids') {
      return parameters.filter((p) => p.category === 'lipids');
    }
    if (paramCategoryFilter === 'renal_thyroid') {
      return parameters.filter(
        (p) => p.category === 'renal' || p.category === 'thyroid' || p.category === 'cbc' || p.category === 'other'
      );
    }
    return parameters;
  };

  const displayParams = getFilteredParameters();

  return (
    <div className="max-w-[1780px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
      {/* Welcome Banner */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200/90 gap-3.5">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Health Intelligence Dashboard
            </h1>
            {isEmpty ? (
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200">
                Awaiting Data Upload
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                Live Analysis ({parameters.length} Biomarkers)
              </span>
            )}
          </div>
          <p className="text-[14.5px] text-slate-600 mt-1">
            Real-time biometric evaluation, AI-assisted risk detection & direct clinical consults.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
          {isEmpty ? (
            <>
              {onLoadDemoReport && (
                <button
                  onClick={onLoadDemoReport}
                  className="px-4.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-[13.5px] shadow-sm flex items-center gap-2 transition-all active:scale-[0.99]"
                >
                  <Sparkles className="w-4 h-4" />
                  Load Demo Report (Oct 2026 Panel)
                </button>
              )}
              <button
                onClick={() => onOpenBooking()}
                className="px-4.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[13.5px] flex items-center gap-2 transition-all"
              >
                <Stethoscope className="w-4 h-4" />
                Connect with Doctor
              </button>
            </>
          ) : (
            <>
              {onClearDashboard && (
                <button
                  onClick={onClearDashboard}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[13.5px] flex items-center gap-2 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  Clear Dashboard (Empty State)
                </button>
              )}
              <button
                onClick={() => onOpenBooking()}
                className="px-4.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-[13.5px] shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-[0.99]"
              >
                <Stethoscope className="w-4 h-4" />
                Connect with Doctor
              </button>
            </>
          )}
        </div>
      </div>

      {/* 3-COLUMN DESKTOP DASHBOARD (Responsive) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 items-start">
        {/* ======================================================== */}
        {/* LEFT COLUMN: MY HEALTH DATA (Col span 3) */}
        {/* ======================================================== */}
        <div className="lg:col-span-3 space-y-4.5">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span className="text-[13px] font-extrabold text-slate-700 uppercase tracking-wider">
              1. My Health Data
            </span>
          </div>

          {/* Section A & B: Report Upload & Auto Parameter Extraction */}
          <ReportUploader
            reports={reports}
            activeReportId={activeReportId || undefined}
            onSelectReport={onSelectReport}
            onReportExtracted={onReportExtracted}
            onPreviewReport={onPreviewReport}
            onDeleteReport={onDeleteReport}
          />

          {/* Section C: Manual Health Data Entry */}
          <ManualHealthEntry onAddOrUpdateParameters={onAddOrUpdateParameters} />
        </div>

        {/* ======================================================== */}
        {/* CENTRE COLUMN: HEALTH ANALYTICS & RISK ANALYSIS (Col span 6) */}
        {/* ======================================================== */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
            <span className="text-[13px] font-extrabold text-slate-700 uppercase tracking-wider">
              2. Health Analytics & AI Risk Analysis
            </span>
          </div>

          {/* Empty State Banner (Shown when no report is uploaded) */}
          {isEmpty && (
            <div className="bg-linear-to-r from-blue-50/80 via-white to-indigo-50/80 border border-blue-200/80 rounded-2xl p-4.5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-[14.5px]">
                    Empty Baseline State: Awaiting Report Upload
                  </h3>
                  <p className="text-[13px] text-slate-600 mt-0.5 leading-relaxed">
                    Upload your laboratory report on the left or click demo data to evaluate your parameters against clinical reference zones with uniform range bars.
                  </p>
                </div>
              </div>
              {onLoadDemoReport && (
                <button
                  onClick={onLoadDemoReport}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shrink-0 shadow-xs transition-colors"
                >
                  Load Sample Panel
                </button>
              )}
            </div>
          )}

          {/* Active Report Legal Laboratory Verification Banner */}
          {!isEmpty && reports.length > 0 && (
            (() => {
              const activeReport = reports.find((r) => r.id === activeReportId) || reports[0];
              const labVerif = activeReport?.labVerification;
              if (!labVerif) return null;
              return (
                <div
                  className={`p-4 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs ${
                    labVerif.isVerifiedLegalLab
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
                        labVerif.isVerifiedLegalLab
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-[14px] text-slate-900">
                          {labVerif.labName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            labVerif.isVerifiedLegalLab
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-amber-100 text-amber-800 border-amber-300'
                          }`}
                        >
                          {labVerif.isVerifiedLegalLab
                            ? 'Legally Verified Blood Testing Laboratory'
                            : 'Unverified Laboratory Accreditation'}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-slate-600 mt-0.5">
                        {labVerif.accreditationBody}{' '}
                        {labVerif.licenseNumber && (
                          <span className="font-mono font-medium">({labVerif.licenseNumber})</span>
                        )}
                        {' • '}Pathologist: {labVerif.signoffPathologist}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="font-bold text-emerald-700 bg-white px-2.5 py-1 rounded-lg border border-emerald-200 text-xs shadow-2xs inline-block">
                      {labVerif.confidenceScore}% Legal Lab Authenticated
                    </span>
                  </div>
                </div>
              );
            })()
          )}

          {/* A. Overall Health Summary (4 Cards) */}
          <HealthSummaryCards metrics={metrics} />

          {/* B. Parameter-wise Risk Analysis Cards (Exact recreation of reference image 1) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 border-b border-slate-100 gap-2 mb-4">
              <div>
                <h3 className="text-[15.5px] font-extrabold text-slate-900 tracking-tight">
                  {isEmpty ? 'Baseline Clinical Parameters & Reference Zones' : 'Spotlight Biomarkers & Clinical Zones'}
                </h3>
                <p className="text-[13px] text-slate-500 mt-0.5">
                  {isEmpty
                    ? 'Visual range bars calibrated to standard diagnostic thresholds (empty bars awaiting lab values)'
                    : 'Visual range bars calibrated to individual assay reference thresholds for all parsed parameters'}
                </p>
              </div>

              <span className="text-[13px] text-blue-600 font-bold shrink-0 self-start sm:self-auto">
                {isEmpty ? '6 Baseline Indicators' : `${parameters.length} Extracted Parameters`}
              </span>
            </div>

            {/* Category Filter Tabs (Always visible for easy navigation across all parameters) */}
            {!isEmpty && (
              <div className="flex items-center gap-1.5 pb-3 overflow-x-auto text-[13px] mb-2">
                <button
                  onClick={() => setParamCategoryFilter('all')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors shrink-0 ${
                    paramCategoryFilter === 'all'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All Biomarkers ({parameters.length})
                </button>
                <button
                  onClick={() => setParamCategoryFilter('vitamins')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors shrink-0 ${
                    paramCategoryFilter === 'vitamins'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Vitamins & Minerals
                </button>
                <button
                  onClick={() => setParamCategoryFilter('blood_sugar')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors shrink-0 ${
                    paramCategoryFilter === 'blood_sugar'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Blood Sugar & HbA1c
                </button>
                <button
                  onClick={() => setParamCategoryFilter('blood_pressure')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors shrink-0 ${
                    paramCategoryFilter === 'blood_pressure'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Blood Pressure & Cardiac
                </button>
                <button
                  onClick={() => setParamCategoryFilter('lipids')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors shrink-0 ${
                    paramCategoryFilter === 'lipids'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Lipid Profile
                </button>
                <button
                  onClick={() => setParamCategoryFilter('renal_thyroid')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors shrink-0 ${
                    paramCategoryFilter === 'renal_thyroid'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Renal, Liver & Thyroid
                </button>
              </div>
            )}

            {/* Grid of Parameter Range Cards (Zero layout shuffle guaranteed) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {displayParams.map((param) => (
                <ParameterRiskCard
                  key={param.id}
                  parameter={param}
                  onClickDetails={onClickParameterDetails}
                />
              ))}
            </div>
          </div>

          {/* C. Interactive Health Charts (Recharts) */}
          <HealthCharts parameters={parameters} reports={reports} />

          {/* Section 5: AI-Detected Health Risk Analysis (Prominent Card matching reference image 2) */}
          <AIRiskAnalysis
            risks={risks}
            metrics={metrics}
            onScheduleCall={() => onOpenBooking()}
            onOpenDoctorChat={() => onOpenDoctorChat()}
          />

          {/* Section 6: Doctor-Verified Recommendations */}
          <div ref={recommendationsRef}>
            <DoctorVerifiedRecommendations
              recommendations={recommendations}
              onOpenBooking={() => onOpenBooking()}
            />
          </div>
        </div>

        {/* ======================================================== */}
        {/* RIGHT COLUMN: AI ASSISTANT & DOCTOR CONSULTATION (Col span 3) */}
        {/* ======================================================== */}
        <div className="lg:col-span-3 space-y-5">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <span className="text-[13px] font-extrabold text-slate-700 uppercase tracking-wider">
              3. AI Assistant & Doctor Support
            </span>
          </div>

          {/* Section 7: MediMind AI Health Assistant Chatbot */}
          <AIChatbot
            parameters={parameters}
            userName={userName}
            onOpenBooking={() => onOpenBooking()}
            onOpenDoctorChat={() => onOpenDoctorChat()}
            onScrollToRecommendations={handleScrollToRecommendations}
          />

          {/* Section 8: Doctor Connect (Live consultation & Available Doctors) */}
          <DoctorConnect
            doctors={doctors}
            onOpenChat={(doc) => onOpenDoctorChat(doc)}
            onOpenVideo={(doc) => onOpenVideo(doc)}
            onOpenBooking={(doc) => onOpenBooking(doc)}
          />
        </div>
      </div>
    </div>
  );
};
