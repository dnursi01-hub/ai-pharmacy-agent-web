import React, { useState } from 'react';

interface OCRProcessingProps {
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

interface MedicationExtraction {
  id: string;
  name: string;
  dosage: string;
  confidence: number;
  highlighted?: boolean;
}

export default function OCRProcessing({ onViewChange, onAddLog }: OCRProcessingProps) {
  const [patientId, setPatientId] = useState('PX-44029-J');
  const [physician, setPhysician] = useState('Dr. Aris Thorne (1190204)');
  const [meds, setMeds] = useState<MedicationExtraction[]>([
    { id: '1', name: 'Amoxicillin 500mg', dosage: '1 cap PO TID x 10 days', confidence: 98 },
    { id: '2', name: 'Lipitor (Atorvastatin)', dosage: '20mg QD', confidence: 94 },
    { id: '3', name: 'Albuterol HFA', dosage: '2 puffs Q4-6H PRN', confidence: 67, highlighted: true }
  ]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [contrastActive, setContrastActive] = useState(false);
  const [rotation, setRotation] = useState(1);

  // Dynamic row additions/removals
  const handleAddRow = () => {
    onAddLog('Added manual medication row to OCR extractor results');
    const newRow: MedicationExtraction = {
      id: Date.now().toString(),
      name: 'Enter drug...',
      dosage: 'Daily sig...',
      confidence: 100
    };
    setMeds([...meds, newRow]);
  };

  const handleDeleteRow = (id: string) => {
    onAddLog(`Removed medication row from OCR extractor: ${id}`);
    setMeds(meds.filter((m) => m.id !== id));
  };

  const handleCommit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog('Committed extracted OCR prescription data to clinical orchestrator');
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 1500);
  };

  const handleNextPrescription = () => {
    setShowSuccess(false);
    onAddLog('Loaded next physical prescription digitizer queue item');
    setPatientId('PX-2024-047');
    setPhysician('Dr. Sarah Chen (1180295)');
    setMeds([
      { id: '4', name: 'Metformin 850mg', dosage: '1 tab daily QD b.i.d', confidence: 99 },
      { id: '5', name: 'Warfarin 2mg', dosage: '1 tab nightly hs', confidence: 84, highlighted: true }
    ]);
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Tab Header and CTAs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-md font-bold text-[#0d47a1]">Prescription Digitization Pipeline</h3>
          <p className="text-slate-500 text-xs mt-0.5 font-sans leading-none">
            Intake and structure handwritten physician paper files using the OCI LLM-Vision v4.2 Engine
          </p>
        </div>
        <div className="flex gap-2 shrink-0 self-start sm:self-auto select-none">
          <button
            onClick={() => {
              if (confirm('Discard this digitized scan batch?')) {
                onAddLog('Discarded active OCR digitization batch');
                alert('Digitization batch discarded successfully.');
              }
            }}
            className="px-5 py-2 border border-[#dde3ea] hover:bg-slate-50 rounded-lg text-xs font-sans font-bold text-slate-500 transition-all outline-none"
          >
            Discard Batch
          </button>
          <button
            onClick={() => {
              onAddLog('Initiated bulk JPEG/PDF prescription scans ingest');
              alert('Ingested 8 new clinical prescription files from local printer scan queue.');
            }}
            className="px-5 py-2 bg-[#005bbf] text-white hover:bg-[#1a73e8] rounded-lg text-xs font-sans font-bold shadow-sm flex items-center gap-2 transition-all outline-none"
          >
            <span className="material-symbols-outlined text-[16px]">cloud_upload</span> Bulk Upload
          </button>
        </div>
      </div>

      {/* Screen Split Canvas */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Live Document Preview Card */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between">
          <div className="bg-white rounded-xl shadow-sm border-t-4 border-[#005bbf] overflow-hidden flex-grow flex flex-col justify-between">
            <div className="p-4 border-b border-[#dde3ea] flex justify-between items-center select-none bg-slate-50/50">
              <span className="font-sans font-bold text-xs text-[#0d47a1] uppercase tracking-wider">
                Live Document Preview
              </span>
              <span className="bg-[#f0f4f8] text-slate-600 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase">
                FILE: RX_9921_A.JPG
              </span>
            </div>

            {/* Document display viewport with scanning anim and contrast states */}
            <div className="relative bg-[#f0f4f8] h-[520px] flex items-center justify-center overflow-hidden border-b border-[#dde3ea] select-none p-6">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuARXk5bsvZTzIjNXVOg78ExPzqPOIwYgJoqHm79Akl7xmJ9fQsei_Nf5k2EE2ovJ2KKjKFnKv4vdWEPlRv54nUfJ9j2eGxW5gaj8LoZO4WPdBPS8fQ7aTjJc64tA7CLLuPzWYITaWj3CNJOksblkKOslBgrTAgFZqVYQ0gCdg1ufp6nWYK3CteFCklLV45IF7UZwTwmHlc8Fah8-QIOI0FTV8FOyhjwtxdW8dnYufhEEpuqORsFteFK2er7t3kx3Y2A7V1kRhkdjwg"
                alt="Physical Prescription Scan"
                className={`max-w-[90%] max-h-[90%] shadow-xl rounded-md transition-all duration-300 border-4 border-white ${
                  contrastActive ? 'contrast-200 brightness-75 bg-[#000000]' : ''
                }`}
                style={{ transform: `rotate(${rotation}deg)` }}
                referrerPolicy="no-referrer"
              />

              {/* Scanning visual laser line overlay */}
              <div className="scan-overlay select-none pointer-events-none"></div>

              {/* Drag and Drop intake container */}
              <div
                onClick={() => alert('Browse system file explorer to upload prescription (Simulated)')}
                className="absolute inset-0 bg-[#005bbf]/5 backdrop-blur-[1px] flex flex-col items-center justify-center border-4 border-dashed border-[#005bbf]/25 m-6 rounded-lg opacity-0 hover:opacity-100 transition-opacity cursor-pointer duration-300"
              >
                <span className="material-symbols-outlined text-[48px] text-[#005bbf] mb-3">upload_file</span>
                <p className="font-sans font-bold text-[#005bbf] text-xs uppercase tracking-wide">Drop new scan here</p>
                <p className="text-[11px] text-slate-400 mt-1">PDF, PNG, JPG (maximum 15MB)</p>
              </div>
            </div>

            {/* Micro zoom/rotation controllers widget */}
            <div className="p-3 bg-white flex justify-center gap-4 select-none">
              <button
                onClick={() => alert('Document zoomed in (Simulated)')}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
                title="Zoom In"
              >
                <span className="material-symbols-outlined">zoom_in</span>
              </button>
              <button
                onClick={() => alert('Document zoomed out (Simulated)')}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
                title="Zoom Out"
              >
                <span className="material-symbols-outlined">zoom_out</span>
              </button>
              <button
                onClick={() => setRotation((prev) => (prev + 90) % 360)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
                title="Rotate 90 Deg"
              >
                <span className="material-symbols-outlined">rotate_right</span>
              </button>
              <div className="h-7 w-[1px] bg-[#dde3ea] mx-2"></div>
              <button
                onClick={() => setContrastActive((prev) => !prev)}
                className={`p-1.5 rounded-full transition-colors ${
                  contrastActive ? 'bg-[#005bbf]/10 text-[#005bbf]' : 'hover:bg-slate-100 text-slate-400'
                }`}
                title="Threshold Black & White Contrast Filter"
              >
                <span className="material-symbols-outlined">contrast</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: LLM Extraction Form card */}
        <section className="col-span-12 lg:col-span-7">
          <div className="bg-white rounded-xl shadow-sm border-t-4 border-[#006a5f] overflow-hidden flex flex-col h-full justify-between">
            {/* Custom styled AI header panel */}
            <div className="bg-gradient-to-br from-[#0d47a1] to-[#002171] p-5 text-white flex justify-between items-center select-none shadow">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-[20px] text-[#8df5e4]">auto_awesome</span>
                  <h4 className="font-sans font-extrabold text-sm text-[white] uppercase tracking-wider">
                    Extraction Results
                  </h4>
                </div>
                <p className="text-[11px] text-slate-300">Processed securely via Clinical LLM-Vision v4 Cluster</p>
              </div>
              <div className="text-right">
                <div className="text-[#8df5e4] text-[32px] font-sans font-extrabold leading-none">
                  94<span className="text-base font-bold ml-0.5">%</span>
                </div>
                <p className="text-[10px] text-slate-400 font-sans font-semibold uppercase tracking-wider mt-0.5">Avg Confidence</p>
              </div>
            </div>

            {/* Inputs & Data tables */}
            <form onSubmit={handleCommit} className="p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Meta indexes row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="font-sans font-bold text-xs text-slate-500 uppercase flex items-center justify-between tracking-wide">
                      Patient ID (Index)
                      <span className="text-[#008678] text-[10px] font-bold select-none">99.8% CONFIDENCE</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={patientId}
                        onChange={(e) => setPatientId(e.target.value)}
                        className="w-full bg-[#f0f4f8] border border-[#dde3ea] focus:border-[#006a5f] rounded-lg font-mono text-xs py-3 px-4 outline-none focus:ring-1 focus:ring-[#006a5f] focus:bg-white text-slate-800 font-bold"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#008678] text-[18px] select-none">
                        verified
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-sans font-bold text-xs text-slate-500 uppercase flex items-center justify-between tracking-wide">
                      Physician (NPI Code)
                      <span className="text-[#f57c00] text-[10px] font-bold select-none text-right">82.1% CHECK PHYSICIAN</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={physician}
                        onChange={(e) => setPhysician(e.target.value)}
                        className="w-full bg-[#f0f4f8] border border-[#f57c00]/55 focus:border-[#f57c00] focus:ring-1 focus:ring-[#f57c00] rounded-lg font-mono text-xs py-3 px-4 outline-none focus:bg-white text-slate-800 font-bold"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#f57c00] text-[18px] select-none">
                        warning
                      </span>
                    </div>
                  </div>
                </div>

                {/* Medications listings table */}
                <div>
                  <div className="flex justify-between items-end mb-3 border-b pb-2">
                    <h5 className="font-sans font-bold text-xs text-slate-700 uppercase tracking-wide">
                      Extracted Medication sig List
                    </h5>
                    <button
                      type="button"
                      onClick={handleAddRow}
                      className="text-[#005bbf] hover:text-[#1a73e8] font-sans font-bold text-[11px] flex items-center gap-1 select-none outline-none"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span> Add Row
                    </button>
                  </div>

                  <div className="border border-[#dde3ea] rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-left font-sans text-xs">
                      <thead className="bg-[#f0f4f8] text-slate-500 font-bold select-none uppercase text-[9px] tracking-wider border-b border-[#dde3ea]">
                        <tr>
                          <th className="px-4 py-2.5">Medication Name</th>
                          <th className="px-4 py-2.5">Sig / Instructions</th>
                          <th className="px-4 py-2.5 text-center">Confidence</th>
                          <th className="px-4 py-2.5 w-10"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {meds.map((row) => (
                          <tr
                            key={row.id}
                            className={`transition-colors ${row.highlighted ? 'bg-[#f57c00]/5 text-[#f57c00]' : 'text-slate-800 hover:bg-slate-50/50'}`}
                          >
                            <td className="px-4 py-2.5">
                              <input
                                type="text"
                                value={row.name}
                                onChange={(e) => {
                                  const text = e.target.value;
                                  setMeds(meds.map((m) => (m.id === row.id ? { ...m, name: text } : m)));
                                }}
                                className="bg-transparent border-none p-0 focus:ring-0 font-sans font-bold text-xs w-full text-slate-900"
                              />
                            </td>
                            <td className="px-4 py-2.5">
                              <input
                                type="text"
                                value={row.dosage}
                                onChange={(e) => {
                                  const text = e.target.value;
                                  setMeds(meds.map((m) => (m.id === row.id ? { ...m, dosage: text } : m)));
                                }}
                                className="bg-transparent border-none p-0 focus:ring-0 font-sans text-xs w-full text-slate-600 font-medium"
                              />
                            </td>
                            <td className="px-4 py-2.5 text-center select-none">
                              <span
                                className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] ${
                                  row.confidence < 70
                                    ? 'bg-[#f57c00] text-white'
                                    : 'bg-[#008678]/10 text-[#006a5f]'
                                }`}
                              >
                                {row.confidence}% {row.confidence < 70 ? 'Check Hand' : ''}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-center select-none">
                              <button
                                type="button"
                                onClick={() => handleDeleteRow(row.id)}
                                className="text-slate-400 hover:text-red-500 p-1 rounded transition-colors"
                              >
                                <span className="material-symbols-outlined text-[16px]">delete</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Botton compliance block & Commit CTA */}
              <div className="mt-8 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-4 bg-[#f0f4f8] p-4 rounded-xl mb-5 select-none">
                  <div className="bg-[#1a73e8] p-2.5 rounded-lg text-white">
                    <span className="material-symbols-outlined text-[22px]">verified_user</span>
                  </div>
                  <div className="flex-1 text-xs font-sans">
                    <h6 className="font-bold text-[#101c29] mb-0.5">Database Compliance Verified</h6>
                    <p className="text-slate-500 leading-normal">
                      AI systems checked prescription numbers uniqueness, physician clinical licensure, and DEA registers.
                    </p>
                  </div>
                  <span className="bg-[#006a5f] text-white text-[9px] font-sans font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    PASSED
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-[#101c29] hover:bg-slate-800 text-white font-sans font-bold py-4 rounded-xl flex items-center justify-center gap-2 group transition-all duration-200 shadow-md outline-none active:scale-[0.99] disabled:opacity-50 disabled:cursor-wait uppercase tracking-wider text-xs"
                >
                  {isProcessing ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                      Committing clinical records & syncing...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[18px] group-hover:rotate-12 transition-transform">
                        rocket_launch
                      </span>
                      Validate & Commit to PAF Orchestrator
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>

      {/* Retro performance and logs widgets bottom layout */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-[#dde3ea]">
          <h4 className="font-bold text-[#0d47a1] text-xs uppercase tracking-wider mb-3 flex items-center gap-2 select-none">
            <span className="material-symbols-outlined text-[#005bbf] text-[18px]">history</span>
            Session Logs
          </h4>
          <div className="space-y-3 text-xs leading-normal">
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-teal-500 mt-1 flex-shrink-0 animate-pulse"></span>
              <div>
                <p className="font-bold text-slate-700">Digital Scan Ingested Successfully</p>
                <p className="text-[10px] text-slate-400 font-bold font-mono">14:22:01 • Clinical Admin Portal</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#005bbf] mt-1 flex-shrink-0"></span>
              <div>
                <p className="font-bold text-slate-700">OCI OCR Engine Triggered</p>
                <p className="text-[10px] text-slate-400 font-bold font-mono">14:22:04 • Model 4.2-Vision Cluster</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-[#dde3ea] md:col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-center select-none border-b border-slate-50 pb-2 mb-3">
            <h4 className="font-bold text-[#0d47a1] text-xs uppercase tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined text-[#008678] text-[18px]">analytics</span>
              OCR Performance Matrix
            </h4>
            <span className="text-[9px] text-[#0d47a1]/70 font-mono uppercase font-bold bg-[#eef4ff] px-2 py-0.5 rounded">
              BATCH: #1290-B
            </span>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-sans">Latency</p>
              <p className="font-sans font-extrabold text-[22px] text-slate-800">1.42s</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-sans">Vision Tokens</p>
              <p className="font-sans font-extrabold text-[22px] text-slate-800">842 Context</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-sans">Correction Rate</p>
              <p className="font-sans font-extrabold text-[22px] text-[#006a5f]">2.1% Net</p>
            </div>
            <div className="col-span-3 md:col-span-1 flex flex-col justify-end">
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden select-none">
                <div className="bg-[#005bbf] h-full w-[85%] rounded-full"></div>
              </div>
              <p className="text-[9px] font-sans text-slate-400 mt-2 font-bold uppercase tracking-wider">
                Capacity: 85% Optimal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Absolute Full Screen Success Commit Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-[#101c29]/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fadeIn select-none">
          <div className="bg-white rounded-2xl p-8 max-w-sm text-center shadow-2xl border border-[#dde3ea] transform transition-transform duration-300 scale-100 relative">
            <div className="absolute top-2 right-2 text-slate-300 hover:text-slate-600 transition-colors pointer-cursor" onClick={() => setShowSuccess(false)}>
              <span className="material-symbols-outlined text-[24px]">close</span>
            </div>
            <div className="w-16 h-16 bg-[#008678]/10 text-[#008678] rounded-full flex items-center justify-center mx-auto mb-5 shadow">
              <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-sm text-[#101c29] uppercase tracking-wider mb-2">
              Prescription Committed
            </h2>
            <p className="font-sans text-xs text-slate-500 leading-relaxed mb-6">
              Handwritten paper files have been digitized accurately and securely injected into the clinical PAF Orchestrator hub for fulfillment.
            </p>
            <button
              onClick={handleNextPrescription}
              className="w-full py-3 bg-[#0d47a1] hover:bg-[#1a73e8] text-white rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-colors outline-none active:scale-95"
            >
              Digitize Next Prescription
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
