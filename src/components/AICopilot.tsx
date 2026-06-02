import React, { useState, useEffect, useRef } from 'react';
import { Patient, ChatMessage } from '../types';
import { mockPatients, initialChatMessages } from '../mockData';

interface AICopilotProps {
  initialTab?: 'query' | 'escalated';
  searchFilter?: string;
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

export default function AICopilot({ initialTab = 'query', searchFilter = '', onViewChange, onAddLog }: AICopilotProps) {
  const [activeTab, setActiveTab] = useState<'query' | 'escalated'>(initialTab);
  const [rmQuery, setRmQuery] = useState(searchFilter || 'RM-2023-8841');
  const [selectedPatient, setSelectedPatient] = useState<Patient>(mockPatients[0]);

  // Chat states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchFilter) {
      setRmQuery(searchFilter);
      // Try to find matching patient
      const found = mockPatients.find(
        (p) => p.rmNumber.includes(searchFilter) || p.name.toLowerCase().includes(searchFilter.toLowerCase())
      );
      if (found) {
        setSelectedPatient(found);
      }
    }
  }, [searchFilter]);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isTyping]);

  const handlePatientSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanQuery = rmQuery.trim().toUpperCase();
    onAddLog(`Searched patient context for: ${cleanQuery}`);

    // Match patient by RM number or Name
    const matched = mockPatients.find(
      (p) => p.rmNumber.toUpperCase().includes(cleanQuery) || p.name.toUpperCase().includes(cleanQuery)
    );

    if (matched) {
      setSelectedPatient(matched);
      onAddLog(`Found patient context for: ${matched.name}`);
      // Generate system prompt
      const introMessage: ChatMessage = {
        id: Date.now().toString(),
        sender: 'ai',
        text: `System ready. I have loaded clinical context for ${matched.name} (${matched.rmNumber}). How can I assist with clinical validation today?`,
        time: 'Just now'
      };
      setChatMessages([introMessage]);
    } else {
      alert(`No medical records found for "${rmQuery}". Active database profiles are: "RM-2023-8841" (Sarah J. Miller) and "RM-2023-8821" (Aditya Wijaya).`);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userInput.trim(),
      time: 'Just now'
    };

    setChatMessages((prev) => [...prev, userMsg]);
    const requestedText = userInput.trim().toLowerCase();
    setUserInput('');
    setIsTyping(true);
    onAddLog(`Queried PharmaCore AI Copilot: "${requestedText}"`);

    // Simulated medical intelligence lookup
    setTimeout(() => {
      setIsTyping(false);
      let aiResponse: ChatMessage;

      if (requestedText.includes('contraindication') || requestedText.includes('allergy') || requestedText.includes('ibuprofen')) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: `Based on Sarah J. Miller's renal history and active Penicillin Allergy profile:`,
          time: 'Just now',
          isAlert: true,
          alertTitle: 'POTENTIAL DRUG ALERT',
          points: [
            `Renal CKD Level: Current eGFR is ${selectedPatient.eGfr} mL/min (Stage 3 CKD). Contraindicated with Ibuprofen 400mg due to increased risk of compounding Acute Kidney Injury (AKI).`,
            `Ibuprofen should be substituted with a safer alternative like Paracetamol (Acetaminophen) for pain relief, maintaining a strict daily dosage limit.`
          ],
          sources: 'MIMS drug interaction guide (2024), UK National Institute of Health CKD database guidelines.',
          alternativesAvailable: true
        };
      } else if (requestedText.includes('alternative') || requestedText.includes('substitution')) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: `I recommend the following validated substitutes based on the hospital formulary:`,
          time: 'Just now',
          isAlert: false,
          points: [
            `Paracetamol (Acetaminophen) 500mg (1 tablet every 6 hours PRN) - Safe profile, no renal impairment risk, no cross-reactivity with Penicillin.`,
            `Tramadol 50mg (Only if severe pain, requires physician bypass verification due to opioid safety protocols).`
          ],
          sources: 'FORNAS RS List v4 (2024) Approved Analgesic Protocol'
        };
      } else {
        // Generic smart clinical response
        aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: `I have analyzed clinical records for ${selectedPatient.name}. Real-time monitoring shows key lab parameters are stabilized outside of HbA1c (${selectedPatient.hbA1c}) and creatinine (${selectedPatient.creatinine}). Direct drug-drug interactions are minimal with current medication load, but please watch for overlapping renal burden.`,
          time: 'Just now',
          sources: 'Joint Formulary Commission clinical database v24'
        };
      }

      setChatMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  const handleRequestAlt = () => {
    setUserInput('What are the best alternatives or substitutes for this patient?');
    // Programmatic trigger
    setTimeout(() => {
      setUserInput('What are the best alternatives or substitutes for this patient?');
    }, 100);
  };

  const handleReviewCase = (patientId: string, caseId: string) => {
    onAddLog(`Selected escalated case ${caseId} for verification`);
    // Pass metadata to the detailed prescription review layout
    onViewChange('prescription-review', { patientId, caseId });
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Workspace Tabs */}
      <div className="bg-white dark:bg-[#101c29] px-6 pt-4 flex gap-8 border-b border-[#dde3ea]">
        <button
          onClick={() => setActiveTab('query')}
          className={`pb-3 px-2 font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeTab === 'query'
              ? 'text-[#005bbf] border-b-2 border-[#005bbf]'
              : 'text-slate-500 border-b-2 border-transparent hover:text-[#005bbf]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">person_search</span>
          Manual Patient Query
        </button>
        <button
          onClick={() => setActiveTab('escalated')}
          className={`pb-3 px-2 font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 relative ${
            activeTab === 'escalated'
              ? 'text-[#005bbf] border-b-2 border-[#005bbf]'
              : 'text-slate-500 border-b-2 border-transparent hover:text-[#005bbf]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">warning</span>
          Review Escalated Cases
          <span className="bg-[#e53935] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
            4
          </span>
        </button>
      </div>

      {/* Tab 1: Patient Query View */}
      {activeTab === 'query' && (
        <div className="space-y-6">
          {/* Query Header Form */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#dde3ea]">
            <form onSubmit={handlePatientSearch} className="flex flex-col md:flex-row md:items-end gap-4">
              <div className="flex-1">
                <label className="font-sans font-bold text-xs text-slate-500 block mb-2 uppercase tracking-wide">
                  Query Patient Context by RM (Medical Record Number)
                </label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={rmQuery}
                    onChange={(e) => setRmQuery(e.target.value)}
                    className="w-full pl-4 pr-12 py-3 bg-[#f0f4f8] border border-[#dde3ea] hover:border-slate-300 rounded-lg font-mono text-[13px] focus:ring-2 focus:ring-[#1a73e8] focus:bg-white outline-none transition-all duration-200"
                    placeholder="Enter RM Number (e.g., RM-2023-8841 or RM-2023-8821)"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 p-2 bg-[#005bbf] text-white hover:bg-[#1a73e8] rounded-lg transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">search</span>
                  </button>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setRmQuery('RM-2023-8841');
                    // Fast trigger
                    setTimeout(() => {
                      const mat = mockPatients.find((p) => p.rmNumber === 'RM-2023-8841');
                      if (mat) setSelectedPatient(mat);
                    }, 50);
                  }}
                  className="px-4 py-3 bg-[#eef4ff] text-[#005bbf] font-sans font-bold text-xs rounded-lg border border-[#dde2f4] hover:bg-[#e4efff] transition-all"
                >
                  Sarah Miller Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRmQuery('RM-2023-8821');
                    // Fast trigger
                    setTimeout(() => {
                      const mat = mockPatients.find((p) => p.rmNumber === 'RM-2023-8821');
                      if (mat) setSelectedPatient(mat);
                    }, 50);
                  }}
                  className="px-4 py-3 bg-[#eef4ff] text-[#005bbf] font-sans font-bold text-xs rounded-lg border border-[#dde2f4] hover:bg-[#e4efff] transition-all"
                >
                  Aditya Wijaya Profile
                </button>
              </div>
            </form>
          </div>

          {/* Patient Details & AI Chat Shell */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Box: Patient demography card */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] overflow-hidden">
                <div className="bg-[#005bbf] h-1.5"></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#eef4ff] text-[#1a73e8] flex items-center justify-center font-bold">
                        <span className="material-symbols-outlined text-[26px]">person</span>
                      </div>
                      <div>
                        <h3 className="font-sans font-extrabold text-sm text-[#101c29]">
                          {selectedPatient.name}
                        </h3>
                        <p className="font-mono text-xs text-slate-500 font-bold">{selectedPatient.rmNumber}</p>
                      </div>
                    </div>
                    <span className="bg-[#006a5f] text-white text-[9px] font-sans font-extrabold px-2.1 py-0.5 rounded-full uppercase tracking-wider">
                      ACTIVE
                    </span>
                  </div>

                  {/* Micro medical details grid */}
                  <div className="grid grid-cols-2 gap-3.5 mb-5">
                    <div className="p-3 bg-[#f0f4f8] rounded-lg">
                      <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-0.5">
                        Age / Gender
                      </p>
                      <p className="font-sans font-bold text-[13px] text-slate-800">
                        {selectedPatient.age} / {selectedPatient.gender}
                      </p>
                    </div>

                    <div className="p-3 bg-[#f0f4f8] rounded-lg">
                      <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-0.5">
                        eGFR Kidney index
                      </p>
                      <p className={`font-sans font-bold text-[13px] ${selectedPatient.eGfr < 60 ? 'text-[#f57c00]' : 'text-[#006a5f]'}`}>
                        {selectedPatient.eGfr} mL/min
                      </p>
                    </div>

                    <div className="p-3 bg-[#f0f4f8] rounded-lg">
                      <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-0.5 text-[#e53935]">
                        Allergies
                      </p>
                      <p className="font-sans font-bold text-[12px] text-[#e53935] overflow-ellipsis overflow-hidden whitespace-nowrap" title={selectedPatient.allergies.join(', ')}>
                        {selectedPatient.allergies.length > 0 ? selectedPatient.allergies.join(', ') : 'None Reported'}
                      </p>
                    </div>

                    <div className="p-3 bg-[#f0f4f8] rounded-lg">
                      <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-0.5">
                        Active Meds
                      </p>
                      <p className="font-sans font-bold text-[13px] text-slate-800">
                        {selectedPatient.currentMeds.length} Items
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onViewChange('prescription-review', { patientId: selectedPatient.id })}
                    className="w-full py-2.5 text-center text-[#005bbf] font-sans font-bold text-xs border border-[#005bbf] hover:bg-[#005bbf]/5 rounded-lg active:scale-95 transition-all outline-none"
                  >
                    View Full Clinical Record
                  </button>
                </div>
              </div>

              {/* Lab trends list */}
              <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] p-6">
                <h4 className="font-sans font-bold text-[11px] text-[#0d47a1] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">analytics</span>
                  Key Lab Trends
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500">Creatinine Serum (Target &lt; 1.2)</span>
                      <span className={`font-mono font-bold ${parseFloat(selectedPatient.creatinine) > 1.2 ? 'text-[#e53935]' : 'text-[#006a5f]'}`}>
                        {selectedPatient.creatinine}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${parseFloat(selectedPatient.creatinine) > 1.2 ? 'bg-[#e53935] w-[75%]' : 'bg-[#006a5f] w-[45%]'}`}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500">Glycated Hemoglobin (HbA1c)</span>
                      <span className={`font-mono font-bold ${selectedPatient.hbA1c.includes('↑') ? 'text-[#f57c00]' : 'text-[#006a5f]'}`}>
                        {selectedPatient.hbA1c}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${selectedPatient.hbA1c.includes('↑') ? 'bg-[#f57c00] w-[80%]' : 'bg-[#008678] w-[50%]'}`}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Box: RAG AI Query Terminal Chat */}
            <div className="col-span-12 lg:col-span-8 flex flex-col h-[560px] bg-slate-900 rounded-xl shadow-xl border border-slate-800 overflow-hidden">
              {/* Terminal header */}
              <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between select-none">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded bg-[#1a73e8]/20 flex items-center justify-center text-[#adc7ff]">
                    <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                  </div>
                  <span className="font-sans font-bold text-xs text-white uppercase tracking-wider">
                    PharmaCore AI Copilot <span className="ml-2 px-1.5 py-0.5 bg-[#005bbf] text-[9px] rounded font-mono">OCI RAG-V3</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#006a5f] animate-pulse"></span>
                  <span className="text-[10px] text-[#8df5e4] font-mono uppercase font-bold">
                    Connected to Clinical Vault
                  </span>
                </div>
              </div>

              {/* Chat messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar">
                {chatMessages.map((msg) => {
                  const isAi = msg.sender === 'ai';
                  return (
                    <div key={msg.id} className={`flex gap-4 ${!isAi ? 'flex-row-reverse' : ''}`}>
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white ${isAi ? 'bg-[#1a73e8]' : 'bg-slate-700'}`}>
                        <span className="material-symbols-outlined text-[16px]">
                          {isAi ? 'smart_toy' : 'person'}
                        </span>
                      </div>

                      {/* Content Bubble */}
                      <div className={`p-4 rounded-2xl max-w-[85%] border leading-relaxed ${
                        isAi
                          ? 'bg-slate-800/60 text-slate-100 border-slate-800 rounded-tl-none'
                          : 'bg-[#1a73e8]/10 text-[#adc7ff] border-[#1a73e8]/20 rounded-tr-none'
                      }`}>
                        {msg.isAlert && (
                          <div className="flex items-center gap-2 text-[#e53935] font-sans font-bold text-xs uppercase tracking-wider mb-2 select-none">
                            <span className="material-symbols-outlined text-[16px]">warning</span>
                            {msg.alertTitle}
                          </div>
                        )}
                        <p className="font-sans text-[13px]">{msg.text}</p>

                        {/* List bullets */}
                        {msg.points && (
                          <ul className="list-disc ml-4 mt-2.5 space-y-1.5 font-sans text-[12px] text-slate-300">
                            {msg.points.map((pt, idx) => (
                              <li key={idx} dangerouslySetInnerHTML={{ __html: pt.replace(/Ibuprofen/g, '<strong>Ibuprofen</strong>').replace(/Paracetamol/g, '<strong>Paracetamol</strong>') }}></li>
                            ))}
                          </ul>
                        )}

                        {/* Source citations */}
                        {msg.sources && (
                          <div className="mt-3.5 pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                            <strong className="text-slate-400">Sourced from:</strong> {msg.sources}
                          </div>
                        )}

                        {/* Dynamic CTA */}
                        {msg.alternativesAvailable && (
                          <div className="flex gap-2 mt-4 select-none">
                            <button
                              onClick={handleRequestAlt}
                              className="bg-[#1a73e8]/20 hover:bg-[#1a73e8]/30 text-white hover:text-white px-3 py-1.5 rounded font-sans font-bold text-[10px] uppercase tracking-wide border border-[#1a73e8]/30 transition-all active:scale-95 outline-none"
                            >
                              Request Alternatives
                            </button>
                            <button
                              onClick={() => {
                                onAddLog('Appended chat feedback directly to clinical case files');
                                alert('This interaction log has been securely appended to Sarah J. Miller\'s clinical verification files.');
                              }}
                              className="bg-white/5 hover:bg-white/10 text-slate-300 px-3 py-1.5 rounded font-sans font-bold text-[10px] uppercase tracking-wide transition-all outline-none"
                            >
                              Append to Case File
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* AI Loading indicator */}
                {isTyping && (
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1a73e8] flex-shrink-0 flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-[16px]">smart_toy</span>
                    </div>
                    <div className="bg-slate-800/60 p-4 rounded-2xl rounded-tl-none border border-slate-800 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Prompt inputs form */}
              <div className="p-4 bg-slate-950 border-t border-slate-800">
                <form onSubmit={handleSendMessage} className="relative flex items-center">
                  <textarea
                    value={userInput}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-[13px] text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-[#1a73e8] focus:border-[#1a73e8] outline-none resize-none pr-14 custom-scrollbar leading-normal"
                    placeholder="Ask AI about contraindications, dosage adjustments, or lab trends..."
                    rows={1}
                  />
                  <button
                    type="submit"
                    className="absolute right-3 p-2 bg-[#1a73e8] text-white rounded-lg hover:shadow-lg hover:bg-[#005bbf] transition-all duration-200 outline-none active:scale-95"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </form>
                <div className="flex gap-4 mt-3 select-none">
                  <button
                    type="button"
                    onClick={() => alert('Diagnostic PDF/JPG upload selected (Simulated)')}
                    className="text-slate-400 hover:text-white text-[11px] font-sans font-bold flex items-center gap-1 transition-colors outline-none"
                  >
                    <span className="material-symbols-outlined text-[14px]">attachment</span> Attach Lab Result
                  </button>
                  <button
                    type="button"
                    onClick={() => alert('Search history vault (Simulated)')}
                    className="text-slate-400 hover:text-white text-[11px] font-sans font-bold flex items-center gap-1 transition-colors outline-none"
                  >
                    <span className="material-symbols-outlined text-[14px]">history</span> Chat History
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Escalated Cases Table */}
      {activeTab === 'escalated' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm">
            <div>
              <h3 className="font-sans font-bold text-md text-[#0d47a1]">
                Cases Requiring Clinical Review
              </h3>
              <p className="text-slate-500 text-xs mt-0.5 font-sans leading-none">
                These prescriptions triggered secondary RAG-guidelines violations or low natural language confidence.
              </p>
            </div>
            <div className="flex items-center gap-2 font-sans text-xs">
              <span className="text-slate-500 font-bold">Sort by:</span>
              <select className="bg-white border border-[#dde3ea] px-3 py-1.5 rounded-lg font-bold text-slate-700 focus:ring-1 focus:ring-[#005bbf] outline-none">
                <option>Urgency (High to Low)</option>
                <option>Oldest First</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f0f4f8] border-b border-[#dde3ea] select-none">
                  <th className="px-6 py-4 font-sans font-bold text-[11px] text-slate-500 uppercase tracking-wider">
                    Case Details
                  </th>
                  <th className="px-6 py-4 font-sans font-bold text-[11px] text-slate-500 uppercase tracking-wider text-center">
                    Urgency
                  </th>
                  <th className="px-6 py-4 font-sans font-bold text-[11px] text-slate-500 uppercase tracking-wider">
                    Escalation Reason
                  </th>
                  <th className="px-6 py-4 font-sans font-bold text-[11px] text-slate-500 uppercase tracking-wider">
                    Time Elapsed
                  </th>
                  <th className="px-6 py-4 w-40"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dde3ea] font-sans text-sm">
                {/* Row 1 */}
                <tr className="hover:bg-[#eef4ff]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">CAS-00892-V</span>
                      <span className="text-[11px] text-slate-500">Patient: Robert D.</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-[#e53935] text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      KRITIS
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="material-symbols-outlined text-[#f57c00] text-[18px]">
                        psychology_alt
                      </span>
                      <span className="font-semibold text-[13px]">Complex Multi-Drug Interaction</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-[#e53935] font-bold">12m ago</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleReviewCase('PX-9921-A', 'CAS-00892-V')}
                      className="px-4 py-1.5 bg-[#005bbf] text-white font-bold text-[11px] rounded-lg hover:bg-[#1a73e8] active:scale-95 transition-all outline-none opacity-90 group-hover:opacity-100 uppercase tracking-wider"
                    >
                      Review Case
                    </button>
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="hover:bg-[#eef4ff]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">CAS-00894-A</span>
                      <span className="text-[11px] text-slate-500">Patient: Linda K.</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-[#f57c00] text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      TINGGI
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="material-symbols-outlined text-[#005bbf] text-[18px]">
                        sentiment_dissatisfied
                      </span>
                      <span className="font-semibold text-[13px]">Low Intent Confidence (Voice Agent)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-slate-600">24m ago</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleReviewCase('PX-44029-J', 'CAS-00894-A')}
                      className="px-4 py-1.5 bg-[#005bbf] text-white font-bold text-[11px] rounded-lg hover:bg-[#1a73e8] active:scale-95 transition-all outline-none opacity-90 group-hover:opacity-100 uppercase tracking-wider"
                    >
                      Review Case
                    </button>
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="hover:bg-[#eef4ff]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">CAS-00899-Z</span>
                      <span className="text-[11px] text-slate-500">Patient: Michael T.</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-[#008678] text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      NORMAL
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="material-symbols-outlined text-slate-500 text-[18px]">
                        history_edu
                      </span>
                      <span className="font-semibold text-[13px]">Dosage Validation Loop</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-slate-600">45m ago</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleReviewCase('PX-2024-047', 'CAS-00899-Z')}
                      className="px-4 py-1.5 bg-[#005bbf] text-white font-bold text-[11px] rounded-lg hover:bg-[#1a73e8] active:scale-95 transition-all outline-none opacity-90 group-hover:opacity-100 uppercase tracking-wider"
                    >
                      Review Case
                    </button>
                  </td>
                </tr>

                {/* Row 4 */}
                <tr className="hover:bg-[#eef4ff]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">CAS-00912-P</span>
                      <span className="text-[11px] text-slate-500">Patient: Henry S.</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-[#e53935] text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      KRITIS
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="material-symbols-outlined text-[#e53935] text-[18px]">
                        verified_user
                      </span>
                      <span className="font-semibold text-[13px]">Verification Failure: Red-Flag Med</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-[#e53935] font-bold">1h 12m ago</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleReviewCase('PX-2024-047', 'CAS-00912-P')}
                      className="px-4 py-1.5 bg-[#005bbf] text-white font-bold text-[11px] rounded-lg hover:bg-[#1a73e8] active:scale-95 transition-all outline-none opacity-90 group-hover:opacity-100 uppercase tracking-wider"
                    >
                      Review Case
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="p-4 bg-[#f0f4f8] flex justify-between items-center select-none font-sans text-xs">
              <span className="text-slate-500 font-bold">Showing 4 of 4 escalated cases pending review</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 border border-[#dde3ea] rounded bg-white text-slate-400 font-bold select-none cursor-not-allowed" disabled>
                  Previous
                </button>
                <button className="px-3 py-1 border border-[#dde3ea] rounded bg-white text-slate-600 hover:bg-slate-50 font-bold active:scale-95 transition-all">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
