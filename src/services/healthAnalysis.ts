import { HealthParameter, AIHealthRisk, HealthRecommendation, SummaryMetrics } from '../types/health';

export function calculateSummaryMetrics(parameters: HealthParameter[]): SummaryMetrics {
  const total = parameters.length;
  if (total === 0) {
    return {
      totalParameters: 0,
      normalCount: 0,
      abnormalCount: 0,
      highRiskCount: 0,
      overallHealthScore: 0,
      narrativeSummary: 'No health report has been uploaded yet. Upload a diagnostic blood panel or enter values manually on the left to activate real-time AI risk analysis and clinical parameter tracking.',
    };
  }

  let normal = 0;
  let abnormal = 0;
  let highRisk = 0;

  parameters.forEach((param) => {
    if (param.riskLevel === 'high') {
      highRisk++;
      abnormal++;
    } else if (param.riskLevel === 'moderate' || param.riskLevel === 'attention') {
      abnormal++;
    } else {
      normal++;
    }
  });

  // Calculate health score (100 base, deductions for abnormalities)
  const penalty = (highRisk * 18) + ((abnormal - highRisk) * 7);
  const healthScore = Math.max(25, Math.min(100, 100 - penalty));

  // Dynamic narrative generation
  const highRiskNames = parameters.filter(p => p.riskLevel === 'high').map(p => `${p.name} (${p.value} ${p.unit})`);
  const modRiskNames = parameters.filter(p => p.riskLevel === 'moderate').map(p => `${p.name} (${p.value} ${p.unit})`);

  let narrative = `Your report contains ${total} analysed parameters. `;
  if (abnormal === 0) {
    narrative += `All ${total} values fall comfortably within standard clinical reference ranges. Continue healthy dietary habits and routine preventative monitoring.`;
  } else {
    narrative += `${abnormal} result${abnormal > 1 ? 's are' : ' is'} outside standard laboratory reference limits. `;
    if (highRisk > 0) {
      narrative += `High concern is detected for ${highRiskNames.join(', ')}. `;
    }
    if (modRiskNames.length > 0) {
      narrative += `Moderate deviations were observed in ${modRiskNames.slice(0, 3).join(', ')}. `;
    }
    narrative += `Screening results alone do not establish a diagnosis. Consult your doctor to review findings and consider appropriate nutritional or medical adjustments.`;
  }

  return {
    totalParameters: total,
    normalCount: normal,
    abnormalCount: abnormal,
    highRiskCount: highRisk,
    overallHealthScore: Math.round(healthScore),
    narrativeSummary: narrative,
  };
}

export function generateAIRiskAnalysis(parameters: HealthParameter[]): AIHealthRisk[] {
  if (parameters.length === 0) {
    return [
      {
        id: 'risk_empty_state',
        title: 'Awaiting Diagnostic Report Data',
        severity: 'normal',
        parameterName: 'Diagnostic Biomarkers',
        measuredValue: 'No Data Uploaded',
        referenceRange: 'Clinical Thresholds',
        reason: 'The AI risk prediction engine requires uploaded lab parameters to evaluate physiological anomalies.',
        implications: 'Upload your medical report to automatically screen for prediabetes, hypertension, and micronutrient deficiencies.',
        nextSteps: [
          'Upload your lab report (PDF or Image) using the left panel',
          'Or click "Load Demo Report" to view a simulated clinical panel',
          'Or enter individual biomarkers using Manual Data Entry',
        ],
        doctorConsultRecommended: false,
      },
    ];
  }

  const risks: AIHealthRisk[] = [];

  const getParam = (nameSubstring: string) =>
    parameters.find(p => p.name.toLowerCase().includes(nameSubstring.toLowerCase()));

  // 1. Diabetes / Prediabetes
  const hba1c = getParam('hba1c');
  const fbs = getParam('fasting') || getParam('fbs');
  if (hba1c && (hba1c.value >= 5.7 || (fbs && fbs.value >= 100))) {
    const isDiabetes = hba1c.value >= 6.5 || (fbs && fbs.value >= 126);
    risks.push({
      id: 'risk_prediabetes',
      title: isDiabetes
        ? 'Risk Detected: High Likelihood of Type 2 Diabetes'
        : 'Risk Detected: High Probability of Pre-Diabetes based on HbA1c',
      severity: isDiabetes ? 'high' : 'moderate',
      parameterName: 'HbA1c & Fasting Glucose',
      measuredValue: `HbA1c ${hba1c.value}%${fbs ? ` | FBS ${fbs.value} mg/dL` : ''}`,
      referenceRange: 'Normal: HbA1c < 5.7%, FBS < 100 mg/dL',
      reason: isDiabetes
        ? 'Glycated hemoglobin and fasting glucose levels exceed clinical diagnostic thresholds for diabetes.'
        : 'HbA1c between 5.7% and 6.4% indicates chronic sub-clinical hyperglycemia and progressive insulin resistance.',
      implications: 'Elevated glucose damages endothelial microvasculature, increases cardiovascular risk, and may progress to overt diabetes if left unmanaged.',
      nextSteps: [
        'Adopt low-glycemic dietary protocols with reduced refined carbohydrates',
        'Begin 150 minutes of weekly moderate aerobic and resistance physical exercise',
        'Schedule a confirmatory oral glucose tolerance test or follow-up HbA1c in 90 days',
        'Consult with an endocrinologist or primary physician for metabolic review',
      ],
      doctorConsultRecommended: true,
    });
  }

  // 2. Vitamin D Deficiency
  const vitD = getParam('vitamin d');
  if (vitD) {
    if (vitD.value < 12) {
      risks.push({
        id: 'risk_vit_d_severe',
        title: 'Severe Vitamin D Deficiency',
        severity: 'high',
        parameterName: vitD.name,
        measuredValue: `${vitD.value} ${vitD.unit}`,
        referenceRange: vitD.referenceRange.text || '30.0 - 100.0 ng/mL',
        reason: 'Measured serum 25-hydroxyvitamin D is critically below the minimum physiologic sufficiency threshold of 20 ng/mL (optimal 30-50 ng/mL).',
        implications: 'Reduces calcium intestinal absorption, increases risk of accelerated bone loss (osteopenia/osteoporosis), muscle weakness, fatigue, and immune dysregulation.',
        nextSteps: [
          'Request physician evaluation for clinical-strength cholecalciferol supplementation (e.g. 50,000 IU/week)',
          'Incorporate Vitamin D rich foods (fatty fish, egg yolks, fortified dairy)',
          'Aim for 15-20 minutes of safe midday sunlight exposure without sunscreen when feasible',
          'Retest serum 25(OH)D levels in 8 to 12 weeks to monitor repletion progress',
        ],
        doctorConsultRecommended: true,
      });
    } else if (vitD.value < 30) {
      risks.push({
        id: 'risk_vit_d_insufficient',
        title: 'Vitamin D Insufficiency',
        severity: 'attention',
        parameterName: vitD.name,
        measuredValue: `${vitD.value} ${vitD.unit}`,
        referenceRange: vitD.referenceRange.text || '30.0 - 100.0 ng/mL',
        reason: 'Serum level is below the optimal therapeutic range of 30-100 ng/mL.',
        implications: 'May contribute to subtle musculoskeletal aching, mild fatigue, and suboptimal bone mineralization.',
        nextSteps: [
          'Discuss daily OTC vitamin D3 supplementation (1,000 - 2,000 IU) with your doctor',
          'Increase dietary intake of fortified foods and fatty fish',
        ],
        doctorConsultRecommended: false,
      });
    }
  }

  // 3. Vitamin B12
  const vitB12 = getParam('vitamin b12') || getParam('b12');
  if (vitB12 && vitB12.value < 220) {
    risks.push({
      id: 'risk_vit_b12_low',
      title: 'Low Vitamin B12 (Cobalamin)',
      severity: vitB12.value < 150 ? 'high' : 'moderate',
      parameterName: vitB12.name,
      measuredValue: `${vitB12.value} ${vitB12.unit}`,
      referenceRange: vitB12.referenceRange.text || '211 - 911 pg/mL',
      reason: 'Serum cobalamin concentration is below normal laboratory thresholds.',
      implications: 'Can lead to megaloblastic anemia, peripheral sensory neuropathy (tingling in fingers/toes), chronic cognitive brain fog, and elevated homocysteine.',
      nextSteps: [
        'Discuss oral methylcobalamin supplementation or B12 injections with your healthcare provider',
        'Assess dietary intake of animal products or fortified nutritional yeast if following a plant-based diet',
        'Check complete blood count (CBC) to screen for macrocytic red cell changes',
      ],
      doctorConsultRecommended: true,
    });
  }

  // 4. Blood Pressure / Hypertension
  const sys = getParam('systolic');
  const dia = getParam('diastolic');
  if (sys && (sys.value >= 130 || (dia && dia.value >= 80))) {
    const isStage2 = sys.value >= 140 || (dia && dia.value >= 90);
    risks.push({
      id: 'risk_hypertension',
      title: isStage2 ? 'Stage 2 Hypertension Identified' : 'Stage 1 Hypertension Identified',
      severity: isStage2 ? 'high' : 'moderate',
      parameterName: 'Blood Pressure',
      measuredValue: `${sys.value}${dia ? `/${dia.value}` : ''} mmHg`,
      referenceRange: 'Normal: < 120/< 80 mmHg',
      reason: 'Resting blood pressure measurements consistently exceed normal cardiovascular thresholds.',
      implications: 'Chronic elevated vascular tension increases cardiac workload, arterial stiffness, and long-term risk of stroke and renal strain.',
      nextSteps: [
        'Adopt the DASH diet (Dietary Approaches to Stop Hypertension) with sodium < 2,000 mg/day',
        'Maintain a twice-daily home blood pressure log for 14 consecutive days',
        'Engage in regular aerobic physical activities (walking, swimming, cycling)',
        'Consult your doctor for formal clinical evaluation and medication review',
      ],
      doctorConsultRecommended: true,
    });
  }

  // 5. Dyslipidemia / Lipids
  const ldl = getParam('ldl');
  const trig = getParam('triglycerides');
  const chol = getParam('total cholesterol');
  if ((ldl && ldl.value >= 130) || (trig && trig.value >= 150) || (chol && chol.value >= 200)) {
    risks.push({
      id: 'risk_dyslipidemia',
      title: 'Atherogenic Lipid Profile (Borderline Dyslipidemia)',
      severity: (ldl && ldl.value >= 160) || (trig && trig.value >= 200) ? 'high' : 'moderate',
      parameterName: 'Lipid Profile',
      measuredValue: `Chol ${chol ? chol.value : 'N/A'} | LDL ${ldl ? ldl.value : 'N/A'} | Trig ${trig ? trig.value : 'N/A'} mg/dL`,
      referenceRange: 'Total Chol < 200, LDL < 100, Triglycerides < 150 mg/dL',
      reason: 'Elevated circulating non-HDL lipoproteins and triglycerides exceed optimal cardioprotective thresholds.',
      implications: 'Elevated circulating atherogenic particles can accumulate in arterial walls forming atherosclerotic plaques.',
      nextSteps: [
        'Increase soluble dietary fiber (beans, oats, flaxseed, psyllium)',
        'Reduce intake of saturated fats, trans fats, and refined sugars',
        'Incorporate omega-3 fatty acids from cold-water fish or algae oil',
        'Review comprehensive 10-year ASCVD risk calculator with your cardiologist',
      ],
      doctorConsultRecommended: true,
    });
  }

  // 6. Kidney / Renal
  const creat = getParam('creatinine');
  if (creat && creat.value > 1.3) {
    risks.push({
      id: 'risk_renal',
      title: 'Elevated Serum Creatinine',
      severity: creat.value > 1.8 ? 'high' : 'moderate',
      parameterName: creat.name,
      measuredValue: `${creat.value} ${creat.unit}`,
      referenceRange: creat.referenceRange.text || '0.70 - 1.30 mg/dL',
      reason: 'Creatinine clearance may be reduced, suggesting altered glomerular filtration.',
      implications: 'Requires clinical investigation to rule out dehydration, intense muscular breakdown, or renal parenchymal impairment.',
      nextSteps: [
        'Ensure proper daily hydration (2.5 - 3.0 liters of water unless medically restricted)',
        'Avoid nephrotoxic NSAID pain medications without doctor approval',
        'Request estimated GFR (eGFR) and urine albumin-to-creatinine ratio test',
      ],
      doctorConsultRecommended: true,
    });
  }

  // 7. Thyroid
  const tsh = getParam('tsh') || getParam('thyroid');
  if (tsh && (tsh.value > 4.5 || tsh.value < 0.4)) {
    const isHypo = tsh.value > 4.5;
    risks.push({
      id: 'risk_thyroid',
      title: isHypo ? 'Elevated TSH (Possible Subclinical Hypothyroidism)' : 'Suppressed TSH (Possible Hyperthyroidism)',
      severity: 'moderate',
      parameterName: tsh.name,
      measuredValue: `${tsh.value} ${tsh.unit}`,
      referenceRange: tsh.referenceRange.text || '0.45 - 4.50 mIU/L',
      reason: isHypo
        ? 'Pituitary is producing excess thyroid stimulating hormone in response to lower circulating thyroid hormone.'
        : 'Suppressed TSH indicates excess circulating thyroid hormone feedback.',
      implications: isHypo
        ? 'May cause sluggish metabolism, cold intolerance, weight gain, fatigue, and dry skin.'
        : 'May cause rapid heart rate, tremors, anxiety, and unexplained weight loss.',
      nextSteps: [
        'Follow up with Free T4 and Free T3 panel',
        'Consult an endocrinologist for specialized endocrine workup',
      ],
      doctorConsultRecommended: true,
    });
  }

  // If no specific risk found
  if (risks.length === 0) {
    risks.push({
      id: 'risk_normal',
      title: 'No Acute High-Risk Anomalies Detected',
      severity: 'normal',
      parameterName: 'Overall Health Screening',
      measuredValue: 'Within Target Zones',
      referenceRange: 'Standard Clinical Targets',
      reason: 'All recorded biomarkers reside within laboratory reference boundaries.',
      implications: 'Low statistical probability of acute metabolic or hematologic derangements.',
      nextSteps: [
        'Maintain balanced Mediterranean-style nutrition',
        'Continue regular exercise and preventative health checkups annually',
      ],
      doctorConsultRecommended: false,
    });
  }

  return risks;
}

export function generateHealthRecommendations(parameters: HealthParameter[] = []): HealthRecommendation[] {
  if (parameters.length === 0) {
    return [
      {
        id: 'rec_awaiting',
        category: 'lifestyle',
        title: 'Preventative Health Assessment',
        description: 'Upload your laboratory report on the left to receive personalized nutrition, exercise regimens, and physician-reviewed protocols.',
        details: [
          'Upload multi-page PDF or scanned images of your diagnostic tests.',
          'MediMind AI will extract parameters and match clinical guidelines.',
          'Review physician-approved dietary adjustments tailored to your results.',
        ],
        isDoctorApproved: false,
      },
    ];
  }

  return [
    {
      id: 'rec_diet',
      category: 'diet',
      title: 'Metabolic & Low-Glycemic Dietary Protocol',
      description: 'Stabilize postprandial glucose surges, reduce arterial tension, and replenish cellular micronutrients.',
      details: [
        'Shift carbohydrate sources to low-glycemic complex carbohydrates (quinoa, steel-cut oats, lentils, non-starchy greens).',
        'Target daily dietary sodium under 2,000 mg to assist diastolic and systolic blood pressure reduction.',
        'Incorporate omega-3 rich fatty fish (wild salmon, sardines) twice weekly for vascular protection.',
        'Consume Vitamin D & B12 fortified foods and consider physician-directed supplementation.',
      ],
      actionLinkText: 'Link to Low-Glycemic Meal Plan',
      isDoctorApproved: true,
      doctorInfo: {
        name: 'Dr. Ayesha Khan',
        specialization: 'Cardiologist & Preventative Medicine',
        reviewDate: 'Oct 25, 2026',
        comments: 'Clinically approved for Johnathan Miller. Emphasize low glycemic load and daily sodium restriction to keep blood pressure under 125/80 mmHg.',
      },
    },
    {
      id: 'rec_exercise',
      category: 'exercise',
      title: 'Targeted Aerobic & Resistance Regimen',
      description: 'Optimize GLUT4 glucose transporter expression, enhance insulin sensitivity, and stimulate bone mineralization.',
      details: [
        'Daily 30-minute brisk walking (Zone 2 cardio) ideally after dinner to blunt postprandial blood sugar spikes.',
        'Moderate resistance training 3 days per week targeting major muscle groups (legs, back, chest).',
        'Incorporate light bodyweight or stretching routines in the morning.',
        'Avoid prolonged sedentary periods: take a 2-minute movement break every 45 minutes.',
      ],
      actionLinkText: 'Link to Custom Workout Guide',
      isDoctorApproved: true,
      doctorInfo: {
        name: 'Dr. Ayesha Khan',
        specialization: 'Cardiologist & Preventative Medicine',
        reviewDate: 'Oct 25, 2026',
        comments: "Exercise prescription tailored to Johnathan's baseline vitals. Avoid heavy isometric straining; keep breathing rhythm smooth.",
      },
    },
    {
      id: 'rec_lifestyle',
      category: 'lifestyle',
      title: 'Circadian Sleep & Stress Regulation',
      description: 'Support neuroendocrine homeostasis, reduce nocturnal cortisol spikes, and accelerate cellular recovery.',
      details: [
        'Establish consistent sleep schedule with 7.5 - 8.5 hours of restorative sleep nightly.',
        'Limit blue-light screen exposure 60 minutes prior to bedtime.',
        'Practice 5 minutes of diaphragmatic box breathing (4s inhale, 4s hold, 4s exhale, 4s hold) to reduce sympathetic tone.',
        'Ensure daily hydration of 2.2 to 2.8 liters of filtered water.',
      ],
      isDoctorApproved: false,
    },
    {
      id: 'rec_followup',
      category: 'followup',
      title: 'Recommended Follow-up Clinical Surveillance',
      description: 'Structured timeline for monitoring biomarker normalization and therapy effectiveness.',
      details: [
        'Repeat 25-OH Vitamin D and serum calcium in 8-12 weeks following supplementation protocol.',
        'Recheck HbA1c in 90 days to evaluate glycemic improvements.',
        'Log morning and evening blood pressure measurements for 14 days and share with Dr. Khan.',
      ],
      actionLinkText: 'Schedule Telehealth Review',
      isDoctorApproved: true,
      doctorInfo: {
        name: 'Dr. Rajesh Mehta',
        specialization: 'Endocrinologist & Diabetologist',
        reviewDate: 'Oct 25, 2026',
        comments: 'Strict re-testing schedule required for severe Vitamin D (<10 ng/mL) to confirm therapeutic repletion and avoid toxicity.',
      },
    },
  ];
}
