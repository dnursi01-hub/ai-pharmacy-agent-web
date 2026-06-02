import { FeedItem, QueueItem, Patient, InventoryItem, ProcurementOrder, VoiceSession, UserItem, RbacPermission, ChatMessage } from './types';

// Mock Patient Data
export const mockPatients: Patient[] = [
  {
    id: 'PX-44029-J',
    name: 'Sarah J. Miller',
    rmNumber: 'RM-2023-8841',
    age: 42,
    gender: 'Female',
    eGfr: 45,
    allergies: ['Penicillin'],
    currentMeds: ['Glyburide 5mg', 'Metoprolol 50mg', 'Lisinopril 10mg', 'Atorvastatin 20mg'],
    diagnoses: ['DM Type 2', 'Stage 3 Chronic Kidney Disease (CKD)', 'Essential Hypertension'],
    hbA1c: '7.8% ↑',
    creatinine: '1.4 mg/dL ↑',
    bloodPressure: '135/85 mmHg'
  },
  {
    id: 'PX-2024-047',
    name: 'Aditya Wijaya',
    rmNumber: 'RM-2023-8821',
    age: 65,
    gender: 'Male',
    eGfr: 58,
    allergies: ['Penicillin', 'Sulfa'],
    currentMeds: ['Amlodipine 5mg', 'Metformin 500mg', 'Atorvastatin 20mg', 'Aspirin 81mg', 'Warfarin 2mg'],
    diagnoses: ['Diabetes Mellitus Type 2', 'Atrial Fibrillation'],
    hbA1c: '7.8% ↑',
    creatinine: '1.1 mg/dL',
    bloodPressure: '135/85 mmHg'
  },
  {
    id: 'PX-9921-A',
    name: 'Robert D.',
    rmNumber: 'RM-88-23-41',
    age: 55,
    gender: 'Male',
    eGfr: 85,
    allergies: [],
    currentMeds: ['Ibuprofen 400mg', 'Warfarin 5mg'],
    diagnoses: ['Osteoarthritis', 'Deep Vein Thrombosis'],
    hbA1c: '5.8%',
    creatinine: '0.9 mg/dL',
    bloodPressure: '120/80 mmHg'
  }
];

export const mockFeedItems: FeedItem[] = [
  {
    id: '1',
    patientId: 'P-ID: #994021',
    priority: 'KRITIS',
    title: 'AI detected Penicillin Allergy Match for prescribed Amoxicillin.',
    subtitle: 'Found in history record: "2021-08-12 Acute Reaction"',
    timeAgo: '2m ago'
  },
  {
    id: '2',
    patientId: 'P-ID: #993188',
    priority: 'TINGGI',
    title: 'Potential Drug-Drug Interaction (DDI): Warfarin + Aspirin.',
    subtitle: 'Risk: Moderate GI Bleeding probability increased by 14%.',
    timeAgo: '8m ago'
  },
  {
    id: '3',
    patientId: 'P-ID: #994110',
    priority: 'NORMAL',
    title: 'Dosage optimization for Metformin recommended based on Renal Function.',
    subtitle: 'eGFR: 58 (Stable). Current dose aligns with ISO guidelines.',
    timeAgo: '15m ago'
  },
  {
    id: '4',
    patientId: 'P-ID: #992901',
    priority: 'TINGGI',
    title: 'Verification needed: Simvastatin 40mg co-prescription with Amlodipine.',
    subtitle: 'Limit Simvastatin to 20mg max per MIMS safety bulletin #2023-B.',
    timeAgo: '22m ago'
  }
];

export const mockQueueItems: QueueItem[] = [
  {
    rank: '#01',
    rxId: 'RX-882190',
    patientName: 'Aditya Wijaya',
    location: 'ICU-402 • Emergency',
    funding: 'Emergency',
    priority: 'KRITIS',
    mlScore: 98,
    waitTime: '03m 12s',
    urgencyWindow: '07m',
    status: 'Preparing',
    actionNeeded: true
  },
  {
    rank: '#02',
    rxId: 'RX-882195',
    patientName: 'Siti Aminah',
    location: 'Ward B-12 • BPJS',
    funding: 'BPJS',
    priority: 'TINGGI',
    mlScore: 84,
    waitTime: '12m 45s',
    urgencyWindow: '32m',
    status: 'Queued'
  },
  {
    rank: '#03',
    rxId: 'RX-882198',
    patientName: 'Budi Santoso',
    location: 'Outpatient • Umum',
    funding: 'Umum',
    priority: 'NORMAL',
    mlScore: 45,
    waitTime: '08m 10s',
    urgencyWindow: '1h 20m',
    status: 'Queued'
  },
  {
    rank: '#04',
    rxId: 'RX-882201',
    patientName: 'Linda Hartati',
    location: 'Ward A-05 • BPJS',
    funding: 'BPJS',
    priority: 'NORMAL',
    mlScore: 38,
    waitTime: '15m 55s',
    urgencyWindow: '2h 15m',
    status: 'Queued'
  }
];

export const mockInventoryItems: InventoryItem[] = [
  {
    id: '1',
    name: 'Atorvastatin',
    dosage: '20mg',
    form: 'Tab',
    category: 'Cardiovascular',
    coverage: 'FORNAS',
    insuranceLevel: 'JKN / BPJS',
    stockLevel: 1420,
    status: 'NORMAL'
  },
  {
    id: '2',
    name: 'Amoxicillin',
    dosage: '500mg',
    form: 'Cap',
    category: 'Anti-Infective',
    coverage: 'FORNAS',
    insuranceLevel: 'JKN / BPJS',
    stockLevel: 0,
    status: 'KRITIS'
  },
  {
    id: '3',
    name: 'Metformin',
    dosage: '850mg',
    form: 'Tab',
    category: 'Antidiabetic',
    coverage: 'FORNAS',
    insuranceLevel: 'JKN / BPJS',
    stockLevel: 45,
    status: 'TINGGI'
  },
  {
    id: '4',
    name: 'Lisinopril',
    dosage: '10mg',
    form: 'Tab',
    category: 'Cardiovascular',
    coverage: 'FORNAS',
    insuranceLevel: 'JKN / BPJS',
    stockLevel: 890,
    status: 'NORMAL'
  },
  {
    id: '5',
    name: 'Warfarin',
    dosage: '5mg',
    form: 'Tab',
    category: 'Hematologic',
    coverage: 'FORNAS',
    insuranceLevel: 'JKN / BPJS',
    stockLevel: 2,
    status: 'KRITIS'
  }
];

export const mockProcurementOrders: ProcurementOrder[] = [
  {
    id: 'REQ-24-081',
    medication: 'Amoxicillin 500mg',
    quantity: '5,000 units',
    source: 'AI Auto-Order',
    priority: 'CITO',
    status: 'Sent to Procurement',
    timestamp: 'Today, 08:30 AM',
    subtitle: 'Critical stock depleted'
  },
  {
    id: 'REQ-24-079',
    medication: 'Metformin 850mg',
    quantity: '2,000 units',
    source: 'Staff Manual',
    priority: 'Standard',
    status: 'Awaiting Approval',
    timestamp: 'Yesterday, 14:15 PM',
    subtitle: 'Low stock alert threshold'
  },
  {
    id: 'REQ-24-075',
    medication: 'Lisinopril 10mg',
    quantity: '1,000 units',
    source: 'AI Auto-Order',
    priority: 'Standard',
    status: 'Drafting',
    timestamp: 'Jan 12, 10:00 AM',
    subtitle: 'Optimized economic batch'
  }
];

export const mockVoiceSessions: VoiceSession[] = [
  {
    id: 'VS-001',
    patientName: 'Budi Santoso',
    rmNumber: 'RM 88-23-41',
    status: 'LIVE',
    type: 'Drug Inquiry',
    transcript: [
      {
        time: '09:41:02',
        text: 'Selamat pagi, saya ingin tanya dosis Amoxicillin yang harus saya minum.',
        isBot: false,
        metadata: 'Intent: drug_dosage_inquiry (99% Confidence)'
      },
      {
        time: '09:41:05',
        text: 'Selamat pagi Bapak Budi. Berdasarkan resep Anda, Amoxicillin 500mg diminum tiga kali sehari setelah makan. Apakah ada yang lain?',
        isBot: true,
        metadata: 'Status: Success'
      },
      {
        time: '09:41:35',
        text: 'Berapa dosis Amoxicillin yang harus saya minum setiap hari?',
        isBot: false,
        metadata: 'Streaming Now...'
      }
    ]
  },
  {
    id: 'VS-002',
    patientName: 'Siti Aminah',
    rmNumber: 'RM 45-12-09',
    status: 'COMPLETED',
    type: 'Queue Check',
    transcript: [
      {
        time: '09:30:11',
        text: 'Halo, saya mau cek nomor antrean resep saya atas nama Siti Aminah.',
        isBot: false,
        metadata: 'Intent: queue_check'
      },
      {
        time: '09:30:18',
        text: 'Halo Ibu Siti. Resep Anda saat ini berada di urutan nomor dua di antrean, dengan estimasi waktu tunggu sekitar dua belas menit. Kami akan mengabari Anda jika sudah siap diambil.',
        isBot: true,
        metadata: 'Status: Completed'
      }
    ]
  },
  {
    id: 'VS-003',
    patientName: 'Andi Wijaya',
    rmNumber: 'RM 31-90-55',
    status: 'ESCALATED',
    type: 'Complex Scheduling',
    transcript: [
      {
        time: '09:12:00',
        text: 'Apakah aman minum antibiotik ini bersamaan dengan obat jantung saya yang biasa?',
        isBot: false,
        metadata: 'Intent: drug_interaction_question'
      },
      {
        time: '09:12:10',
        text: 'Mohon tunggu sebentar Bapak Andi, saya mendeteksi adanya potensi interaksi yang memerlukan verifikasi manual dari apoteker kami. Saya sedang menghubungkan Anda ke apoteker penanggung jawab sekarang.',
        isBot: true,
        metadata: 'Status: Escalated to Pharmacist'
      }
    ]
  }
];

export const mockUsers: UserItem[] = [
  {
    id: 'JD',
    name: 'Dr. Jane Doe',
    email: 'jane.doe@pharmacore.ai',
    role: 'Pharmacist',
    department: 'Inpatient Pharmacy',
    lastLogin: 'Today, 09:42 AM',
    mfaActive: true,
    status: 'NORMAL'
  },
  {
    id: 'AS',
    name: 'Alex Smith',
    email: 'a.smith@pharmacore.ai',
    role: 'Admin',
    department: 'IT Operations',
    lastLogin: 'Yesterday, 04:15 PM',
    mfaActive: true,
    status: 'NORMAL'
  },
  {
    id: 'MW',
    name: 'Michael Wong',
    email: 'm.wong@audit.gov',
    role: 'Auditor',
    department: 'Compliance Dept',
    lastLogin: 'Oct 12, 2023',
    mfaActive: false,
    status: 'KRITIS'
  },
  {
    id: 'BS',
    name: 'Dr. Budi Santoso',
    email: 'budi.santoso@pharmacore.ai',
    role: 'Doctor',
    department: 'Cardiology',
    lastLogin: 'Today, 10:15 AM',
    mfaActive: true,
    status: 'NORMAL'
  }
];

export const mockRbacMatrix: RbacPermission[] = [
  {
    resource: 'Patient Data',
    description: 'PII & PHI Records',
    pharmacist: 'Full Write',
    admin: 'View Only',
    auditor: 'View Only',
    nurseExternal: 'No Access'
  },
  {
    resource: 'Prescription/Diagnosis',
    description: 'Clinical Orders',
    pharmacist: 'Full Write',
    admin: 'No Access',
    auditor: 'View Only',
    nurseExternal: 'View Only'
  },
  {
    resource: 'Audit Logs',
    description: 'Access History',
    pharmacist: 'View Only',
    admin: 'Full Write',
    auditor: 'Full Write',
    nurseExternal: 'No Access'
  }
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'ai',
    text: 'System ready. I have loaded context for Sarah J. Miller (RM-2023-8841). How can I assist with clinical validation today?',
    time: '2m ago'
  },
  {
    id: '2',
    sender: 'user',
    text: 'Does this patient have contraindications for Ibuprofen given their current eGFR and medical history?',
    time: '1m ago'
  },
  {
    id: '3',
    sender: 'ai',
    text: 'Based on the latest lab results (2024-05-12) and the OCI Autonomous Database clinical guidelines:',
    time: '0m ago',
    isAlert: true,
    alertTitle: 'CLINICAL ALERT: POTENTIAL CONTRAINDICATION',
    points: [
      "Renal Function: Patient's eGFR is 45 mL/min (Stage 3 CKD). NSAIDs like Ibuprofen are generally discouraged in patients with eGFR <60 due to risk of compounding acute kidney injury (AKI).",
      "Drug Interactions: No direct drug-drug interactions detected with current regimen, but the renal load and bleeding risk remain significant."
    ],
    sources: 'UpToDate Clinical Guidelines (2024), Patient Renal History (OCI Vault)',
    alternativesAvailable: true
  }
];
