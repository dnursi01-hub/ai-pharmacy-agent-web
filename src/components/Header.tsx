import React, { useState } from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  pharmacistName: string;
  avatarUrl: string;
  onSearch?: (query: string) => void;
  onViewChange?: (view: any) => void;
}

export default function Header({ currentView, pharmacistName, avatarUrl, onSearch, onViewChange }: HeaderProps) {
  const [searchVal, setSearchVal] = useState('');

  const getTitle = () => {
    switch (currentView) {
      case 'command-center':
        return 'Clinical Command Center';
      case 'ai-copilot':
        return 'AI Copilot Workspace';
      case 'queue':
        return 'Smart Queue Management';
      case 'ocr-processing':
        return 'Prescription Digitization Pipeline';
      case 'inventory':
        return 'Drug Inventory Management';
      case 'voice-agent':
        return 'Voice Agent Monitoring';
      case 'system-settings':
        return 'User Access Management';
      case 'prescription-review':
        return 'Patient Clinical Review';
      default:
        return 'Clinical Command';
    }
  };

  const getPlaceholder = () => {
    switch (currentView) {
      case 'inventory':
        return 'Search drugs, formulas, or history...';
      case 'system-settings':
        return 'Search users or roles...';
      case 'ai-copilot':
        return 'Search prescriptions or patient RM...';
      default:
        return 'Search prescriptions, patients, or drugs...';
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchVal);
    }
  };

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-240px)] h-16 bg-white dark:bg-[#101c29] border-b border-[#dde3ea] dark:border-slate-800 shadow-sm flex justify-between items-center px-6 z-30">
      <div className="flex items-center gap-6 flex-1">
        <h2 className="font-sans text-xl font-bold text-[#0d47a1] dark:text-[#adc7ff] tracking-tight shrink-0 transition-all duration-300">
          {getTitle()}
        </h2>
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 select-none">
            search
          </span>
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-[#eef4ff] hover:bg-[#e4efff] border-none text-[#101c29] placeholder-[#414754]/70 placeholder-font-sans rounded-full py-2 pl-10 pr-4 text-[13px] focus:ring-2 focus:ring-[#005bbf] outline-none transition-all duration-200"
            placeholder={getPlaceholder()}
          />
        </form>
      </div>

      <div className="flex items-center gap-4 flex-shrink-0">
        {/* Active badge */}
        <div className="flex items-center gap-2 bg-[#1a73e8]/10 text-[#1a73e8] border border-[#1a73e8]/20 px-3 py-1.5 rounded-full select-none shadow-sm shadow-[#1a73e8]/5">
          <span className="material-symbols-outlined text-[16px] text-[#1a73e8] ai-pulse">
            smart_toy
          </span>
          <span className="text-[#1a73e8] font-sans font-bold text-[11px] uppercase tracking-wider">
            AI Agent Active
          </span>
        </div>

        {/* Server & DB health stats */}
        <div className="h-8 w-[1px] bg-[#dde3ea] dark:bg-slate-800"></div>

        <div className="flex items-center gap-1.5">
          <button 
            onClick={() => onViewChange?.('command-center')} 
            className="w-9 h-9 flex items-center justify-center rounded-full text-slate-500 hover:text-[#005bbf] hover:bg-[#eef4ff] transition-all"
            title="Database Hub"
          >
            <span className="material-symbols-outlined text-[20px]">dns</span>
          </button>
          <button 
            onClick={() => onViewChange?.('system-settings')} 
            className="w-9 h-9 flex items-center justify-center rounded-full text-slate-500 hover:text-[#005bbf] hover:bg-[#eef4ff] transition-all"
            title="Access Compliance"
          >
            <span className="material-symbols-outlined text-[20px]">verified_user</span>
          </button>
          <button className="relative w-9 h-9 flex items-center justify-center rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all select-none">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e53935] rounded-full border border-white"></span>
          </button>
        </div>

        <div className="h-8 w-[1px] bg-[#dde3ea] dark:bg-slate-800"></div>

        {/* Pharmacist Profile info block */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onViewChange?.('system-settings')}>
          <div className="text-right hidden xl:block">
            <p className="font-sans font-bold text-[12px] text-[#101c29] group-hover:text-[#005bbf] transition-colors leading-none mb-0.5">
              {pharmacistName}
            </p>
            <p className="font-sans text-[10px] text-slate-500 uppercase tracking-widest leading-none font-bold">
              Senior Pharmacist
            </p>
          </div>
          <img
            alt="Pharmacist Profile"
            className="w-9 h-9 rounded-full border-2 border-[#dde2f4] object-cover hover:border-[#005bbf] transition-colors shadow-sm"
            src={avatarUrl}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
