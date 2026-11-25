import React from 'react';
import {
  Stethoscope,
  Video,
  MessageSquare,
  Calendar,
  Star,
  CheckCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { Doctor } from '../types/doctor';

interface DoctorConnectProps {
  doctors: Doctor[];
  onOpenChat: (doctor: Doctor) => void;
  onOpenVideo: (doctor: Doctor) => void;
  onOpenBooking: (doctor?: Doctor) => void;
}

export const DoctorConnect: React.FC<DoctorConnectProps> = ({
  doctors,
  onOpenChat,
  onOpenVideo,
  onOpenBooking,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs transition-shadow hover:shadow-md mt-4">
      {/* Header */}
      <div className="flex items-start justify-between pb-3.5 border-b border-slate-100 gap-2">
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-blue-600 shrink-0" />
            Connect with Doctor
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Board-certified specialists available for live review
          </p>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1 shrink-0 whitespace-nowrap mt-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Specialists Online
        </span>
      </div>

      {/* Available Doctors List */}
      <div className="mt-3.5 space-y-3">
        {doctors.map((doctor) => {
          const isOnline = doctor.status === 'online';
          return (
            <div
              key={doctor.id}
              className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/40 hover:bg-white hover:border-blue-300 hover:shadow-2xs transition-all text-xs"
            >
              {/* Doctor Header */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <img
                      src={doctor.avatar}
                      alt={doctor.name}
                      className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-100"
                    />
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                        isOnline ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                    ></span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-slate-900 text-xs">{doctor.name}</h4>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({doctor.title})
                      </span>
                    </div>
                    <p className="text-[11px] text-blue-700 font-medium">{doctor.specialization}</p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                      <span className="flex items-center gap-0.5 text-amber-600 font-semibold">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {doctor.rating}
                      </span>
                      <span>•</span>
                      <span>{doctor.experienceYears} yrs exp</span>
                      <span>•</span>
                      <span className="font-semibold text-slate-700">
                        {doctor.currency}{doctor.consultationFee}
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm capitalize shrink-0 ${
                    isOnline
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {doctor.status}
                </span>
              </div>

              {/* Action Buttons Row */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between gap-2">
                <button
                  onClick={() => onOpenChat(doctor)}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-700 font-medium text-[11px] transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3 h-3 text-blue-600" />
                  Live Chat
                </button>

                <button
                  onClick={() => onOpenVideo(doctor)}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 text-slate-700 font-medium text-[11px] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Video className="w-3 h-3 text-indigo-600" />
                  Video Call
                </button>

                <button
                  onClick={() => onOpenBooking(doctor)}
                  className="py-1.5 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-[11px] shadow-2xs transition-colors flex items-center justify-center gap-1"
                >
                  <Calendar className="w-3 h-3" />
                  Book
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedule Banner */}
      <div className="mt-3.5 pt-3 border-t border-slate-100 text-center">
        <button
          onClick={() => onOpenBooking()}
          className="w-full py-2 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs border border-blue-200/70 transition-colors flex items-center justify-center gap-1.5"
        >
          <Calendar className="w-3.5 h-3.5" />
          Schedule Telehealth Appointment
        </button>
      </div>
    </div>
  );
};
