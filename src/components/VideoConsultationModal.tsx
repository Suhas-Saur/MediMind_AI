import React, { useState, useEffect } from 'react';
import {
  X,
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  ShieldCheck,
  FileText,
  User,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Doctor } from '../types/doctor';
import { HealthReport, HealthParameter } from '../types/health';

interface VideoConsultationModalProps {
  doctor: Doctor | null;
  activeReport: HealthReport | null;
  parameters: HealthParameter[];
  userName?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const VideoConsultationModal: React.FC<VideoConsultationModalProps> = ({
  doctor,
  activeReport,
  parameters,
  userName,
  isOpen,
  onClose,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [doctorNotes, setDoctorNotes] = useState(() => {
    if (parameters.length === 0) {
      return 'Telehealth Consultation Session Initialized. Awaiting patient symptoms and clinical discussion.';
    }
    const abnormal = parameters.filter((p) => p.riskLevel !== 'normal').map((p) => `${p.name}: ${p.value} ${p.unit}`);
    return `Clinical Review: Evaluating ${parameters.length} biomarkers. Focus areas: ${abnormal.slice(0, 3).join(', ') || 'Routine preventative wellness review'}.`;
  });

  useEffect(() => {
    if (!isOpen || !doctor) return;
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, doctor]);

  if (!isOpen || !doctor) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="bg-slate-900 rounded-3xl max-w-4xl w-full h-[620px] shadow-2xl border border-slate-800 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 text-white">
        {/* Top Video Header */}
        <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-xs font-mono font-semibold text-slate-300">
                REC • {formatTimer(callDuration)}
              </span>
            </div>
            <span className="text-slate-600">|</span>
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                Telehealth Consultation with {doctor.name}
              </h3>
              <p className="text-[11px] text-slate-400">
                {doctor.specialization} • {doctor.hospital}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              HIPAA Compliant Encrypted Line
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Area Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3 p-4 overflow-hidden">
          {/* Main Doctor Video Feed */}
          <div className="lg:col-span-2 rounded-2xl bg-slate-950 relative overflow-hidden border border-slate-800 flex items-center justify-center group">
            {/* Simulated Live Doctor Video Frame */}
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="w-full h-full object-cover opacity-85 filter brightness-95"
            />

            {/* Doctor Info Overlay */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-semibold text-white">{doctor.name}</span>
            </div>

            {/* Patient Picture-in-Picture */}
            <div className="absolute bottom-4 right-4 w-36 h-28 sm:w-44 sm:h-32 rounded-xl bg-slate-800/90 border-2 border-white/20 overflow-hidden shadow-2xl flex items-center justify-center">
              {isVideoOff ? (
                <div className="flex flex-col items-center gap-1 text-slate-400">
                  <User className="w-8 h-8" />
                  <span className="text-[10px]">Camera Off</span>
                </div>
              ) : (
                <div className="relative w-full h-full bg-linear-to-tr from-slate-800 to-indigo-900/60 flex items-center justify-center">
                  <User className="w-10 h-10 text-white/50" />
                  <span className="absolute bottom-1.5 left-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded-sm">
                    You ({userName || 'Patient'})
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Clinical Sidebar (Live Data & Doctor Notes) */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700/60 p-3.5 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 border-b border-slate-700 pb-2">
                <FileText className="w-4 h-4 text-blue-400" />
                Live Biomarkers Shared
              </div>

              {/* Shared parameters list */}
              <div className="space-y-1.5 text-[11px] max-h-40 overflow-y-auto pr-1">
                {parameters.slice(0, 6).map((param) => (
                  <div
                    key={param.id}
                    className="p-1.5 rounded-lg bg-slate-900/60 border border-slate-700/60 flex items-center justify-between"
                  >
                    <span className="text-slate-300 font-medium truncate pr-1">{param.name}</span>
                    <span
                      className={`font-mono font-bold shrink-0 ${
                        param.riskLevel === 'high'
                          ? 'text-red-400'
                          : param.riskLevel === 'moderate'
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {param.value} {param.unit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Live Doctor Clinical Notes */}
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Doctor's Live Consultation Notes
                </label>
                <textarea
                  value={doctorNotes}
                  onChange={(e) => setDoctorNotes(e.target.value)}
                  rows={4}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-hidden focus:border-blue-500 font-sans"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 text-[10px] text-slate-400">
              Prescriptions & digital summaries will be saved to your health records automatically.
            </div>
          </div>
        </div>

        {/* Video Control Bar */}
        <div className="p-4 bg-slate-900/95 border-t border-slate-800 flex items-center justify-center gap-4 shrink-0">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-3 rounded-full transition-colors ${
              isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title={isMuted ? 'Unmute Microphone' : 'Mute Microphone'}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`p-3 rounded-full transition-colors ${
              isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title={isVideoOff ? 'Turn Video On' : 'Turn Video Off'}
          >
            {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          </button>

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 font-semibold text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 transition-transform active:scale-95"
          >
            <PhoneOff className="w-5 h-5" />
            End Call
          </button>
        </div>
      </div>
    </div>
  );
};
