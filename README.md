# MediMind AI 🩺
### AI-Powered Health Report Analysis, Risk Prediction & Doctor Consultation Platform
> *"Understand Your Health. Predict Risks. Connect with Doctors."*

---

## 🌟 Overview

**MediMind AI** is an intelligent, modern healthcare web application designed to bridge the gap between complex diagnostic laboratory reports and patient comprehension. MediMind AI analyzes medical test panels, visually categorizes parameters against laboratory-calibrated risk zones, predicts acute & long-term health concerns, generates personalized lifestyle/dietary guidance, and provides direct access to credentialed physicians via live chat and video telehealth consultations.

---

## 📸 Key Architecture & Dashboard Highlights

The application follows the healthcare SaaS 3-column desktop layout modeled after the clinical dashboard references:

### 1. Left Column: My Health Data
- **Medical Report Upload:** Drag-and-drop or browse files (PDF, JPG, JPEG, PNG) with upload progress indicators, animated processing, file details, and 1-click ready-to-test sample clinical panels (Comprehensive Metabolic & Vitamin Panel, Lipid & Cardiac Risk Profile, Normal Health Screen).
- **Automatic Health Parameter Extraction:** Structural OCR and PDF parsing simulation that extracts patient demographics, test names, numerical values, laboratory units, reference ranges, and test dates with confidence scoring.
- **Extraction Review & Confirmation:** Dedicated verification modal that lets patients inspect extracted parameters, correct any values or units, and confirm before saving to their dashboard.
- **Manual Health Data Entry:** Direct input system for individual biomarkers categorized across Blood Sugar (FBS, RBS, PPBS, HbA1c), Blood Pressure & Cardiac (Systolic, Diastolic, Heart Rate), Vitamins (D, B12), Lipids (Cholesterol, HDL, LDL, Triglycerides), CBC, Renal, and Thyroid.

### 2. Centre Column: Health Analytics & AI Risk Analysis
- **Overall Health Summary:** 4 dynamic metric cards calculating:
  1. *Total Parameters Analysed*
  2. *Normal Parameters* (Green)
  3. *Abnormal Parameters / Moderate Concern* (Amber/Yellow)
  4. *High-Risk Factors / Severe Deficiencies* (Red)
- **Parameter-wise Risk Cards:** Faithfully reproduces the reference cards:
  - **Vitamin D:** Displays measured **7.9 ng/mL** with "Severe deficiency" badge, clinical desired level (≥ 20-30 ng/mL), and calibrated 3-zone range bar.
  - **Vitamin B12:** Displays measured **192 pg/mL** with "Low" badge, laboratory lower limit (211 pg/mL), and calibrated progress bar.
  - Clickable parameter cards opening full clinical drill-downs (biological functions, dietary sources, and questions to ask your physician).
- **Interactive Health Charts (Recharts):**
  - *Blood Sugar & HbA1c:* Normal, Pre-diabetic, and Diabetic zones.
  - *Blood Pressure Trends:* Systolic and Diastolic pressure area bands.
  - *Vitamin Analysis:* Target vs deficiency zone comparisons.
  - *Lipid Profile:* Total cholesterol, HDL, LDL, triglycerides breakdown.
  - Multi-report longitudinal tracking vs single-measurement fallback explanation.
- **AI-Detected Health Risk Analysis:**
  - Automated detection of Pre-Diabetes, Stage 1/2 Hypertension, Severe Vitamin D deficiency, Low B12, and Dyslipidemia.
  - Detailed reason for concern, clinical implications, and step-by-step next actions.
  - Dynamic AI health narrative summary.
- **Doctor-Verified Recommendations:**
  - *AI-Generated Suggestions:* Low-glycemic diet, reduced sodium, daily 30-min brisk walking, resistance training, circadian sleep regulation.
  - *Doctor-Approved Recommendations:* Reviewed and signed by **Dr. Ayesha Khan (Cardiologist)** with green "Doctor Verified" badge and clinical comments.

### 3. Right Column: AI Assistant & Doctor Support
- **MediMind AI Health Assistant:**
  - Interactive chatbot with live access to current user parameters.
  - Answers specific inquiries citing user values: *"Why is my Vitamin D low?"*, *"Am I prediabetic?"*, *"What foods should I eat?"*, *"Summarize my report"*.
  - Strict medical safety guardrails (educates without prescribing; highlights emergencies).
- **Doctor Connect (Live Telehealth):**
  - Specialist profiles (Cardiologist, Endocrinologist, Nutritionist, General Physician) with live availability, ratings, and fees.
  - **Live Doctor Chat:** Real-time text exchange with report attachment capability.
  - **Video Consultation Simulator:** Encrypted video call interface with doctor stream, user picture-in-picture, call duration timer, mic/camera controls, and doctor's live notes.
  - **Appointment Scheduler:** Full calendar booking with slot selection, symptom notes, and booking confirmation.

---

## 📂 Navigation & Views

1. **Dashboard:** The main 3-column health command center.
2. **My Health Records:** Archive of all uploaded reports, original document previewer, filterable biomarkers table, and PDF summary export.
3. **Analytics:** Multi-assay longitudinal trends, cross-report comparison matrix (Jan 2026 vs Jun 2026 vs Oct 2026), and physiological distribution charts.
4. **Doctor Consultation:** Telehealth portal with doctor directory, upcoming booked visits, and direct video calling.
5. **Patient Profile:** Demographic details, vitals baseline, allergies, emergency contacts, and notification preferences.

---

## 🛠 Technology Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Recharts, Lucide React, Framer Motion, Canvas Confetti, jsPDF
- **Backend Architecture:** Node.js, Express.js REST API (`server/index.js`), MongoDB Mongoose Schemas (`server/models/schemas.js`)
- **Python AI Services:** Document parameter regex & OCR parser (`server/python_ai/extractor.py`), Risk prediction engine (`server/python_ai/risk_engine.py`)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)

### Frontend Setup
```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Or compile production build
npm run build
```
Frontend runs locally on `http://localhost:5173/`.

### Backend Setup
```bash
cd server
npm install
node index.js
```
Backend REST API runs on `http://localhost:5000/`.

### Python Extraction Script
```bash
python server/python_ai/extractor.py
python server/python_ai/risk_engine.py
```

---

## ⚖️ Medical Safety Disclaimer
MediMind AI is an educational and clinical context platform. Diagnostic screenings and AI summaries do not replace professional diagnosis, treatment, or prescription from a licensed healthcare provider.
