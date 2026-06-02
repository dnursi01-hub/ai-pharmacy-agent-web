import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

interface NavItem {
  view: AppView;
  label: string;
  icon: string;
  badge?: string;
  description: string;
}

export default function Sidebar({ currentView, onViewChange, onAddLog }: SidebarProps) {
  const menuItems: NavItem[] = [
    {
      view: 'command-center',
      label: 'Command Center',
      icon: 'dashboard',
      description: 'Real-time Clinical Operations KPI Dashboard'
    },
    {
      view: 'ai-copilot',
      label: 'AI Copilot Workspace',
      icon: 'chat_bubble',
      badge: '4',
      description: 'Interact with local RAG Clinical Intelligence and escalation audits'
    },
    {
      view: 'queue-management',
      label: 'Smart Queue Manager',
      icon: 'format_list_numbered',
      description: 'Recalculated safety priority outpatient schedules'
    },
    {
      view: 'ocr-processing',
      label: 'Digitization Pipeline',
      icon: 'scanner',
      description: 'Ingest and structure paper handwritten orders'
    },
    {
      view: 'inventory-management',
      label: 'Inventory & Auto-Sub',
      icon: 'inventory_2',
      description: 'Drug stocks and bio-equivalent auto-replenishment'
    },
    {
      view: 'voice-validator',
      label: 'Voice Verify Gate',
      icon: 'record_voice_over',
      description: 'Log and authorize oral consensus biometric calls'
    },
    {
      view: 'rbac-settings',
      label: 'IAM Audit Logs',
      icon: 'shield_person',
      description: 'Track supervisor overrides and permissions matrices'
    }
  ];

  const handleNavClick = (view: AppView) => {
    onAddLog(`Navigated to clinical console segment: "${view}"`);
    onViewChange(view);
  };

  return (
    <aside className="w-full lg:w-76 bg-[#101c29] text-white flex flex-col justify-between shrink-0 select-none border-r border-[#1a2c3f]">
      {/* Sidebar Logo / Identification Block */}
      <div className="flex flex-col">
        <div className="p-6 border-b border-[#1a2c3f] bg-[#0c141e] flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-tr from-[#005bbf] to-[#00c6ff] rounded-lg shadow-md flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px] text-white">dns</span>
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-[15px] tracking-wide text-white uppercase leading-none">
              PharmaCore AI
            </h1>
            <span className="text-[9px] text-[#00c6ff] uppercase tracking-widest font-mono font-bold leading-none mt-1 block">
              CLINICAL PORTAL
            </span>
          </div>
        </div>

        {/* Dynamic Navigations items list */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isSelected = currentView === item.view || (item.view === 'ai-copilot' && currentView === 'prescription-review');
            return (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`w-full text-left p-3 rounded-lg flex items-start gap-3.5 transition-all outline-none relative group cursor-pointer ${
                  isSelected
                    ? 'bg-[#1a73e8] text-white shadow-md'
                    : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                }`}
                title={item.description}
              >
                <div className={`mt-0.5 w-7 h-7 rounded-md flex items-center justify-center ${
                  isSelected ? 'bg-white/10 text-white' : 'bg-white/5 text-[#adc7ff]'
                }`}>
                  <span className="material-symbols-outlined text-[18px]">
                    {item.icon}
                  </span>
                </div>
                
                <div className="flex-1">
                  <p className="font-sans font-semibold text-[13px] leading-tight">
                    {item.label}
                  </p>
                  <span className={`text-[10px] font-sans block mt-0.5 leading-none font-medium truncate max-w-[150px] ${
                    isSelected ? 'text-[#eef4ff]/70' : 'text-slate-500 group-hover:text-slate-400'
                  }`}>
                    {item.description}
                  </span>
                </div>

                {item.badge && (
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-sans font-extrabold px-1.5 py-0.5 rounded-full ${
                    isSelected ? 'bg-white text-[#1a73e8]' : 'bg-[#e53935] text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Hospital Identity Footer metadata inside sidebar */}
      <footer className="p-4 bg-[#0a111a] border-t border-[#1a2c3f] space-y-2 text-[11px] leading-relaxed">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#008678] animate-pulse"></span>
          <p className="text-slate-400 font-sans font-medium whitespace-nowrap">Node: IDN-CARD-420-LIVE</p>
        </div>
        <div className="text-slate-500 font-mono text-[9px] uppercase font-bold">
          PharmaCore System v4.2.1
        </div>
      </footer>
    </aside>
  );
}
