import React, { useState, useEffect } from 'react';
import { mockVoiceSessions } from '../mockData';
import { VoiceSession } from '../types';

interface VoiceValidatorProps {
  onViewChange: (view: any, metadata?: any) => void;
  onAddLog: (message: string) => void;
}

export default function VoiceValidator({ onViewChange, onAddLog }: VoiceValidatorProps) {
  const [sessions, setSessions] = useState<VoiceSession[]>(mockVoiceSessions);
  const [activeSession, setActiveSession] = useState<VoiceSession>(mockVoiceSessions[0]);

  const [isPlaying, setIsPlaying] = useState(true);
  const [micMuted, setMicMuted] = useState(false);
  const [hasInjected, setHasInjected] = useState(false);

  useEffect(() => {
    // If we change sessions, reset state
    setHasInjected(false);
    setIsPlaying(true);
  }, [activeSession]);

  const handleApproveAndInject = () => {
    onAddLog(`Voice verified and injected therapeutic swaps for Session ${activeSession.id}`);
    setHasInjected(true);
    alert(`Biometric consensus achieved and certified!\n\n• Audio signature matched with registrar profile.\n• Transcribed swap (Aspirin -> Clopidogrel) pushed live.\n• Legal audio audit file saved permanently: MD_CALL_${activeSession.id}.WAV`);
  };

  const handleToggleState = () => {
    setIsPlaying((prev) => !prev);
    onAddLog(`Toggled transcription audio feed for session ${activeSession.id}`);
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Header and Smart Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1 select-none">
            <span>Verify Centre</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-semibold">Voice Validator Engine</span>
          </div>
          <h3 className="text-md font-bold text-[#0d47a1]">Clinical Voice Agent Validation</h3>
          <p className="text-slate-500 text-xs mt-0.5 font-sans leading-none">
            Gemini Live-transcribed clinical agreement audio captures and biometric physician verification
          </p>
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-3 bg-white p-2.5 px-4 rounded-xl shadow-sm border border-[#dde3ea] select-none self-start sm:self-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-[#008678] animate-pulse"></div>
          <span className="text-xs font-sans font-bold text-slate-600">Voice Gate connected (98.2k samples/sec)</span>
        </div>
      </div>

      {/* Screen Split Layout */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Active Calls Sessions Directory */}
        <div className="col-span-12 lg:col-span-4 flex flex-col justify-between">
          <div className="bg-white rounded-xl shadow-sm border-t-4 border-[#005bbf] flex-grow flex flex-col justify-between overflow-hidden">
            <div>
              <div className="p-4 border-b border-[#dde3ea] flex justify-between items-center select-none bg-slate-50/50">
                <h4 className="font-sans font-bold text-xs text-[#0d47a1] uppercase tracking-wider flex items-center gap-2">
                  <span className="material-symbols-outlined">network_check</span> Active verify Channels
                </h4>
                <span className="bg-[#eef4ff] text-[#0d47a1] px-2 py-0.5 rounded text-[9px] font-mono font-bold">
                  2 CHANNELS ACTIVE
                </span>
              </div>

              {/* Sessions list */}
              <div className="divide-y divide-[#dde3ea]">
                {sessions.map((ses) => {
                  const isCur = ses.id === activeSession.id;
                  const isActive = ses.status === 'Active';
                  const isPending = ses.status === 'Verification Pending';

                  let statusBadge = 'bg-[#008678] text-white';
                  if (isPending) {
                    statusBadge = 'bg-[#e53935] text-white';
                  } else if (ses.status === 'Recording') {
                    statusBadge = 'bg-slate-400 text-white';
                  }

                  return (
                    <div
                      key={ses.id}
                      onClick={() => setActiveSession(ses)}
                      className={`p-4 cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                        isCur ? 'bg-[#1a73e8]/5 border-l-4 border-[#005bbf]' : 'hover:bg-slate-50 border-l-4 border-transparent'
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className={`w-9 h-9 rounded-full ${isCur ? 'bg-[#005bbf]/15 text-[#005bbf]' : 'bg-slate-100 text-slate-500'} flex items-center justify-center flex-shrink-0`}>
                          <span className="material-symbols-outlined text-[18px]">
                            {isActive ? 'phone_in_talk' : 'call_received'}
                          </span>
                        </div>
                        <div>
                          <p className="font-sans font-bold text-xs text-slate-900">{ses.doctorName}</p>
                          <p className="text-[10px] text-[slate-500] font-medium leading-none mt-1">{ses.department} • Patient: {ses.patientName}</p>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1.5 flex-shrink-0 select-none">
                        <span className="text-[9px] font-mono text-slate-400 font-bold">{ses.duration}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-sans font-extrabold uppercase tracking-tight ${statusBadge}`}>
                          {ses.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick dial actions bottom widget */}
            <div className="p-4 bg-slate-50 border-t select-none font-sans">
              <button
                onClick={() => alert('Initiating secure outgoing clinical call to Oncology/Cardiology block (Simulated)')}
                className="w-full bg-white border border-[#dde3ea] hover:bg-slate-50 text-slate-600 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 outline-none active:scale-[0.98] transition-all"
              >
                <span className="material-symbols-outlined text-[#005bbf] text-[16px]">add_call</span> Outgoing Dial Queue
              </button>
            </div>
          </div>
        </div>

        {/* Center Column: Interactive Call workspace */}
        <section className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Audio stream panel */}
          <div className="md:col-span-8 flex flex-col h-[520px] bg-slate-900 rounded-xl shadow-xl border border-slate-800 overflow-hidden">
            {/* Call title header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between select-none">
              <div className="flex items-center gap-2.5 text-white">
                <span className="material-symbols-outlined text-[#adc7ff]">mic</span>
                <span className="font-sans font-bold text-xs uppercase tracking-wider">
                  Voice Transcriber Feed <span className="ml-2 px-1.5 py-0.5 bg-[#4a148c] text-[9px] rounded font-mono text-[#e1bee7]">Gemini Live API</span>
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMicMuted((prev) => !prev);
                    onAddLog(`Muted active channel: ${activeSession.id}`);
                  }}
                  className={`p-1 text-xs font-sans rounded border font-bold flex items-center gap-1 ${
                    micMuted ? 'bg-red-500/20 text-red-300 border-red-500/40' : 'text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">{micMuted ? 'mic_off' : 'mic'}</span>
                  {micMuted ? 'MUTED' : 'LIVE'}
                </button>
              </div>
            </div>

            {/* Live streaming jumping audio waves (SVG bars) */}
            <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between select-none p-5 h-20 shrink-0">
              <span className="font-sans font-bold text-[10px] text-slate-500 uppercase tracking-widest">
                Decibels (dB) Level
              </span>
              <div className="flex items-end gap-1.5 h-full">
                <div className={`w-1.5 bg-[#1a73e8] rounded-t waveform-bar-0 ${isPlaying ? 'pulse-waveform-1' : 'h-2'}`}></div>
                <div className={`w-1.5 bg-[#1a73e8] rounded-t waveform-bar-1 ${isPlaying ? 'pulse-waveform-2' : 'h-1'}`}></div>
                <div className={`w-1.5 bg-[#adc7ff] rounded-t waveform-bar-2 ${isPlaying ? 'pulse-waveform-3' : 'h-3'}`}></div>
                <div className={`w-1.5 bg-[#1a73e8] rounded-t waveform-bar-3 ${isPlaying ? 'pulse-waveform-4' : 'h-4'}`}></div>
                <div className={`w-1.5 bg-[#adc7ff] rounded-t waveform-bar-4 ${isPlaying ? 'pulse-waveform-1' : 'h-1'}`}></div>
                <div className={`w-1.5 bg-[#1a73e8] rounded-t waveform-bar-5 ${isPlaying ? 'pulse-waveform-3' : 'h-2'}`}></div>
                <div className={`w-1.5 bg-[#1a73e8] rounded-t waveform-bar-0 ${isPlaying ? 'pulse-waveform-2' : 'h-4'}`}></div>
                <div className={`w-1.5 bg-[#adc7ff] rounded-t waveform-bar-1 ${isPlaying ? 'pulse-waveform-4' : 'h-1'}`}></div>
              </div>
            </div>

            {/* Live stream scrolling dialogue transcript */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar text-xs leading-relaxed font-sans bg-slate-900/40">
              <div className="flex gap-3">
                <span className="font-extrabold text-[#70d8c8] uppercase tracking-wide shrink-0 font-mono">Pharmacist:</span>
                <span className="text-[#e2e8f0]">"Halo Dokter Indah, regarding patient Aditya Wijaya, you prescribed Aspirin 81mg and Warfarin 2mg in the outpatient block. Since he has Stage 3 CKD with a creatinine of 1.7, is it safe to substitute?"</span>
              </div>
              <div className="flex gap-3 border-t border-slate-800/60 pt-3">
                <span className="font-extrabold text-[#adc7ff] uppercase tracking-wide shrink-0 font-mono">Dr. Indah:</span>
                <span className="text-[#94a3b8] italic">"Ah ya, regarding the high bleeding hazard right. We should substitute. Please swap Aspirin with Cefadroxil or Clopidogrel 75mg. Track his creatinine closely on ward file. Thank you for flagging!"</span>
              </div>
              <div className="flex gap-3 border-t border-slate-800/60 pt-3">
                <span className="font-extrabold text-[#70d8c8] uppercase tracking-wide shrink-0 font-mono">Pharmacist:</span>
                <span className="text-[#e2e8f0]">"Understood Dok. I will swap to Clopidogrel 75mg and push the updated prescription status live. Thank you!"</span>
              </div>
            </div>

            {/* Transcription Controls */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-between items-center select-none font-mono text-[10px]">
              <span className="text-slate-500 font-bold uppercase">AUDIO AUDIT NO: AUD-SES-9921-A</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleToggleState}
                  className="px-3 py-1.5 bg-[#1a73e8]/20 text-[#adc7ff] rounded hover:bg-[#1a73e8]/30 font-bold"
                >
                  {isPlaying ? 'PAUSE STREAM' : 'PLAY STREAM'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Speaker authentication guard matrix */}
          <div className="md:col-span-4 flex flex-col justify-between gap-5 h-full">
            {/* Biometrics checking Card */}
            <div className="bg-white rounded-xl shadow-sm border border-[#dde3ea] p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 select-none border-b border-slate-50 pb-2">
                  <span className="material-symbols-outlined text-[#0d47a1]">security</span>
                  <h4 className="font-sans font-bold text-xs text-slate-700 uppercase tracking-wider">
                    Consensus Auth Guard
                  </h4>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#eef4ff] p-3 rounded-lg border border-[#dde2f4] select-none text-center">
                    <p className="text-[10px] text-slate-500 font-sans font-bold uppercase tracking-widest mb-1">Voice Biometrics Match</p>
                    <div className="flex items-center justify-center gap-1">
                      <span className="material-symbols-outlined text-[#006a5f] text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                      <span className="font-sans font-extrabold text-[#006a5f] text-md">98.4% Match</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-2 leading-relaxed">
                    <div className="flex justify-between items-center border-b border-dashed border-slate-100 pb-1 font-sans">
                      <span className="text-slate-500 font-semibold">Matched Profile</span>
                      <span className="font-mono text-slate-800 font-bold">Dr. Indah, Sp.JP</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-dashed border-slate-100 pb-1 font-sans">
                      <span className="text-slate-500 font-semibold">Hospital NPI</span>
                      <span className="font-mono text-slate-800 font-bold">1190204 (Active)</span>
                    </div>
                    <div className="flex justify-between items-center font-sans">
                      <span className="text-slate-500 font-semibold">Verified Device</span>
                      <span className="font-mono text-[#006a5f] font-bold">VOIP_CISCO_2910</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Extraction updates indicator */}
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="bg-[#f0f4f8] p-3 rounded-lg mb-4 select-none text-xs">
                  <p className="text-[10px] text-slate-400 font-sans font-bold uppercase tracking-wider mb-1.5">Action Extract</p>
                  <div className="flex items-center gap-1 text-slate-800 font-semibold">
                    <span className="material-symbols-outlined text-[#005bbf] text-[16px]">swap_vert</span>
                    Swap: Aspirin 81mg → Clopidogrel 75mg QD
                  </div>
                </div>

                {hasInjected ? (
                  <div className="bg-[#008678]/10 border border-[#008678]/25 p-3 rounded-lg text-center text-[#008678] text-[11px] font-sans font-bold">
                    <span className="material-symbols-outlined text-[18px] mb-0.5">verified_user</span>
                    <p>RECORDS INJECTED & INKED</p>
                  </div>
                ) : (
                  <button
                    onClick={handleApproveAndInject}
                    className="w-full bg-[#101c29] hover:bg-slate-800 text-white font-sans font-bold py-3.5 rounded-lg border-2 border-slate-900 transition-all active:scale-[0.98] outline-none flex items-center justify-center gap-2 uppercase tracking-wider text-[11px]"
                  >
                    <span className="material-symbols-outlined text-[16px]">how_to_reg</span> Approve and Inject Swaps
                  </button>
                )}
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="bg-[#eef4ff] p-4 rounded-xl border border-[#dde2f4] select-none font-sans text-xs">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Signature Metrics</span>
              <div className="flex justify-between items-center text-slate-700 font-semibold">
                <span>Trust Score:</span>
                <span className="text-[#008678] font-bold">10/10 Excellent</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
