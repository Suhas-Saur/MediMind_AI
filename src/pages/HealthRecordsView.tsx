import React, { useState } from 'react';
import {
  FileText,
  Download,
  Eye,
  Trash2,
  Calendar,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  UploadCloud,
  FileCheck,
} from 'lucide-react';
import { HealthReport, HealthParameter, UserProfile, SummaryMetrics, AIHealthRisk } from '../types/health';
import { exportHealthSummaryPDF } from '../services/pdfExport';
import { LabVerificationBadge } from '../components/LabVerificationBadge';

interface HealthRecordsViewProps {
  reports: HealthReport[];
  parameters: HealthParameter[];
  user: UserProfile;
  metrics: SummaryMetrics;
  risks: AIHealthRisk[];
  onPreviewReport: (report: HealthReport) => void;
  onDeleteReport: (reportId: string) => void;
  onSelectReport: (reportId: string) => void;
  activeReportId?: string;
}

export const HealthRecordsView: React.FC<HealthRecordsViewProps> = ({
  reports,
  parameters,
  user,
  metrics,
  risks,
  onPreviewReport,
  onDeleteReport,
  onSelectReport,
  activeReportId,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredParameters = parameters.filter((param) => {
    const matchesSearch =
      param.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      param.statusLabel.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || param.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleExportPDF = () => {
    exportHealthSummaryPDF(user, parameters, metrics, risks);
  };

  return (
    <div className="max-w-[1780px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            My Health Records & Reports Archive
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Access past lab reports, extracted clinical biomarkers, and export digital health summaries.
          </p>
        </div>

        <button
          onClick={handleExportPDF}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-xs shadow-md shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
        >
          <Download className="w-4 h-4" />
          Export Complete Health PDF
        </button>
      </div>

      {/* Reports Grid */}
      <div>
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
          Diagnostic Reports ({reports.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((rep) => {
            const isActive = rep.id === activeReportId;
            return (
              <div
                key={rep.id}
                className={`p-4 rounded-2xl border transition-all bg-white flex flex-col justify-between ${
                  isActive
                    ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                          rep.fileType === 'pdf'
                            ? 'bg-rose-100 text-rose-600'
                            : 'bg-indigo-100 text-indigo-600'
                        }`}
                      >
                        {rep.fileType.toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-xs truncate max-w-[180px]">
                          {rep.fileName}
                        </h3>
                        <p className="text-[10px] text-slate-400">{rep.fileSize}</p>
                      </div>
                    </div>

                    {rep.labVerification ? (
                      <LabVerificationBadge size="sm" labVerification={rep.labVerification} />
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Verified
                      </span>
                    )}
                  </div>

                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Test Date: <span className="font-medium text-slate-800">{rep.testDate}</span>
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      Lab: {rep.labName}
                    </p>
                    <p className="text-[11px] text-blue-700 font-semibold">
                      {rep.extractedCount} Parameters Extracted
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectReport(rep.id)}
                    className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {isActive ? 'Active on Dashboard' : 'Load to Dashboard'}
                  </button>
                  <button
                    onClick={() => onPreviewReport(rep)}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                    title="Preview Document"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  {reports.length > 1 && (
                    <button
                      onClick={() => onDeleteReport(rep.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50"
                      title="Remove Report"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Extracted Biomarkers Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              All Extracted Parameters ({filteredParameters.length})
            </h2>
            <p className="text-xs text-slate-500">
              Filter by medical system category or search by parameter name
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search parameter..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 bg-white"
            >
              <option value="all">All Categories</option>
              <option value="vitamins">Vitamins</option>
              <option value="blood_sugar">Blood Sugar</option>
              <option value="blood_pressure">Blood Pressure</option>
              <option value="lipids">Lipids</option>
              <option value="cbc">Complete Blood Count</option>
              <option value="renal">Renal Function</option>
              <option value="thyroid">Thyroid Function</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200 text-[11px]">
                <th className="py-2.5 px-3">Parameter</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Measured Value</th>
                <th className="py-2.5 px-3">Reference Range</th>
                <th className="py-2.5 px-3">Test Date</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredParameters.map((param) => (
                <tr key={param.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-3 font-semibold text-slate-900">{param.name}</td>
                  <td className="py-2.5 px-3 text-slate-500 capitalize">{param.category.replace('_', ' ')}</td>
                  <td className="py-2.5 px-3 font-bold text-slate-900">
                    <span
                      className={
                        param.riskLevel === 'high'
                          ? 'text-red-600'
                          : param.riskLevel === 'moderate'
                          ? 'text-amber-600'
                          : 'text-slate-900'
                      }
                    >
                      {param.value} {param.unit}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">
                    {param.referenceRange.text || 'Normal limit'}
                  </td>
                  <td className="py-2.5 px-3 text-slate-400">{param.testDate}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        param.riskLevel === 'high'
                          ? 'bg-red-100 text-red-700'
                          : param.riskLevel === 'moderate'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {param.statusLabel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
