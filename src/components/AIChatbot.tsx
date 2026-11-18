import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  User,
  Trash2,
  Loader2,
} from 'lucide-react';
import { HealthParameter } from '../types/health';
import { ChatMessage } from '../types/doctor';
import { getAIResponse, initialAssistantMessages } from '../services/aiAssistant';

interface AIChatbotProps {
  parameters: HealthParameter[];
  userName: string;
  onOpenBooking: () => void;
  onOpenDoctorChat: () => void;
  onScrollToRecommendations: () => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({
  parameters,
  userName,
  onOpenBooking,
  onOpenDoctorChat,
  onScrollToRecommendations,
}) => {
  const isEmpty = parameters.length === 0;

  const getInitialMessages = (): ChatMessage[] => {
    if (isEmpty) {
      return [
        {
          id: 'msg_welcome_empty',
          sender: 'assistant',
          text: `Hello ${userName}! I'm your **MediMind AI Health Assistant**.\n\nYour dashboard currently has no health reports loaded. You can upload a diagnostic blood panel or medical report on the left, or click **"Load Demo Report"** to explore real-time risk predictions, visual biomarker bars, and clinical consultations.`,
          timestamp: 'Just now',
          suggestedActions: [
            { label: 'What parameters can you extract?', action: 'ask_supported' },
            { label: 'How does AI risk analysis work?', action: 'ask_how_it_works' },
            { label: 'Connect with a doctor', action: 'open_booking' },
          ],
        },
      ];
    }
    return initialAssistantMessages;
  };

  const [messages, setMessages] = useState<ChatMessage[]>(getInitialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Sync initial message when parameters change between empty and loaded
  useEffect(() => {
    setMessages(getInitialMessages());
  }, [parameters.length]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(text, parameters, userName);

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        text: response.text,
        timestamp: 'Just now',
        suggestedActions: response.suggestedActions,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleActionClick = (action: string) => {
    switch (action) {
      case 'open_booking':
        onOpenBooking();
        break;
      case 'open_doctor':
      case 'open_doctor_chat':
        onOpenDoctorChat();
        break;
      case 'view_recommendations':
      case 'view_diet':
        onScrollToRecommendations();
        break;
      case 'ask_summary':
        handleSend('Summarize my health report');
        break;
      case 'ask_abnormal':
        handleSend('Which parameters are abnormal?');
        break;
      case 'ask_vit_d':
        handleSend('Why is my Vitamin D low?');
        break;
      case 'ask_hba1c':
        handleSend('Explain my HbA1c result');
        break;
      case 'ask_diet':
        handleSend('What foods should I eat?');
        break;
      default:
        break;
    }
  };

  const handleClear = () => {
    setMessages(initialAssistantMessages);
  };

  const quickPrompts = isEmpty
    ? [
        'What parameters can you extract?',
        'How does AI risk prediction work?',
        'What clinical ranges are supported?',
        'Schedule Doctor Consultation',
      ]
    : [
        'Summarize my health report',
        'Which parameters are abnormal?',
        'Why is my Vitamin D low?',
        'Am I showing signs of prediabetes?',
        'What diet is recommended?',
        'What questions should I ask my doctor?',
      ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs flex flex-col h-[550px] transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${isEmpty ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-[14.5px] text-slate-900">MediMind AI Health Assistant</h3>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isEmpty ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-700'}`}>
                {isEmpty ? 'Standby' : 'Live'}
              </span>
            </div>
            <p className="text-[12.5px] text-slate-500 mt-0.5">
              {isEmpty ? 'Awaiting Report Upload • 0 biomarkers' : `Report Context Loaded • ${parameters.length} biomarkers`}
            </p>
          </div>
        </div>

        <button
          onClick={handleClear}
          title="Clear Chat History"
          className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white text-xs font-bold ${
                  isUser ? 'bg-blue-600' : 'bg-linear-to-tr from-blue-700 to-indigo-600'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[85%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`p-3.5 rounded-2xl text-[13.5px] leading-relaxed font-normal ${
                    isUser
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-100/90 text-slate-900 rounded-tl-none border border-slate-200/60'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>
                </div>

                {/* Suggested Action Pills attached to AI message */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestedActions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => handleActionClick(act.action)}
                        className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center gap-1 active:scale-95"
                      >
                        <Sparkles className="w-3 h-3 text-blue-600" />
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-slate-400 block px-1">{msg.timestamp}</span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-500 text-xs italic font-medium">
            <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center text-blue-600">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            </div>
            <span>MediMind AI is analyzing your report parameters...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts Pills */}
      <div className="px-3.5 py-2.5 border-t border-slate-100 bg-slate-50/70 overflow-x-auto flex gap-2 text-xs shrink-0 no-scrollbar">
        {quickPrompts.slice(0, 4).map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1.5 rounded-full bg-white border border-slate-200/90 hover:border-blue-400 hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 text-xs font-semibold transition-colors shrink-0 whitespace-nowrap shadow-2xs"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Row */}
      <div className="p-3.5 border-t border-slate-100 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2.5"
        >
          <input
            type="text"
            placeholder="Ask about your report, Vitamin D, HbA1c..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40 transition-colors shadow-xs"
            title="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <p className="text-xs text-slate-500 mt-2 text-center leading-tight">
          MediMind AI is an educational assistant. Consult physicians for medical decisions.
        </p>
      </div>
    </div>
  );
};
