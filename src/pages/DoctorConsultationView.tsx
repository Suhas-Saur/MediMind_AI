import React, { useState } from 'react';
import {
  Stethoscope,
  Video,
  MessageSquare,
  Calendar,
  Star,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  ShieldCheck,
  UserCheck,
  PhoneCall,
} from 'lucide-react';
import { Doctor, Appointment } from '../types/doctor';

interface DoctorConsultationViewProps {
  doctors: Doctor[];
  appointments: Appointment[];
  onOpenDoctorChat: (doctor: Doctor) => void;
  onOpenVideo: (doctor: Doctor) => void;
  onOpenBooking: (doctor?: Doctor) => void;
}

export const DoctorConsultationView: React.FC<DoctorConsultationViewProps> = ({
  doctors,
  appointments,
  onOpenDoctorChat,
  onOpenVideo,
  onOpenBooking,
}) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpecialty =
      selectedSpecialty === 'all' ||
      doc.specialization.toLowerCase().includes(selectedSpecialty.toLowerCase());

    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="max-w-[1720px] w-full mx-auto px-3 sm:px-5 lg:px-6 py-5 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              MediMind AI Doctor Consultation Portal
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              Active Network
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Connect with board-certified physicians for live telehealth reviews, report interpretation, and verified treatment protocols.
          </p>
        </div>

        <button
          onClick={() => onOpenBooking()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-xs shadow-md shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
        >
          <Calendar className="w-4 h-4" />
          Schedule New Appointment
        </button>
      </div>

      {/* Upcoming Consultations */}
      {appointments.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Upcoming Scheduled Consultations ({appointments.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-2xl border border-blue-200 bg-linear-to-r from-blue-50/50 to-indigo-50/30 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={apt.doctorAvatar}
                        alt={apt.doctorName}
                        className="w-12 h-12 rounded-xl object-cover ring-2 ring-blue-500/30"
                      />
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{apt.doctorName}</h3>
                        <p className="text-xs text-blue-700 font-medium">
                          {apt.doctorSpecialization}
                        </p>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {apt.date} • {apt.time}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800">
                      {apt.consultationType} Call
                    </span>
                  </div>

                  {apt.notes && (
                    <div className="mt-3 p-2.5 rounded-lg bg-white/80 border border-slate-200 text-xs text-slate-700">
                      <span className="font-semibold text-slate-900">Agenda: </span>
                      {apt.notes}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-blue-200/60 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 font-medium">
                    Report Attached: <strong>{apt.reportAttached || 'None'}</strong>
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const doc = doctors.find((d) => d.id === apt.doctorId);
                        if (doc) onOpenDoctorChat(doc);
                      }}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50"
                    >
                      Pre-visit Chat
                    </button>
                    <button
                      onClick={() => {
                        const doc = doctors.find((d) => d.id === apt.doctorId);
                        if (doc) onOpenVideo(doc);
                      }}
                      className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Join Call
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Doctor Directory */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Specialist Directory ({filteredDoctors.length})
            </h2>
            <p className="text-xs text-slate-500">
              Browse qualified physicians and clinical nutritionists
            </p>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search doctors, hospitals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 bg-white"
            >
              <option value="all">All Specialties</option>
              <option value="cardio">Cardiology</option>
              <option value="endo">Endocrinology</option>
              <option value="nutrition">Clinical Nutrition</option>
              <option value="general">General Practice</option>
            </select>
          </div>
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {filteredDoctors.map((doc) => {
            const isOnline = doc.status === 'online';
            return (
              <div
                key={doc.id}
                className="p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={doc.avatar}
                          alt={doc.name}
                          className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-100"
                        />
                        <span
                          className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full ring-2 ring-white ${
                            isOnline ? 'bg-emerald-500' : 'bg-amber-400'
                          }`}
                        ></span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-900 text-sm">{doc.name}</h3>
                          <span className="text-[10px] text-slate-400 font-medium">{doc.title}</span>
                        </div>
                        <p className="text-xs text-blue-700 font-semibold">{doc.specialization}</p>
                        <p className="text-[11px] text-slate-400">{doc.hospital}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-bold text-slate-900">
                        {doc.currency}{doc.consultationFee}
                      </span>
                      <span className="text-[10px] text-slate-400 block">per visit</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">{doc.about}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 text-amber-600 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {doc.rating} ({doc.reviewCount} reviews)
                    </span>
                    <span>•</span>
                    <span>{doc.experienceYears} Years Exp</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-medium">Slot: {doc.nextAvailableSlot}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenDoctorChat(doc)}
                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:border-blue-400 hover:bg-blue-50/50 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                    Live Chat
                  </button>
                  <button
                    onClick={() => onOpenVideo(doc)}
                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:border-indigo-400 hover:bg-indigo-50/50 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Video className="w-3.5 h-3.5 text-indigo-600" />
                    Video Call
                  </button>
                  <button
                    onClick={() => onOpenBooking(doc)}
                    className="py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-1"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
