import React, { useState } from 'react';
import {
  X,
  Send,
  Stethoscope,
  Paperclip,
  CheckCheck,
  Video,
  Calendar,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { Doctor, ChatMessage } from '../types/doctor';
import { HealthReport } from '../types/health';
import { initialDoctorChatMessages } from '../data/demoDoctors';

interface DoctorChatModalProps {
  doctor: Doctor | null;
  activeReport: HealthReport | null;
  isOpen: boolean;
  userName?: string;
  onClose: () => void;
  onStartVideo: (doctor: Doctor) => void;
  onOpenBooking: (doctor: Doctor) => void;
}

export const DoctorChatModal: React.FC<DoctorChatModalProps> = ({
  doctor,
  activeReport,
  isOpen,
  userName,
  onClose,
  onStartVideo,
  onOpenBooking,
}) => {
  const defaultMessages = doctor ? (initialDoctorChatMessages[doctor.id] || [
    {
      id: 'default_1',
      sender: 'doctor',
      recipientId: 'usr_me',
      senderName: doctor.name,
      text: `Hello ${userName || 'there'}! I am connected here at ${doctor.hospital}. How are you feeling today?`,
      timestamp: 'Just now',
      isDoctorVerified: true,
    },
  ]) : [];

  const [messages, setMessages] = useState<ChatMessage[]>(defaultMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen || !doctor) return null;

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_msg_${Date.now()}`,
      sender: 'user',
      text: inputText.trim(),
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    const sentText = inputText;
    setInputText('');
    setIsTyping(true);

    // Realistic doctor response simulation
    setTimeout(() => {
      let replyText = `Thank you for sharing that. I am reviewing your clinical records. `;
      if (sentText.toLowerCase().includes('vitamin') || sentText.toLowerCase().includes('d')) {
        replyText += `For a Vitamin D level of 7.9 ng/mL, we want to initiate a high-dose therapeutic replenishment (50,000 IU/week) rather than standard over-the-counter doses. Let's schedule a video call so I can write the prescription.`;
      } else if (sentText.toLowerCase().includes('pressure') || sentText.toLowerCase().includes('bp')) {
        replyText += `Your systolic reading of 134 mmHg indicates Stage 1 hypertension. Please keep a twice-daily log for the next 10 days before we decide on medication.`;
      } else {
        replyText += `I recommend we discuss this in detail during a dedicated video consultation. Please book a slot using the button above.`;
      }

      const docMsg: ChatMessage = {
        id: `doc_msg_${Date.now()}`,
        sender: 'doctor',
        senderName: doctor.name,
        text: replyText,
        timestamp: 'Just now',
        isDoctorVerified: true,
      };

      setMessages((prev) => [...prev, docMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleAttachReport = () => {
    if (!activeReport) return;
    const reportMsg: ChatMessage = {
      id: `rep_msg_${Date.now()}`,
      sender: 'user',
      text: `Shared Medical Report: ${activeReport.fileName} (${activeReport.extractedCount} parameters)`,
      timestamp: 'Just now',
      attachedReportId: activeReport.id,
    };
    setMessages((prev) => [...prev, reportMsg]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-2xl max-w-2xl w-full h-[600px] shadow-2xl border border-slate-100 flex flex-col animate-in fade-in zoom-in-95 overflow-hidden">
        {/* Doctor Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={doctor.avatar}
                alt={doctor.name}
                className="w-11 h-11 rounded-xl object-cover ring-2 ring-blue-500/30"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-slate-900">{doctor.name}</h3>
                <span className="text-[10px] text-slate-500 font-medium">({doctor.title})</span>
                <span className="px-1.5 py-0.2 rounded-xs text-[9px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Verified Doctor
                </span>
              </div>
              <p className="text-xs text-blue-700 font-medium">{doctor.specialization}</p>
              <p className="text-[10px] text-slate-400">{doctor.hospital}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onStartVideo(doctor)}
              className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
              title="Switch to Video Consultation"
            >
              <Video className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenBooking(doctor)}
              className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
              title="Schedule Telehealth Slot"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Report Sharing Notice */}
        {activeReport && (
          <div className="px-4 py-2 bg-blue-50/50 border-b border-blue-100 text-[11px] text-blue-900 flex items-center justify-between shrink-0">
            <span className="flex items-center gap-1.5 truncate">
              <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Active Report: <strong className="truncate">{activeReport.fileName}</strong>
            </span>
            <button
              onClick={handleAttachReport}
              className="text-blue-700 font-semibold hover:underline shrink-0 ml-2"
            >
              Share with Doctor
            </button>
          </div>
        )}

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {!isUser && (
                  <img
                    src={doctor.avatar}
                    alt={doctor.name}
                    className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-200 shrink-0"
                  />
                )}
                <div className={`max-w-[80%] space-y-1 ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      isUser
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/60'
                    }`}
                  >
                    {msg.attachedReportId ? (
                      <div className="flex items-center gap-2 font-semibold">
                        <FileText className="w-4 h-4" />
                        <span>{msg.text}</span>
                      </div>
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 px-1 text-[10px] text-slate-400">
                    <span>{msg.timestamp}</span>
                    {isUser && <CheckCheck className="w-3 h-3 text-blue-500" />}
                    {msg.isDoctorVerified && (
                      <span className="flex items-center gap-0.5 text-emerald-600 font-semibold">
                        <ShieldCheck className="w-3 h-3" /> Signed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-slate-400 text-xs italic">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
              <span>{doctor.name} is typing clinical response...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-3.5 border-t border-slate-200 bg-white shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleAttachReport}
              title="Share Report"
              className="p-2 text-slate-400 hover:text-blue-600 rounded-xl hover:bg-slate-100"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              placeholder={`Message ${doctor.name}...`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-40 shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
