/**
 * Shared types for PharmaCore AI Clinical Command center application.
 */

export type AppView =
  | 'login'
  | 'command-center'
  | 'ai-copilot'
  | 'queue'
  | 'queue-management'
  | 'ocr-processing'
  | 'inventory'
  | 'inventory-management'
  | 'voice-agent'
  | 'voice-validator'
  | 'system-settings'
  | 'rbac-settings'
  | 'prescription-review';

export interface RbacRole {
  role: string;
  description: string;
  canBypassDdi: boolean;
  canCommitOcr: boolean;
  canInjectVoiceChanges: boolean;
  canSyncSubstitutions: boolean;
}

export interface FeedItem {
  id: string;
  patientId: string;
  priority: 'KRITIS' | 'TINGGI' | 'NORMAL';
  title: string;
  subtitle: string;
  timeAgo: string;
}

export interface QueueItem {
  rank: string;
  rxId: string;
  patientName: string;
  location: string;
  funding: 'Emergency' | 'BPJS' | 'Umum';
  priority: 'KRITIS' | 'TINGGI' | 'NORMAL';
  mlScore: number;
  waitTime: string;
  urgencyWindow: string;
  status: 'Preparing' | 'Queued' | 'Ready' | 'Processing' | 'Awaiting Review' | 'OCR Scan';
  actionNeeded?: boolean;
}

export interface Patient {
  id: string;
  name: string;
  rmNumber: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  eGfr: number;
  allergies: string[];
  currentMeds: string[];
  diagnoses: string[];
  hbA1c: string;
  creatinine: string;
  bloodPressure: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  dosage: string;
  form: string;
  category: string;
  coverage: string;
  insuranceLevel: string;
  stockLevel: number;
  status: 'NORMAL' | 'KRITIS' | 'TINGGI';
}

export interface ProcurementOrder {
  id: string;
  medication: string;
  quantity: string;
  source: string;
  priority: 'CITO' | 'Standard';
  status: string;
  timestamp: string;
  subtitle: string;
}

export interface VoiceSession {
  id: string;
  patientName: string;
  rmNumber: string;
  status: 'LIVE' | 'COMPLETED' | 'ESCALATED';
  type: string;
  transcript: {
    time: string;
    text: string;
    isBot: boolean;
    metadata?: string;
  }[];
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  role: 'Pharmacist' | 'Admin' | 'Auditor' | 'Doctor';
  department: string;
  lastLogin: string;
  mfaActive: boolean;
  status: 'NORMAL' | 'KRITIS';
}

export interface RbacPermission {
  resource: string;
  description: string;
  pharmacist: 'Full Write' | 'View Only' | 'No Access';
  admin: 'Full Write' | 'View Only' | 'No Access';
  auditor: 'Full Write' | 'View Only' | 'No Access';
  nurseExternal: 'Full Write' | 'View Only' | 'No Access';
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  isAlert?: boolean;
  alertTitle?: string;
  points?: string[];
  sources?: string;
  alternativesAvailable?: boolean;
}
