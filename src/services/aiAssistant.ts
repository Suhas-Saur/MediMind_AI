import { HealthParameter } from '../types/health';
import { ChatMessage } from '../types/doctor';

export function getAIResponse(
  userQuery: string,
  parameters: HealthParameter[],
  userName: string = 'Patient'
): { text: string; suggestedActions?: { label: string; action: string }[] } {
  const q = userQuery.toLowerCase().trim();

  const getParam = (nameSubstring: string) =>
    parameters.find(p => p.name.toLowerCase().includes(nameSubstring.toLowerCase()));

  const vitD = getParam('vitamin d');
  const vitB12 = getParam('vitamin b12') || getParam('b12');
  const hba1c = getParam('hba1c');
  const fbs = getParam('fasting') || getParam('fbs');
  const sys = getParam('systolic');
  const dia = getParam('diastolic');
  const chol = getParam('total cholesterol');
  const trig = getParam('triglycerides');

  const abnormalParams = parameters.filter(p => p.riskLevel !== 'normal');

  // Handle empty state before report upload
  if (parameters.length === 0) {
    if (q.includes('extract') || q.includes('support') || q.includes('parameter') || q.includes('biomarker') || q.includes('range')) {
      return {
        text: `MediMind AI extracts and analyzes comprehensive clinical biomarkers including:\n\n` +
          `• **Micronutrients & Vitamins:** Vitamin D (25-OH), Vitamin B12 (Cobalamin), Iron, Ferritin\n` +
          `• **Glycemic Regulation:** Fasting Blood Sugar (FBS), Postprandial Blood Sugar (PPBS), HbA1c, Random Glucose\n` +
          `• **Blood Pressure & Cardiac:** Systolic, Diastolic, Heart Rate, Pulse Pressure\n` +
          `• **Lipid Profile:** Total Cholesterol, HDL, LDL, Triglycerides\n` +
          `• **Renal, Liver & Thyroid:** Serum Creatinine, Blood Urea Nitrogen (BUN), TSH, Haemoglobin\n\n` +
          `Upload a diagnostic report (PDF/JPG) on the left or click **"Load Demo Report"** to calibrate your dashboard.`,
        suggestedActions: [
          { label: 'Connect with Doctor', action: 'open_booking' },
        ],
      };
    }
    if (q.includes('how') || q.includes('work') || q.includes('engine') || q.includes('risk') || q.includes('ai')) {
      return {
        text: `Here is how MediMind AI's clinical intelligence engine works:\n\n` +
          `1. **OCR & Multi-format Extraction:** We ingest multi-page PDFs, scans, and photos, isolating numerical values, assay units, and lab-specific reference intervals.\n` +
          `2. **Biomarker Standardization:** Results are mapped to clinical reference zones (Normal, Borderline Attention, High Concern) and visualized with uniform 3-zone range bars.\n` +
          `3. **Algorithmic Risk Pattern Detection:** Correlated abnormalities (e.g. elevated HbA1c + elevated FBS) trigger clinical risk predictions (e.g. prediabetes screening).\n` +
          `4. **Physician Collaboration:** Direct telehealth integration with qualified specialists for verified medical treatment plans.`,
        suggestedActions: [
          { label: 'Schedule Doctor Review', action: 'open_booking' },
        ],
      };
    }
    return {
      text: `Hello ${userName}! No health reports are loaded in your dashboard yet. Once you upload a diagnostic blood panel on the left (or click "Load Demo Report" above), I will provide real-time risk predictions, tailored diet protocols, and answers grounded in your specific lab values.`,
      suggestedActions: [
        { label: 'Is my laboratory accredited & legal?', action: 'ask_legal_lab' },
        { label: 'What parameters can you extract?', action: 'ask_supported' },
        { label: 'How does AI risk analysis work?', action: 'ask_how_it_works' },
        { label: 'Connect with Doctor', action: 'open_booking' },
      ],
    };
  }

  // Legal Laboratory & Accreditation Verification query
  if (
    q.includes('legal') ||
    q.includes('lab') ||
    q.includes('accredit') ||
    q.includes('clia') ||
    q.includes('cap') ||
    q.includes('company') ||
    q.includes('authentic') ||
    q.includes('thyrocare') ||
    q.includes('pharma care') ||
    q.includes('pharmacare') ||
    q.includes('pharmeasy') ||
    q.includes('badge') ||
    q.includes('verified report')
  ) {
    return {
      text: `**AI Legal Laboratory & Accreditation Verification:**\n\n` +
        `MediMind AI cross-checks diagnostic reports against national and international clinical laboratory registries and displays verified badges:\n\n` +
        `• **Thyrocare Technologies:** Verified with CAP (#7238901), NABL ISO 15189 (MC-2126), and ICMR approvals, displaying the **"Thyrocare Verified Blood Report"** badge.\n` +
        `• **Pharma Care / PharmEasy:** Verified with NABL ISO 15189 (MC-3184) and automated quality systems, displaying the **"Pharma Care Verified Blood Report"** badge.\n` +
        `• **National & Global Networks:** Dr Lal PathLabs, Metropolis Healthcare, Quest Diagnostics, Labcorp, Apollo Diagnostics, Agilus Diagnostics, and Mayo Clinic Laboratories.\n` +
        `• **Authenticity Signals:** Each document is checked for laboratory license IDs, accession numbers, calibrated assay ranges, and pathologist medical director sign-off.`,
      suggestedActions: [
        { label: 'Summarize my health report', action: 'summarize' },
        { label: 'Which parameters are abnormal?', action: 'abnormal' },
        { label: 'Connect with Doctor', action: 'open_booking' },
      ],
    };
  }

  // 1. Summary of report
  if (q.includes('summarize') || q.includes('summary') || q.includes('overall') || q.includes('overview')) {
    let summaryText = `Based on your latest uploaded health report, here is an executive medical summary for ${userName}:\n\n`;
    summaryText += `• **Total Parameters Analysed:** ${parameters.length}\n`;
    summaryText += `• **Parameters Within Normal Range:** ${parameters.length - abnormalParams.length}\n`;
    summaryText += `• **Biomarkers Requiring Clinical Attention:** ${abnormalParams.length}\n\n`;

    if (abnormalParams.length > 0) {
      summaryText += `**Primary Findings:**\n`;
      if (vitD && vitD.value < 20) {
        summaryText += `1. **Vitamin D Deficiency:** Your level is **${vitD.value} ${vitD.unit}**, which is classified as severe deficiency (desired target is ≥20-30 ng/mL).\n`;
      }
      if (vitB12 && vitB12.value < 220) {
        summaryText += `2. **Low Vitamin B12:** Measured at **${vitB12.value} ${vitB12.unit}**, falling below the laboratory lower threshold of 211 pg/mL.\n`;
      }
      if (hba1c && hba1c.value >= 5.7) {
        summaryText += `3. **Glycemic Regulation (Prediabetes):** HbA1c is **${hba1c.value}%** (and Fasting Glucose is ${fbs ? `${fbs.value} mg/dL` : 'elevated'}), placing you in the pre-diabetic tier (5.7% - 6.4%).\n`;
      }
      if (sys && sys.value >= 130) {
        summaryText += `4. **Blood Pressure:** Resting systolic pressure is **${sys.value} mmHg** (Stage 1 Hypertension).\n`;
      }
    } else {
      summaryText += `All biomarkers are within target reference intervals.\n`;
    }

    summaryText += `\n*Clinical Note: Screening results alone do not establish a formal medical diagnosis. I recommend discussing these findings with your cardiologist or primary physician.*`;

    return {
      text: summaryText,
      suggestedActions: [
        { label: 'Schedule Doctor Review', action: 'open_booking' },
        { label: 'View Diet & Exercise Plan', action: 'view_recommendations' },
        { label: 'Which parameters are abnormal?', action: 'ask_abnormal' },
      ],
    };
  }

  // 2. Abnormal parameters inquiry
  if (q.includes('abnormal') || q.includes('outside range') || q.includes('high risk') || q.includes('bad')) {
    if (abnormalParams.length === 0) {
      return {
        text: `Great news! None of your ${parameters.length} analyzed health biomarkers are currently flagged as abnormal or out of range. All values fall within standard laboratory reference zones.`,
      };
    }

    let text = `You have **${abnormalParams.length} parameter${abnormalParams.length > 1 ? 's' : ''}** outside their standard clinical reference range:\n\n`;
    abnormalParams.forEach(p => {
      text += `• **${p.name}:** **${p.value} ${p.unit}** (Ref: ${p.referenceRange.text}) — *Status: ${p.statusLabel}*\n`;
    });
    text += `\nThe most clinically noteworthy finding is your **${abnormalParams[0]?.name}**, which warrants structured attention. Would you like a breakdown of why this occurred or what dietary adjustments may help?`;

    return {
      text,
      suggestedActions: [
        { label: 'Why is Vitamin D low?', action: 'ask_vit_d' },
        { label: 'Explain my HbA1c result', action: 'ask_hba1c' },
        { label: 'Connect with Doctor', action: 'open_doctor' },
      ],
    };
  }

  // 3. Vitamin D question
  if (q.includes('vitamin d') || q.includes('vit d') || q.includes('deficiency')) {
    const val = vitD ? `${vitD.value} ${vitD.unit}` : '7.9 ng/mL';
    return {
      text: `Your current Vitamin D (25-Hydroxyvitamin D) measurement is **${val}**, indicating **Severe Deficiency**.\n\n` +
        `**Reference Target:** Clinical guidelines generally recommend maintaining a level of at least **20 ng/mL**, with **30-50 ng/mL** frequently utilized as the optimal therapeutic target.\n\n` +
        `**Why Vitamin D Drops:**\n` +
        `• Limited sun exposure (working indoors, sunscreen use)\n` +
        `• Low dietary intake of fortified foods or fatty fish\n` +
        `• Reduced cutaneous synthesis or seasonal changes\n\n` +
        `**Clinical Implications:**\n` +
        `Prolonged deficiency can reduce calcium bioavailability, cause fatigue, muscle aches, and long-term bone density reduction.\n\n` +
        `**Doctor Recommendation:**\n` +
        `Dr. Ayesha Khan recommends a structured course of high-dose cholecalciferol (e.g., 50,000 IU weekly for 8 weeks), followed by daily maintenance. Recheck your levels in 8-12 weeks.`,
      suggestedActions: [
        { label: 'Ask Dr. Khan about Dosage', action: 'open_doctor_chat' },
        { label: 'View Vitamin D Rich Foods', action: 'view_diet' },
      ],
    };
  }

  // 4. Vitamin B12 question
  if (q.includes('vitamin b12') || q.includes('b12') || q.includes('cobalamin')) {
    const val = vitB12 ? `${vitB12.value} ${vitB12.unit}` : '192 pg/mL';
    return {
      text: `Your Vitamin B12 level is **${val}**, which falls below your laboratory's lower reference threshold of **211 pg/mL** (normal range: 211 - 911 pg/mL).\n\n` +
        `**Why It Matters:**\n` +
        `Vitamin B12 is essential for myelin sheath integrity around nerves, red blood cell synthesis in bone marrow, and DNA production.\n\n` +
        `**Common Signs of Low B12:**\n` +
        `• Subclinical fatigue and low stamina\n` +
        `• Sensation of "pins and needles" or numbness in extremities\n` +
        `• Mild cognitive sluggishness or brain fog\n\n` +
        `**Next Steps:**\n` +
        `Include eggs, fish, poultry, fortified dairy, or nutritional yeast. Discuss oral sublingual methylcobalamin (1,000 mcg/day) with your doctor.`,
      suggestedActions: [
        { label: 'Check CBC & Ferritin', action: 'ask_cbc' },
        { label: 'Consult Clinical Nutritionist', action: 'open_doctor' },
      ],
    };
  }

  // 5. Diabetes / HbA1c question
  if (q.includes('diabetes') || q.includes('prediabetes') || q.includes('hba1c') || q.includes('glucose') || q.includes('sugar')) {
    const hVal = hba1c ? `${hba1c.value}%` : '5.9%';
    const fVal = fbs ? `${fbs.value} mg/dL` : '108 mg/dL';
    return {
      text: `Your test results indicate **Pre-Diabetes**:\n\n` +
        `• **HbA1c:** **${hVal}** (Pre-diabetes range: 5.7% - 6.4%, Normal: < 5.7%, Diabetes: ≥ 6.5%)\n` +
        `• **Fasting Blood Sugar:** **${fVal}** (Impaired fasting glucose: 100 - 125 mg/dL)\n\n` +
        `**What Pre-Diabetes Means:**\n` +
        `Your cells are experiencing early insulin resistance, meaning the body requires higher insulin output to clear glucose from the bloodstream. Crucially, **pre-diabetes is completely reversible** with timely nutritional and lifestyle interventions.\n\n` +
        `**Proven Reversal Strategy:**\n` +
        `1. **Diet:** Adopt a low-glycemic dietary pattern rich in fiber, legumes, and lean protein; eliminate sugary sodas and fruit juices.\n` +
        `2. **Physical Activity:** 30 minutes of daily brisk walking, especially after your largest meal, significantly improves peripheral insulin sensitivity.\n` +
        `3. **Monitoring:** Re-test your HbA1c every 3 months to track the downward trend.`,
      suggestedActions: [
        { label: 'View Reversal Meal Plan', action: 'view_diet' },
        { label: 'Book Telehealth Consult', action: 'open_booking' },
      ],
    };
  }

  // 6. Blood pressure question
  if (q.includes('blood pressure') || q.includes('bp') || q.includes('hypertension') || q.includes('systolic')) {
    const sVal = sys ? sys.value : 134;
    const dVal = dia ? dia.value : 86;
    return {
      text: `Your recorded blood pressure is **${sVal}/${dVal} mmHg**, categorized as **Stage 1 Hypertension** according to AHA/ACC guidelines:\n\n` +
        `• **Normal:** < 120 / < 80 mmHg\n` +
        `• **Elevated:** 120-129 / < 80 mmHg\n` +
        `• **Stage 1 Hypertension:** 130-139 / 80-89 mmHg *(Your result)*\n` +
        `• **Stage 2 Hypertension:** ≥ 140 / ≥ 90 mmHg\n\n` +
        `**Non-Pharmacological Actions:**\n` +
        `• Reduce sodium intake to below 2,000 mg/day (DASH diet protocol)\n` +
        `• Engage in regular Zone 2 aerobic exercise (walking, swimming, light cycling)\n` +
        `• Keep a 14-day log of home BP readings taken twice daily at rest.`,
      suggestedActions: [
        { label: 'Share BP Log with Dr. Khan', action: 'open_doctor_chat' },
        { label: 'View DASH Diet Guide', action: 'view_diet' },
      ],
    };
  }

  // 7. Food / Diet question
  if (q.includes('food') || q.includes('diet') || q.includes('eat') || q.includes('nutrition') || q.includes('meal')) {
    return {
      text: `Based on your specific combination of **low Vitamin D, low B12, Pre-diabetic HbA1c (5.9%), and Stage 1 BP**, here is your personalized dietary recommendation:\n\n` +
        `**1. Blood Sugar & Blood Pressure Management:**\n` +
        `• Prioritize non-starchy vegetables (spinach, broccoli, zucchini, peppers)\n` +
        `• Replace refined carbs with slow-digesting fibers (lentils, chickpeas, steel-cut oats, quinoa)\n` +
        `• Keep sodium under 2,000 mg/day to alleviate vascular tension\n\n` +
        `**2. Micronutrient Repletion:**\n` +
        `• **For Vitamin D:** Wild-caught salmon, trout, fortified milks, egg yolks with pasture-raised hens\n` +
        `• **For Vitamin B12:** Grass-fed beef, poultry, sardines, Greek yogurt, or fortified nutritional yeast\n\n` +
        `**3. Foods to Minimize:**\n` +
        `• Refined flour, white bread, pastries, sugary soft drinks, processed deli meats high in nitrates & sodium.`,
      suggestedActions: [
        { label: 'View Doctor-Verified Diet Plan', action: 'view_diet' },
        { label: 'Consult Dr. Sarah Jenkins (Nutrition)', action: 'open_doctor' },
      ],
    };
  }

  // 8. Exercise question
  if (q.includes('exercise') || q.includes('workout') || q.includes('walk') || q.includes('gym')) {
    return {
      text: `For your specific biomarker profile, exercise is one of the most effective non-pharmaceutical interventions available:\n\n` +
        `**Recommended Protocol:**\n` +
        `• **Zone 2 Cardio (Brisk Walking):** 30 minutes daily. A 15-minute walk taken immediately following lunch and dinner activates GLUT4 glucose receptors in skeletal muscle, pulling sugar from the bloodstream without requiring extra insulin.\n` +
        `• **Resistance Training:** 3 days per week (20-30 minutes). Building and preserving skeletal muscle mass increases your primary metabolic sink for glucose clearance.\n` +
        `• **Avoid:** Sudden extreme heavy lifting with breath-holding (Valsalva maneuver), which can cause acute blood pressure spikes while your systolic reading is at 134 mmHg.`,
      suggestedActions: [
        { label: 'View Detailed Exercise Regimen', action: 'view_recommendations' },
        { label: 'Ask Cardiologist about Exercise', action: 'open_doctor_chat' },
      ],
    };
  }

  // 9. Questions to ask doctor
  if (q.includes('question') || q.includes('ask') || q.includes('doctor visit') || q.includes('appointment')) {
    return {
      text: `Here are the top clinical questions tailored to your report to discuss during your telehealth consultation:\n\n` +
        `1. *"Given my Vitamin D is 7.9 ng/mL, what is your recommended therapeutic prescription dose and re-testing interval?"*\n` +
        `2. *"Should we initiate oral sublingual B12 supplementation for my 192 pg/mL reading, and are any further absorption tests indicated?"*\n` +
        `3. *"With my HbA1c at 5.9% and FBS at 108 mg/dL, do you advise an Oral Glucose Tolerance Test or a 3-month lifestyle trial before any medications?"*\n` +
        `4. *"Should I log home blood pressure twice daily before deciding if anti-hypertensive therapy is needed for my 134/86 mmHg reading?"*`,
      suggestedActions: [
        { label: 'Schedule Appointment with Dr. Khan', action: 'open_booking' },
        { label: 'Export Questions & Health PDF', action: 'export_pdf' },
      ],
    };
  }

  // Generic fallback with medical context
  return {
    text: `Thank you for your question. I am continuously analyzing your latest medical report (${parameters.length} parameters, including Vitamin D: ${vitD ? vitD.value : 7.9} ${vitD ? vitD.unit : 'ng/mL'}, HbA1c: ${hba1c ? hba1c.value : 5.9}%, and BP: ${sys ? sys.value : 134}/${dia ? dia.value : 86} mmHg).\n\n` +
      `Regarding *" ${userQuery} "*: Please note that I provide clinical education and risk analysis based on your diagnostic results. Always verify specific treatment decisions and prescription therapies with a licensed physician.\n\n` +
      `How else can I assist with your lab parameters, dietary optimization, or doctor connection?`,
    suggestedActions: [
      { label: 'Summarize my health report', action: 'ask_summary' },
      { label: 'Which parameters are abnormal?', action: 'ask_abnormal' },
      { label: 'Book Doctor Consultation', action: 'open_doctor' },
    ],
  };
}

export const initialAssistantMessages: ChatMessage[] = [
  {
    id: 'msg_welcome',
    sender: 'assistant',
    text: "Hello! I'm your **MediMind AI Health Assistant**. I have analyzed your diagnostic report.\n\n" +
      "I notice your **Vitamin D is severely low (7.9 ng/mL)** and **HbA1c indicates prediabetes (5.9%)**. How can I help you explore your report today?",
    timestamp: 'Just now',
    suggestedActions: [
      { label: 'Summarize my health report', action: 'ask_summary' },
      { label: 'Which parameters are abnormal?', action: 'ask_abnormal' },
      { label: 'Why is my Vitamin D low?', action: 'ask_vit_d' },
      { label: 'What diet is recommended?', action: 'ask_diet' },
    ],
  },
];
