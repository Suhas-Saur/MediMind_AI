import React from 'react';
import { X, Printer, Download, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { Prescription } from '../types/doctor';

interface PrescriptionSlipModalProps {
  prescription: Prescription | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PrescriptionSlipModal: React.FC<PrescriptionSlipModalProps> = ({
  prescription,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !prescription) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 my-auto overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Action Bar */}
        <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-extrabold text-xs uppercase tracking-wider text-slate-700">
              Official Digital e-Prescription (Rx Script)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Rx</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Prescription Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-800 bg-white print:p-0">
          {/* Clinic Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-blue-700 tracking-tight">MediMind AI</span>
                <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
                  CLINICAL TELEHEALTH
                </span>
              </div>
              <h2 className="text-lg font-black text-slate-900 mt-1">{prescription.doctorName}</h2>
              <p className="text-xs font-semibold text-slate-600">
                {prescription.doctorTitle} • {prescription.doctorSpecialization}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {prescription.doctorHospital} • License No: <span className="font-mono font-bold text-slate-700">{prescription.doctorLicenseNo}</span>
              </p>
            </div>

            <div className="sm:text-right shrink-0">
              <span className="inline-block px-3 py-1 bg-emerald-50 border border-emerald-300 text-emerald-800 font-extrabold text-xs rounded-lg uppercase tracking-wider">
                ✓ Validated e-Rx
              </span>
              <p className="text-[11px] font-mono text-slate-600 mt-1 font-bold">
                Rx ID: {prescription.rxNumber}
              </p>
              <p className="text-[11px] text-slate-500">
                Date: {prescription.doctorSignatureDate}
              </p>
            </div>
          </div>

          {/* Patient Details Strip */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Patient Name</span>
              <span className="font-extrabold text-slate-900">{prescription.patientName}</span>
            </div>
            <div>
              <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Age / Gender</span>
              <span className="font-semibold text-slate-800">
                {prescription.patientAge ? `${prescription.patientAge} Y` : 'Adult'} / {prescription.patientGender || 'Not specified'}
              </span>
            </div>
            <div>
              <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Patient Email</span>
              <span className="font-semibold text-slate-800 truncate block">{prescription.patientEmail || 'On Record'}</span>
            </div>
            <div>
              <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Diagnosis</span>
              <span className="font-extrabold text-blue-700">{prescription.diagnosis}</span>
            </div>
          </div>

          {/* Rx Symbol & Medication Table */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-serif italic font-black text-2xl text-blue-700">℞</span>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900">
                Prescribed Medications & Dosing Schedule
              </h3>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 uppercase font-bold text-[10.5px] border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Medicine & Form</th>
                    <th className="py-2.5 px-3">Dosage</th>
                    <th className="py-2.5 px-3">Frequency & Timing</th>
                    <th className="py-2.5 px-3">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {prescription.items.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3 font-mono font-bold text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-3">
                        <span className="font-extrabold text-slate-900 block">{item.medicineName}</span>
                        <span className="text-[10.5px] text-slate-500 font-medium">Form: {item.form}</span>
                        {item.instructions && (
                          <span className="text-[10px] text-blue-700 block mt-0.5 font-medium">
                            Note: {item.instructions}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 font-bold text-slate-800">{item.dosage}</td>
                      <td className="py-3 px-3 font-semibold text-slate-700">{item.frequency}</td>
                      <td className="py-3 px-3 font-bold text-slate-800">{item.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clinical Instructions & Precautions */}
          {prescription.clinicalNotes && (
            <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs">
              <span className="font-bold text-amber-900 uppercase text-[10.5px] tracking-wider block mb-1">
                Clinical Precautions & Physician Advice:
              </span>
              <p className="text-slate-700 leading-relaxed font-medium">
                {prescription.clinicalNotes}
              </p>
            </div>
          )}

          {/* Doctor Signature & Authorization Stamp */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-[11px] text-slate-500 space-y-0.5">
              <p className="flex items-center gap-1 text-emerald-700 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Electronically signed via MediMind Telehealth Protocol
              </p>
              <p>Refills Authorized: <strong>{prescription.refillCount}</strong></p>
              <p>Valid at all accredited pharmacies and digital dispensaries.</p>
            </div>

            <div className="text-right">
              <div className="font-serif italic font-bold text-base text-blue-900 border-b border-slate-300 pb-1 inline-block min-w-[170px] text-center">
                {prescription.doctorName}
              </div>
              <p className="text-[10.5px] text-slate-500 uppercase font-bold tracking-wider mt-1">
                Digital Signature Authenticated
              </p>
              <p className="text-[10px] font-mono text-slate-400">
                Reg: {prescription.doctorLicenseNo} • {prescription.doctorSignatureDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
