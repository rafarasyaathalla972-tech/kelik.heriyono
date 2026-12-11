export type StockPrepZone =
  | 'Pulping & Cleaning'
  | 'Deinking & Screening'
  | 'Thickening & Refining'
  | 'Blending & CRC Control'
  | 'Approach System'
  | 'PM JSM Cylinder Mould';

export interface StockPrepManualMeta {
  documentCode: string;
  revision: string;
  effectiveDate: string;
  companyName: string;
  approvedByTitle: string;
  approvedByName: string;
  stockPrepBrand: string;
  stockPrepOrigin: string;
  pmBrand: string;
  pmModel: string;
  pmClass: string;
  targetProduct: string;
  shiftTargetKg: number;
  documentTitle: string;
  subtitle: string;
  blueprintPhotoUrl: string;
  jsmBadgePhotoUrl: string;
  jsmMachinePhotoUrl: string;
}

export interface StockPrepStandardParam {
  equipmentCode: string;
  unitName: string;
  zone: StockPrepZone;
  consistencyPct: string;
  flowOrCapacity: string;
  headOrPressure: string;
  motorPower: string;
  tissueStandardNote: string;
}

export interface StockPrepFlowNode {
  id: string;
  stepNo: number;
  code: string;
  title: string;
  zone: StockPrepZone;
  picRole: string;
  feedFrom: string;
  dischargeTo: string;
  functionSummary: string;
  workingPrinciple: string;
  standardParams: { label: string; value: string }[];
  operatorChecks: string[];
  safetyWarning: string;
  hotspot: { x: number; y: number };
}

export interface StockPrepSop {
  code: string;
  title: string;
  category: 'Pre-Start' | 'Pulping & Screening' | 'Refining & Kimia' | 'Approach Flow' | 'White Water & Broke' | 'Shutdown & LOTO';
  picRole: string;
  duration: string;
  objective: string;
  ppeRequired: string[];
  steps: {
    no: number;
    action: string;
    verification: string;
    critical?: boolean;
  }[];
  prohibitions: string[];
}

export interface StockPrepWorkInstruction {
  code: string;
  title: string;
  station: string;
  targetRole: string;
  frequency: string;
  tools: string[];
  steps: string[];
  acceptanceStandard: string;
}

export interface StockPrepSparepart {
  partCode: string;
  partName: string;
  unitSection: string;
  spec: string;
  criticality: 'KRITIKAL' | 'NON-KRITIKAL';
  minStock: string;
  leadTime: string;
  lifeExpectancy: string;
  wearSymptom: string;
  actionRequired: string;
}

export interface StockPrepTroubleshooting {
  id: string;
  stageOrder: number;
  stageName:
    | '1. Hydra Pulper & Broke Pulper'
    | '2. HDC Cleaner, Ferromagnetic & Thickener'
    | '3. Integrated Screen ID-10 & Vibration Screen'
    | '4. Double Disc Refiner & Conical Refiner'
    | '5. Mixing Chest, M/C Chest & CRC 1–4'
    | '6. Approach System (Fan Pump, Vortec & Lamort H-1000)'
    | '7. PM JSM 54X11320012 (Cylinder Mould -> Jumbo Roll Tisu)';
  severity: 'Tinggi' | 'Sedang';
  symptom: string;
  rootCauses: string[];
  correctiveActions: string[];
  prevention: string;
}
