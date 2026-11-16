import jsPDF from 'jspdf';
import { HealthParameter, AIHealthRisk, UserProfile, SummaryMetrics } from '../types/health';

export function exportHealthSummaryPDF(
  user: UserProfile,
  parameters: HealthParameter[],
  metrics: SummaryMetrics,
  risks: AIHealthRisk[],
  reportName: string = 'MediMind_AI_Health_Summary'
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 18;

  // Header Banner
  doc.setFillColor(30, 64, 175); // Deep Indigo/Blue
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('MediMind AI — Clinical Health Report Summary', 14, 14);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Understand Your Health • Predict Risks • Connect with Doctors', 14, 21);

  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  doc.text(`Generated: ${reportDate}`, pageWidth - 14, 21, { align: 'right' });

  y = 38;

  // Patient Info Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, y, pageWidth - 28, 26, 3, 3, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('PATIENT DEMOGRAPHICS & PROFILE', 18, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Name: ${user.name}`, 18, y + 13);
  doc.text(`Age / Gender: ${user.age} yrs / ${user.gender}`, 18, y + 19);
  doc.text(`Blood Group: ${user.bloodGroup}`, 18, y + 24);

  doc.text(`Height / Weight: ${user.height} / ${user.weight}`, 100, y + 13);
  doc.text(`BMI: ${user.bmi} (Overweight range)`, 100, y + 19);
  doc.text(`Allergies: ${user.allergies.join(', ')}`, 100, y + 24);

  y += 34;

  // Executive Overview Stats
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text('1. EXECUTIVE PARAMETER SUMMARY', 14, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text(
    `Total Parameters Analysed: ${metrics.totalParameters}   |   Normal: ${metrics.normalCount}   |   Abnormal: ${metrics.abnormalCount}   |   High-Risk: ${metrics.highRiskCount}`,
    14,
    y
  );
  y += 6;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  const narrativeLines = doc.splitTextToSize(metrics.narrativeSummary, pageWidth - 28);
  doc.text(narrativeLines, 14, y);
  y += narrativeLines.length * 4 + 4;

  // Parameter Table Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text('2. EXTRACTED CLINICAL BIOMARKERS', 14, y);
  y += 5;

  // Table header bar
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y, pageWidth - 28, 7, 'F');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Biomarker Name', 18, y + 5);
  doc.text('Measured Result', 75, y + 5);
  doc.text('Reference Target', 115, y + 5);
  doc.text('Clinical Status', 160, y + 5);
  y += 8;

  // Table rows
  parameters.slice(0, 14).forEach((param, i) => {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }

    if (i % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y - 1, pageWidth - 28, 6.5, 'F');
    }

    doc.setFont('helvetica', param.riskLevel === 'high' ? 'bold' : 'normal');
    if (param.riskLevel === 'high') {
      doc.setTextColor(220, 38, 38);
    } else if (param.riskLevel === 'moderate') {
      doc.setTextColor(217, 119, 6);
    } else {
      doc.setTextColor(30, 41, 59);
    }

    doc.setFontSize(8);
    doc.text(param.name.slice(0, 32), 18, y + 3.5);
    doc.text(`${param.value} ${param.unit}`, 75, y + 3.5);
    doc.text(param.referenceRange.text ? param.referenceRange.text.slice(0, 24) : 'Normal limit', 115, y + 3.5);
    doc.text(param.statusLabel || param.status, 160, y + 3.5);

    y += 6.5;
  });

  y += 6;

  // AI Identified Concerns
  if (y > 230) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text('3. AI HEALTH RISK IDENTIFICATION & NEXT STEPS', 14, y);
  y += 6;

  risks.slice(0, 3).forEach((risk) => {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(254, 242, 242);
    doc.setDrawColor(254, 202, 202);
    doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'FD');

    doc.setTextColor(185, 28, 28);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(`• ${risk.title}`, 18, y + 5);

    doc.setTextColor(51, 65, 85);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`Measured: ${risk.measuredValue} | Ref: ${risk.referenceRange}`, 18, y + 10);
    doc.text(`Implication: ${risk.implications.slice(0, 90)}...`, 18, y + 14);

    y += 19;
  });

  // Footer Disclaimer
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'italic');
  doc.text(
    'IMPORTANT MEDICAL DISCLAIMER: MediMind AI screening summaries are designed for patient education and clinical context support only.',
    14,
    286
  );
  doc.text(
    'This report does not constitute a formal diagnosis or prescription. Always consult a licensed healthcare professional.',
    14,
    290
  );

  doc.save(`${reportName}_${reportDate.replace(/\s+/g, '_')}.pdf`);
}
