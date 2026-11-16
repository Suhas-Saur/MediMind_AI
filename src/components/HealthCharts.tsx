import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ReferenceArea,
  AreaChart,
  Area,
} from 'recharts';
import { HealthParameter, HealthReport } from '../types/health';
import { historicalTrendData } from '../data/demoHealthData';
import {
  TrendingUp,
  Activity,
  Heart,
  Droplet,
  Sparkles,
  Calendar,
  Layers,
  Info,
} from 'lucide-react';

interface HealthChartsProps {
  parameters: HealthParameter[];
  reports: HealthReport[];
}

export const HealthCharts: React.FC<HealthChartsProps> = ({ parameters, reports }) => {
  const [activeTab, setActiveTab] = useState<'glucose' | 'bp' | 'vitamins' | 'lipids'>('glucose');
  const [timeframe, setTimeframe] = useState<'all' | '6m' | 'latest'>('all');

  const hasMultipleReports = reports.length > 1;

  // Filter trend data according to selected timeframe
  let trendData = historicalTrendData;
  if (timeframe === 'latest') {
    trendData = historicalTrendData.slice(-1);
  } else if (timeframe === '6m') {
    trendData = historicalTrendData.slice(-2);
  }

  // Current values
  const getParam = (nameSub: string) =>
    parameters.find((p) => p.name.toLowerCase().includes(nameSub.toLowerCase()));

  const fbs = getParam('fasting') || getParam('fbs');
  const hba1c = getParam('hba1c');
  const ppbs = getParam('postprandial') || getParam('ppbs');
  const sys = getParam('systolic');
  const dia = getParam('diastolic');
  const vitD = getParam('vitamin d');
  const vitB12 = getParam('vitamin b12') || getParam('b12');
  const totalChol = getParam('total cholesterol');
  const ldl = getParam('ldl');
  const hdl = getParam('hdl');
  const trig = getParam('triglycerides');

  // Single-point bar data for current snapshot
  const glucoseBarData = [
    {
      name: 'Fasting (FBS)',
      value: fbs ? fbs.value : 108,
      unit: 'mg/dL',
      normalMax: 99,
      prediabetesMax: 125,
      currentZone: (fbs?.value || 108) > 125 ? 'Diabetic' : (fbs?.value || 108) >= 100 ? 'Pre-diabetic' : 'Normal',
    },
    {
      name: 'Postprandial (PPBS)',
      value: ppbs ? ppbs.value : 146,
      unit: 'mg/dL',
      normalMax: 140,
      prediabetesMax: 199,
      currentZone: (ppbs?.value || 146) > 199 ? 'Diabetic' : (ppbs?.value || 146) >= 140 ? 'Pre-diabetic' : 'Normal',
    },
  ];

  const lipidBarData = [
    { name: 'Total Chol', value: totalChol ? totalChol.value : 218, target: 200, unit: 'mg/dL' },
    { name: 'LDL ("Bad")', value: ldl ? ldl.value : 138, target: 100, unit: 'mg/dL' },
    { name: 'HDL ("Good")', value: hdl ? hdl.value : 42, target: 50, unit: 'mg/dL' },
    { name: 'Triglycerides', value: trig ? trig.value : 192, target: 150, unit: 'mg/dL' },
  ];

  const vitaminBarData = [
    {
      name: 'Vitamin D',
      value: vitD ? vitD.value : 7.9,
      sufficientTarget: 30,
      severeDeficient: 12,
      unit: 'ng/mL',
    },
    {
      name: 'Vitamin B12',
      value: vitB12 ? vitB12.value : 192,
      sufficientTarget: 350,
      severeDeficient: 211,
      unit: 'pg/mL',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
      {/* Header with Navigation and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" />
            Health Parameter Trends & Zone Analytics
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare biomarker values against clinical reference zones over time
          </p>
        </div>

        {/* Timeframe pill selector */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-medium self-start sm:self-auto">
          <button
            onClick={() => setTimeframe('all')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              timeframe === 'all'
                ? 'bg-white text-blue-700 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Reports
          </button>
          <button
            onClick={() => setTimeframe('6m')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              timeframe === '6m'
                ? 'bg-white text-blue-700 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Last 6 Mos
          </button>
          <button
            onClick={() => setTimeframe('latest')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              timeframe === 'latest'
                ? 'bg-white text-blue-700 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Latest Only
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mt-3.5 pb-2 overflow-x-auto text-xs">
        <button
          onClick={() => setActiveTab('glucose')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === 'glucose'
              ? 'bg-blue-600 text-white shadow-2xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Droplet className="w-3.5 h-3.5" />
          Glucose & HbA1c
        </button>
        <button
          onClick={() => setActiveTab('bp')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === 'bp'
              ? 'bg-blue-600 text-white shadow-2xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          Blood Pressure
        </button>
        <button
          onClick={() => setActiveTab('vitamins')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === 'vitamins'
              ? 'bg-blue-600 text-white shadow-2xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Vitamins D & B12
        </button>
        <button
          onClick={() => setActiveTab('lipids')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === 'lipids'
              ? 'bg-blue-600 text-white shadow-2xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Lipid Profile
        </button>
      </div>

      {/* Chart Display Container */}
      <div className="mt-4 h-72 w-full">
        {activeTab === 'glucose' && (
          <ResponsiveContainer width="100%" height="100%">
            {hasMultipleReports && timeframe !== 'latest' ? (
              <LineChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="displayDate" stroke="#94a3b8" fontSize={11} />
                <YAxis
                  yAxisId="left"
                  stroke="#94a3b8"
                  fontSize={11}
                  domain={[60, 140]}
                  label={{ value: 'FBS (mg/dL)', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#94a3b8"
                  fontSize={11}
                  domain={[4.5, 7.0]}
                  label={{ value: 'HbA1c (%)', angle: 90, position: 'insideRight', fontSize: 10, fill: '#64748b' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                {/* Clinical reference lines */}
                <ReferenceLine
                  yAxisId="left"
                  y={100}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{ value: 'Pre-diabetes (100 mg/dL)', fill: '#d97706', fontSize: 10, position: 'insideTopLeft' }}
                />
                <ReferenceLine
                  yAxisId="right"
                  y={5.7}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{ value: 'HbA1c Pre-diabetes (5.7%)', fill: '#d97706', fontSize: 10, position: 'insideBottomRight' }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="fbs"
                  name="Fasting Glucose (FBS)"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#2563eb' }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="hba1c"
                  name="HbA1c (%)"
                  stroke="#e11d48"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#e11d48' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            ) : (
              <BarChart data={glucoseBarData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 180]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="3 3" label="Normal Limit (<100)" />
                <Bar dataKey="value" name="Current Measured (mg/dL)" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        )}

        {activeTab === 'bp' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="colorSys" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="displayDate" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} domain={[50, 160]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <ReferenceLine y={120} stroke="#10b981" strokeDasharray="3 3" label="Normal Systolic (<120)" />
              <ReferenceLine y={80} stroke="#10b981" strokeDasharray="3 3" label="Normal Diastolic (<80)" />
              <ReferenceLine y={130} stroke="#f59e0b" strokeDasharray="3 3" label="Stage 1 HTN (130)" />
              <Area
                type="monotone"
                dataKey="systolic"
                name="Systolic Pressure (mmHg)"
                stroke="#ef4444"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorSys)"
              />
              <Area
                type="monotone"
                dataKey="diastolic"
                name="Diastolic Pressure (mmHg)"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorDia)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'vitamins' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={vitaminBarData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                formatter={(val: any, _name: any, item: any) => [
                  `${val} ${item.payload.unit}`,
                  'Measured Value',
                ]}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="value" name="Current Value" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              <Bar dataKey="sufficientTarget" name="Optimal Clinical Target" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'lipids' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={lipidBarData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                formatter={(val: any) => [`${val} mg/dL`, 'Concentration']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="value" name="Measured (mg/dL)" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="target" name="Desirable Target (mg/dL)" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Dynamic Zone Legend */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span>Normal Zone</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>Borderline / Attention</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            <span>High Risk / Abnormal</span>
          </div>
        </div>

        {!hasMultipleReports && (
          <span className="text-[11px] text-slate-400 italic flex items-center gap-1">
            <Info className="w-3.5 h-3.5" />
            Showing single report. Upload more reports for longitudinal progression trends.
          </span>
        )}
      </div>
    </div>
  );
};
