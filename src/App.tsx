import React, { useState } from 'react';
import { AppView } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CommandCenter from './components/CommandCenter';
import AICopilot from './components/AICopilot';
import QueueManagement from './components/QueueManagement';
import PrescriptionDetail from './components/PrescriptionDetail';
import OCRProcessing from './components/OCRProcessing';
import InventoryManagement from './components/InventoryManagement';
import VoiceValidator from './components/VoiceValidator';
import RbacSettings from './components/RbacSettings';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('command-center');
  const [viewMetadata, setViewMetadata] = useState<any>({});
  const [logs, setLogs] = useState<string[]>([]);
  const [globalSearch, setGlobalSearch] = useState('');

  // Handle addition of secure transaction logs
  const handleAddLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `[${timestamp}] ${message}`]);
  };

  const handleClearLogs = () => {
    setLogs([]);
    handleAddLog('Clinical audit console logs cleared successfully');
  };

  const handleViewChange = (view: AppView, metadata: any = {}) => {
    setCurrentView(view);
    setViewMetadata(metadata);
  };

  // Dispatch searches to the dynamic AI Copilot or Patient Review workspace
  const handleSearchSubmit = (term: string) => {
    setGlobalSearch(term);
    if (!term.trim()) return;

    handleAddLog(`Global search triggered for index query: "${term}"`);
    // Redirect context to AI Copilot or specific profile review
    const searchLower = term.toLowerCase().trim();
    if (searchLower.includes('aditya') || searchLower.includes('8821') || searchLower.includes('47')) {
      handleViewChange('prescription-review', { patientId: 'PX-2024-047' });
    } else if (searchLower.includes('sarah') || searchLower.includes('8841') || searchLower.includes('miller')) {
      handleViewChange('prescription-review', { patientId: 'PX-44029-J' });
    } else {
      handleViewChange('ai-copilot', { searchFilter: term });
    }
  };

  // Determine current active view title for clinical Header
  let headerTitle = 'Command Center';
  if (currentView === 'ai-copilot') headerTitle = 'AI Copilot Workspace';
  else if (currentView === 'queue-management') headerTitle = 'Smart Queue Manager';
  else if (currentView === 'prescription-review') headerTitle = 'Clinical Prescription Review';
  else if (currentView === 'ocr-processing') headerTitle = 'Prescription Digitization Pipeline';
  else if (currentView === 'inventory-management') headerTitle = 'Inventory Alternatives';
  else if (currentView === 'voice-validator') headerTitle = 'Clinical Voice Agent Validator';
  else if (currentView === 'rbac-settings') headerTitle = 'IAM Security & Overrides';

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#f8fbff] text-slate-800">
      {/* Clinician Hub Sidebar Left Deck */}
      <Sidebar
        currentView={currentView}
        onViewChange={handleViewChange}
        onAddLog={handleAddLog}
      />

      {/* Main clinical frame section */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clinician Global Header Area */}
        <Header
          currentView={currentView}
          pharmacistName="Ahmad Rosadi, S.Farm"
          avatarUrl="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150"
          onSearch={handleSearchSubmit}
          onViewChange={handleViewChange}
        />

        {/* Dynamic Display Workspace Canvas */}
        <main className="flex-1 p-6 overflow-y-auto max-w-[1700px] w-full mx-auto">
          {currentView === 'command-center' && (
            <CommandCenter onViewChange={handleViewChange} onAddLog={handleAddLog} />
          )}

          {currentView === 'ai-copilot' && (
            <AICopilot
              initialTab={viewMetadata.activeTab || 'query'}
              searchFilter={viewMetadata.searchFilter || ''}
              onViewChange={handleViewChange}
              onAddLog={handleAddLog}
            />
          )}

          {currentView === 'queue-management' && (
            <QueueManagement onViewChange={handleViewChange} onAddLog={handleAddLog} />
          )}

          {currentView === 'prescription-review' && (
            <PrescriptionDetail
              patientId={viewMetadata.patientId}
              caseId={viewMetadata.caseId}
              rxId={viewMetadata.rxId}
              onViewChange={handleViewChange}
              onAddLog={handleAddLog}
            />
          )}

          {currentView === 'ocr-processing' && (
            <OCRProcessing onViewChange={handleViewChange} onAddLog={handleAddLog} />
          )}

          {currentView === 'inventory-management' && (
            <InventoryManagement onViewChange={handleViewChange} onAddLog={handleAddLog} />
          )}

          {currentView === 'voice-validator' && (
            <VoiceValidator onViewChange={handleViewChange} onAddLog={handleAddLog} />
          )}

          {currentView === 'rbac-settings' && (
            <RbacSettings
              logs={logs}
              onClearLogs={handleClearLogs}
              onAddLog={handleAddLog}
            />
          )}
        </main>
      </div>
    </div>
  );
}
