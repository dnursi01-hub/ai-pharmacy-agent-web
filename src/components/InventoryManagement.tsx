import React, { useState } from 'react';
import { mockInventoryItems, mockProcurementOrders } from '../mockData';
import { InventoryItem, ProcurementOrder } from '../types';

interface InventoryManagementProps {
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

export default function InventoryManagement({ onViewChange, onAddLog }: InventoryManagementProps) {
  const [activeTab, setActiveTab] = useState<'active' | 'procurement'>('active');
  const [activeMeds, setActiveMeds] = useState<InventoryItem[]>(mockInventoryItems);
  const [selectedMed, setSelectedMed] = useState<InventoryItem>(mockInventoryItems[1]); // Default to Amoxicillin (0 stock, KRITIS)

  const [procurementOrders, setProcurementOrders] = useState<ProcurementOrder[]>(mockProcurementOrders);

  const handlePushToCopilots = () => {
    onAddLog(`Pushed clinical substitution guidance for ${selectedMed.name} to active copilots database`);
    alert(`AI Substitution push completed!\n\nSafe replacement protocols for "${selectedMed.name}" have been synchronized. All medical team copilots will suggest Cefadroxil 500mg during patient safety validation loops.`);
  };

  const handleAutoSubTrigger = () => {
    onAddLog(`Initiated automatic AI supply restock validation loop`);
    alert('AI Procurement order raised successfully! Transmitted requisition REQ-24-099 to local distributor for urgent CITO dispatch.');
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Header and CTAs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1 select-none">
            <span>Central Pharmacy</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-semibold">Inventory & Auto-Sub Center</span>
          </div>
          <h3 className="text-md font-bold text-[#0d47a1]">Hospital Inventory and Substitution</h3>
          <p className="text-slate-500 text-xs mt-0.5 font-sans leading-none">
            RAG-optimized therapeutic safety alternatives for critical stockout mitigations
          </p>
        </div>

        {/* Global Export actions */}
        <div className="flex gap-2 shrink-0 self-start sm:self-auto select-none">
          <button
            onClick={() => {
              onAddLog('Exported active clinical pharmacies inventory list to XLSX');
              alert('CSV stock registry spreadsheet exported to downloads folder.');
            }}
            className="px-4 py-2 border border-[#005bbf] text-[#005bbf] hover:bg-[#005bbf]/5 rounded-lg text-xs font-sans font-bold transition-all outline-none"
          >
            Export Stock Reg
          </button>
          <button
            onClick={() => {
              onAddLog('Triggered manual stock injection workflow');
              alert('Therapeutic manual entry form loaded. Specify drug batch numbers and expiry limits (Simulated).');
            }}
            className="px-4 py-2 bg-[#005bbf] text-white hover:bg-[#1a73e8] rounded-lg text-xs font-sans font-bold shadow-sm transition-all outline-none"
          >
            Manual Entry
          </button>
        </div>
      </div>

      {/* Screen Sub Tabs */}
      <div className="flex items-center border-b border-[#dde3ea] select-none font-sans text-xs">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-6 py-3 font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'active'
              ? 'text-[#005bbf] border-b-2 border-[#005bbf]'
              : 'text-slate-500 border-b-2 border-transparent hover:text-[#005bbf]'
          }`}
        >
          Active Stock Registry
        </button>
        <button
          onClick={() => setActiveTab('procurement')}
          className={`px-6 py-3 font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'procurement'
              ? 'text-[#005bbf] border-b-2 border-[#005bbf]'
              : 'text-slate-500 border-b-2 border-transparent hover:text-[#005bbf]'
          }`}
        >
          Procurement Auto-Orders ({procurementOrders.length})
        </button>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Active list / Order list */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-xl shadow-sm border-t-4 border-[#005bbf] overflow-hidden flex flex-col justify-between">
          {activeTab === 'active' ? (
            <div className="flex-1">
              <div className="p-4 border-b border-[#dde3ea] flex justify-between items-center select-none bg-slate-50/50">
                <h4 className="font-sans font-bold text-xs text-[#0d47a1] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#005bbf]">inventory</span> Active Stock List
                </h4>
                <span className="px-2.5 py-1 bg-red-50 text-[#e53935] rounded-full text-[10px] font-sans font-extrabold uppercase">
                  Out-of-Stock (3)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-[#f0f4f8] text-slate-500 font-bold select-none uppercase text-[9px] tracking-wider border-b border-[#dde3ea]">
                    <tr>
                      <th className="px-6 py-3">Drug Name / Dosage</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Coverage Index</th>
                      <th className="px-6 py-3 text-right">Stock level</th>
                      <th className="px-6 py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {activeMeds.map((med) => {
                      const isSelected = selectedMed.id === med.id;
                      const isStockout = med.stockLevel === 0;

                      let statusClass = 'bg-[#008678] text-white';
                      if (med.status === 'KRITIS') {
                        statusClass = 'bg-[#e53935] text-white';
                      } else if (med.status === 'TINGGI') {
                        statusClass = 'bg-[#f57c00] text-white';
                      }

                      return (
                        <tr
                          key={med.id}
                          onClick={() => setSelectedMed(med)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-[#1a73e8]/5 border-l-4 border-[#005bbf]'
                              : 'hover:bg-slate-50 border-l-4 border-transparent'
                          }`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1.5">
                              <p className="font-bold text-slate-900">{med.name} {med.dosage}</p>
                              {isStockout && (
                                <span className="material-symbols-outlined text-[#e53935] text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                                  error
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-500 font-medium">{med.form}</p>
                          </td>
                          <td className="px-6 py-4 text-slate-500">{med.category}</td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col items-start select-none">
                              <span className="px-2 py-0.5 bg-[#dde2f4] text-[#414755] rounded text-[9px] font-extrabold uppercase">
                                {med.coverage}
                              </span>
                              <span className="text-[9px] text-slate-400 mt-0.5 font-bold font-mono">{med.insuranceLevel}</span>
                            </div>
                          </td>
                          <td className={`px-6 py-4 text-right font-mono font-bold text-xs ${isStockout ? 'text-[#e53935]' : 'text-slate-800'}`}>
                            {med.stockLevel} units
                          </td>
                          <td className="px-6 py-4 text-center select-none">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${statusClass}`}>
                              {med.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="flex-1">
              <div className="p-4 border-b border-[#dde3ea] flex justify-between items-center select-none bg-slate-50/50">
                <h4 className="font-sans font-bold text-xs text-[#0d47a1] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#005bbf]">shopping_cart</span> Procurement Orders
                </h4>
                <button
                  type="button"
                  onClick={handleAutoSubTrigger}
                  className="px-3 py-1 bg-[#1a73e8]/10 hover:bg-[#1a73e8]/25 text-[#1a73e8] border border-[#1a73e8]/20 rounded text-[10px] font-bold uppercase tracking-wider outline-none active:scale-95 transition-all"
                >
                  Trigger Urgent AI replenishment
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-[#f0f4f8] text-slate-500 font-bold select-none uppercase text-[9px] tracking-wider border-b border-[#dde3ea]">
                    <tr>
                      <th className="px-4 py-2.5">ID No</th>
                      <th className="px-4 py-2.5">Medication Name</th>
                      <th className="px-4 py-2.5 text-right">Quantity</th>
                      <th className="px-4 py-2.5">Origin Channel</th>
                      <th className="px-4 py-2.5 text-center">Priority</th>
                      <th className="px-4 py-2.5">Transaction Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {procurementOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50">
                        <td className="px-4 py-4 font-mono font-bold text-[#005bbf] select-none">{order.id}</td>
                        <td className="px-4 py-4">
                          <p className="font-bold text-slate-900">{order.medication}</p>
                          <span className="text-[10px] text-slate-400 font-medium">{order.subtitle}</span>
                        </td>
                        <td className="px-4 py-4 text-right font-mono font-bold">{order.quantity}</td>
                        <td className="px-4 py-4 select-none">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            order.source === 'AI Auto-Order' ? 'bg-[#7b1fa2] text-white' : 'bg-slate-700 text-white'
                          }`}>
                            {order.source}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center select-none">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                            order.priority === 'CITO' ? 'bg-[#e53935] text-white animate-pulse' : 'bg-[#eef4ff] text-slate-700 border border-slate-200'
                          }`}>
                            {order.priority}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 font-bold">
                            <span className={`w-2 h-2 rounded-full ${order.status.includes('Drafting') ? 'bg-slate-400' : 'bg-[#f57c00]'}`}></span>
                            <span className="text-[11px] text-slate-700 leading-none">{order.status}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: AI Auto-Sub recommendation panel (Active if stockout) */}
        <section className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-[#0d47a1] to-[#011440] text-white rounded-xl shadow-lg p-6 relative overflow-hidden flex-grow flex flex-col justify-between">
            <span className="absolute -right-6 -top-6 material-symbols-outlined text-[120px] text-white/5 pointer-events-none select-none">
              smart_toy
            </span>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2 select-none">
                <span className="material-symbols-outlined text-[#adc7ff]">auto_awesome</span>
                <span className="font-sans font-bold text-[10px] text-[#adc7ff] uppercase tracking-wider">
                  AI Auto-Sub center advisory
                </span>
              </div>

              <h4 className="font-sans font-extrabold text-[22px] text-white leading-tight">
                {selectedMed.name} {selectedMed.dosage}
              </h4>
              <p className="text-slate-200 text-xs mt-1 font-sans leading-normal">
                Inventory Status: <span className="font-bold text-red-400">{selectedMed.stockLevel === 0 ? 'Out of Stock' : `${selectedMed.stockLevel} units remaining`}</span>.{' '}
                {selectedMed.stockLevel < 50 && 'AI RAG-database suggests immediate therapeutic replacement protocol due to priority thresholds.'}
              </p>

              {/* Rs Formulary integration status banner */}
              <div className="flex items-center gap-3 bg-white/10 p-3 rounded-lg border border-white/20 mt-4 select-none">
                <span className="material-symbols-outlined text-[#8df5e4] text-[20px]">
                  menu_book
                </span>
                <div className="text-[11px] font-sans">
                  <p className="font-bold text-white">Formularium RS database checklist</p>
                  <p className="text-slate-300">Synchronized and verified - Today, 04:30 AM</p>
                </div>
              </div>
            </div>

            {/* AI Candidates comparing cards */}
            <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden text-slate-800 mt-6 p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h5 className="font-sans font-bold text-sm text-[#0d47a1]">
                    {selectedMed.name === 'Amoxicillin' ? 'Cefadroxil 500mg' : 'Enalapril 10mg (Substitute)'}
                  </h5>
                  <p className="text-[10px] text-slate-400 font-sans font-medium">
                    Therapeutic Class: {selectedMed.name === 'Amoxicillin' ? 'Cephalosporins (1st Gen)' : 'ACE Inhibitors'}
                  </p>
                </div>
                <span className="px-2 py-0.5 bg-[#8df5e4] text-[#005048] rounded text-[9px] font-extrabold tracking-wider underline">
                  98% MATCH
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 mb-4">
                <div className="bg-slate-50 p-2.5 rounded border border-[#dde3ea]">
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">In-Stock Volume</p>
                  <p className="text-xs font-mono font-bold text-[#006a5f]">2,100 units available</p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded border border-[#dde3ea]">
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Lead Dispatch time</p>
                  <p className="text-xs font-sans font-bold">Ready Now</p>
                </div>
              </div>

              {/* Comparative technical specifications */}
              <div className="bg-slate-50 rounded-lg border border-[#dde3ea] overflow-hidden text-[12px] mb-4">
                <div className="grid grid-cols-2 font-sans font-bold uppercase tracking-tighter bg-slate-100 px-3 py-1.5 border-b border-[#dde3ea] select-none text-[10px]">
                  <span>Original (Amox)</span>
                  <span className="text-[#005bbf]">Substitute (Cefad)</span>
                </div>
                <div className="p-3 space-y-2 text-slate-700">
                  <div className="flex justify-between border-b border-dashed border-slate-200 pb-1 font-sans">
                    <span className="text-slate-400">Indication similarity</span>
                    <span className="font-bold">Broad Spectrum</span>
                  </div>
                  <div className="flex justify-between pb-1 font-sans">
                    <span className="text-slate-400">Biological Half-Life</span>
                    <span className="font-mono">1.5h vs 1.1h</span>
                  </div>
                  
                  {/* Allergy risk warnings block */}
                  <div className="flex flex-col gap-1 mt-2">
                    <span className="text-[9px] font-extrabold text-[#e53935] uppercase">Cross-Reactive Hazard Alert:</span>
                    <div className="bg-red-50 p-2.5 rounded border border-red-100 text-[#e53935] text-[10px] font-sans flex items-start gap-1 leading-normal select-none">
                      <span className="material-symbols-outlined text-[13px] shrink-0 mt-0.5">report_problem</span>
                      <span>Penicillin Allergy Cross-Reactivity is possible. Review anaphylaxis history before pushing substitution.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handlePushToCopilots}
                  className="flex-1 py-2.5 bg-[#005bbf] hover:bg-[#1a73e8] text-white rounded font-sans font-bold text-[11px] uppercase tracking-wider outline-none transition-all duration-200 active:scale-95"
                >
                  Push to All Copilots
                </button>
                <button
                  type="button"
                  onClick={() => alert(`Showing therapeutic detail comparison files for ${selectedMed.name} vs. substitute.`)}
                  className="px-3 py-2.5 bg-white border border-[#c1c6d6] hover:bg-slate-50 rounded text-slate-500 transition-colors select-none outline-none"
                  title="Preview Comparison"
                >
                  <span className="material-symbols-outlined text-[18px]">visibility</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick activity logs bottom margin */}
          <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] p-4 font-sans text-xs">
            <h6 className="font-bold uppercase tracking-wider text-slate-500 mb-3.5 flex items-center gap-2 select-none">
              <span className="material-symbols-outlined text-[18px]">history</span>
              Inventory Pulse activity
            </h6>
            <div className="space-y-3.5 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-slate-100 select-none">
              <div className="flex gap-4 relative">
                <div className="w-[18px] h-[18px] bg-[#008678] rounded-full border-4 border-white z-10 shrink-0"></div>
                <div>
                  <p className="font-bold text-slate-800">Restock Dispatched: Lisinopril 10mg</p>
                  <p className="text-[10px] text-slate-400">Standard auto-order dispatch from distributor. ETA: 2h.</p>
                </div>
              </div>
              <div className="flex gap-4 relative">
                <div className="w-[18px] h-[18px] bg-[#e53935] rounded-full border-4 border-white z-10 shrink-0"></div>
                <div>
                  <p className="font-bold text-slate-800">Stock Depot Stockout: Amoxicillin 500mg</p>
                  <p className="text-[10px] text-slate-400">Critical state raised. AI launched automated therapeutic substitute protocol.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Action Button (FAB) */}
      <button
        onClick={handlePushToCopilots}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#005bbf] hover:bg-[#1a73e8] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200 z-50 select-none animate-pulse"
        title="Sync Substitutions"
      >
        <span className="material-symbols-outlined text-[24px]">smart_toy</span>
      </button>
    </div>
  );
}
