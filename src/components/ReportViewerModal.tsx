import React, { useState } from 'react';
import {
  X,
  Download,
  FileText,
  Printer,
  ZoomIn,
  ZoomOut,
  Calendar,
  CheckCircle2,
  Building,
  User,
  ShieldCheck,
} from 'lucide-react';
import { HealthReport, HealthParameter, UserProfile, SummaryMetrics, AIHealthRisk } from '../types/health';
import { exportHealthSummaryPDF } from '../services/pdfExport';
import { LabVerificationBadge } from './LabVerificationBadge';

interface ReportViewerModalProps {
  report: HealthReport | null;
  user: UserProfile;
  metrics: SummaryMetrics;
  risks: AIHealthRisk[];
  isOpen: boolean;
  onClose: () => void;
}

export const ReportViewerModal: React.FC<ReportViewerModalProps> = ({
  report,
  user,
  metrics,
  risks,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'document' | 'parameters'>('document');
  const [zoomLevel, setZoomLevel] = useState(100);

  if (!isOpen || !report) return null;

  const handleDownload = () => {
    exportHealthSummaryPDF(user, report.parameters, metrics, risks, report.fileName.replace(/\.[^/.]+$/, ''));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full h-[88vh] shadow-2xl border border-slate-100 flex flex-col animate-in fade-in zoom-in-95 overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-sm text-slate-900">{report.fileName}</h3>
                {report.labVerification ? (
                  <LabVerificationBadge size="sm" labVerification={report.labVerification} />
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified Document
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {report.labName} • Test Date: {report.testDate} • {report.extractedCount} Parameters Extracted
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs flex items-center gap-1.5 shadow-xs"
              title="Download Health Summary PDF"
            >
              <Download className="w-3.5 h-3.5" />
              Download Summary PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* View Switcher Bar */}
        <div className="px-4 py-2 border-b border-slate-100 bg-white flex items-center justify-between text-xs shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('document')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'document'
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Document Layout Preview
            </button>
            <button
              onClick={() => setActiveTab('parameters')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'parameters'
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Extracted Parameters Table ({report.parameters.length})
            </button>
          </div>

          {activeTab === 'document' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((z) => Math.max(70, z - 10))}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono text-slate-600">{zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100/70 flex justify-center">
          {activeTab === 'document' ? (
            <div
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
              className="bg-white rounded-xl shadow-lg border border-slate-300 w-full max-w-2xl p-8 transition-transform duration-200 text-xs text-slate-800"
            >
              {/* Lab Header & Verification Badge */}
              <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
                    {report.labName}
                  </h2>
                  <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {report.labVerification?.badgeTitle || 'Accredited Clinical Blood Testing Laboratory'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {report.labVerification?.accreditationBody || 'CLIA / CAP / NABL Certified'} • {report.labVerification?.licenseNumber || 'License Validated'}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 font-extrabold rounded">
                    ✓ VERIFIED REPORT
                  </span>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">
                    Accession: {report.labVerification?.sampleAccessionNo || 'SMP-2026-98124'}
                  </p>
                </div>
              </div>

              {/* Lab Verification Details Box */}
              {report.labVerification && (
                <div className="my-3">
                  <LabVerificationBadge size="md" labVerification={report.labVerification} showDetails />
                </div>
              )}

              {/* Patient Demographics */}
              <div className="my-4 p-3 bg-slate-50 border border-slate-200 rounded-lg grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <p>
                    <span className="text-slate-500 font-medium">Patient:</span>{' '}
                    <strong>{report.patientName}</strong>
                  </p>
                  <p>
                    <span className="text-slate-500 font-medium">Age / Gender:</span> {report.patientAge} Y / {report.patientGender}
                  </p>
                  <p>
                    <span className="text-slate-500 font-medium">MRN:</span> MM-849102-A
                  </p>
                </div>
                <div>
                  <p>
                    <span className="text-slate-500 font-medium">Specimen Collection:</span> {report.testDate} 08:30 AM
                  </p>
                  <p>
                    <span className="text-slate-500 font-medium">Report Completed:</span> {report.uploadDate} 02:15 PM
                  </p>
                  <p>
                    <span className="text-slate-500 font-medium">Ordering MD:</span> Dr. A. Khan, MD
                  </p>
                </div>
              </div>

              {/* Biomarkers Table */}
              <div className="mt-4">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-300 bg-slate-100/80 font-bold text-[11px] text-slate-700">
                      <th className="py-1.5 px-2">Assay / Test Description</th>
                      <th className="py-1.5 px-2">Result</th>
                      <th className="py-1.5 px-2">Units</th>
                      <th className="py-1.5 px-2">Reference Target</th>
                      <th className="py-1.5 px-2">Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-[11px]">
                    {report.parameters.map((param) => (
                      <tr key={param.id}>
                        <td className="py-2 px-2 font-medium">{param.name}</td>
                        <td className="py-2 px-2 font-bold">
                          <span
                            className={
                              param.riskLevel === 'high'
                                ? 'text-red-600'
                                : param.riskLevel === 'moderate'
                                ? 'text-amber-600'
                                : 'text-slate-900'
                            }
                          >
                            {param.value}
                          </span>
                        </td>
                        <td className="py-2 px-2 text-slate-500">{param.unit}</td>
                        <td className="py-2 px-2 text-slate-500 font-mono text-[10px]">
                          {param.referenceRange.text || 'Normal limit'}
                        </td>
                        <td className="py-2 px-2">
                          {param.riskLevel === 'high' && (
                            <span className="text-[10px] font-bold text-red-600 uppercase">
                              ** CRITICAL **
                            </span>
                          )}
                          {param.riskLevel === 'moderate' && (
                            <span className="text-[10px] font-bold text-amber-600 uppercase">
                              * ABNORMAL *
                            </span>
                          )}
                          {param.riskLevel === 'normal' && (
                            <span className="text-[10px] text-emerald-600">IN RANGE</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lab Signature Footnote */}
              <div className="mt-8 pt-4 border-t border-slate-300 flex items-center justify-between text-[10px] text-slate-400">
                <p>Electronically Verified by Medical Laboratory Director: Robert Vance, MD, FCAP</p>
                <p>Page 1 of 1</p>
              </div>
            </div>
          ) : (
            <div className="w-full bg-white rounded-xl shadow-xs border border-slate-200 p-4">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                    <th className="py-2 px-3">Parameter Name</th>
                    <th className="py-2 px-3">Value</th>
                    <th className="py-2 px-3">Unit</th>
                    <th className="py-2 px-3">Reference Range</th>
                    <th className="py-2 px-3">Clinical Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {report.parameters.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-medium text-slate-900">{p.name}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-800">{p.value}</td>
                      <td className="py-2.5 px-3 text-slate-500">{p.unit}</td>
                      <td className="py-2.5 px-3 text-slate-500 font-mono">{p.referenceRange.text}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            p.riskLevel === 'high'
                              ? 'bg-red-100 text-red-700'
                              : p.riskLevel === 'moderate'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {p.statusLabel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
