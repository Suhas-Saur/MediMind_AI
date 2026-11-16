import React from 'react';
import {
  Activity,
  FileText,
  BarChart3,
  Bot,
  Stethoscope,
  User,
} from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile';
  setActiveTab: (tab: 'dashboard' | 'records' | 'analytics' | 'doctors' | 'profile') => void;
  onOpenAssistantModal?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            activeTab === 'dashboard' ? 'text-blue-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Activity className="w-5 h-5" />
          <span className="text-[10px]">Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('records')}
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            activeTab === 'records' ? 'text-blue-600 font-bold' : 'text-slate-500'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="text-[10px]">Records</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            activeTab === 'analytics' ? 'text-blue-600 font-bold' : 'text-slate-500'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-[10px]">Analytics</span>
        </button>

        <button
          onClick={() => setActiveTab('doctors')}
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            activeTab === 'doctors' ? 'text-blue-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Stethoscope className="w-5 h-5" />
          <span className="text-[10px]">Doctors</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            activeTab === 'profile' ? 'text-blue-600 font-bold' : 'text-slate-500'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </button>
      </div>
    </div>
  );
};
