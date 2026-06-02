import React, { useState, useEffect } from 'react';
import { Patient } from '../types';
import { mockPatients } from '../mockData';

interface PrescriptionDetailProps {
  patientId?: string;
  caseId?: string;
  rxId?: string;
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

interface MedicationRow {
  name: string;
  classification: string;
  dosage: string;
  schedule: string;
  isFlagged?: boolean;
}

export default function PrescriptionDetail({ patientId = 'PX-2024-047', caseId, rxId, onViewChange, onAddLog }: PrescriptionDetailProps) {
  // Find appropriate patient context
  const targetId = patientId || 'PX-2024-047';
  const patient = mockPatients.find((p) => p.id === targetId) || mockPatients[1];

  // Active prescriptions mapping with support for approval substitutions
  const [medications, setMedications] = useState<MedicationRow[]>([
    { name: 'Amlodipine', classification: 'Calcium Channel Blocker', dosage: '5mg', schedule: '1-0-0' },
    { name: 'Metformin', classification: 'Biguanide', dosage: '500mg', schedule: '1-1-1' },
    { name: 'Atorvastatin', classification: 'Statin', dosage: '20mg', schedule: '0-0-1' },
    { name: 'Aspirin', classification: 'Antiplatelet', dosage: '81mg', schedule: '1-0-0', isFlagged: true },
    { name: 'Warfarin', classification: 'Anticoagulant', dosage: '2mg', schedule: '0-0-1', isFlagged: true }
  ]);

  const [substituteApproved, setSubstituteApproved] = useState(false);
  const [physicianClarified, setPhysicianClarified] = useState(false);
  const [isRejected, setIsRejected] = useState(false);

  useEffect(() => {
    // If patient changed, reset states and map suitable list
    if (patient.id === 'PX-44029-J') {
      setMedications([
        { name: 'Glyburide', classification: 'Sulfonylurea', dosage: '5mg', schedule: '1-0-0' },
        { name: 'Metopolol', classification: 'Beta Blocker', dosage: '50mg', schedule: '1-0-1' },
        { name: 'Lisinopril', classification: 'ACE Inhibitor', dosage: '10mg', schedule: '1-0-0' },
        { name: 'Atorvastatin', classification: 'Statin', dosage: '20mg', schedule: '0-0-1' }
      ]);
    } else {
      setMedications([
        { name: 'Amlodipine', classification: 'Calcium Channel Blocker', dosage: '5mg', schedule: '1-0-0' },
        { name: 'Metformin', classification: 'Biguanide', dosage: '500mg', schedule: '1-1-1' },
        { name: 'Atorvastatin', classification: 'Statin', dosage: '20mg', schedule: '0-0-1' },
        { name: 'Aspirin', classification: 'Antiplatelet', dosage: '81mg', schedule: '1-0-0', isFlagged: true },
        { name: 'Warfarin', classification: 'Anticoagulant', dosage: '2mg', schedule: '0-0-1', isFlagged: true }
      ]);
    }
    setSubstituteApproved(false);
    setPhysicianClarified(false);
    setIsRejected(false);
  }, [patient]);

  const handleApproveSubstitution = () => {
    onAddLog(`Approved Clopidogrel substitution for Patient ${patient.name}`);
    
    // Swap Aspirin with Clopidogrel in active state
    setMedications((prev) =>
      prev.map((med) =>
        med.name === 'Aspirin'
          ? { name: 'Clopidogrel', classification: 'Antiplatelet (Substitute)', dosage: '75mg', schedule: '1-0-0', isFlagged: false }
          : med
      )
    );
    setSubstituteApproved(true);
    alert('AI-assisted substitution approved successfully!\n\n• Aspirin substituted with Clopidogrel 75mg.\n• Clinical interaction metrics stabilized.\n• Updated prescription pushed to fulfillment queue.');
  };

  const handleClarifyCallback = () => {
    onAddLog(`Triggered callback query with Dr. Budi (Cardiology) concerning Warfarin prescription`);
    setPhysicianClarified(true);
    alert('Physician callback logged!\n\nSecure communication ticket raised with Dr. Budi (Cardiology) to review the patient\'s INR target (Ticket ID: CLARIFY-902).');
  };

  const handleRejectPrescription = () => {
    onAddLog(`Rejected prescription for Patient: ${patient.name}`);
    setIsRejected(true);
    alert('Prescription rejected and locked! A safety review request has been sent to Cardiology.');
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Detail header paths */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-2">
        <div>
          <nav className="flex text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1 select-none">
            <span className="hover:text-[#005bbf] cursor-pointer" onClick={() => onViewChange('command-center')}>Queue</span>
            <span className="mx-2">/</span>
            <span className="text-[#005bbf]">Prescription Detail</span>
          </nav>
          <h3 className="font-sans text-md font-bold text-slate-900 leading-tight">
            Patient Clinical Review {caseId ? `• Case ${caseId}` : ''}
          </h3>
        </div>

        <div className="flex items-center gap-2 bg-[#eef4ff] px-4 py-2 rounded-lg border border-[#dde2f4] select-none shrink-0 self-start sm:self-auto">
          <span className="material-symbols-outlined text-[#005bbf] text-[20px]">
            history_edu
          </span>
          <span className="font-sans font-bold text-xs text-slate-600">
            Audit Session: {rxId ? `${rxId}-CHK` : '2024-PH-7728-CH'}
          </span>
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse ml-1"></span>
        </div>
      </div>

      {/* Main clinical split grids */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {/* Column 1: Patient Profile Summary Card */}
        <section className="col-span-12 md:col-span-4 lg:col-span-3 space-y-5">
          <div className="bg-white rounded-xl shadow-sm border-t-4 border-[#1a73e8] p-5 h-full">
            <div className="flex items-center justify-between mb-5">
              <h4 className="font-sans font-bold text-[#0d47a1] text-[13px] uppercase tracking-wider">
                Patient Profile
              </h4>
              <span className="material-symbols-outlined text-slate-400 select-none">
                account_circle
              </span>
            </div>

            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <p className="text-slate-400 text-[10px] font-sans font-bold uppercase tracking-wider mb-0.5">RM File No</p>
                <p className="font-mono font-bold text-[14px] text-slate-800">{patient.rmNumber}</p>
              </div>

              <div>
                <p className="text-slate-400 text-[10px] font-sans font-bold uppercase tracking-wider mb-0.5">Demographics</p>
                <p className="font-sans font-semibold text-slate-800 text-[13px]">
                  Age: {patient.age} Years | {patient.gender}
                </p>
              </div>

              <div>
                <p className="text-slate-400 text-[10px] font-sans font-bold uppercase tracking-wider mb-0.5">Active Diagnoses</p>
                <ul className="mt-1 space-y-1 select-none">
                  {patient.diagnoses.map((diag) => (
                    <li key={diag} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0"></span>
                      {diag}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[#e53935] text-[10px] font-sans font-bold uppercase tracking-wider mb-1.5">
                  Reported Allergies
                </p>
                <div className="flex flex-wrap gap-1.5 select-none animate-fadeIn">
                  {patient.allergies.length > 0 ? (
                    patient.allergies.map((allergy) => (
                      <span
                        key={allergy}
                        className="bg-red-50 text-[#e53935] px-2.5 py-1 border border-red-200 rounded text-[10px] font-bold tracking-wide uppercase"
                      >
                        {allergy}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500 italic">None Reported</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#eef4ff] rounded-xl p-5 border border-[#dde2f4]">
            <h4 className="font-sans font-bold text-[11px] text-[#0d47a1] uppercase tracking-wider mb-4">
              Latest Lab Vitals
            </h4>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between items-center border-b border-dashed border-slate-200 pb-1.5">
                <span className="text-slate-500 font-semibold">HbA1c Target &lt; 7.0%</span>
                <span className="font-mono text-[#f57c00] font-bold text-[13px]">{patient.hbA1c}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-slate-200 pb-1.5">
                <span className="text-slate-500 font-semibold">Creatinine level</span>
                <span className="font-mono text-[#006a5f] font-bold text-[13px]">{patient.creatinine}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-semibold">Systemic BP</span>
                <span className="font-mono text-slate-700 font-bold text-[13px]">{patient.bloodPressure}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Column 2: Prescription Table details */}
        <section className="col-span-12 md:col-span-8 lg:col-span-5 flex flex-col justify-between">
          <div className="bg-white rounded-xl shadow-sm border-t-4 border-[#008678] p-5 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <h4 className="font-sans font-bold text-[#006a5f] text-[13px] uppercase tracking-wider">
                  Active Prescription List
                </h4>
                <span className="material-symbols-outlined text-[#006a5f] select-none">
                  medication
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#f0f4f8] text-[9px] font-sans font-bold text-slate-400 uppercase tracking-widest">
                    <tr>
                      <th className="py-2.5 px-4 rounded-l-lg">Medication</th>
                      <th className="py-2.5 px-2">Dosage/Weight</th>
                      <th className="py-2.5 px-4 rounded-r-lg text-center">Schedule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-sans text-xs">
                    {medications.map((med) => {
                      const isConflict = med.isFlagged && !substituteApproved && !isRejected;
                      return (
                        <tr
                          key={med.name}
                          className={`transition-colors duration-200 ${
                            isConflict ? 'bg-amber-100/50 text-[#f57c00]' : 'text-slate-800'
                          }`}
                        >
                          <td className="py-4 px-4">
                            <p className={`font-bold ${isConflict ? 'text-[#f57c00]' : 'text-slate-800'}`}>
                              {med.name}
                            </p>
                            <p className="text-[10px] text-slate-500">{med.classification}</p>
                          </td>
                          <td className="py-4 px-2 font-mono font-bold">{med.dosage}</td>
                          <td className="py-4 px-4 text-center select-none">
                            <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono ${
                              isConflict
                                ? 'bg-amber-500/10 text-[#f57c00]'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {med.schedule}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Physician notes block */}
            <div className="mt-6 p-4 bg-[#f0f4f8] rounded-lg border border-[#dde3ea] flex items-start gap-3 select-none">
              <span className="material-symbols-outlined text-slate-400 text-[20px] shrink-0 mt-0.5">
                notes
              </span>
              <div>
                <p className="text-[9px] font-sans font-extrabold uppercase tracking-wider text-slate-400 mb-0.5">
                  Physician Orders & Notes
                </p>
                <p className="text-[12px] text-slate-600 italic leading-snug">
                  "Continue stable cardiac regimen. Monitor INR closely given new AFib management." — Dr. Budi (Cardiology)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Column 3: Copilot Clinical Decision support block */}
        <section className="col-span-12 lg:col-span-4 flex flex-col justify-between gap-5">
          <div className="bg-slate-900 text-white rounded-xl shadow-lg overflow-hidden flex-1 flex flex-col justify-between min-h-[440px]">
            {/* Copilot Header */}
            <div>
              <div className="p-4 bg-slate-950 flex items-center justify-between border-b border-slate-800 select-none">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#adc7ff]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    smart_toy
                  </span>
                  <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider">
                    Clinical Copilot
                  </h4>
                </div>
                <span className="bg-white/10 px-2 py-0.5 rounded text-[9px] font-sans font-bold text-[#adc7ff] uppercase">
                  v4.1-Pro
                </span>
              </div>

              {/* RAG Risk alert analysis report */}
              <div className="p-5 space-y-4">
                {isRejected ? (
                  <div className="p-4 bg-red-500/15 border border-red-500/30 rounded-lg text-center text-red-400 text-xs font-bold leading-normal">
                    <span className="material-symbols-outlined text-[24px] mb-1">block</span>
                    <p>PRESCRIPTION SAFELY REJECTED</p>
                    <p className="text-[10px] font-light text-slate-400 mt-1">Dispensing order blocked permanently.</p>
                  </div>
                ) : substituteApproved ? (
                  <div className="p-4 bg-teal-500/15 border border-teal-500/30 rounded-lg text-center text-[#8df5e4] text-xs font-bold leading-normal">
                    <span className="material-symbols-outlined text-[24px] mb-1">verified</span>
                    <p>SUBSTITUTION REGISTERED</p>
                    <p className="text-[10px] font-light text-slate-400 mt-1">Dispensing order safely optimized with Clopidogrel 75mg.</p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 mb-2 select-none">
                      <span className="material-symbols-outlined text-[#f57c00] text-[18px]">warning</span>
                      <h5 className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest">
                        Overlapping Interaction Risk
                      </h5>
                    </div>
                    <div className="bg-amber-500/10 border-l-4 border-[#f57c00] p-4 rounded-r-lg">
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="font-sans font-bold text-[#f57c00]">MODERATE DDI RISK</span>
                        <span className="bg-[#f57c00] text-white text-[9px] font-extrabold px-1.5 py-0.3 rounded-full uppercase">
                          TINGGI
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-slate-200 leading-relaxed font-semibold">
                        Drug-Drug: <strong className="text-white">Warfarin + Aspirin</strong>. Concurrent use increases hemorrhage risk significantly in patients over 65 years.
                      </p>
                    </div>
                  </div>
                )}

                {/* AI recommendation report */}
                {!isRejected && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center gap-2 select-none">
                      <span className="material-symbols-outlined text-[#70d8c8] text-[18px]">lightbulb</span>
                      <span className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest">
                        AI Recommendation
                      </span>
                    </div>
                    
                    {substituteApproved ? (
                      <p className="text-slate-300 leading-relaxed">
                        Clopidogrel acts as a validated alternate ADP receptor inhibitor. Daily bleeding risk reduced successfully by 38% under MOH clinical guidelines.
                      </p>
                    ) : (
                      <>
                        <p className="text-slate-200 leading-relaxed font-semibold">
                          Suggests clarification check with <span className="text-[#adc7ff] font-bold">Dr. Budi (Cardiology)</span> or immediate substitution from Aspirin to <span className="text-[#8df5e4] font-bold">Clopidogrel</span>.
                        </p>
                        <div className="flex items-center gap-2 bg-white/5 p-3 rounded-lg border border-white/10 select-none">
                          <span className="material-symbols-outlined text-[#70d8c8] text-[16px] shrink-0">
                            check_circle
                          </span>
                          <span className="text-[11px] text-slate-300 font-semibold">
                            Inventory Check: Clopidogrel 75mg ({substituteApproved ? 'Dispatched' : 'Stock Available: 420 Units'})
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Clinical triggers CTAs */}
            {!isRejected && (
              <div className="p-5 bg-slate-950/65 border-t border-slate-800 space-y-2.5">
                {!substituteApproved ? (
                  <button
                    onClick={handleApproveSubstitution}
                    className="w-full bg-[#1a73e8] hover:bg-[#005bbf] text-white py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 outline-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    Approve Substitution
                  </button>
                ) : (
                  <button
                    onClick={() => onViewChange('queue')}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 outline-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Return to Queue Dashboard
                  </button>
                )}

                {!substituteApproved && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleClarifyCallback}
                      className={`py-2.5 rounded-lg border font-sans font-bold text-[11px] uppercase tracking-wide flex items-center justify-center gap-1.5 transition-all outline-none ${
                        physicianClarified
                          ? 'border-[#006a5f] bg-[#006a5f]/10 text-teal-300'
                          : 'border-white/10 hover:border-white/20 hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">call</span>
                      {physicianClarified ? 'Clarified' : 'Clarify'}
                    </button>
                    <button
                      onClick={() => alert('Manual Override: Enter supervisor bypass security key (Simulated)')}
                      className="border border-white/10 hover:border-white/20 hover:bg-white/5 text-slate-300 py-2.5 rounded-lg font-sans font-bold text-[11px] uppercase tracking-wide flex items-center justify-center gap-1.5 transition-all outline-none"
                    >
                      <span className="material-symbols-outlined text-[14px]">edit</span>
                      Manual
                    </button>
                  </div>
                )}

                {!substituteApproved && (
                  <button
                    onClick={handleRejectPrescription}
                    className="w-full bg-[#e53935]/20 hover:bg-[#e53935] text-[#e53935] hover:text-white py-2.5 rounded-lg font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all outline-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">block</span>
                    Reject Prescription
                  </button>
                )}
              </div>
            )}
          </div>

          {/* KPI bottom margin report */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-[#dde3ea]">
            <h5 className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest mb-3.5">
              Dispensing Summary
            </h5>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#f0f4f8] p-3 rounded-lg">
                <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-0.5">
                  Est. Margin
                </p>
                <p className="font-sans font-extrabold text-[15px] text-slate-800">+$14.20 Gained</p>
              </div>
              <div className="bg-[#f0f4f8] p-3 rounded-lg">
                <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-0.5">
                  Turnaround Time
                </p>
                <p className="font-sans font-extrabold text-[15px] text-slate-800">2.4m Optimal</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Flashing Floating Action Button (FAB) */}
      <button
        onClick={handleApproveSubstitution}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#005bbf] hover:bg-[#1a73e8] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200 z-50 select-none animate-bounce"
        title="Approve Substitute"
      >
        <span className="material-symbols-outlined text-[24px]">bolt</span>
      </button>
    </div>
  );
}
