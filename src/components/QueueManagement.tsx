import React, { useState } from 'react';
import { mockQueueItems } from '../mockData';
import { QueueItem } from '../types';

interface QueueManagementProps {
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

export default function QueueManagement({ onViewChange, onAddLog }: QueueManagementProps) {
  const [queueList, setQueueList] = useState<QueueItem[]>(mockQueueItems);
  const [fundingFilter, setFundingFilter] = useState<'ALL' | 'Emergency' | 'BPJS' | 'Umum'>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'KRITIS' | 'TINGGI' | 'NORMAL'>('ALL');
  const [hoveredRx, setHoveredRx] = useState<string | null>(null);

  const handleRowClick = (item: QueueItem) => {
    onAddLog(`Selected Queue patient ${item.patientName} (${item.rxId})`);
    // Determine target patient
    let patientId = 'PX-2024-047'; // Aditya Wijaya
    if (item.patientName === 'Siti Aminah') {
      patientId = 'PX-44029-J'; // Sarah J. Miller context mapping
    } else if (item.patientName === 'Robert D.') {
      patientId = 'PX-9921-A';
    }
    onViewChange('prescription-review', { patientId, rxId: item.rxId });
  };

  const handleSimulateReorder = () => {
    onAddLog('Initiated custom ML queue recalculation');
    alert('AI engine is recalculating queue positions based on real-time bed tracking and clinical anesthesia expiration data!');
  };

  const filteredQueue = queueList.filter((item) => {
    const fnMatch = fundingFilter === 'ALL' || item.funding === fundingFilter;
    const prMatch = priorityFilter === 'ALL' || item.priority === priorityFilter;
    return fnMatch && prMatch;
  });

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Header and Smart Stats */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <h3 className="text-md font-bold text-[#0d47a1]">Smart Queue Management</h3>
          <p className="text-slate-500 text-xs mt-0.5 font-sans leading-none">
            Real-time machine learning optimization for high-density prescription dispensing
          </p>
        </div>

        {/* Dense wait meters */}
        <div className="bg-white p-3 px-5 rounded-xl shadow-sm border border-[#dde3ea] flex items-center gap-6 self-start select-none">
          <div className="text-center border-r border-[#dde3ea] pr-6">
            <span className="block text-[10px] text-slate-400 uppercase font-sans font-bold tracking-wider mb-0.5">Total Queue</span>
            <span className="font-sans font-extrabold text-[#101c29] text-md">42 Patients</span>
          </div>
          <div className="text-center border-r border-[#dde3ea] pr-6">
            <span className="block text-[10px] text-slate-400 uppercase font-sans font-bold tracking-wider mb-0.5">Avg Wait Time</span>
            <span className="font-sans font-extrabold text-[#101c29] text-md">14 Minutes</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] text-slate-400 uppercase font-sans font-bold tracking-wider mb-0.5">AI Efficiency</span>
            <span className="font-sans font-extrabold text-[#008678] text-md">+22% Gained</span>
          </div>
        </div>
      </div>

      {/* Filter actions row */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex bg-[#eef4ff] p-1 rounded-lg border border-[#dde3ea] font-sans text-xs">
            {(['ALL', 'Emergency', 'BPJS', 'Umum'] as const).map((fund) => (
              <button
                key={fund}
                onClick={() => setFundingFilter(fund)}
                className={`px-4 py-1.5 rounded-md font-bold transition-all cursor-pointer ${
                  fundingFilter === fund
                    ? 'bg-white text-[#005bbf] shadow-sm'
                    : 'text-slate-500 hover:text-[#005bbf]'
                }`}
              >
                {fund === 'ALL' ? 'All Channels' : fund}
              </button>
            ))}
          </div>

          <div className="h-6 w-[1.5px] bg-[#dde3ea] hidden sm:block"></div>

          {/* Quick status filters */}
          <div className="flex gap-2 select-none font-sans">
            <button
              onClick={() => setPriorityFilter(priorityFilter === 'KRITIS' ? 'ALL' : 'KRITIS')}
              className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border transition-all ${
                priorityFilter === 'KRITIS'
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-[#e53935]/5 text-[#e53935] hover:bg-[#e53935]/15 border-[#e53935]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> KRITIS (2)
            </button>
            <button
              onClick={() => setPriorityFilter(priorityFilter === 'TINGGI' ? 'ALL' : 'TINGGI')}
              className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border transition-all ${
                priorityFilter === 'TINGGI'
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-[#f57c00]/5 text-[#f57c00] hover:bg-[#f57c00]/15 border-[#f57c00]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> TINGGI (5)
            </button>
            <button
              onClick={() => setPriorityFilter(priorityFilter === 'NORMAL' ? 'ALL' : 'NORMAL')}
              className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border transition-all ${
                priorityFilter === 'NORMAL'
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-[#008678]/5 text-[#008678] hover:bg-[#008678]/15 border-[#008678]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#008678]"></span> NORMAL (35)
            </button>
          </div>
        </div>

        <button
          onClick={() => {
            setFundingFilter('ALL');
            setPriorityFilter('ALL');
            onAddLog('Reset queue manager filter parameters');
          }}
          className="flex items-center gap-2 bg-white border border-[#dde3ea] hover:bg-slate-50 px-4 py-2 rounded-lg font-sans font-bold text-xs text-slate-600 transition-all select-none"
        >
          <span className="material-symbols-outlined text-[18px]">filter_list</span>
          Clear Filters
        </button>
      </div>

      {/* Main High-Density Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f0f4f8] border-b border-[#dde3ea] select-none text-[10px] font-sans font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-6 w-16 text-center">Rank</th>
              <th className="py-3 px-4">Rx ID</th>
              <th className="py-3 px-4">Patient Name</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">ML Score weight</th>
              <th className="py-3 px-4">Wait Time</th>
              <th className="py-3 px-4">Urgency Window</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dde3ea] font-sans text-sm">
            {filteredQueue.map((item) => {
              const isKritis = item.priority === 'KRITIS';
              const isTinggi = item.priority === 'TINGGI';

              let barColor = 'bg-[#008678]';
              let badgeColor = 'bg-[#008678] text-white';
              let rowClass = 'hover:bg-slate-50';
              let leftBorderClass = 'border-l-4 border-transparent';

              if (isKritis) {
                barColor = 'bg-[#e53935]';
                badgeColor = 'bg-[#e53935] text-white pulse-urgency';
                rowClass = 'bg-red-50/15 hover:bg-red-50/25';
                leftBorderClass = 'border-l-4 border-[#e53935]';
              } else if (isTinggi) {
                barColor = 'bg-[#f57c00]';
                badgeColor = 'bg-[#f57c00] text-white';
                leftBorderClass = 'border-l-4 border-[#f57c00]';
              } else {
                leftBorderClass = 'border-l-4 border-teal-500';
              }

              return (
                <tr
                  key={item.rxId}
                  onClick={() => handleRowClick(item)}
                  className={`group transition-all duration-200 cursor-pointer ${rowClass} ${leftBorderClass}`}
                >
                  <td className="py-4 px-6 font-mono font-bold text-slate-800 text-center select-none">
                    {item.rank}
                  </td>
                  <td className="py-4 px-4 font-mono text-[#005bbf] font-bold">
                    {item.rxId}
                  </td>
                  <td className="py-4 px-4 relative">
                    <div
                      onMouseEnter={() => setHoveredRx(item.rxId)}
                      onMouseLeave={() => setHoveredRx(null)}
                      className="font-sans font-bold text-slate-800 hover:text-[#005bbf] transition-colors inline-block"
                    >
                      {item.patientName}
                      
                      {/* Hover Tooltip Box */}
                      {hoveredRx === item.rxId && (
                        <div className="absolute bottom-full left-4 mb-2 w-64 bg-slate-900 text-white text-[11px] p-3 rounded-lg shadow-xl opacity-100 transition-opacity z-50 pointer-events-none leading-relaxed">
                          <div className="font-sans font-bold text-[#adc7ff] mb-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">psychology</span>
                            Clinical ML Reason
                          </div>
                          {isKritis ? (
                            <span>Urgent CITO: Patient has acute respiratory code in ICU-402. Medication prepared immediately.</span>
                          ) : isTinggi ? (
                            <span>Expiring anesthesia window. Post-op pain management begins in 45m. Ward transfer active.</span>
                          ) : (
                            <span>Stable medication regimen. Routine prescription dispensing validation check passed.</span>
                          )}
                          <div className="absolute top-full left-4 border-8 border-transparent border-t-slate-900"></div>
                        </div>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500">{item.location}</div>
                  </td>
                  <td className="py-4 px-4 select-none">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-sans font-extrabold uppercase tracking-wider ${badgeColor}`}>
                      {item.priority}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#101c29]">
                        {item.mlScore}
                      </span>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className={`h-full ${barColor}`} style={{ width: `${item.mlScore}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-slate-600">
                    {item.waitTime}
                  </td>
                  <td className="py-4 px-4">
                    {isKritis ? (
                      <div className="text-[#e53935] font-sans font-bold text-xs flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[14px]">timer</span>
                        {item.urgencyWindow}
                      </div>
                    ) : (
                      <span className="font-mono text-xs text-slate-500">{item.urgencyWindow}</span>
                    )}
                  </td>
                  <td className="py-4 px-4 select-none">
                    {item.status === 'Preparing' ? (
                      <div className="flex items-center gap-1.5 text-[#005bbf]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#005bbf] animate-ping"></span>
                        <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider">Preparing</span>
                      </div>
                    ) : (
                      <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider text-slate-400">
                        {item.status}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button className="p-1 rounded hover:bg-slate-100 text-slate-400 select-none">
                      <span className="material-symbols-outlined text-[18px]">more_vert</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Footer pagination */}
        <div className="p-4 bg-[#f0f4f8] flex items-center justify-between font-sans text-xs select-none">
          <span className="text-slate-500 font-bold">Showing 1-4 of 42 outpatient cases</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-[#dde3ea] bg-white text-slate-400 cursor-not-allowed font-bold" disabled>
              Previous
            </button>
            <button className="px-3 py-1 border border-[#dde3ea] bg-white text-slate-600 hover:bg-slate-50 font-bold active:scale-95 transition-all">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* ML Prediction details split bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-[#101c29] text-white rounded-2xl p-6 shadow-md relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-8 opacity-5 select-none pointer-events-none">
            <span className="material-symbols-outlined text-[140px]">cognition</span>
          </div>
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#1a73e8] rounded-xl flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <h4 className="font-sans font-extrabold text-sm text-[#adc7ff] uppercase tracking-wider">
                  Real-Time Queue Optimization
                </h4>
              </div>
              <p className="font-sans text-sm text-slate-300 leading-relaxed max-w-xl">
                The machine learning engine recalculates clinical sequence every 4 minutes. Currently monitoring post-operative anesthesia expiration curves for ICU and Ward-B blocks.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/5 p-3.5 rounded-lg border border-white/10">
                <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Bottleneck Detected</span>
                <span className="font-sans font-bold text-xs text-[#adc7ff]">Sterile Compounding (Bay 2)</span>
              </div>
              <div className="bg-white/5 p-3.5 rounded-lg border border-white/10">
                <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Predicted Output</span>
                <span className="font-sans font-bold text-xs text-[#adc7ff]">14:45 PM (+3m latency shift)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#dde3ea] flex flex-col">
          <h4 className="font-sans font-bold text-xs text-[#0d47a1] uppercase tracking-wider mb-4 border-b pb-2">
            Queue Live Feed
          </h4>
          <div className="space-y-4 flex-1 overflow-y-auto max-h-[160px] custom-scrollbar pr-1">
            <div className="flex gap-3 items-start text-xs border-b border-dashed border-slate-100 pb-2">
              <span className="material-symbols-outlined text-[#008678] text-[16px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                swap_vert
              </span>
              <div>
                <p className="font-sans font-bold text-slate-700">RX-882195 Bumped +4 Positions</p>
                <span className="text-[10px] text-[#008678] font-bold uppercase tracking-wider font-mono">AI Suggestion Applied</span>
              </div>
            </div>

            <div className="flex gap-3 items-start text-xs border-b border-dashed border-slate-100 pb-2">
              <span className="material-symbols-outlined text-[#1a73e8] text-[16px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <div>
                <p className="font-sans font-bold text-slate-700">RX-882180 Dispensed</p>
                <span className="text-[10px] text-slate-400 font-mono">14:02 PM • T. Sutanto</span>
              </div>
            </div>

            <div className="flex gap-3 items-start text-xs">
              <span className="material-symbols-outlined text-[#e53935] text-[16px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                error
              </span>
              <div>
                <p className="font-sans font-bold text-slate-700">New Kritis Arrival: ICU-402</p>
                <span className="text-[10px] text-[#e53935] font-mono uppercase font-bold">Priority Recalculation Pending</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleSimulateReorder}
            className="mt-4 w-full py-2 bg-[#005bbf] hover:bg-[#1a73e8] text-white font-sans font-bold text-xs rounded-lg transition-colors select-none active:scale-95 duration-100"
          >
            Force Recalculation
          </button>
        </div>
      </div>
    </div>
  );
}
