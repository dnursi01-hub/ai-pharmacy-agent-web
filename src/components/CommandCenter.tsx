import React, { useState } from 'react';
import { mockFeedItems, mockQueueItems, mockPatients } from '../mockData';
import { FeedItem } from '../types';

interface CommandCenterProps {
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

export default function CommandCenter({ onViewChange, onAddLog }: CommandCenterProps) {
  const [feed, setFeed] = useState<FeedItem[]>(mockFeedItems);
  const [searchVal, setSearchVal] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('ALL');

  const filteredFeed = feed.filter((item) => {
    const matchesPriority = filterPriority === 'ALL' || item.priority === filterPriority;
    const matchesSearch =
      item.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      item.patientId.toLowerCase().includes(searchVal.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchVal.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  const handleOpenWorkspace = (item: FeedItem) => {
    onAddLog(`Opened clinical workspace for patient ${item.patientId}`);
    // Check if patient specifically exists (e.g. Sarah J. Miller, Budi Santoso, Aditya Wijaya)
    if (item.priority === 'KRITIS') {
      // Open patient clinical review for Aditya Wijaya (Penicillin Allergy)
      onViewChange('prescription-review', { patientId: 'PX-2024-047' });
    } else if (item.title.includes('Warfarin')) {
      // In prescription detail
      onViewChange('prescription-review', { patientId: 'PX-2024-047' });
    } else {
      onViewChange('ai-copilot', { searchFilter: item.patientId });
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-500">
      {/* Top Welcome / Statistics Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Statistics Column */}
        <div className="col-span-12 xl:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* KPI Card 1: Active AI Sessions */}
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#005bbf] hover:shadow-md transition-shadow duration-300">
            <p className="text-slate-500 font-sans font-bold text-[10px] uppercase tracking-wider mb-1">
              Active AI Sessions
            </p>
            <div className="flex items-end justify-between">
              <span className="font-sans font-extrabold text-[#0d47a1] text-[32px] leading-none">42</span>
              <span className="text-[#008678] font-sans font-bold text-[12px] flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                +12%
              </span>
            </div>
            <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#005bbf] h-full w-[75%] rounded-full transition-all duration-500"></div>
            </div>
          </div>

          {/* KPI Card 2: Risk Verifications */}
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#e53935] hover:shadow-md transition-shadow duration-300">
            <p className="text-slate-500 font-sans font-bold text-[10px] uppercase tracking-wider mb-1">
              Risk Verifications
            </p>
            <div className="flex items-end justify-between">
              <span className="font-sans font-extrabold text-[#e53935] text-[32px] leading-none">08</span>
              <span className="text-red-500 font-sans font-bold text-[11px] tracking-wider uppercase bg-red-50 px-2 py-0.5 rounded">
                PENDING
              </span>
            </div>
            <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#e53935] h-full w-[25%] rounded-full transition-all duration-500"></div>
            </div>
          </div>

          {/* KPI Card 3: AI Acceptance Rate */}
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#006a5f] hover:shadow-md transition-shadow duration-300">
            <p className="text-slate-500 font-sans font-bold text-[10px] uppercase tracking-wider mb-1">
              AI Acceptance Rate
            </p>
            <div className="flex items-end justify-between">
              <span className="font-sans font-extrabold text-[#006a5f] text-[32px] leading-none">98.4%</span>
              <span className="material-symbols-outlined text-[#006a5f] fill-1 text-[22px]">
                verified
              </span>
            </div>
            <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#006a5f] h-full w-[98%] rounded-full transition-all duration-500"></div>
            </div>
          </div>
        </div>

        {/* Quick Copilot Actions */}
        <div className="col-span-12 xl:col-span-4 bg-[#101c29] rounded-xl p-5 shadow-lg text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[#adc7ff]">bolt</span>
              <h3 className="font-sans font-extrabold text-sm text-[#adc7ff] uppercase tracking-wider">
                Copilot Quick Actions
              </h3>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => onViewChange('ai-copilot')} 
                className="w-full bg-gradient-to-r from-[#0d47a1] to-[#1a73e8] hover:opacity-95 p-3 rounded-lg flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-white text-[20px]">person_search</span>
                  <span className="font-sans font-bold text-[13px] text-white">Manual Patient Query</span>
                </div>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1.5 transition-transform duration-200">
                  arrow_forward
                </span>
              </button>
              <button
                onClick={() => onViewChange('ai-copilot', { activeTab: 'escalated' })} 
                className="w-full bg-slate-800 hover:bg-slate-700/80 hover:text-white p-3 rounded-lg flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="material-symbols-outlined text-[20px]">assignment_late</span>
                  <span className="font-sans font-bold text-[13px]">Review Escalated Cases</span>
                </div>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1.5 transition-transform duration-200 text-slate-300">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#008df5] animate-ping"></div>
              <span className="text-[10px] font-bold tracking-widest text-[#adc7ff]">
                ENGINE: GPT-4.O-CLINICAL
              </span>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold">
              Lat: 142ms
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-12 gap-6">
        {/* Real-time Copilot Feed */}
        <div className="col-span-12 xl:col-span-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h3 className="text-md font-bold text-[#0d47a1] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#005bbf]">dynamic_feed</span>
              Real-time Copilot Feed
            </h3>
            <div className="flex items-center gap-2 font-sans text-xs">
              <span className="text-slate-500">Filters:</span>
              <button
                onClick={() => setFilterPriority('ALL')}
                className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                  filterPriority === 'ALL'
                    ? 'bg-[#005bbf]/10 text-[#005bbf]'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                All Levels
              </button>
              <button
                onClick={() => setFilterPriority('KRITIS')}
                className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                  filterPriority === 'KRITIS'
                    ? 'bg-red-50 text-[#e53935] border border-red-200'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                Kritis
              </button>
              <button
                onClick={() => setFilterPriority('TINGGI')}
                className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                  filterPriority === 'TINGGI'
                    ? 'bg-amber-50 text-[#f57c00] border border-amber-200'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                Tinggi
              </button>
            </div>
          </div>

          <div className="space-y-3 custom-scrollbar overflow-y-auto max-h-[500px] pr-1">
            {filteredFeed.length === 0 ? (
              <div className="text-center p-12 bg-white rounded-xl border border-[#dde3ea] text-slate-400">
                <span className="material-symbols-outlined text-[48px] text-slate-300 mb-2">empty_dashboard</span>
                <p className="font-sans font-bold">No active clinical notifications match your filter.</p>
              </div>
            ) : (
              filteredFeed.map((item) => {
                const isKritis = item.priority === 'KRITIS';
                const isTinggi = item.priority === 'TINGGI';

                let borderHoverClass = 'hover:border-[#008678]';
                let iconBgClass = 'bg-[#008678]/10 text-[#008678]';
                let iconName = 'check_circle';
                let badgeClass = 'bg-[#008678] text-white';

                if (isKritis) {
                  borderHoverClass = 'hover:border-[#e53935]';
                  iconBgClass = 'bg-red-50 text-[#e53935]';
                  iconName = 'warning';
                  badgeClass = 'bg-[#e53935] text-white';
                } else if (isTinggi) {
                  borderHoverClass = 'hover:border-[#f57c00]';
                  iconBgClass = 'bg-amber-50 text-[#f57c00]';
                  iconName = 'error';
                  badgeClass = 'bg-[#f57c00] text-white';
                }

                return (
                  <div
                    key={item.id}
                    className={`bg-white p-4 rounded-xl shadow-sm border border-[#dde3ea] ${borderHoverClass} transition-all duration-300 flex flex-col sm:flex-row sm:items-start justify-between gap-4`}
                  >
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 ${iconBgClass} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          {iconName}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-sans font-bold text-[12px] text-[#101c29]">
                            {item.patientId}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-sans font-extrabold uppercase tracking-wider ${badgeClass}`}>
                            {item.priority}
                          </span>
                        </div>
                        <p className="font-sans text-[14px] text-slate-800 leading-normal font-medium">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-slate-500 mt-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-2 flex-shrink-0 border-t sm:border-0 pt-3 sm:pt-0 border-slate-100">
                      <span className="text-[10px] tracking-wider text-slate-400 font-bold font-mono">
                        {item.timeAgo}
                      </span>
                      <button
                        onClick={() => handleOpenWorkspace(item)}
                        className="px-4 py-2 border border-[#005bbf] text-[#005bbf] font-sans font-bold text-[12px] rounded-lg hover:bg-[#005bbf]/5 active:scale-95 transition-all outline-none"
                      >
                        Open Workspace
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side Info Pane: Knowledge base status, weekly index */}
        <div className="col-span-12 xl:col-span-4 space-y-6">
          {/* Synced clinical checklist */}
          <div className="bg-[#eef4ff] rounded-xl p-5 border border-[#dde3ea]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-sans font-bold text-sm text-[#0d47a1] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#005bbf]">database</span>
                RAG Knowledge Base
              </h3>
              <span className="text-[9px] bg-[#008678]/10 text-[#008678] font-sans font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                SYNCED
              </span>
            </div>
            <div className="space-y-3.5">
              <div className="flex items-center justify-between group bg-white/70 p-3 rounded-lg border border-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm text-[#005bbf]">
                    <span className="material-symbols-outlined text-[18px]">menu_book</span>
                  </div>
                  <div>
                    <p className="font-sans font-bold text-[12px] text-slate-800">FORNAS 2024</p>
                    <p className="text-[9px] text-slate-500 font-mono">v4.2.1 • Sync: 1h ago</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[#008678] text-[18px]">check_circle</span>
              </div>

              <div className="flex items-center justify-between group bg-white/70 p-3 rounded-lg border border-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm text-[#005bbf]">
                    <span className="material-symbols-outlined text-[18px]">science</span>
                  </div>
                  <div>
                    <p className="font-sans font-bold text-[12px] text-slate-800">ISO Indonesia</p>
                    <p className="text-[9px] text-slate-500 font-mono">v12.0 • Sync: 4h ago</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[#008678] text-[18px]">check_circle</span>
              </div>

              <div className="flex items-center justify-between group bg-white/70 p-3 rounded-lg border border-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm text-[#005bbf]">
                    <span className="material-symbols-outlined text-[18px]">clinical_notes</span>
                  </div>
                  <div>
                    <p className="font-sans font-bold text-[12px] text-slate-800">MIMS Drug Reference</p>
                    <p className="text-[9px] text-slate-500 font-mono">API Update • Live API</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[#008678] text-[18px]">check_circle</span>
              </div>
            </div>

            <button
              onClick={() => {
                onAddLog('Initiated knowledge base synchronization');
                alert('All clinical libraries are fully up-to-date and synced with Ministry of Health DB.');
              }}
              className="w-full mt-4 py-2.5 text-xs font-sans font-bold text-[#005bbf] hover:bg-[#005bbf]/5 rounded-lg border border-dashed border-[#005bbf]/30 transition-colors duration-200"
            >
              Re-Sync Connections
            </button>
          </div>

          {/* Minimal Data Visualization: Cluster Load */}
          <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] overflow-hidden">
            <div className="p-4 border-b border-[#dde3ea] flex items-center justify-between">
              <span className="font-sans font-bold text-[11px] text-[#0d47a1] flex items-center gap-2 uppercase tracking-wide">
                <span className="material-symbols-outlined text-[18px]">hub</span>
                Cluster Load status
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-[#008678] font-sans font-extrabold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#008678] animate-pulse"></span>
                STABLE
              </span>
            </div>
            <div className="h-32 bg-[#f0f4f8] relative">
              <div className="absolute inset-0 p-4 flex items-end gap-1.5">
                <div className="w-full h-[45%] bg-[#005bbf]/20 rounded-t hover:bg-[#005bbf]/40 transition-all duration-300 cursor-help" title="Orchestrator Load: 45%"></div>
                <div className="w-full h-[30%] bg-[#005bbf]/20 rounded-t hover:bg-[#005bbf]/40 transition-all duration-300 cursor-help" title="OCR Engine: 30%"></div>
                <div className="w-full h-[65%] bg-[#1a73e8]/20 rounded-t hover:bg-[#1a73e8]/40 transition-all duration-300 cursor-help" title="LLM Cluster Tasking: 65%"></div>
                <div className="w-full h-[75%] bg-[#1a73e8]/30 rounded-t hover:bg-[#1a73e8]/50 transition-all duration-300 cursor-help" title="RAG Search Volume: 75%"></div>
                <div className="w-full h-[50%] bg-[#005bbf]/20 rounded-t hover:bg-[#005bbf]/40 transition-all duration-300 cursor-help" title="Voice Channel latency: 50%"></div>
                <div className="w-full h-[28%] bg-[#005bbf]/20 rounded-t hover:bg-[#005bbf]/40 transition-all duration-300 cursor-help" title="MFA Verification thread: 28%"></div>
                <div className="w-full h-[85%] bg-[#1a73e8]/30 rounded-t animate-pulse cursor-help" title="Validation loop demand: 85%"></div>
                <div className="w-full h-[40%] bg-[#005bbf]/20 rounded-t hover:bg-[#005bbf]/40 transition-all duration-300 cursor-help" title="Audit persistence DB write load: 40%"></div>
              </div>
            </div>
          </div>

          {/* AI Insights Weekly Trend Card */}
          <div className="bg-gradient-to-br from-[#1a73e8] to-[#005bbf] rounded-xl p-5 text-white shadow-md relative overflow-hidden group">
            <span className="absolute -left-4 -bottom-4 material-symbols-outlined text-[100px] text-white/5 pointer-events-none select-none">
              lightbulb
            </span>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <span className="material-symbols-outlined text-[24px] text-white">lightbulb</span>
                  <span className="bg-white/20 text-white text-[9px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">
                    Weekly Trend
                  </span>
                </div>
                <p className="font-sans text-[14px] leading-relaxed text-slate-100 font-medium">
                  AI Copilot has prevented <span className="font-extrabold underline decoration-[#70d8c8] text-[#8df5e4]">12 potentially fatal</span> drug interactions this week in outpatient dispensing.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-slate-200">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                <span className="text-[10px] font-sans font-bold tracking-wider uppercase text-[#8df5e4]">
                  Trust Index: 9.8/10
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
