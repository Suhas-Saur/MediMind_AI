import React, { useRef } from 'react';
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
import { Stethoscope } from 'lucide-react';

interface DashboardViewProps {
  reports: HealthReport[];
  activeReportId?: string;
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
}) => {
  const recommendationsRef = useRef<HTMLDivElement>(null);

  const handleScrollToRecommendations = () => {
    recommendationsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const spotlightParams = parameters.slice(0, 6);
  const remainingParams = parameters.slice(6);

  return (
    <div className="max-w-[1580px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
      {/* Welcome Banner */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200/90 gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Health Intelligence Dashboard
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
              Live Analysis
            </span>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-1">
            Real-time biometric evaluation, AI-assisted risk detection & direct clinical consults.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => onOpenBooking()}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-[0.99]"
          >
            <Stethoscope className="w-4 h-4" />
            Connect with Doctor
          </button>
        </div>
      </div>

      {/* 3-COLUMN DESKTOP DASHBOARD (Responsive) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 items-start">
        {/* ======================================================== */}
        {/* LEFT COLUMN: MY HEALTH DATA (Col span 3) */}
        {/* ======================================================== */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
              1. My Health Data
            </span>
          </div>

          {/* Section A & B: Report Upload & Auto Parameter Extraction */}
          <ReportUploader
            reports={reports}
            activeReportId={activeReportId}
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
            <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
              2. Health Analytics & AI Risk Analysis
            </span>
          </div>

          {/* A. Overall Health Summary (4 Cards) */}
          <HealthSummaryCards metrics={metrics} />

          {/* B. Parameter-wise Risk Analysis Cards (Exact recreation of reference image 1) */}
          <div>
            <div className="flex items-center justify-between mb-3 px-1">
              <div>
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                  Spotlight Biomarkers & Clinical Zones
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Visual range bars calibrated to individual assay reference thresholds
                </p>
              </div>
              <span className="text-xs text-blue-600 font-bold cursor-pointer hover:underline">
                {parameters.length} Total Biomarkers
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {spotlightParams.map((param) => (
                <ParameterRiskCard
                  key={param.id}
                  parameter={param}
                  onClickDetails={onClickParameterDetails}
                />
              ))}
            </div>

            {/* Collapsible / expandable remaining parameters */}
            {remainingParams.length > 0 && (
              <div className="mt-3.5">
                <details className="group border border-slate-200 rounded-2xl bg-white p-3.5 text-xs">
                  <summary className="font-bold text-slate-800 text-xs cursor-pointer list-none flex items-center justify-between">
                    <span>View Additional Extracted Biomarkers ({remainingParams.length})</span>
                    <span className="text-blue-600 font-bold group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3 pt-3 border-t border-slate-100">
                    {remainingParams.map((param) => (
                      <ParameterRiskCard
                        key={param.id}
                        parameter={param}
                        onClickDetails={onClickParameterDetails}
                      />
                    ))}
                  </div>
                </details>
              </div>
            )}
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
            <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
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
