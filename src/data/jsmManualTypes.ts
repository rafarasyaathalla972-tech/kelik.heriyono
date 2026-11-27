export type JsmZone =
  | 'Wet End & Vat'
  | 'Forming & Felt'
  | 'Press Section'
  | 'Yankee & Creping'
  | 'Reeling & Finishing';

export interface JsmMachineMeta {
  documentCode: string;
  revision: string;
  effectiveDate: string;
  companyName: string;
  approvedByTitle: string;
  approvedByName: string;
  machineBrand: string;
  machineOrigin: string;
  machineModel: string;
  machineClass: string;
  plantUnits: string;
  shiftTargetKg: number;
  documentTitle: string;
  subtitle: string;
  badgePhotoUrl: string;
  machinePhotoUrl: string;
}

export interface JsmSpecRow {
  category: string;
  parameter: string;
  standardValue: string;
  tolerance: string;
  remarks: string;
}

export interface JsmProcessStage {
  id: string;
  stageNumber: number;
  code: string;
  name: string;
  zone: JsmZone;
  picRole: string;
  functionSummary: string;
  workingMechanism: string;
  targetParameters: { label: string; value: string; unit?: string }[];
  routineChecks: string[];
  safetyWarning: string;
  /** Normalized canvas position (0..1) for click-to-inspect in interactive animation */
  hotspot: { x: number; y: number };
}

export interface JsmSopDocument {
  code: string;
  title: string;
  category: 'Pre-Start' | 'Start-Up' | 'Operasi Normal' | 'Turn-Up' | 'Shutdown & Wash' | 'Emergency';
  picRole: string;
  estimatedDuration: string;
  objective: string;
  ppeRequired: string[];
  prerequisites: string[];
  steps: {
    stepNo: number;
    action: string;
    verification: string;
    critical?: boolean;
  }[];
  prohibitions: string[];
}

export interface JsmWorkInstruction {
  code: string;
  title: string;
  station: string;
  targetRole: string;
  frequency: string;
  toolsRequired: string[];
  steps: string[];
  acceptanceStandard: string;
}

export type SparepartCriticality = 'KRITIKAL' | 'NON-KRITIKAL';

export interface JsmSparepartItem {
  partCode: string;
  partName: string;
  section: string;
  technicalSpec: string;
  criticality: SparepartCriticality;
  leadTime: string;
  minStock: string;
  estimatedLife: string;
  wearSymptom: string;
  replacementAction: string;
}

export interface JsmTroubleshootingItem {
  id: string;
  stageOrder: number;
  stageName:
    | '1. Approach Flow & Stock Vat'
    | '2. Cylinder Mould & Couch Roll'
    | '3. Double Felt (Atas & Bawah) & Press'
    | '4. Yankee Dryer & Sistem Steam'
    | '5. Creping Doctor Blade'
    | '6. Pope Reel & Produk Akhir Jumbo Roll';
  severity: 'Tinggi' | 'Sedang';
  symptom: string;
  rootCauses: string[];
  immediateActions: string[];
  preventiveMeasures: string;
}
