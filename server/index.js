import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory fallback mock database for instant testing
let mockParameters = [
  {
    id: 'param_vit_d',
    name: 'Vitamin D (25-OH)',
    category: 'vitamins',
    value: 7.9,
    unit: 'ng/mL',
    referenceRange: { min: 30, max: 100, text: '30.0 - 100.0 ng/mL' },
    status: 'severe_deficiency',
    riskLevel: 'high',
    statusLabel: 'Severe deficiency',
    testDate: '2026-10-24',
  },
  {
    id: 'param_vit_b12',
    name: 'Vitamin B12',
    category: 'vitamins',
    value: 192,
    unit: 'pg/mL',
    referenceRange: { min: 211, max: 911, text: '211 - 911 pg/mL' },
    status: 'low',
    riskLevel: 'moderate',
    statusLabel: 'Low',
    testDate: '2026-10-24',
  },
  {
    id: 'param_fbs',
    name: 'Fasting Blood Sugar (FBS)',
    category: 'blood_sugar',
    value: 108,
    unit: 'mg/dL',
    referenceRange: { min: 70, max: 99, text: '70 - 99 mg/dL' },
    status: 'high',
    riskLevel: 'moderate',
    statusLabel: 'Pre-diabetic Range',
    testDate: '2026-10-24',
  },
  {
    id: 'param_hba1c',
    name: 'HbA1c',
    category: 'blood_sugar',
    value: 5.9,
    unit: '%',
    referenceRange: { min: 4.0, max: 5.6, text: '4.0 - 5.6 %' },
    status: 'high',
    riskLevel: 'moderate',
    statusLabel: 'Pre-diabetic',
    testDate: '2026-10-24',
  },
  {
    id: 'param_sys',
    name: 'Systolic Blood Pressure',
    category: 'blood_pressure',
    value: 134,
    unit: 'mmHg',
    referenceRange: { min: 90, max: 120, text: '90 - 120 mmHg' },
    status: 'high',
    riskLevel: 'moderate',
    statusLabel: 'Stage 1 Hypertension',
    testDate: '2026-10-24',
  },
];

let mockAppointments = [
  {
    id: 'apt_001',
    doctorId: 'doc_khan',
    doctorName: 'Dr. Ayesha Khan',
    doctorSpecialization: 'Cardiologist & Preventative Medicine',
    date: '2026-11-20',
    time: '04:30 PM',
    consultationType: 'video',
    status: 'upcoming',
    fee: 45,
  },
];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'MediMind AI Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// GET /api/parameters
app.get('/api/parameters', (req, res) => {
  res.json({ success: true, count: mockParameters.length, parameters: mockParameters });
});

// POST /api/parameters/batch
app.post('/api/parameters/batch', (req, res) => {
  const { newParameters } = req.body;
  if (!newParameters || !Array.isArray(newParameters)) {
    return res.status(400).json({ success: false, message: 'Invalid parameters format' });
  }
  mockParameters = [...newParameters, ...mockParameters];
  res.json({ success: true, message: `Saved ${newParameters.length} parameters`, parameters: mockParameters });
});

// POST /api/appointments
app.post('/api/appointments', (req, res) => {
  const appointment = req.body;
  const newApt = { id: `apt_${Date.now()}`, ...appointment, createdAt: new Date() };
  mockAppointments.unshift(newApt);
  res.status(201).json({ success: true, appointment: newApt });
});

// GET /api/appointments
app.get('/api/appointments', (req, res) => {
  res.json({ success: true, appointments: mockAppointments });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`MediMind AI Server listening on port ${PORT}`);
  });
}

export default app;
