import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Edit2,
  Trash2,
  Plus,
  X,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { HealthParameter, HealthReport } from '../types/health';
import { ExtractedReportResult } from '../services/reportExtraction';

interface ExtractionReviewModalProps {
  extractionResult: ExtractedReportResult | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveParameters: (report: HealthReport, parameters: HealthParameter[]) => void;
}

export const ExtractionReviewModal: React.FC<ExtractionReviewModalProps> = ({
  extractionResult,
  isOpen,
  onClose,
  onSaveParameters,
}) => {
  const [parameters, setParameters] = useState<HealthParameter[]>(
    extractionResult ? extractionResult.rawExtractedParameters : []
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (extractionResult) {
      setParameters(extractionResult.rawExtractedParameters);
    }
  }, [extractionResult]);

  if (!isOpen || !extractionResult) return null;

  const handleValueChange = (id: string, newVal: number) => {
    setParameters((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        // recalculate simple status
        let riskLevel: 'normal' | 'moderate' | 'high' = 'normal';
        let statusLabel = 'Normal';
        if (p.referenceRange.max !== undefined && newVal > p.referenceRange.max) {
          riskLevel = 'moderate';
          statusLabel = 'Elevated';
        } else if (p.referenceRange.min !== undefined && newVal < p.referenceRange.min) {
          riskLevel = newVal < p.referenceRange.min * 0.5 ? 'high' : 'moderate';
          statusLabel = newVal < p.referenceRange.min * 0.5 ? 'Severe deficiency' : 'Low';
        }
        return {
          ...p,
          value: newVal,
          riskLevel,
          statusLabel,
        };
      })
    );
  };

  const handleUnitChange = (id: string, newUnit: string) => {
    setParameters((prev) =>
      prev.map((p) => (p.id === id ? { ...p, unit: newUnit } : p))
    );
  };

  const handleDelete = (id: string) => {
    setParameters((prev) => prev.filter((p) => p.id !== id));
  };

  const handleConfirmSave = () => {
    const updatedReport: HealthReport = {
      ...extractionResult.report,
      extractedCount: parameters.length,
      parameters,
      status: 'verified',
    };
    onSaveParameters(updatedReport, parameters);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-2xs">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900">
                  Confirm Extracted Health Parameters
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  {extractionResult.confidence}% Confidence
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Extracted from <span className="font-semibold">{extractionResult.report.fileName}</span> • {extractionResult.report.labName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Legal Laboratory & Accreditation Verification Card */}
        {extractionResult.labVerification && (
          <div
            className={`my-2 p-3.5 rounded-xl border text-xs shrink-0 ${
              extractionResult.labVerification.isVerifiedLegalLab
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                : 'bg-amber-50/80 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className={`w-5 h-5 shrink-0 ${
                    extractionResult.labVerification.isVerifiedLegalLab
                      ? 'text-emerald-600'
                      : 'text-amber-600'
                  }`}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-xs tracking-tight">
                      {extractionResult.labVerification.isVerifiedLegalLab
                        ? 'AI Verified: Legal Diagnostic Laboratory'
                        : 'Unverified Laboratory Issuer'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        extractionResult.labVerification.isVerifiedLegalLab
                          ? 'bg-emerald-200/70 text-emerald-800'
                          : 'bg-amber-200/70 text-amber-800'
                      }`}
                    >
                      {extractionResult.labVerification.labName}
                    </span>
                  </div>
                  <p className="text-[11px] opacity-90 mt-0.5">
                    {extractionResult.labVerification.accreditationBody}{' '}
                    {extractionResult.labVerification.licenseNumber && (
                      <span className="font-mono font-semibold">
                        ({extractionResult.labVerification.licenseNumber})
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <span className="text-[11px] font-bold text-emerald-700 bg-white/80 px-2 py-0.5 rounded-lg border border-emerald-200 shrink-0">
                {extractionResult.labVerification.confidenceScore}% Validated
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed border-t border-emerald-200/60 pt-2 opacity-95">
              {extractionResult.labVerification.verificationMessage}
            </p>

            {extractionResult.labVerification.verifiedFeatures.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {extractionResult.labVerification.verifiedFeatures.map((feat, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[10px] bg-white/70 px-2 py-0.5 rounded-md font-medium border border-emerald-200/50"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {feat}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Verification Alert Banner */}
        <div className="my-2 p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-blue-900 text-xs flex items-start gap-2.5 shrink-0">
          <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed text-[11px]">
            <span className="font-semibold">Review before saving:</span> Please review the extracted
            biomarkers, units, and laboratory reference ranges below. You can directly edit any numbers
            or correct missing values before they populate your dashboard.
          </div>
        </div>

        {/* Parameters Review Table */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 my-2">
          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-700 font-semibold border-b border-slate-200 text-[11px]">
                  <th className="py-2.5 px-3">Parameter Name</th>
                  <th className="py-2.5 px-3">Measured Value</th>
                  <th className="py-2.5 px-3">Unit</th>
                  <th className="py-2.5 px-3">Reference Range</th>
                  <th className="py-2.5 px-3">Extracted Status</th>
                  <th className="py-2.5 px-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {parameters.map((param) => {
                  const isEditing = editingId === param.id;
                  const isAbnormal = param.riskLevel !== 'normal';
                  return (
                    <tr
                      key={param.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isAbnormal ? 'bg-amber-50/30' : ''
                      }`}
                    >
                      <td className="py-2 px-3 font-medium text-slate-800">
                        {param.name}
                      </td>
                      <td className="py-2 px-3 font-semibold">
                        {isEditing ? (
                          <input
                            type="number"
                            step="any"
                            value={param.value}
                            onChange={(e) =>
                              handleValueChange(param.id, parseFloat(e.target.value) || 0)
                            }
                            className="w-20 px-2 py-1 rounded-md border border-blue-400 bg-white text-xs font-semibold focus:outline-hidden"
                          />
                        ) : (
                          <span
                            className={
                              param.riskLevel === 'high'
                                ? 'text-red-600 font-bold'
                                : param.riskLevel === 'moderate'
                                ? 'text-amber-600 font-bold'
                                : 'text-slate-900'
                            }
                          >
                            {param.value}
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-slate-600">
                        {isEditing ? (
                          <input
                            type="text"
                            value={param.unit}
                            onChange={(e) => handleUnitChange(param.id, e.target.value)}
                            className="w-16 px-1.5 py-1 rounded-md border border-slate-300 text-xs"
                          />
                        ) : (
                          param.unit
                        )}
                      </td>
                      <td className="py-2 px-3 text-slate-500 font-mono text-[11px]">
                        {param.referenceRange.text || 'Unavailable'}
                      </td>
                      <td className="py-2 px-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            param.riskLevel === 'high'
                              ? 'bg-red-100 text-red-700'
                              : param.riskLevel === 'moderate'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {param.riskLevel === 'high' && <AlertTriangle className="w-2.5 h-2.5" />}
                          {param.riskLevel === 'normal' && <CheckCircle2 className="w-2.5 h-2.5" />}
                          {param.statusLabel}
                        </span>
                      </td>
                      <td className="py-2 px-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => setEditingId(isEditing ? null : param.id)}
                            className={`p-1 rounded-md text-xs transition-colors ${
                              isEditing
                                ? 'text-blue-600 bg-blue-100 font-semibold'
                                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                            }`}
                            title={isEditing ? 'Done editing' : 'Edit value'}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(param.id)}
                            className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Remove parameter"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Extraction Summary & Actions */}
        <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 flex items-center gap-2">
            <span>
              <strong>{parameters.length}</strong> parameters ready to save
            </span>
            <span>•</span>
            <span className="text-emerald-700 font-semibold">0 unreadable lines</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-medium text-xs hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmSave}
              className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
            >
              <CheckCircle2 className="w-4 h-4" />
              Save & Populate Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
