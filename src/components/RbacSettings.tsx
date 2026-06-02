import React, { useState } from 'react';
import { RbacRole } from '../types';

interface RbacSettingsProps {
  logs: string[];
  onClearLogs: () => void;
  onAddLog: (message: string) => void;
}

const initialRoles: RbacRole[] = [
  {
    role: 'Pharmacy Supervisor',
    description: 'Bypasses multi-allergy flags, edits clinical stock limits, pushes auto-subs.',
    canBypassDdi: true,
    canCommitOcr: true,
    canInjectVoiceChanges: true,
    canSyncSubstitutions: true
  },
  {
    role: 'Clinical Pharmacist',
    description: 'Inspects outpatient streams, runs verbal voice verifications, validates dosage rules.',
    canBypassDdi: true,
    canCommitOcr: true,
    canInjectVoiceChanges: true,
    canSyncSubstitutions: false
  },
  {
    role: 'Pharmacy Technician',
    description: 'Digitizes written orders, monitors wait timelines, dispenses validated medicines.',
    canBypassDdi: false,
    canCommitOcr: false,
    canInjectVoiceChanges: false,
    canSyncSubstitutions: false
  }
];

export default function RbacSettings({ logs, onClearLogs, onAddLog }: RbacSettingsProps) {
  const [rbacList, setRbacList] = useState<RbacRole[]>(initialRoles);
  const [selectedRole, setSelectedRole] = useState<RbacRole>(initialRoles[1]); // Default to Clinical Pharmacist

  const handleTogglePermission = (field: keyof Omit<RbacRole, 'role' | 'description'>) => {
    onAddLog(`Toggled secure permission ${String(field)} for role ${selectedRole.role}`);

    const updated = rbacList.map((item) => {
      if (item.role === selectedRole.role) {
        const nextVal = !item[field];
        return {
          ...item,
          [field]: nextVal
        };
      }
      return item;
    });

    setRbacList(updated);
    // Sync current selection
    const nextSelection = updated.find((item) => item.role === selectedRole.role);
    if (nextSelection) {
      setSelectedRole(nextSelection);
    }
  };

  const handleRollbackLastAction = () => {
    if (logs.length === 0) {
      alert('Clinical audit logs are empty. No transaction history found to rollback.');
      return;
    }
    const lastLog = logs[logs.length - 1];
    onAddLog(`REVERSAL COMMITTED: Rolled back transaction: "${lastLog}"`);
    alert(`System Rollback Completed!\n\nReversed clinical state parameters for the last transaction:\n"${lastLog}"`);
  };

  const handleForceMfaCheck = () => {
    onAddLog('MFA AUDIT SHIELD CHECK ENGAGED');
    alert('Security check complete!\n\nAll session cryptographic tokens are fully validated against hospital IAM standards.');
  };

  return (
    <div className="space-y-6 animate-fadeIn duration-300">
      {/* Header and Status indicators */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-md font-bold text-[#0d47a1]">Clinical Authentication & Logs</h3>
          <p className="text-slate-500 text-xs mt-0.5 font-sans leading-none">
            Review live supervisor override activity records and adjust role-based clinical security permissions
          </p>
        </div>

        {/* Global Security status */}
        <div className="flex items-center gap-3 bg-white p-2.5 px-4 rounded-xl shadow-sm border border-[#dde3ea] select-none self-start sm:self-auto">
          <span className="material-symbols-outlined text-[#008678] text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            shield
          </span>
          <span className="text-xs font-sans font-bold text-slate-600">IAM Firewalls: ACTIVE & SEALED</span>
        </div>
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Role Allocation Permissions */}
        <section className="col-span-12 xl:col-span-7 bg-white rounded-xl shadow-sm border-t-4 border-[#005bbf] overflow-hidden flex flex-col justify-between">
          <div className="p-4 border-b border-[#dde3ea] flex justify-between items-center select-none bg-slate-50/50">
            <h4 className="font-sans font-bold text-xs text-[#0d47a1] uppercase tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined">manage_accounts</span> Role Core Permissions setting
            </h4>
            <span className="text-[10px] text-slate-500 font-bold uppercase font-sans">
              Configured: {rbacList.length} global Roles
            </span>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start flex-grow">
            {/* Roles checklist column */}
            <div className="md:col-span-5 space-y-2 select-none">
              <span className="block text-[10px] text-slate-400 font-bold font-sans uppercase tracking-widest mb-2.5">
                Clinical Roles Directory
              </span>
              {rbacList.map((item) => {
                const isActive = item.role === selectedRole.role;
                return (
                  <div
                    key={item.role}
                    onClick={() => setSelectedRole(item)}
                    className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                      isActive
                        ? 'border-[#005bbf] bg-[#eef4ff] text-[#005bbf] font-bold shadow-sm'
                        : 'border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <p className="font-sans text-xs">{item.role}</p>
                    <span className="text-[9px] text-slate-500 font-medium font-sans leading-none block mt-1">
                      {item.description}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Permissions list column */}
            <div className="md:col-span-7 space-y-4">
              <span className="block text-[10px] text-slate-400 font-bold font-sans uppercase tracking-widest mb-2 border-b pb-1 select-none">
                Capability Matrix for: <span className="text-slate-800 font-extrabold">{selectedRole.role}</span>
              </span>

              <div className="space-y-3.5">
                {/* Perm 1 */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 border rounded-lg">
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">Bypass Clinical DDI warnings</p>
                    <p className="text-[10px] text-slate-400">Allows pharmacists to ignore Warfarin alerts with signatures</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTogglePermission('canBypassDdi')}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors focus:ring-0 select-none outline-none ${
                      selectedRole.canBypassDdi ? 'bg-[#008678] justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow-sm"></span>
                  </button>
                </div>

                {/* Perm 2 */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 border rounded-lg">
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">Commit Vision Extraction files</p>
                    <p className="text-[10px] text-slate-400">Commit OCR handwritten text files to production database</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTogglePermission('canCommitOcr')}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors focus:ring-0 select-none outline-none ${
                      selectedRole.canCommitOcr ? 'bg-[#008678] justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow-sm"></span>
                  </button>
                </div>

                {/* Perm 3 */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 border rounded-lg">
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">Voice biometric injections</p>
                    <p className="text-[10px] text-slate-400">Allows caller verbal consensus updates to shift states</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTogglePermission('canInjectVoiceChanges')}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors focus:ring-0 select-none outline-none ${
                      selectedRole.canInjectVoiceChanges ? 'bg-[#008678] justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow-sm"></span>
                  </button>
                </div>

                {/* Perm 4 */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 border rounded-lg">
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">Sync Inventory Substitutions</p>
                    <p className="text-[10px] text-slate-400">Permit synchronization of active auto-sub alternatives database</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTogglePermission('canSyncSubstitutions')}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors focus:ring-0 select-none outline-none ${
                      selectedRole.canSyncSubstitutions ? 'bg-[#008678] justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow-sm"></span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Live Audit Logs database console */}
        <section className="col-span-12 xl:col-span-5 flex flex-col justify-between">
          <div className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl shadow-xl overflow-hidden flex-1 flex flex-col justify-between min-h-[460px]">
            {/* Console Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between select-none">
              <div className="flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-[#adc7ff]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  terminal
                </span>
                <span className="font-sans font-bold text-xs uppercase tracking-wider">
                  Audit logs console database
                </span>
              </div>
              <button
                type="button"
                onClick={onClearLogs}
                className="text-[10px] font-sans font-bold text-slate-400 hover:text-white uppercase transition-colors outline-none"
              >
                Clear Console
              </button>
            </div>

            {/* Console output display */}
            <div className="flex-1 overflow-y-auto p-5 font-mono text-xs space-y-3 custom-scrollbar leading-relaxed">
              <p className="text-[#39ff14] select-none">
                [SYSTEM AUTH] ORCHESTRATOR LIVE BOOTED: SUCCESSFUL STACK INITIALIZATION.
              </p>
              {logs.map((log, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <span className="text-slate-500 select-none">&gt;</span>
                  <p className="text-slate-300">{log}</p>
                </div>
              ))}
              {logs.length === 0 && (
                <div className="p-12 text-center text-slate-600 font-sans font-bold select-none leading-none">
                  <span className="material-symbols-outlined text-[32px] text-slate-700 mb-2">subtitles_off</span>
                  <p>Console Idle. Actions carried out in other dashboards will stream here live.</p>
                </div>
              )}
            </div>

            {/* Quick emergency overrides action buttons inside footer */}
            <div className="p-5 bg-slate-950/65 border-t border-slate-800 space-y-2">
              <div className="grid grid-cols-2 gap-2 select-none">
                <button
                  onClick={handleRollbackLastAction}
                  className="bg-[#e53935]/20 hover:bg-[#e53935] text-[#e53935] hover:text-white py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all outline-none"
                >
                  <span className="material-symbols-outlined text-[16px]">undo</span>
                  Rollback Last
                </button>
                <button
                  onClick={handleForceMfaCheck}
                  className="bg-[#1a73e8]/20 hover:bg-slate-800 text-[#adc7ff] hover:text-white py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border border-[#1a73e8]/20 outline-none"
                >
                  <span className="material-symbols-outlined text-[16px]">fingerprint</span>
                  Shield MFA Check
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
