import React, { useState } from 'react';
import {
  PlusCircle,
  Save,
  Check,
  Layers,
  ChevronDown,
  Trash2,
} from 'lucide-react';
import { HealthParameter, ParameterCategory, ParameterStatus, RiskLevel } from '../types/health';

interface ManualHealthEntryProps {
  onAddOrUpdateParameters: (newParams: HealthParameter[]) => void;
}

interface PresetParamOption {
  name: string;
  category: ParameterCategory;
  defaultUnit: string;
  defaultRange: string;
  min?: number;
  max?: number;
  desired?: string;
}

const PRESET_OPTIONS: PresetParamOption[] = [
  // Blood sugar
  { name: 'Fasting Blood Sugar (FBS)', category: 'blood_sugar', defaultUnit: 'mg/dL', defaultRange: '70 - 99 mg/dL', min: 70, max: 99 },
  { name: 'Random Blood Sugar (RBS)', category: 'blood_sugar', defaultUnit: 'mg/dL', defaultRange: '70 - 140 mg/dL', min: 70, max: 140 },
  { name: 'Postprandial Blood Sugar (PPBS)', category: 'blood_sugar', defaultUnit: 'mg/dL', defaultRange: '< 140 mg/dL', min: 80, max: 139 },
  { name: 'HbA1c', category: 'blood_sugar', defaultUnit: '%', defaultRange: '4.0 - 5.6 %', min: 4.0, max: 5.6 },

  // Blood pressure & cardiac
  { name: 'Systolic Blood Pressure', category: 'blood_pressure', defaultUnit: 'mmHg', defaultRange: '90 - 120 mmHg', min: 90, max: 120 },
  { name: 'Diastolic Blood Pressure', category: 'blood_pressure', defaultUnit: 'mmHg', defaultRange: '60 - 80 mmHg', min: 60, max: 80 },
  { name: 'Heart Rate', category: 'blood_pressure', defaultUnit: 'bpm', defaultRange: '60 - 100 bpm', min: 60, max: 100 },

  // Vitamins
  { name: 'Vitamin D (25-OH)', category: 'vitamins', defaultUnit: 'ng/mL', defaultRange: '30.0 - 100.0 ng/mL', min: 30, max: 100, desired: 'at least 20 ng/mL, with 30 ng/mL often used as a treatment target' },
  { name: 'Vitamin B12', category: 'vitamins', defaultUnit: 'pg/mL', defaultRange: '211 - 911 pg/mL', min: 211, max: 911 },

  // Lipids
  { name: 'Total Cholesterol', category: 'lipids', defaultUnit: 'mg/dL', defaultRange: '< 200 mg/dL', min: 125, max: 200 },
  { name: 'HDL Cholesterol', category: 'lipids', defaultUnit: 'mg/dL', defaultRange: '> 40 mg/dL', min: 40, max: 60 },
  { name: 'LDL Cholesterol', category: 'lipids', defaultUnit: 'mg/dL', defaultRange: '< 100 mg/dL', min: 0, max: 100 },
  { name: 'Triglycerides', category: 'lipids', defaultUnit: 'mg/dL', defaultRange: '< 150 mg/dL', min: 0, max: 150 },

  // CBC / Blood
  { name: 'Hemoglobin', category: 'cbc', defaultUnit: 'g/dL', defaultRange: '13.5 - 17.5 g/dL', min: 13.5, max: 17.5 },
  { name: 'Serum Ferritin', category: 'cbc', defaultUnit: 'ng/mL', defaultRange: '30 - 400 ng/mL', min: 30, max: 400 },
  { name: 'Serum Iron', category: 'cbc', defaultUnit: 'mcg/dL', defaultRange: '60 - 170 mcg/dL', min: 60, max: 170 },

  // Renal & Thyroid
  { name: 'Serum Creatinine', category: 'renal', defaultUnit: 'mg/dL', defaultRange: '0.70 - 1.30 mg/dL', min: 0.70, max: 1.30 },
  { name: 'Blood Urea Nitrogen (BUN)', category: 'renal', defaultUnit: 'mg/dL', defaultRange: '7 - 20 mg/dL', min: 7, max: 20 },
  { name: 'TSH', category: 'thyroid', defaultUnit: 'mIU/L', defaultRange: '0.45 - 4.50 mIU/L', min: 0.45, max: 4.50 },
  { name: 'Free T3', category: 'thyroid', defaultUnit: 'pg/mL', defaultRange: '2.3 - 4.2 pg/mL', min: 2.3, max: 4.2 },
  { name: 'Free T4', category: 'thyroid', defaultUnit: 'ng/dL', defaultRange: '0.8 - 1.8 ng/dL', min: 0.8, max: 1.8 },
];

export const ManualHealthEntry: React.FC<ManualHealthEntryProps> = ({
  onAddOrUpdateParameters,
}) => {
  const [selectedPresetName, setSelectedPresetName] = useState<string>(PRESET_OPTIONS[0].name);
  const [customName, setCustomName] = useState('');
  const [paramValue, setParamValue] = useState<string>('');
  const [paramUnit, setParamUnit] = useState<string>(PRESET_OPTIONS[0].defaultUnit);
  const [refRange, setRefRange] = useState<string>(PRESET_OPTIONS[0].defaultRange);
  const [testDate, setTestDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [pendingList, setPendingList] = useState<HealthParameter[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handlePresetChange = (name: string) => {
    setSelectedPresetName(name);
    if (name === 'Custom Parameter') {
      setCustomName('');
      setParamUnit('');
      setRefRange('');
      return;
    }
    const found = PRESET_OPTIONS.find((p) => p.name === name);
    if (found) {
      setParamUnit(found.defaultUnit);
      setRefRange(found.defaultRange);
    }
  };

  const buildCurrentParam = (): HealthParameter | null => {
    const val = parseFloat(paramValue);
    if (isNaN(val)) return null;

    const isCustom = selectedPresetName === 'Custom Parameter';
    const finalName = isCustom ? customName || 'Custom Parameter' : selectedPresetName;
    const preset = PRESET_OPTIONS.find((p) => p.name === selectedPresetName);

    // Assess risk
    let riskLevel: RiskLevel = 'normal';
    let statusLabel = 'Normal';
    let status: ParameterStatus = 'normal';

    if (preset?.max !== undefined && val > preset.max) {
      riskLevel = val > preset.max * 1.3 ? 'high' : 'moderate';
      statusLabel = val > preset.max * 1.3 ? 'Significantly High' : 'Elevated';
      status = val > preset.max * 1.3 ? 'critical_high' : 'high';
    } else if (preset?.min !== undefined && val < preset.min) {
      riskLevel = val < preset.min * 0.5 ? 'high' : 'moderate';
      statusLabel = val < preset.min * 0.5 ? 'Severe deficiency' : 'Low';
      status = val < preset.min * 0.5 ? 'severe_deficiency' : 'low';
    }

    return {
      id: `manual_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: finalName,
      category: preset ? preset.category : 'other',
      value: val,
      unit: paramUnit,
      referenceRange: {
        min: preset?.min,
        max: preset?.max,
        text: refRange || 'Reference range not specified',
        unit: paramUnit,
        desired: preset?.desired,
      },
      status,
      riskLevel,
      testDate,
      statusLabel,
      desiredLevelText: preset?.desired,
    };
  };

  const handleAddToList = (e: React.FormEvent) => {
    e.preventDefault();
    const newParam = buildCurrentParam();
    if (!newParam) return;

    setPendingList((prev) => [newParam, ...prev]);
    setParamValue('');
    setSuccessMessage(null);
  };

  const handleRemovePending = (id: string) => {
    setPendingList((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSaveAll = () => {
    const toSave: HealthParameter[] = [...pendingList];
    const current = buildCurrentParam();
    if (current) {
      toSave.unshift(current);
      setParamValue('');
    }

    if (toSave.length === 0) return;

    onAddOrUpdateParameters(toSave);
    setPendingList([]);
    setSuccessMessage(`Successfully updated dashboard with ${toSave.length} parameter(s)!`);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs transition-shadow hover:shadow-md mt-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[15px] font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-600" />
          Manual Health Data Entry
        </h2>
        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
          Direct Input
        </span>
      </div>

      <p className="text-[13px] text-slate-600 mb-3.5 leading-relaxed">
        Manually log individual glucose, blood pressure, lipid, or vitamin results.
      </p>

      {/* Form Input */}
      <form onSubmit={handleAddToList} className="space-y-3.5 text-xs">
        {/* Parameter Selector */}
        <div>
          <label className="block text-slate-700 font-bold mb-1.5 text-xs">
            Select Health Biomarker
          </label>
          <div className="relative">
            <select
              value={selectedPresetName}
              onChange={(e) => handlePresetChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/60 text-sm font-semibold text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer pr-9"
            >
              <optgroup label="Blood Sugar & Diabetes">
                <option value="Fasting Blood Sugar (FBS)">Fasting Blood Sugar (FBS)</option>
                <option value="HbA1c">HbA1c (Glycated Hemoglobin)</option>
                <option value="Random Blood Sugar (RBS)">Random Blood Sugar (RBS)</option>
                <option value="Postprandial Blood Sugar (PPBS)">Postprandial Blood Sugar (PPBS)</option>
              </optgroup>
              <optgroup label="Blood Pressure & Cardiac">
                <option value="Systolic Blood Pressure">Systolic Blood Pressure</option>
                <option value="Diastolic Blood Pressure">Diastolic Blood Pressure</option>
                <option value="Heart Rate">Heart Rate (Resting bpm)</option>
              </optgroup>
              <optgroup label="Vitamins & Micronutrients">
                <option value="Vitamin D (25-OH)">Vitamin D (25-OH)</option>
                <option value="Vitamin B12">Vitamin B12 (Cobalamin)</option>
              </optgroup>
              <optgroup label="Lipid Profile">
                <option value="Total Cholesterol">Total Cholesterol</option>
                <option value="HDL Cholesterol">HDL Cholesterol ("Good")</option>
                <option value="LDL Cholesterol">LDL Cholesterol ("Bad")</option>
                <option value="Triglycerides">Triglycerides</option>
              </optgroup>
              <optgroup label="Complete Blood Count (CBC)">
                <option value="Hemoglobin">Hemoglobin</option>
                <option value="Serum Ferritin">Serum Ferritin</option>
                <option value="Serum Iron">Serum Iron</option>
              </optgroup>
              <optgroup label="Renal & Thyroid">
                <option value="Serum Creatinine">Serum Creatinine</option>
                <option value="Blood Urea Nitrogen (BUN)">Blood Urea Nitrogen (BUN)</option>
                <option value="TSH">TSH (Thyroid Stimulating Hormone)</option>
                <option value="Free T3">Free T3</option>
                <option value="Free T4">Free T4</option>
              </optgroup>
              <option value="Custom Parameter">+ Custom Health Parameter</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
          </div>
        </div>

        {selectedPresetName === 'Custom Parameter' && (
          <div>
            <label className="block text-slate-700 font-bold mb-1.5 text-xs">
              Custom Parameter Name
            </label>
            <input
              type="text"
              placeholder="e.g. Uric Acid, Bilirubin"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        )}

        {/* Value and Unit */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-700 font-bold mb-1.5 text-xs">
              Measured Value *
            </label>
            <input
              type="number"
              step="any"
              placeholder="e.g. 108"
              value={paramValue}
              onChange={(e) => setParamValue(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1.5 text-xs">Unit</label>
            <input
              type="text"
              placeholder="e.g. mg/dL, ng/mL"
              value={paramUnit}
              onChange={(e) => setParamUnit(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Reference Range & Date */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-700 font-bold mb-1.5 text-xs">
              Reference Range
            </label>
            <input
              type="text"
              placeholder="e.g. 70 - 99"
              value={refRange}
              onChange={(e) => setRefRange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1.5 text-xs">
              Test Date
            </label>
            <input
              type="date"
              value={testDate}
              onChange={(e) => setTestDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="submit"
            className="py-2.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs border border-blue-200 flex items-center justify-center gap-1.5 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Add Parameter
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-colors active:scale-95"
          >
            <Save className="w-4 h-4" />
            Save Health Data
          </button>
        </div>
      </form>

      {/* Pending Items List */}
      {pendingList.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-slate-800">
              Pending Entries ({pendingList.length}):
            </p>
            <button
              onClick={handleSaveAll}
              className="text-[11px] font-bold text-blue-600 hover:text-blue-800 underline"
            >
              Update Data
            </button>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {pendingList.map((param) => (
              <div
                key={param.id}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs flex items-center justify-between"
              >
                <div>
                  <span className="font-bold text-slate-800 text-xs">{param.name}: </span>
                  <span className="text-blue-700 font-extrabold text-xs">
                    {param.value} {param.unit}
                  </span>
                  <span className="text-xs text-slate-400 block mt-0.5">Ref: {param.referenceRange.text}</span>
                </div>
                <button
                  onClick={() => handleRemovePending(param.id)}
                  className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={handleSaveAll}
            className="w-full mt-3.5 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
          >
            <Save className="w-4 h-4" />
            Update Data & Sync Dashboard
          </button>
        </div>
      )}

      {/* Success Notification */}
      {successMessage && (
        <div className="mt-3.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}
    </div>
  );
};
