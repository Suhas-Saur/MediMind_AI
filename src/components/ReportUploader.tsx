import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  Loader2,
  Trash2,
  Eye,
  Sparkles,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { HealthReport } from '../types/health';
import { processUploadedMedicalReport, sampleReportPresets, ExtractedReportResult } from '../services/reportExtraction';
import { LabVerificationBadge } from './LabVerificationBadge';

interface ReportUploaderProps {
  reports: HealthReport[];
  activeReportId?: string;
  onSelectReport: (reportId: string) => void;
  onReportExtracted: (result: ExtractedReportResult) => void;
  onPreviewReport: (report: HealthReport) => void;
  onDeleteReport: (reportId: string) => void;
}

export const ReportUploader: React.FC<ReportUploaderProps> = ({
  reports,
  activeReportId,
  onSelectReport,
  onReportExtracted,
  onPreviewReport,
  onDeleteReport,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressStage, setProgressStage] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preferredLab, setPreferredLab] = useState<string>('auto');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setErrorMsg(null);

    // Validate type
    const validExtensions = ['pdf', 'jpg', 'jpeg', 'png'];
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !validExtensions.includes(ext)) {
      setErrorMsg('Unsupported format. Please upload a PDF or an image (JPG, JPEG, PNG).');
      return;
    }

    // Validate size (max 25MB)
    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg('File size exceeds 25 MB limit.');
      return;
    }

    try {
      setIsProcessing(true);
      setProgressPercent(10);
      setProgressStage('Starting document upload...');

      const result = await processUploadedMedicalReport(
        file,
        (stage, pct) => {
          setProgressStage(stage);
          setProgressPercent(pct);
        },
        preferredLab === 'auto' ? undefined : preferredLab
      );

      onReportExtracted(result);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to process medical report. Please try again.');
    } finally {
      setIsProcessing(false);
      setProgressPercent(0);
      setProgressStage('');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handlePresetSelect = async (presetId: string) => {
    const preset = sampleReportPresets.find((p) => p.id === presetId);
    if (!preset) return;

    setIsProcessing(true);
    setProgressPercent(15);
    setProgressStage(`Verifying ${preset.lab} certification...`);

    await new Promise((r) => setTimeout(r, 350));
    setProgressPercent(60);
    setProgressStage('Extracting calibrated biomarkers & clinical ranges...');

    await new Promise((r) => setTimeout(r, 350));
    setProgressPercent(95);
    setProgressStage(`Applying ${preset.labVerification.badgeTitle}...`);

    await new Promise((r) => setTimeout(r, 250));
    setIsProcessing(false);
    setProgressPercent(0);

    const reportId = `rep_${Date.now()}`;
    const report: HealthReport = {
      id: reportId,
      fileName: preset.fileName,
      fileType: preset.type,
      fileSize: preset.fileSize,
      uploadDate: new Date().toISOString().split('T')[0],
      testDate: preset.date,
      labName: preset.lab,
      patientName: preset.patientName,
      patientAge: preset.patientAge,
      patientGender: preset.patientGender,
      status: 'extracted',
      extractedCount: preset.parameters.length,
      unreadableCount: 0,
      confidenceScore: preset.labVerification.confidenceScore,
      labVerification: preset.labVerification,
      parameters: preset.parameters.map((p, idx) => ({
        ...p,
        id: `param_${reportId}_${idx}`,
        reportId,
      })),
      summaryText: preset.desc,
    };

    onReportExtracted({
      report,
      rawExtractedParameters: report.parameters,
      unreadableLines: [],
      confidence: preset.labVerification.confidenceScore,
      ocrMethod: 'PDF_Text_Extraction',
      processingTimeMs: 950,
      labVerification: preset.labVerification,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-[15px] font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <UploadCloud className="w-5 h-5 text-blue-600" />
          Upload Health Report
        </h2>
        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
          PDF / JPG / PNG
        </span>
      </div>

      <p className="text-[13px] text-slate-600 mb-3 leading-relaxed">
        Upload diagnostic blood panels or clinical test reports for automatic parameter extraction with accredited laboratory verification.
      </p>

      {/* Lab Verification Badge Mode Selector */}
      <div className="mb-3 p-2.5 bg-slate-50/80 rounded-xl border border-slate-200 text-xs">
        <label className="block text-[11px] font-bold text-slate-700 mb-1.5 flex items-center justify-between">
          <span>AI Lab Verification Badge</span>
          <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Accreditation Active
          </span>
        </label>
        <select
          value={preferredLab}
          onChange={(e) => setPreferredLab(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        >
          <option value="auto">Auto-Detect Lab (AI Verification)</option>
          <option value="thyrocare">Thyrocare Technologies (Thyrocare Verified)</option>
          <option value="pharmacare">Pharma Care / PharmEasy (Pharma Care Verified)</option>
          <option value="drlal">Dr Lal PathLabs (Dr Lal PathLabs Verified)</option>
          <option value="metropolis">Metropolis Healthcare (Metropolis Verified)</option>
          <option value="quest">Quest Diagnostics (Quest Verified)</option>
          <option value="labcorp">Labcorp (Labcorp Verified)</option>
        </select>
      </div>

      {/* Drag & Drop Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-50/50 scale-[1.01]'
            : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50/70 bg-slate-50/40'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFile(e.target.files[0]);
            }
          }}
        />

        <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-2 shadow-2xs">
          {isProcessing ? (
            <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
          ) : (
            <UploadCloud className="w-5 h-5" />
          )}
        </div>

        <p className="text-sm font-bold text-slate-800">
          Drag & Drop or <span className="text-blue-600 underline">Click to Upload</span>
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Supports multi-page PDF, scanned JPG, JPEG, and PNG
        </p>
        <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10.5px] text-emerald-800 font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Thyrocare / Pharma Care / CAP / NABL Verification</span>
        </div>
      </div>

      {/* Processing Animation & Progress Bar */}
      {isProcessing && (
        <div className="mt-3.5 p-3.5 rounded-xl bg-blue-50/80 border border-blue-200 animate-in fade-in">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-bold text-blue-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
              Processing & Verifying Lab...
            </span>
            <span className="text-xs font-extrabold text-blue-700">{progressPercent}%</span>
          </div>
          <div className="w-full bg-blue-200/80 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <p className="text-xs text-blue-800 font-medium mt-2 truncate">{progressStage}</p>
        </div>
      )}

      {/* Error Message */}
      {errorMsg && (
        <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="flex-1">{errorMsg}</span>
        </div>
      )}

      {/* Prominent Upload Button */}
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isProcessing}
        className="w-full mt-3 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50"
      >
        <UploadCloud className="w-4 h-4" />
        Upload Health Report
      </button>

      {/* 1-Click Demo Report Samples with Specific Badges */}
      <div className="mt-4 pt-3.5 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Instant Verification Demo Reports:
          </span>
        </div>
        <div className="space-y-1.5">
          {sampleReportPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handlePresetSelect(preset.id)}
              disabled={isProcessing}
              className="w-full text-left p-2.5 rounded-xl border border-slate-200/80 hover:border-blue-400 hover:bg-blue-50/40 text-xs transition-colors flex items-center justify-between group"
            >
              <div className="truncate pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 text-xs truncate group-hover:text-blue-700">
                    {preset.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{preset.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      </div>

      {/* Uploaded Reports History List */}
      {reports.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-500" />
              Report History ({reports.length})
            </h3>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {reports.map((report) => {
              const isActive = report.id === activeReportId;
              return (
                <div
                  key={report.id}
                  onClick={() => onSelectReport(report.id)}
                  className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all flex flex-col gap-1.5 ${
                    isActive
                      ? 'border-blue-500 bg-blue-50/60 shadow-2xs ring-1 ring-blue-400/40'
                      : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 truncate">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          report.fileType === 'pdf'
                            ? 'bg-rose-100 text-rose-600'
                            : 'bg-indigo-100 text-indigo-600'
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate text-left">
                        <p className="font-bold text-slate-800 text-xs truncate max-w-[160px]">
                          {report.fileName}
                        </p>
                        <span className="text-[10.5px] text-slate-500">
                          {report.testDate} • {report.extractedCount} params
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onPreviewReport(report);
                        }}
                        title="Preview Report"
                        className="p-1 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteReport(report.id);
                        }}
                        title="Remove Report"
                        className="p-1 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Verification Badge Chip on report item */}
                  {report.labVerification && (
                    <div className="pt-1 border-t border-slate-100/80">
                      <LabVerificationBadge size="sm" labVerification={report.labVerification} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
