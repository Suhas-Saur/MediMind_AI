import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Video,
  MessageSquare,
  Building,
  CheckCircle2,
  X,
  CreditCard,
  FileText,
  User,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Doctor, Appointment } from '../types/doctor';
import { HealthReport } from '../types/health';

interface AppointmentSchedulerModalProps {
  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  activeReport: HealthReport | null;
  isOpen: boolean;
  onClose: () => void;
  onBookAppointment: (appointment: Appointment) => void;
}

export const AppointmentSchedulerModal: React.FC<AppointmentSchedulerModalProps> = ({
  doctors,
  selectedDoctor,
  activeReport,
  isOpen,
  onClose,
  onBookAppointment,
}) => {
  if (!isOpen) return null;

  const [currentDoctor, setCurrentDoctor] = useState<Doctor>(selectedDoctor || doctors[0]);
  const [consultationType, setConsultationType] = useState<'video' | 'chat' | 'in_person'>('video');
  const [date, setDate] = useState('2026-11-20');
  const [selectedSlot, setSelectedSlot] = useState('04:30 PM');
  const [notes, setNotes] = useState(
    'Review elevated blood pressure (134/86 mmHg), prediabetes HbA1c (5.9%), and severe Vitamin D deficiency (7.9 ng/mL).'
  );
  const [attachReport, setAttachReport] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  const availableSlots = [
    '09:30 AM',
    '11:00 AM',
    '02:15 PM',
    '04:30 PM',
    '06:00 PM',
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newAppointment: Appointment = {
      id: `apt_${Date.now()}`,
      doctorId: currentDoctor.id,
      doctorName: currentDoctor.name,
      doctorSpecialization: currentDoctor.specialization,
      doctorAvatar: currentDoctor.avatar,
      date,
      time: selectedSlot,
      consultationType,
      status: 'upcoming',
      notes,
      fee: currentDoctor.consultationFee,
      reportAttached: attachReport && activeReport ? activeReport.fileName : undefined,
    };

    onBookAppointment(newAppointment);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // safe fallback
    }

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shadow-2xs">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">Schedule Telehealth Consultation</h3>
              <p className="text-xs text-slate-500">
                Book a 1-on-1 video or chat review with a specialist
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-12 text-center space-y-3 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-base text-slate-900">Consultation Confirmed!</h4>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Your appointment with <span className="font-semibold text-slate-900">{currentDoctor.name}</span> on{' '}
              <span className="font-semibold text-slate-900">{date} at {selectedSlot}</span> has been confirmed.
            </p>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs text-left max-w-sm mx-auto">
              A calendar invite and encrypted video link have been dispatched to your email.
            </div>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="mt-4 space-y-4 text-xs">
            {/* Select Doctor */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
                Choose Specialist
              </label>
              <div className="space-y-2">
                {doctors.map((doc) => {
                  const isSelected = currentDoctor.id === doc.id;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setCurrentDoctor(doc)}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-400'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={doc.avatar}
                          alt={doc.name}
                          className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900 text-xs">{doc.name}</p>
                          <p className="text-[10px] text-blue-700">{doc.specialization}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-800 text-xs">
                          {doc.currency}{doc.consultationFee}
                        </span>
                        <span className="text-[10px] text-slate-400 block">{doc.rating} ★</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Consultation Medium */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
                Consultation Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setConsultationType('video')}
                  className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                    consultationType === 'video'
                      ? 'border-blue-500 bg-blue-50/60 text-blue-700 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Video className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px]">Video Call</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType('chat')}
                  className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                    consultationType === 'chat'
                      ? 'border-blue-500 bg-blue-50/60 text-blue-700 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px]">Live Chat</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType('in_person')}
                  className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                    consultationType === 'in_person'
                      ? 'border-blue-500 bg-blue-50/60 text-blue-700 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Building className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px]">Clinic Visit</span>
                </button>
              </div>
            </div>

            {/* Date & Time Slot */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
                  Available Time Slot
                </label>
                <select
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                >
                  {availableSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Reason for Visit Notes */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1 text-[11px]">
                Reason for Consultation / Symptoms
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                placeholder="What would you like the doctor to review?"
              />
            </div>

            {/* Attach Report Checkbox */}
            {activeReport && (
              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={attachReport}
                  onChange={(e) => setAttachReport(e.target.checked)}
                  className="rounded-sm text-blue-600 focus:ring-blue-500"
                />
                <span className="text-slate-700">
                  Attach latest report: <strong className="text-slate-900">{activeReport.fileName}</strong>
                </span>
              </label>
            )}

            {/* Summary & Submit */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">Total Consultation Fee</p>
                <p className="text-base font-bold text-slate-900">
                  {currentDoctor.currency}{currentDoctor.consultationFee}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 font-medium text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-transform active:scale-95"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
