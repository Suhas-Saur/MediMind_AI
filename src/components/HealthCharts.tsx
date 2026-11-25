import React, { useState, useMemo } from 'react';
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
  Layers,
  Info,
} from 'lucide-react';

interface HealthChartsProps {
  parameters: HealthParameter[];
  reports: HealthReport[];
}

export const HealthCharts: React.FC<HealthChartsProps> = ({ parameters, reports }) => {
  const [activeTab, setActiveTab] = useState<'all_biomarkers' | 'glucose' | 'bp' | 'vitamins' | 'lipids'>('all_biomarkers');
  const [timeframe, setTimeframe] = useState<'all' | '6m' | 'latest'>('all');

  const isEmpty = parameters.length === 0;
  const hasMultipleReports = reports.length > 1;

  // Dynamic trend data calculated exclusively from actual uploaded reports (never fake historical data)
  const fullTrendData = useMemo(() => {
    if (reports.length === 0) return [];
    return reports
      .slice()
      .sort((a, b) => new Date(a.testDate).getTime() - new Date(b.testDate).getTime())
      .map((r) => {
        const getVal = (term: string) =>
          r.parameters.find((p) => p.name.toLowerCase().includes(term.toLowerCase()))?.value || 0;
        return {
          date: r.testDate,
          displayDate: r.testDate,
          fbs: getVal('fasting') || getVal('fbs'),
          hba1c: getVal('hba1c'),
          systolic: getVal('systolic'),
          diastolic: getVal('diastolic'),
          totalCholesterol: getVal('total cholesterol') || getVal('cholesterol'),
          triglycerides: getVal('triglycerides'),
          vitaminD: getVal('vitamin d'),
          vitaminB12: getVal('vitamin b12') || getVal('b12'),
        };
      });
  }, [reports]);

  const trendData = useMemo(() => {
    if (timeframe === 'latest') return fullTrendData.slice(-1);
    if (timeframe === '6m') return fullTrendData.slice(-3);
    return fullTrendData;
  }, [fullTrendData, timeframe]);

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
      value: fbs ? fbs.value : 0,
      unit: 'mg/dL',
      normalMax: 99,
      prediabetesMax: 125,
      currentZone: fbs ? (fbs.value > 125 ? 'Diabetic' : fbs.value >= 100 ? 'Pre-diabetic' : 'Normal') : 'No Data',
    },
    {
      name: 'Postprandial (PPBS)',
      value: ppbs ? ppbs.value : 0,
      unit: 'mg/dL',
      normalMax: 140,
      prediabetesMax: 199,
      currentZone: ppbs ? (ppbs.value > 199 ? 'Diabetic' : ppbs.value >= 140 ? 'Pre-diabetic' : 'Normal') : 'No Data',
    },
  ];

  const lipidBarData = [
    { name: 'Total Chol', value: totalChol ? totalChol.value : 0, target: 200, unit: 'mg/dL' },
    { name: 'LDL ("Bad")', value: ldl ? ldl.value : 0, target: 100, unit: 'mg/dL' },
    { name: 'HDL ("Good")', value: hdl ? hdl.value : 0, target: 50, unit: 'mg/dL' },
    { name: 'Triglycerides', value: trig ? trig.value : 0, target: 150, unit: 'mg/dL' },
  ];

  const vitaminBarData = [
    {
      name: 'Vitamin D',
      value: vitD ? vitD.value : 0,
      sufficientTarget: 30,
      severeDeficient: 12,
      unit: 'ng/mL',
    },
    {
      name: 'Vitamin B12',
      value: vitB12 ? vitB12.value : 0,
      sufficientTarget: 350,
      severeDeficient: 211,
      unit: 'pg/mL',
    },
  ];

  // All extracted biomarkers comparative bar data
  const allBiomarkersData = parameters.map((p) => {
    let barColor = '#10b981'; // Green for normal
    if (p.riskLevel === 'high') {
      barColor = '#ef4444'; // Red for high risk
    } else if (p.riskLevel === 'moderate' || p.riskLevel === 'attention') {
      barColor = '#f59e0b'; // Amber for moderate
    }
    return {
      name: p.name.length > 17 ? p.name.substring(0, 15) + '...' : p.name,
      fullName: p.name,
      value: p.value,
      unit: p.unit,
      riskLevel: p.riskLevel,
      statusLabel: p.statusLabel,
      fill: barColor,
    };
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs transition-shadow hover:shadow-md">
      {/* Header with Navigation and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
        <div>
          <h2 className="text-[15.5px] font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Activity className="w-4.5 h-4.5 text-blue-600" />
            Health Parameter Trends & Zone Analytics
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Compare biometric values against clinical reference zones over time
          </p>
        </div>

        {/* Timeframe pill selector */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setTimeframe('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              timeframe === 'all'
                ? 'bg-white text-blue-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Reports
          </button>
          <button
            onClick={() => setTimeframe('6m')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              timeframe === '6m'
                ? 'bg-white text-blue-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Last 6 Mos
          </button>
          <button
            onClick={() => setTimeframe('latest')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              timeframe === 'latest'
                ? 'bg-white text-blue-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Latest Only
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mt-3.5 pb-2 overflow-x-auto text-[13px]">
        <button
          onClick={() => setActiveTab('all_biomarkers')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-colors shrink-0 ${
            activeTab === 'all_biomarkers'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          All Biomarkers Overview ({parameters.length})
        </button>
        <button
          onClick={() => setActiveTab('glucose')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-colors shrink-0 ${
            activeTab === 'glucose'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Droplet className="w-4 h-4" />
          Glucose & HbA1c
        </button>
        <button
          onClick={() => setActiveTab('bp')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-colors shrink-0 ${
            activeTab === 'bp'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Heart className="w-4 h-4" />
          Blood Pressure
        </button>
        <button
          onClick={() => setActiveTab('vitamins')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-colors shrink-0 ${
            activeTab === 'vitamins'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Vitamins D & B12
        </button>
        <button
          onClick={() => setActiveTab('lipids')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-colors shrink-0 ${
            activeTab === 'lipids'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Lipid Profile
        </button>
      </div>

      {/* Chart Display Container */}
      <div className="mt-4 h-76 w-full">
        {isEmpty ? (
          <div className="w-full h-full rounded-xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <Activity className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-slate-800 text-[15px]">
              No Diagnostic Report Data Loaded
            </h4>
            <p className="text-[13.5px] text-slate-500 max-w-md mt-1 leading-relaxed">
              Upload your medical lab report (PDF/JPG) on the left panel or click "Try Demo Report" to plot real-time biomarker trajectories, clinical reference zones, and comparative analytics.
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'all_biomarkers' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={allBiomarkersData} margin={{ top: 20, right: 30, left: 10, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    fontSize={12}
                    angle={-20}
                    textAnchor="end"
                    interval={0}
                    height={50}
                  />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-md text-[13px]">
                            <p className="font-extrabold text-slate-900">{data.fullName}</p>
                            <p className="font-bold text-blue-600 mt-1">
                              Value: {data.value} {data.unit}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Status: <span className="font-bold capitalize">{data.statusLabel}</span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                  />
                  <Bar dataKey="value" name="Biomarker Value" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeTab === 'glucose' && (
              <ResponsiveContainer width="100%" height="100%">
                {hasMultipleReports && timeframe !== 'latest' ? (
                  <LineChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="displayDate" stroke="#64748b" fontSize={12} />
                    <YAxis
                      yAxisId="left"
                      stroke="#64748b"
                      fontSize={12}
                      domain={[60, 140]}
                      label={{ value: 'FBS (mg/dL)', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#475569' }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="#64748b"
                      fontSize={12}
                      domain={[4.5, 7.0]}
                      label={{ value: 'HbA1c (%)', angle: 90, position: 'insideRight', fontSize: 11, fill: '#475569' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        fontSize: '13px',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                    <ReferenceLine
                      yAxisId="left"
                      y={100}
                      stroke="#f59e0b"
                      strokeDasharray="4 4"
                      label={{ value: 'Pre-diabetes (100 mg/dL)', fill: '#d97706', fontSize: 11, position: 'insideTopLeft' }}
                    />
                    <ReferenceLine
                      yAxisId="right"
                      y={5.7}
                      stroke="#f59e0b"
                      strokeDasharray="4 4"
                      label={{ value: 'Pre-diabetes (5.7%)', fill: '#d97706', fontSize: 11, position: 'insideTopRight' }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="fbs"
                      name="Fasting Blood Sugar (mg/dL)"
                      stroke="#2563eb"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="hba1c"
                      name="HbA1c (%)"
                      stroke="#d97706"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                ) : (
                  <BarChart data={glucoseBarData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} domain={[0, 200]} />
                    <Tooltip
                      formatter={(val: any, _name: any, item: any) => [
                        `${val} ${item.payload.unit} (${item.payload.currentZone})`,
                        'Measured Value',
                      ]}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                    <ReferenceArea y1={0} y2={99} fill="#10b981" fillOpacity={0.12} />
                    <ReferenceArea y1={100} y2={125} fill="#f59e0b" fillOpacity={0.12} />
                    <ReferenceArea y1={126} y2={200} fill="#ef4444" fillOpacity={0.12} />
                    <Bar dataKey="value" name="Patient Reading" fill="#2563eb" radius={[6, 6, 0, 0]} />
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
                  <XAxis dataKey="displayDate" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} domain={[50, 160]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      fontSize: '13px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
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
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    formatter={(val: any, _name: any, item: any) => [
                      `${val} ${item.payload.unit}`,
                      'Measured Value',
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                  <Bar dataKey="value" name="Current Value" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="sufficientTarget" name="Optimal Clinical Target" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeTab === 'lipids' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={lipidBarData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    formatter={(val: any) => [`${val} mg/dL`, 'Concentration']}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                  <Bar dataKey="value" name="Measured (mg/dL)" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="target" name="Desirable Target (mg/dL)" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </>
        )}
      </div>

      {/* Dynamic Zone Legend */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-[12.5px] text-slate-600 gap-2 font-medium">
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

        {!hasMultipleReports && !isEmpty && (
          <span className="text-[12px] text-slate-500 italic flex items-center gap-1">
            <Info className="w-3.5 h-3.5" />
            Showing single report. Upload more reports for longitudinal progression trends.
          </span>
        )}
      </div>
    </div>
  );
};
