# MediMind AI 🩺
### AI-Powered Health Report Analysis, Risk Prediction & Doctor Consultation Platform
> *"Understand Your Health. Predict Risks. Connect with Doctors."*

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel_Production-blue?style=for-the-badge&logo=vercel)](https://medimind-ai-pi.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/Suhas-Saur/MediMind_AI)
[![React](https://img.shields.io/badge/React_19-TypeScript-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## 🌐 Live Production Demo

### 🔗 **Live Demo URL:** [https://medimind-ai-pi.vercel.app](https://medimind-ai-pi.vercel.app)

> **Quick Interactive Walkthrough:**
> 1. **Introductory Home Page (`/home`):** Start on the clinical intro page featuring dual gateway cards: **Patient Health Portal** and **Doctor Clinical Portal**, lab accreditation badges, and architecture walkthrough.
> 2. **Independent Google Sign-In:** 
>    - **Patient:** Click `[ Sign in with Google ]` to authenticate as **Suhas S.** (`suhas.99015@gmail.com`) with HIPAA-encrypted limited scopes.
>    - **Doctor:** Switch to `[ Doctor Portal ]` and sign in with physician credentials (**Dr. Ayesha Khan, MD**, `dr.ayesha.khan@medimind.clinic`).
> 3. **Simultaneous Cross-Portal Alerting:**
>    - In Doctor Portal, issue an e-prescription or clinical advice -> Patient's notification bell immediately displays a pulsing red badge (`1 new`) and Rx slip.
>    - In Patient Portal, upload an accredited lab panel or load the demo report -> Doctor's notification bell rings with `🚨 Urgent Patient Triage Alert` for severe Vitamin D deficiency (7.9 ng/mL).
> 4. **Empty Baseline State (Default):** Clean dashboard with empty 3-zone range bars (0% gauge fill) and `--` values, awaiting medical report upload with **zero layout shuffle**.
> 5. **Accredited Lab Legal Verification:** Automatic OCR detection for **Thyrocare**, **Pharma Care**, **NABL**, and **CAP** accredited laboratories with verified legal badges.
> 6. **Digital e-Prescriptions (Rx):** Official printable prescription slips complete with Telehealth letterhead, prescriber license info, dosage instructions, and doctor digital signature stamp.

---

## 📸 Visual Dashboard Previews

### 1. Live Intelligence Dashboard (Populated 16-Biomarker Clinical Panel)
![MediMind AI Live Analysis Dashboard](docs/screenshots/live-analysis-dashboard.png)

### 2. Empty Baseline Dashboard (Clean White Cards & Empty 0% Fill Bars)
![MediMind AI Empty Baseline Dashboard](docs/screenshots/empty-baseline-dashboard.png)

### 3. Spotlight Biomarkers Grid (Uniform 3-Zone Range Bars for Every Parameter)
![MediMind AI Spotlight Biomarkers Grid](docs/screenshots/spotlight-biomarkers-grid.png)

---

## 🌟 Core System Architecture

The application is structured into the healthcare SaaS 3-column desktop layout modeled after clinical dashboard standards:

### 1. Left Column: My Health Data
- **Medical Report Upload:** Drag-and-drop or browse files (`.pdf`, `.jpg`, `.jpeg`, `.png`) with upload progress indicator, OCR parsing animations, file details, and 1-click ready-to-test sample clinical panels (*Comprehensive Metabolic & Vitamin Panel*, *Lipid & Cardiac Check*, *Optimal Screening Panel*).
- **Automatic Health Parameter Extraction:** Structural OCR and PDF text parsing engine that extracts patient demographics, test names, numerical values, measurement units, laboratory reference ranges, and test dates with confidence scoring.
- **Extraction Review & Confirmation:** Verification modal allowing users to inspect extracted parameters, correct any values or units, and confirm before populating the dashboard.
- **Manual Health Data Entry:** Structured input modal for adding individual biomarkers categorized across Blood Sugar (FBS, RBS, PPBS, HbA1c), Blood Pressure & Cardiac (Systolic, Diastolic, Heart Rate), Vitamins (D, B12), Lipids (Total Cholesterol, HDL, LDL, Triglycerides), CBC, Renal, and Thyroid.

### 2. Centre Column: Health Analytics & AI Risk Analysis
- **Overall Health Summary:** 4 dynamic metric cards calculating:
  1. *Total Parameters Analysed*
  2. *Normal Parameters* (Green)
  3. *Moderate Concern / Attention* (Amber/Yellow)
  4. *High-Risk Factors / Severe Deficiencies* (Red)
- **Uniform 3-Zone Range Bar Cards:** Every single biomarker extracted from a report renders the exact same calibrated 3-zone visual range bar card:
  - **Zone 1 (Red/Amber):** Low / Deficient Range
  - **Zone 2 (Amber/Yellow):** Borderline / Attention Range
  - **Zone 3 (Green):** Healthy Optimal Clinical Target
  - **Zone 4 (Red):** High Concern / Elevated Range
  - **Patient Marker:** Calculated position gauge with colored fill and clinical desired level text.
  - **Interactive Details Modal:** Biological function, dietary food sources, and physician questions for every biomarker.
- **Health Parameter Trends & Zone Analytics (Recharts):**
  - *All Biomarkers Overview:* Comparative multi-parameter bar chart color-coded by clinical severity.
  - *Glucose & HbA1c:* Normal, Pre-diabetic, and Diabetic zones.
  - *Blood Pressure Trends:* Systolic and Diastolic pressure area bands.
  - *Vitamins D & B12:* Target vs deficiency zone comparisons.
  - *Lipid Profile:* Total cholesterol, HDL, LDL, and triglycerides breakdown.
- **AI-Detected Health Risk Analysis:**
  - Automated screening for Pre-Diabetes, Stage 1/2 Hypertension, Severe Vitamin D deficiency, Low B12, and Dyslipidemia.
  - Detailed reason for concern, clinical implications, and step-by-step next actions.
  - Dynamic AI health narrative summary.
- **Doctor-Verified Recommendations:**
  - Tailored nutrition, sodium reduction, low-glycemic meal plans, and physical exercise protocols.
  - Reviewed and signed by **Dr. Ayesha Khan (Cardiologist)** with green "Doctor Verified" badge.

### 3. Right Column: AI Assistant & Doctor Support
- **MediMind AI Health Assistant:**
  - Context-aware chatbot with live access to current patient parameters.
  - Answers specific inquiries citing user values: *"Why is my Vitamin D low?"*, *"Am I prediabetic?"*, *"What diet is recommended?"*, *"Summarize my report"*.
  - Strict medical safety guardrails (educates without prescribing; highlights emergencies).
- **Doctor Connect (Live Telehealth):**
  - Specialist directory (Cardiologist, Endocrinologist, Nutritionist, General Physician) with live availability, ratings, and fees.
  - **Live Doctor Chat:** Real-time text exchange with report attachment capability.
  - **Video Consultation Simulator:** Encrypted video call interface with doctor stream, user picture-in-picture, call duration timer, mic/camera controls, and doctor's live notes.
  - **Appointment Scheduler:** Full calendar booking with slot selection, symptom notes, and booking confirmation.

---

## 📂 Navigation & Views

1. **Home (`/home`):** Clinical introduction page with dual gateway cards for Patient and Doctor access.
2. **Dashboard:** The main 3-column patient health intelligence command center.
3. **Doctor Portal (Clinical Dashboard):** Physician portal with real-time patient biometric triage queue, protocol templates, medical advice sender, and digital e-Rx builder.
4. **My Health Records:** Archive of uploaded reports, official legal laboratory verification badges, doctor e-prescriptions, and PDF summary export.
5. **Analytics:** Multi-assay longitudinal trends, cross-report comparison matrix, and physiological distribution charts.
6. **Doctor Consultation:** Telehealth portal with specialist directory, appointment scheduler, live chat, and encrypted video calling.
7. **Patient Profile:** Verified Google identity, baseline vitals, allergies, and contact preferences.

---

## 🛠 Technology Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Recharts, Lucide React, Framer Motion, Canvas Confetti, jsPDF
- **Backend Architecture:** Node.js, Express.js REST API (`server/index.js`), MongoDB Mongoose Schemas (`server/models/schemas.js`)
- **Python AI Services:** Document parameter regex & OCR parser (`server/python_ai/extractor.py`), Risk prediction engine (`server/python_ai/risk_engine.py`)
- **Deployment:** Vercel (Production Edge Network)

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### 1. Clone the Repository
```bash
git clone https://github.com/Suhas-Saur/MediMind_AI.git
cd MediMind_AI
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally on Port 3033
```bash
npm run dev -- --port 3033 --host
```
Open **[http://localhost:3033/](http://localhost:3033/)** in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🌐 Deploy to Vercel

To deploy your own instance to Vercel:
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to production
vercel --prod
```
Or connect your GitHub repository directly at [vercel.com](https://vercel.com).

---

## ⚖️ Medical Safety Disclaimer
MediMind AI is an educational and clinical screening tool. Diagnostic screenings and AI summaries do not replace professional diagnosis, treatment, or prescription from a licensed healthcare provider. Always consult a physician for individual medical guidance.
