import {
  StockPrepManualMeta,
  StockPrepStandardParam,
  StockPrepFlowNode,
  StockPrepSop,
  StockPrepWorkInstruction,
  StockPrepSparepart,
  StockPrepTroubleshooting,
} from './stockPrepManualTypes';

export const STOCK_PREP_MANUAL_META: StockPrepManualMeta = {
  documentCode: 'PUP-ENG-SP-JSM-002',
  revision: 'Rev. 01 / Standar Resmi Pabrik',
  effectiveDate: 'Berlaku Aktif — PT. Panca Usahatama Paramita',
  companyName: 'PT. PANCA USAHATAMA PARAMITA (PT. PUP)',
  approvedByTitle: 'Kepala Pabrik (Head of Factory)',
  approvedByName: 'Kelik Heriyono',
  stockPrepBrand: 'CEN HUN ENTERPRISE CO., LTD',
  stockPrepOrigin: 'Taiwan, Republic of China',
  pmBrand: 'JSM',
  pmModel: 'Type 54X11320012 1/2 (Buatan Taiwan)',
  pmClass: 'Cylinder Mould Double Felt (Felt Atas & Felt Bawah)',
  targetProduct: 'Kertas Tisu (13 – 22 gsm, Softness & Crepe Tinggi)',
  shiftTargetKg: 2000,
  documentTitle: 'MANUAL BOOK FLOW STOCK PREPARATION (CEN HUN TAIWAN) & STANDAR PROSES TISU PM JSM TYPE 54X11320012 1/2',
  subtitle: 'Panduan Terintegrasi dari Hydrapulper, Deinking/Screening, Refining, Approach Flow hingga Cylinder Mould Double Felt',
  blueprintPhotoUrl: '/assets/stock-prep-manual/flow_stock_prep_blueprint.jpg',
  jsmBadgePhotoUrl: '/assets/jsm-manual/jsm_badge_54x11320012.jpg',
  jsmMachinePhotoUrl: '/assets/jsm-manual/jsm_machine_photo.jpg',
};

export const STOCK_PREP_FOREWORD = {
  heading: 'PENGESAHAN KEPALA PABRIK — INTEGRASI FLOW STOCK PREPARATION KE PM JSM CYLINDER MOULD',
  salutation: 'Kepada Kepala Unit Stock Prep, Kepala Unit PM, Kepala Regu (Karu), Operator, Helper, Mekanik & Tim QC PT. PUP,',
  paragraphs: [
    'Berdasarkan cetak biru resmi alur Stock Preparation pabrikan CEN HUN ENTERPRISE CO., LTD (Taiwan R.O.C.) yang terpasang di PT. Panca Usahatama Paramita, dokumen ini menetapkan seluruh parameter pompa (PP-1 s/d PP-15), konsistensi tiap tangki (3% – 5%), kapasitas alat pembersih, dan daya penggerak sebagai Standar Acuan Baku Pembuatan Kertas Tisu.',
    'Seluruh keluaran bubur bersih dari Machine Chest (M/C Chest) yang dikontrol otomatis oleh Consistency Regulator Controller (CRC 1–4) dan dipompa menuju Approach System (Fan Pump 110 kW, Vortec Cleaner 4-107, dan Lamort Screen H-1000) diarahkan secara presisi untuk menyuplai mesin PM merek JSM Type 54X11320012 1/2 (Buatan Taiwan) berjenis Cylinder Mould dengan konfigurasi Double Felt (Felt Atas & Felt Bawah).',
    'Kualitas gulungan Jumbo Roll tisu (target 2.000 Kg/Shift, gramatur 13–22 gsm, kadar air 6–8%, bebas bintik kotoran & pinholes) 70% ditentukan oleh kedisiplinan operator menjaga konsistensi, derajat giling (°SR), dan kebersihan screening di area Stock Preparation. Setiap personel wajib mematuhi SOP, Instruksi Kerja, pengelolaan sparepart kritikal, dan prosedur LOTO di dalam buku pedoman resmi ini.'
  ]
};

export const STOCK_PREP_STANDARD_PARAMS: StockPrepStandardParam[] = [
  {
    equipmentCode: 'SP-PULP-01',
    unitName: 'Hydra Pulper Utama (LBKP / Waste Trim / NBKP)',
    zone: 'Pulping & Cleaning',
    consistencyPct: 'C = 3.0% – 4.0%',
    flowOrCapacity: 'Batch 18–25 menit · Pump PP-1: Q = 2 M³/min',
    headOrPressure: 'H = 10 M (PP-1) -> Dump Chest PP-2: Q = 2 M³/min, H = 20 M',
    motorPower: 'Rotor Heavy Duty + Pompa Sentrifugal',
    tissueStandardNote: 'Uraikan bahan baku HVS/LBKP/NBKP tanpa memotong serat terlalu pendek; kontrol suhu air 40–50°C.'
  },
  {
    equipmentCode: 'SP-BROKE-01',
    unitName: 'Hydra Pulper Broke / M/C Winder & Cutter (6 Feet)',
    zone: 'Pulping & Cleaning',
    consistencyPct: 'C = 3.0% -> Thickened 5.0%',
    flowOrCapacity: 'Pump PP-1B: Q = 1 M³/min · Inclined Thickener 900×3200 (60×16 Mesh)',
    headOrPressure: 'H = 20 M (Pulper) / H = 15 M (Broke Storage -> Mixing Chest)',
    motorPower: '55 kW 6P (Pulper) + Conical Refiner 5.5 kW 6P',
    tissueStandardNote: 'Menyerap potongan trim, reject cutter & broke kering PM JSM lalu mencampurnya stabil ke Mixing Chest.'
  },
  {
    equipmentCode: 'SP-CLN-01',
    unitName: 'High Density Cleaner (HDC) & Ferromagnetic Separator',
    zone: 'Pulping & Cleaning',
    consistencyPct: 'C = 3.5% – 4.0%',
    flowOrCapacity: 'Q = 2.0 M³/min kontinu dari PP-2',
    headOrPressure: 'Delta P Operasional: 0.8 – 1.2 Bar (H = 20 M)',
    motorPower: 'Sentrifugal Hidrosiklon + Magnet Penangkap Besi',
    tissueStandardNote: 'Membuang pasir, staples, klip, kawat & partikel besi sebelum masuk Inclined Thickener & Refiner.'
  },
  {
    equipmentCode: 'SP-THK-01',
    unitName: 'Inclined Thickener #1 & #2 (900 × 3200 mm)',
    zone: 'Thickening & Refining',
    consistencyPct: 'Inlet 3.5% -> Outlet 5.0%',
    flowOrCapacity: 'Screen Kawat 60 Mesh × 16 Mesh · Pump PP-3: Q = 1.2 M³/min',
    headOrPressure: 'H = 20 M (PP-3 menuju Double Disc Refiner)',
    motorPower: 'Gravity + Screw / Scraper Discharge',
    tissueStandardNote: 'Menaikkan kepekatan bubur ke 5% untuk efisiensi energi penguraian & refining; air filtrat kembali ke White Water.'
  },
  {
    equipmentCode: 'SP-REF-01',
    unitName: 'Double Disc Refiner #1 (DDR-1, Dia. 18.5")',
    zone: 'Thickening & Refining',
    consistencyPct: 'C = 3.5% – 4.0% (Dikontrol CRC-2)',
    flowOrCapacity: 'Q = 1.2 M³/min -> Chest 3.5% (PP-4: C = 1.5%, Q = 2.5 M³/min)',
    headOrPressure: 'Inlet 2.0 Bar · H = 20 M',
    motorPower: '110 kW / 150 HP',
    tissueStandardNote: 'Fibrilasi ringan untuk tisu (Target 24 – 30 °SR): menjaga kelembutan (softness) & daya serap tisu tetap tinggi.'
  },
  {
    equipmentCode: 'SP-SCR-01',
    unitName: 'Integrated Deinking Screen (ID-10) & Vibration Screens',
    zone: 'Deinking & Screening',
    consistencyPct: 'C = 1.2% – 1.5% (Feed PP-4)',
    flowOrCapacity: 'Q = 2.5 M³/min · Reject Concentrator 450 mm · PP-6: C = 3.5%, Q = 2.5 M³/min',
    headOrPressure: 'H = 20 M (PP-4) / H = 15 M (PP-6) · Delta P Screen 0.3–0.5 Bar',
    motorPower: 'ID-10: 55 kW 4P | 2× Vibration Screen (1000×2000, Hole 3 mm & Slot 0.25–0.35 mm): 1.5 kW',
    tissueStandardNote: 'Memisahkan plastik, lem sticky, bintik tinta & gumpalan serat kasar agar lembaran tisu JSM bebas cacat/lobang.'
  },
  {
    equipmentCode: 'SP-THK-02',
    unitName: 'Deckle / Drum Thickener (1000 × 3000 mm, 60 Mesh)',
    zone: 'Thickening & Refining',
    consistencyPct: 'Inlet 1.2% -> Outlet 3.5% – 10% Storage',
    flowOrCapacity: 'Pump PP-7: C = 3%, Q = 1 M³/min (Kontrol CRC-1)',
    headOrPressure: 'H = 20 M menuju Double Disc Refiner #2 / Blending',
    motorPower: '3.7 kW 4P',
    tissueStandardNote: 'Memekatkan kembali bubur pasca-screening sebelum pencampuran akhir di Mixing Chest.'
  },
  {
    equipmentCode: 'SP-MIX-01',
    unitName: 'NBKP Chest, Mixing Chest (3%) & Chemical Dosing',
    zone: 'Blending & CRC Control',
    consistencyPct: 'C = 3.0% ± 0.05%',
    flowOrCapacity: 'PP-12 & PP-13 (NBKP/Broke: Q = 1 M³/min, H = 10 M) · PP-14 (Q = 1 M³/min)',
    headOrPressure: 'H = 10 M menuju Trim Refiner & Machine Chest',
    motorPower: 'Agitator Samping Heavy Duty + Dosing Pumps',
    tissueStandardNote: 'Resep Tisu: NBKP (Serat Panjang 20–35%) + LBKP/HVS Deinked (65–80%) + Softener, Wet Strength & Pewarna.'
  },
  {
    equipmentCode: 'SP-MC-01',
    unitName: 'Machine Chest (M/C Chest) + CRC-3 & CRC-4 + Stuff Box',
    zone: 'Blending & CRC Control',
    consistencyPct: 'C = 3.0% (M/C) -> Stuff Box Kontrol Presisi',
    flowOrCapacity: 'PP-15: C = 3%, Q = 1 M³/min, H = 20 M (LIC-1 Controlled)',
    headOrPressure: 'Konstan stabil oleh Level Control (LIC-1) & Basis Weight Valve',
    motorPower: 'Agitator M/C Chest + Actuator Basis Weight + CRC Transmitters',
    tissueStandardNote: 'Penentu utama stabilitas Gramatur tisu (13–22 gsm) agar variasi < ±1.0 gsm di PM JSM.'
  },
  {
    equipmentCode: 'SP-APP-01',
    unitName: 'Approach System: Fan Pump, Vortec Cleaners & Lamort H-1000',
    zone: 'Approach System',
    consistencyPct: 'C = 0.25% – 0.35% (Ultra-Dilute untuk Tisu)',
    flowOrCapacity: 'Fan Pump: Q = 13 M³/min | Vortec Stage 1: 4-107×7 pcs (2.5 M³/min) | Stage 2: 2 pcs (1 M³/min)',
    headOrPressure: 'Fan Pump H = 38 M | Vortec Stage 1 H = 20 M | Stage 2 H = 15 M',
    motorPower: 'Fan Pump: 110 kW 4P | Lamort Pressure Screen H-1000: 37 kW 6P',
    tissueStandardNote: 'Mengencerkan stok 3% memakai White Water dari Wire/Seal/Save-All Pit, membuang kotoran mikro & menjaga aliran mulus.'
  },
  {
    equipmentCode: 'SP-WW-01',
    unitName: 'White Water Recovery (Wire Pit, Seal Pit & Save-All Pit)',
    zone: 'Approach System',
    consistencyPct: 'White Water < 0.04% Suspended Solids',
    flowOrCapacity: 'Wire Pit (Q = 2 M³/min) · Seal Pit (Q = 1.5 M³/min) · Save-All (Q = 1 M³/min)',
    headOrPressure: 'H = 15 – 20 M (LIA-2, LIA-3, LIC-3)',
    motorPower: 'Pompa Sirkulasi White Water & Couch Pit (Q = 2 M³/min, H = 20 M)',
    tissueStandardNote: 'Menutup siklus air pabrik kertas: air perasan Double Felt & Cylinder Vat kembali mengencerkan bubur tanpa boros air bersih.'
  },
  {
    equipmentCode: 'PM-JSM-01',
    unitName: 'PM JSM Type 54X11320012 1/2 (Cylinder Mould Double Felt)',
    zone: 'PM JSM Cylinder Mould',
    consistencyPct: 'Vat 0.25–0.35% -> Press 40–45% Dry -> Reel 92–94% Dry',
    flowOrCapacity: 'Speed 110 – 175 MPM | Output Target: 2.000 Kg / Shift',
    headOrPressure: 'Press Nip 28–48 kN/m | Steam Yankee 1.5–3.5 Bar | Doctor 18°–23°',
    motorPower: 'VFD Drive Sync + Vacuum UHLE Atas/Bawah (-25 s/d -45 kPa)',
    tissueStandardNote: 'Menerima aliran bersih dari Lamort Screen H-1000 ke Vat -> Cylinder Mould -> Felt Atas & Bawah -> Yankee -> Crepe Jumbo Roll.'
  }
];

export const STOCK_PREP_FLOW_NODES: StockPrepFlowNode[] = [
  {
    id: 'node-pulper',
    stepNo: 1,
    code: 'SP-01',
    title: 'Hydra Pulper & Dump Chest (PP-1 / PP-2)',
    zone: 'Pulping & Cleaning',
    picRole: 'Operator Stock Prep & Helper Bahan Baku',
    feedFrom: 'Bale Kertas LBKP / HVS / NBKP / Trim Waste + White Water',
    dischargeTo: 'High Density Cleaner (HDC) via Pompa PP-2 (2 M³/min)',
    functionSummary: 'Menguraikan bal bahan baku kertas dengan air proses menggunakan rotor vortex pada konsistensi 3%–4% menjadi bubur serat bebas gumpalan besar.',
    workingPrinciple: 'Bahan baku dimasukkan bertahap ke bak Hydra Pulper bersama air White Water. Putaran rotor menghasilkan gaya geser hidrodinamik (shear force) yang memisahkan ikatan serat tanpa memotong panjang serat. Setelah 18–25 menit, Pompa PP-1 (2 M³/min, H=10M) mentransfer bubur ke Dump Chest lalu Pompa PP-2 (2 M³/min, H=20M) mendorong ke tahap pembersihan.',
    standardParams: [
      { label: 'Konsistensi Bak Pulper', value: '3.0% – 4.0%' },
      { label: 'Kapasitas PP-1 / PP-2', value: 'Q = 2 M³/min | H = 10 / 20 M' },
      { label: 'Waktu Batch Pulping', value: '18 – 25 Menit' },
      { label: 'Suhu Air Proses', value: '40°C – 50°C' }
    ],
    operatorChecks: [
      'Pastikan bebas kawat ikat bale, plastik besar & batu sebelum memasukkan kertas ke pulper.',
      'Pantau pusaran vortex merata dan arus motor pulper tidak melebihi batas trip.'
    ],
    safetyWarning: 'Dilarang berdiri di bibir bak pulper saat agitasi aktif; wajib kunci LOTO sebelum pembersihan lubang plate bawah.',
    hotspot: { x: 0.08, y: 0.325 }
  },
  {
    id: 'node-hdc-thickener',
    stepNo: 2,
    code: 'SP-02',
    title: 'High Density Cleaner, Ferromagnetic & Inclined Thickener',
    zone: 'Pulping & Cleaning',
    picRole: 'Operator Stock Prep',
    feedFrom: 'Dump Chest (Pompa PP-2, C = 4%)',
    dischargeTo: 'Chest 5% -> Pompa PP-3 (1.2 M³/min) menuju Double Disc Refiner',
    functionSummary: 'Menangkap kontaminan berat (pasir, kerikil, klip, serpihan logam besi) dan memekatkan bubur hingga 5% untuk persiapan giling.',
    workingPrinciple: 'Bubur bertekanan (H=20M) masuk tangensial ke High Density Cleaner menciptakan pusaran sentrifugal yang melemparkan benda berat ke trap pembuangan bawah. Aliran lolos melewati magnet Ferromagnetic lalu naik ke Inclined Thickener (900×3200, kawat 60×16 Mesh) untuk membuang air kotor berlebih hingga konsistensi naik ke 5%.',
    standardParams: [
      { label: 'Tekanan Masuk HDC', value: '1.5 – 2.2 Bar (ΔP 0.8–1.2 Bar)' },
      { label: 'Inclined Thickener', value: '900 × 3200 mm (60×16 Mesh)' },
      { label: 'Konsistensi Keluar', value: 'C = 5.0%' },
      { label: 'Pompa Transfer PP-3', value: 'Q = 1.2 M³/min | H = 20 M' }
    ],
    operatorChecks: [
      'Kuras tangki junk trap bawah HDC secara berkala setiap 1–2 jam agar pasir tidak lolos.',
      'Bersihkan kerak logam yang menempel pada batang magnet Ferromagnetic setiap pergantian shift.'
    ],
    safetyWarning: 'Tutup katup atas trap HDC rapat sebelum membuka katup pembuangan bawah agar bubur bertekanan tidak menyembur.',
    hotspot: { x: 0.265, y: 0.325 }
  },
  {
    id: 'node-ddr',
    stepNo: 3,
    code: 'SP-03',
    title: 'Double Disc Refiner 18.5" (110 kW) & CRC-2',
    zone: 'Thickening & Refining',
    picRole: 'Operator Stock Prep & Karu',
    feedFrom: 'Chest 5% via Pompa PP-3 (Dikontrol CRC-2 ke 3.5%)',
    dischargeTo: 'Refined Chest (3.5%) -> Pompa PP-4 (C = 1.5%, Q = 2.5 M³/min)',
    functionSummary: 'Mengembangkan fibrilasi permukaan serat agar ikatan antar-serat tisu kuat namun tetap lembut (tidak kaku/rapuh).',
    workingPrinciple: 'Pelat cakram ganda berdiameter 18.5 inci (motor 110 kW / 150 HP) berputar berlawanan celah mikrometrik terhadap stator. Sensor CRC-2 menjaga konsistensi masuk stabil ~3.5%–4.0% agar beban daya merata dan derajat giling mencapai target standar tisu 24–30 °SR.',
    standardParams: [
      { label: 'Tipe & Daya Motor', value: 'Disc Dia. 18.5" · 110 kW / 150 HP' },
      { label: 'Konsistensi Masuk (CRC-2)', value: '3.5% – 4.0%' },
      { label: 'Target Freeness Tisu', value: '24 – 30 °SR (Schopper Riegler)' },
      { label: 'Pompa Keluar PP-4', value: 'C = 1.5% | Q = 2.5 M³/min' }
    ],
    operatorChecks: [
      'Uji sampel °SR setiap 2 jam; jangan menggiling berlebih (>34 °SR) karena membuat tisu keras dan lambat kering di Yankee.',
      'Pastikan aliran air pelumas & pendingin seal refiner menyala sebelum start motor 110 kW.'
    ],
    safetyWarning: 'Dilarang menutup celah disc (Load In) tanpa ada aliran bubur melalui refiner — pelat cakram akan bertabrakan dan rusak fatal!',
    hotspot: { x: 0.434, y: 0.325 }
  },
  {
    id: 'node-screening',
    stepNo: 4,
    code: 'SP-04',
    title: 'Integrated Deinking Screen (ID-10) & Vibration Screens',
    zone: 'Deinking & Screening',
    picRole: 'Operator Stock Prep',
    feedFrom: 'Pompa PP-4 (C = 1.5%, Q = 2.5 M³/min, H = 20M)',
    dischargeTo: 'Deckle Thickener (1000×3000, 3.7 kW) -> Chest 3% (PP-6 / PP-7)',
    functionSummary: 'Menyaring kotoran makro & mikro (plastik film, lem/stickies, serpihan gumpalan) melalui tahapan saringan bertekanan dan ayakan getar.',
    workingPrinciple: 'Bubur encer 1.5% masuk ke Integrated Screen ID-10 (55 kW). Serat bersih melewati keranjang saring menuju Deckle Thickener (1000×3000), sementara aliran reject masuk bertahap ke dua unit Vibration Screen (1000×2000: lubang 3 mm Hole & celah 0.25 mm Slot, 1.5 kW) dan Separator 450 mm untuk membuang sampah padat sambil menyelamatkan serat baik.',
    standardParams: [
      { label: 'Integrated Screen ID-10', value: '55 kW 4P (ΔP < 0.5 Bar)' },
      { label: 'Vibration Screen 1 & 2', value: '1000×2000 (3 mm Hole & Slot) · 1.5 kW' },
      { label: 'Deckle Thickener', value: '1000×3000 mm · 60 Mesh · 3.7 kW' },
      { label: 'Pompa PP-6 / PP-7', value: 'C = 3.0% – 3.5% | Q = 1–2.5 M³/min' }
    ],
    operatorChecks: [
      'Pantau semprotan shower pembersih pada bak Vibration Screen agar kawat getar tidak mampet meluber.',
      'Periksa perbedaan tekanan masuk vs keluar (ΔP) pada ID-10; lakukan purge otomatis jika >0.5 Bar.'
    ],
    safetyWarning: 'Jaga penutup sabuk V-belt & pelindung poros motor getar terpasang rapat; waspada lantai licin akibat limpasan reject.',
    hotspot: { x: 0.576, y: 0.325 }
  },
  {
    id: 'node-mixing-mc',
    stepNo: 5,
    code: 'SP-05',
    title: 'Broke Line, Mixing Chest, Chemical Dosing & M/C Chest (CRC 3–4)',
    zone: 'Blending & CRC Control',
    picRole: 'Operator Stock Prep & Karu Shift',
    feedFrom: 'Deinked Stock + NBKP (PP-12/13) + Broke Pulper (6 ft, 55 kW) + Kimia',
    dischargeTo: 'Stuff Box / Approach System via Pompa PP-15 (C = 3%, Q = 1 M³/min)',
    functionSummary: 'Mencampur proporsi serat panjang (NBKP), serat pendek/daur ulang, broke kering, serta zat aditif fungsional tisu dengan kontrol konsistensi presisi.',
    workingPrinciple: 'Di Mixing Chest (3%), bubur NBKP, Deinked Pulp, dan Broke (dari Broke Hydra Pulper 6ft -> Thickener 900×3200 -> Conical Refiner) diaduk homogen dengan bahan kimia tisu (Wet Strength Resin, Softener, Clay/Color/Retention Aid). Pompa PP-14 mengalirkan stok melewati trim refiner ke Machine Chest (M/C Chest) yang dijaga ketat pada C = 3.0% ± 0.05% oleh CRC-3 & CRC-4 sebelum dipompa PP-15 ke Stuff Box.',
    standardParams: [
      { label: 'Konsistensi Mixing & M/C Chest', value: 'C = 3.0% ± 0.05% (CRC-3 & CRC-4)' },
      { label: 'Kapasitas PP-12, PP-13, PP-14', value: 'Q = 1 M³/min | H = 10 M' },
      { label: 'Pompa PP-15 -> Stuff Box', value: 'C = 3.0% | Q = 1 M³/min | H = 20 M' },
      { label: 'Dosing Kimia Tisu', value: 'Wet Strength 4–8 kg/T · Softener 1–3 kg/T' }
    ],
    operatorChecks: [
      'Pastikan level Mixing Chest & M/C Chest minimal 40% agar pengadukan sempurna dan tidak ada variasi warna/gramatur.',
      'Verifikasi laju pompa dosing kimia (tidak ada selang tersumbat atau tangki kimia kosong).'
    ],
    safetyWarning: 'Kenakan kacamata pelindung & sarung tangan nitril saat mengisi atau mengecek tangki bahan kimia Wet Strength/Color.',
    hotspot: { x: 0.761, y: 0.325 }
  },
  {
    id: 'node-approach',
    stepNo: 6,
    code: 'SP-06',
    title: 'Approach System: Fan Pump 110kW, Vortec Cleaner & Lamort H-1000',
    zone: 'Approach System',
    picRole: 'Operator PM & Operator Wet End',
    feedFrom: 'Stuff Box (LIC-1) + White Water Wire Pit / Seal Pit / Save-All Pit',
    dischargeTo: 'Vat Cylinder Mould PM JSM Type 54X11320012 1/2',
    functionSummary: 'Mengencerkan stok 3% menjadi suspensi ultra-encer 0.25%–0.35% dengan sirkulasi White Water dan melakukan penyaringan pembersihan akhir sebelum membentuk lembaran tisu.',
    workingPrinciple: 'Stok dari Stuff Box turun melalui Basis Weight Valve bercampur di hisapan Fan Pump utama (Q = 13 M³/min, H = 38 M, 110 kW 4P) bersama White Water dari Wire/Seal/Save-All Pit. Suspensi melewati Centricleaner Vortec Stage 1 (7 pcs) & Stage 2 (2 pcs) untuk membuang debu halus/bintik hitam, lalu disaring presisi oleh Lamort Pressure Screen H-1000 (37 kW 6P) tepat sebelum masuk ke Vat Cylinder Mould PM JSM.',
    standardParams: [
      { label: 'Fan Pump Utama', value: 'Q = 13 M³/min | H = 38 M | 110 kW 4P' },
      { label: 'Vortec Cleaners', value: '1st: 4-107×7 pcs (20M) | 2nd: 4-107×2 pcs (15M)' },
      { label: 'Lamort Pressure Screen', value: 'H-1000 · 37 kW 6P (Slot Halus)' },
      { label: 'Konsistensi Keluar ke Vat', value: '0.25% – 0.35%' }
    ],
    operatorChecks: [
      'Cek tekanan hisap & tekan Fan Pump agar bebas fluktuasi udara (menghindari gelombang GSM).',
      'Pastikan seluruh ujung cone bawah Vortec tidak buntu dan aliran reject Stage 2 lancar ke pembuangan.'
    ],
    safetyWarning: 'Hindari perubahan mendadak bukaan Basis Weight Valve atau kecepatan Fan Pump (>5%) saat mesin jalan untuk mencegah sheet break.',
    hotspot: { x: 0.224, y: 0.86 }
  },
  {
    id: 'node-jsm-pm',
    stepNo: 7,
    code: 'PM-07',
    title: 'PM JSM 54X11320012 1/2 (Cylinder Mould Double Felt -> Jumbo Roll)',
    zone: 'PM JSM Cylinder Mould',
    picRole: 'Operator PM, Operator Dry End & Helper',
    feedFrom: 'Aliran Serat Bersih Lamort Screen H-1000 -> Cylinder Vat (C = 0.25–0.35%)',
    dischargeTo: 'Jumbo Roll Kertas Tisu Pope Reel (Target 2.000 Kg / Shift)',
    functionSummary: 'Membentuk lembaran serat tisu basah di Cylinder Mould, memeras air lewat Double Felt (Felt Atas & Bawah), mengeringkan di Yankee Dryer, mengupas dengan Creping Blade, dan menggulung Jumbo Roll.',
    workingPrinciple: 'Suspensi serat dari Approach System masuk bak Vat mengisi permukaan Cylinder Mould yang berputar. Lembaran basah diangkat Couch Roll menuju Felt Atas (Top Pickup Felt), masuk celah apitan Main Press Nip bersama Felt Bawah (Bottom Press Felt) untuk pemerasan 2 arah hingga dryness 40–45%. Kertas menempel ke Yankee Dryer panas (1.5–3.5 Bar), dikupas Creping Doctor Blade (sudut 18°–23°), dan digulung di Pope Reel menjadi Jumbo Roll Tisu.',
    standardParams: [
      { label: 'Tipe Mesin & Felt', value: 'JSM 54X11320012 1/2 · Cylinder Mould Double Felt' },
      { label: 'Kecepatan & Output', value: '110 – 175 MPM | 2.000 Kg / Shift' },
      { label: 'Tekanan Press & Steam', value: '28–48 kN/m | Steam Yankee 1.5–3.5 Bar' },
      { label: 'Kadar Air & Gramatur', value: 'Moisture 6.0–8.0% | GSM 13–22 gsm' }
    ],
    operatorChecks: [
      'Pantau keselarasan lari Felt Atas & Felt Bawah, tekanan UHLE Atas/Bawah, serta ketajaman Creping Blade.',
      'Timbang setiap Jumbo Roll hasil Turn-Up dalam satuan Kilogram (Kg) dan verifikasi mutu di Lab QC.'
    ],
    safetyWarning: 'Wajib tekan Emergency Stop saat terjadi gangguan nip roll/felt lari miring ekstrem; gunakan sarung tangan anti-sayat di area Doctor Blade.',
    hotspot: { x: 0.70, y: 0.87 }
  }
];

export const STOCK_PREP_SOPS: StockPrepSop[] = [
  {
    code: 'SOP-SP-01',
    title: 'Inspeksi Pra-Start Sistem Stock Preparation (Cen Hun) & Broke Pulper',
    category: 'Pre-Start',
    picRole: 'Kepala Unit Stock Prep & Kepala Regu',
    duration: '20 – 30 Menit',
    objective: 'Memastikan seluruh pompa PP-1 s/d PP-15, agitator chest, saringan, CRC, dan jalur pipa menuju PM JSM aman serta siap beroperasi.',
    ppeRequired: ['Helm Safety', 'Sepatu Safety Anti-Slip', 'Earplug', 'Kacamata Safety', 'Sarung Tangan Kerja'],
    steps: [
      { no: 1, action: 'Periksa bak Hydra Pulper Utama dan Broke Pulper (6 ft): pastikan kosong dari benda asing logam/kayu/plastik dan katup buang tertutup rapat.', verification: 'Visual bersih 100%, LOTO telah dilepas resmi.', critical: true },
      { no: 2, action: 'Cek tekanan & aliran air seal (Mechanical Seal Water) pada seluruh pompa stock PP-1 s/d PP-15, Fan Pump 110 kW, dan Refiner 18.5".', verification: 'Tekanan air seal minimal 1.0 Bar lebih tinggi dari tekanan pompa.', critical: true },
      { no: 3, action: 'Periksa kekencangan V-belt & pelumas oli gearbox pada Integrated Screen ID-10 (55 kW), Vibration Screen, Thickener & Lamort Screen H-1000.', verification: 'Sight glass oli pada batas aman, pelindung belt terpasang.' },
      { no: 4, action: 'Verifikasi stok air proses pada Wire Pit, Seal Pit, Save-All Pit serta level awal Mixing Chest & M/C Chest minimal 40% jika melanjutkan stok shift sebelumnya.', verification: 'Indikator level (LIA/LIC) berfungsi normal.' }
    ],
    prohibitions: [
      'DILARANG menyalakan pompa PP-1..PP-15, Fan Pump, atau Double Disc Refiner sebelum air seal pendingin poros dialirkan!'
    ]
  },
  {
    code: 'SOP-SP-02',
    title: 'Pengoperasian Hydra Pulper, HDC, Ferromagnetic & Screening (ID-10 & Vibration)',
    category: 'Pulping & Screening',
    picRole: 'Operator Stock Prep & Helper',
    duration: 'Kontinu per Batch (20–25 Menit)',
    objective: 'Menghasilkan bubur pulp bersih bebas plastik, pasir, kawat & logam dengan konsistensi stabil C = 3.5%–4.0% menuju Refiner.',
    ppeRequired: ['Helm Safety', 'Sepatu Anti-Slip', 'Masker Debu', 'Sarung Tangan Heavy-Duty', 'Earplug'],
    steps: [
      { no: 1, action: 'Isi Hydra Pulper dengan White Water ±65% volume bak, nyalakan rotor lalu masukkan bahan baku (LBKP / Trim Waste / NBKP) bertahap mencapai konsistensi C = 3%–4%.', verification: 'Pusaran vortex aktif berputar rata tanpa arus motor overcurrent.', critical: true },
      { no: 2, action: 'Setelah serat terurai halus (18–25 menit), jalankan Pompa PP-1 ke Dump Chest lalu alirkan via Pompa PP-2 (Q=2 M³/min) melewati High Density Cleaner (HDC) dan Ferromagnetic.', verification: 'Tekanan masuk HDC 1.5–2.2 Bar; pasir & logam tertangkap di trap.' },
      { no: 3, action: 'Pantau Inclined Thickener (900×3200, 60×16 Mesh) mengentalkan bubur menjadi 5% sebelum dipompa PP-3 (1.2 M³/min).', verification: 'Filtrat turun bersih, bubur jatuh ke chest pada kepekatan 5%.' },
      { no: 4, action: 'Nyalakan Integrated Screen ID-10 (55 kW) dan kedua Vibration Screen (1000×2000) dengan suplai air shower pembersih aktif saat menerima aliran dari PP-4 (C = 1.5%).', verification: 'ΔP Screen ID-10 < 0.5 Bar; plastik & reject keluar mulus tanpa meluber.', critical: true }
    ],
    prohibitions: [
      'JANGAN membuang ikatan kawat bale atau lembaran plastik panjang masuk ke dalam bak Hydra Pulper.',
      'JANGAN mematikan shower air Vibration Screen selama proses penyaringan berjalan.'
    ]
  },
  {
    code: 'SOP-SP-03',
    title: 'Operasi Double Disc Refiner 18.5", Conical Refiner & Kalibrasi CRC 1–4',
    category: 'Refining & Kimia',
    picRole: 'Operator Stock Prep & Tim QC Basah',
    duration: 'Kontinu (Cek °SR Setiap 2 Jam)',
    objective: 'Mencapai derajat giling standar tisu (24–30 °SR) menggunakan DDR 18.5" (110 kW) dan memastikan akurasi CRC pada level 3.0%–3.5%.',
    ppeRequired: ['Helm Safety', 'Sepatu Safety', 'Earplug', 'Sarung Tangan Kerja'],
    steps: [
      { no: 1, action: 'Pastikan aliran bubur dari PP-3 (C=5% dikondisikan CRC-2 menjadi 3.5–4.0%) masuk mengisi penuh ruang cakram Double Disc Refiner 18.5".', verification: 'Tekanan inlet stabil ~2.0 Bar, suhu oli pelumas normal.', critical: true },
      { no: 2, action: 'Nyalakan motor 110 kW dalam posisi gap terbuka penuh, lalu rapatkan gap cakram perlahan hingga beban kW mencapai target Freeness tisu (24–30 °SR).', verification: 'Arus motor stabil tanpa suara getaran logam beradu.', critical: true },
      { no: 3, action: 'Periksa layar transmiter CRC-1 (3.0%), CRC-2 (3.5%), CRC-3 & CRC-4 (3.0% M/C Chest) dan bandingkan pembacaan dengan uji gravimetrik laboratorium.', verification: 'Deviasi sensor CRC terhadap hasil uji lab maksimal ± 0.05%.' }
    ],
    prohibitions: [
      'DILARANG keras menutup celah pelat Refiner apabila aliran pompa PP-3 berhenti atau tangki penyuplai kosong (<25%).'
    ]
  },
  {
    code: 'SOP-SP-04',
    title: 'Blending Mixing Chest, Resep Serat Tisu & Injeksi Bahan Kimia',
    category: 'Refining & Kimia',
    picRole: 'Operator Stock Prep & Karu Shift',
    duration: 'Kontinu Sepanjang Shift',
    objective: 'Mengatur komposisi campuran NBKP, Deinked Pulp, dan Broke serta dosis kimia fungsional agar kertas tisu PM JSM memiliki daya tarik, kelembutan & wet strength optimal.',
    ppeRequired: ['Helm Safety', 'Kacamata Kimia', 'Sarung Tangan Nitril', 'Sepatu Safety'],
    steps: [
      { no: 1, action: 'Atur laju pompa NBKP (PP-12/PP-13) dan Deinked/Broke sesuai resep grade tisu (umumnya 20–35% NBKP serat panjang + 65–80% LBKP/HVS) ke Mixing Chest (3%).', verification: 'Rasio blending tercatat di log sheet dan level Mixing Chest 60–80%.' },
      { no: 2, action: 'Aktifkan pompa dosing zat aditif di Mixing Chest: Wet Strength (PAE 4–8 kg/T), Softener (1–3 kg/T), Optical Brightener/Color & Defoamer.', verification: 'Aliran selang dosing menetes stabil tanpa gelembung udara.' },
      { no: 3, action: 'Transfer stok via PP-14 (1 M³/min, H=10M) melewati Conical Trim Refiner masuk ke Machine Chest (M/C Chest) berkepekatan 3.0% (CRC-3/4).', verification: 'Konsistensi M/C Chest stabil 3.0% ± 0.05% siap dipompa PP-15.', critical: true }
    ],
    prohibitions: [
      'DILARANG menuang bahan kimia pewarna atau PAE sekaligus tanpa pompa dosing karena memicu belang warna & gumpalan resin.'
    ]
  },
  {
    code: 'SOP-SP-05',
    title: 'Pengoperasian Approach System (Fan Pump 110 kW, Vortec & Lamort H-1000) ke Vat JSM',
    category: 'Approach Flow',
    picRole: 'Operator PM & Operator Wet End',
    duration: 'Kontinu Selama Produksi PM JSM',
    objective: 'Menyuplai suspensi serat ultra-encer (0.25%–0.35%) yang seragam, bebas udara & bebas kotoran mikro ke Cylinder Mould Vat PM JSM Type 54X11320012 1/2.',
    ppeRequired: ['Helm Safety', 'Sepatu Safety Anti-Slip', 'Earplug'],
    steps: [
      { no: 1, action: 'Nyalakan pompa sirkulasi White Water dari Wire Pit/Seal Pit untuk mengisi Stuff Box & jalur Fan Pump, pastikan LIC-1 aktif stabil.', verification: 'Tidak ada kavitasi atau suara udara terjebak di rumah Fan Pump.' },
      { no: 2, action: 'Jalankan Lamort Pressure Screen H-1000 (37 kW 6P) dan pompa Vortec Stage 1 (4-107×7 pcs, Q=2.5 M³/min) & Stage 2 (Q=1 M³/min).', verification: 'ΔP Lamort H-1000 < 0.4 Bar; cone Vortec membuang reject halus lancar.', critical: true },
      { no: 3, action: 'Aktifkan Fan Pump utama (Q=13 M³/min, H=38M, 110 kW) pada putaran bertahap lalu buka Basis Weight Valve dari Stuff Box sesuai target GSM tisu (13–22 gsm).', verification: 'Level Vat JSM stabil pada 70% tinggi silinder; lembaran mulai terbentuk rata di Cylinder Mould.', critical: true }
    ],
    prohibitions: [
      'DILARANG membuka penuh Basis Weight Valve secara mendadak karena akan memicu lonjakan gramatur & putus kertas di Double Felt PM JSM.'
    ]
  },
  {
    code: 'SOP-SP-06',
    title: 'Pengelolaan White Water Pit (Wire/Seal/Save-All) & Broke Re-Pulping Line',
    category: 'White Water & Broke',
    picRole: 'Operator Stock Prep & Helper Dry End',
    duration: 'Kontinu Sepanjang Shift',
    objective: 'Menjaga keseimbangan siklus air pabrik kertas (Zero Overflow) dan mendaur ulang seluruh limbah trim/broke PM JSM secara otomatis.',
    ppeRequired: ['Helm Safety', 'Sepatu Safety Anti-Slip', 'Sarung Tangan Kerja'],
    steps: [
      { no: 1, action: 'Pantau indikator level LIA-2, LIA-3 & LIC-3 pada Wire Pit, Seal Pit, Couch Pit, dan Save-All Pit di bawah mesin PM.', verification: 'Level bak pit terjaga 50–80%, tidak ada air proses terbuang sia-sia ke drain.' },
      { no: 2, action: 'Masukkan kertas putus/trim dari Pope Reel & Winder ke Broke Hydra Pulper (6 ft, 55 kW) hingga larut pada C = 3.0%.', verification: 'Broke larut halus tanpa kepingan keras (flakes).' },
      { no: 3, action: 'Pompa melalui Inclined Thickener (900×3200) -> Broke Chest 5% -> Conical Refiner -> tambahkan maksimal 10–15% dari total resep ke Mixing Chest.', verification: 'Penambahan broke stabil tidak merusak daya serap atau warna tisu.' }
    ],
    prohibitions: [
      'JANGAN mencampur broke kertas basah berbahan Wet Strength tinggi tanpa pemasakan air hangat & bahan pengurai (oxidizing breaker).'
    ]
  },
  {
    code: 'SOP-SP-07',
    title: 'Prosedur Flushing, Boil-Out Berkala, Shutdown & LOTO Darurat Stock Prep',
    category: 'Shutdown & LOTO',
    picRole: 'Kepala Unit, Karu Shift & Mekanik',
    duration: '30 – 60 Menit',
    objective: 'Menguras sistem pipa & screen secara bersih saat stop terencana untuk mencegah timbulnya lendir bakteri (slime) dan mengamankan mesin dengan LOTO.',
    ppeRequired: ['Helm Safety', 'Sepatu Anti-Slip', 'Kacamata Kimia', 'Sarung Tangan Karet'],
    steps: [
      { no: 1, action: 'Hentikan pengumpanan bahan baku di Pulper dan biarkan stok mengalir turun habis hingga batas level minimum aman (15%) sebelum menutup pompa.', verification: 'Tidak ada endapan bubur padat mengeras di dalam pipa.' },
      { no: 2, action: 'Bilas seluruh jalur HDC, ID-10 Screen, DDR 18.5", Vortec Cleaners & Lamort H-1000 dengan air bersih (flushing) selama 10–15 menit.', verification: 'Air keluaran sight glass jernih.' },
      { no: 3, action: 'Untuk pembersihan total (Boil-Out bulanan), sirkulasikan larutan caustic/dispersant hangat (55°C) selama 45 menit lalu bilas netral.', verification: 'Seluruh kerak slime terangkat.' },
      { no: 4, action: 'Matikan panel daya MCC utama dan pasang Gembok & Label LOTO sebelum teknisi membuka tutup screen, pulper, atau pompa.', verification: 'Zero Energy Verified sebelum pekerjaan mekanis dimulai.', critical: true }
    ],
    prohibitions: [
      'DILARANG KERAS membuka manhole screen, bak pulper, atau casing pompa sebelum saklar MCC dikunci LOTO!'
    ]
  }
];

export const STOCK_PREP_IKS: StockPrepWorkInstruction[] = [
  {
    code: 'IK-SP-01',
    title: 'Pengoperasian Hydra Pulper & Kontrol Konsistensi Batch (3%–4%)',
    station: 'Area Pulper Utama & Broke Pulper 6 ft',
    targetRole: 'Operator Stock Prep & Helper',
    frequency: 'Setiap Batch (20–25 Menit)',
    tools: ['Timbangan Bale / Forklift', 'Gelas Sampel 1L', 'Flowmeter Air / White Water'],
    steps: [
      '1. Isi bak pulper dengan air proses sesuai meteran volume standar hingga rotor terendam (±65% tinggi bak).',
      '2. Nyalakan motor pulper, masukkan bale pulp bersih (NBKP / LBKP / HVS) sesuai berat resep batch untuk menghasilkan konsistensi 3.0%–4.0%.',
      '3. Amati pusaran tengah (vortex): jika pusaran lambat/tumpul, tambah sedikit air dilusi agar serat bersirkulasi penuh.',
      '4. Ambil contoh cawan setelah menit ke-20, encerkan di gelas bening untuk memastikan tidak ada serpihan kertas belum larut sebelum membuka valve pompa PP-1.'
    ],
    acceptanceStandard: 'Bubur bebas gumpalan/flakes (>99% terurai), konsistensi batch 3.0%–4.0%, beban arus motor normal.'
  },
  {
    code: 'IK-SP-02',
    title: 'Pengoperasian High Density Cleaner (HDC) & Pembersihan Magnet Ferromagnetic',
    station: 'Tahap Pembersihan Kasar (Pasca PP-2)',
    targetRole: 'Operator Stock Prep',
    frequency: 'Cek Tekanan Tiap 1 Jam / Kuras Trap Tiap 2 Jam',
    tools: ['Kunci Valve Trap', 'Sarung Tangan Kulit', 'Wadah Tampung Pasir/Logam'],
    steps: [
      '1. Pastikan katup isolasi atas junk trap dalam posisi TERBUKA saat operasi normal agar partikel berat turun mengendap.',
      '2. Periksa selisih tekanan (ΔP) manometer inlet vs outlet HDC berada di rentang 0.8 – 1.2 Bar.',
      '3. Untuk menguras pasir/staples setiap 2 jam: TUTUP rapat katup atas trap -> BUKA katup drain bawah & bilas air bersih -> TUTUP drain -> BUKA kembali katup atas perlahan.',
      '4. Setiap pergantian shift, tarik rumah magnet Ferromagnetic dan bersihkan serbuk besi/paku yang menempel.'
    ],
    acceptanceStandard: 'Tidak ada pasir atau potongan logam lolos menuju pelat cakram Double Disc Refiner 18.5".'
  },
  {
    code: 'IK-SP-03',
    title: 'Penyetelan Integrated Screen ID-10 (55 kW) & Vibration Screen (1000×2000)',
    station: 'Lantai Screening & Deinking',
    targetRole: 'Operator Stock Prep',
    frequency: 'Cek ΔP & Kebersihan Ayakan Tiap 1 Jam',
    tools: ['Manometer ΔP Screen', 'Nozzle Air Bersih', 'Kunci L Purge Timer'],
    steps: [
      '1. Atur laju pompa PP-4 pada konsistensi encer C = 1.5% (Q = 2.5 M³/min) — jangan lebih kental dari 1.8% agar slot screen tidak cepat mampet.',
      '2. Pantau beda tekanan (ΔP = P_masuk - P_keluar) di ID-10: batas normal 0.25 – 0.45 Bar; atur timer katup reject membuka otomatis 3–5 detik tiap 2 menit.',
      '3. Periksa dua meja Vibration Screen (Hole 3 mm & Slot 0.25 mm): pastikan air shower pembilas menyapu sampah plastik ke ujung talang reject.',
      '4. Jika permukaan Vibration Screen mulai meluber serat baik, kecilkan aliran reject ID-10 sedikit atau perkuat semprotan shower pembersih kawat.'
    ],
    acceptanceStandard: 'ΔP Screen ID-10 < 0.5 Bar, kawat Vibration Screen bersih tanpa genangan banjir serat.'
  },
  {
    code: 'IK-SP-04',
    title: 'Penyetelan Gap Double Disc Refiner 18.5" (110 kW) & Uji Freeness °SR Tisu',
    station: 'Area Refiner & Laboratorium Basah',
    targetRole: 'Operator Stock Prep & Analis QC',
    frequency: 'Uji °SR Setiap 2 Jam / Setiap Pergantian Grade',
    tools: ['Schopper-Riegler (°SR) Tester', 'Timbangan Digital 0.01 g', 'Panel Kontrol Beban kW Refiner'],
    steps: [
      '1. Ambil 2 gram serat kering absolut dalam 1 liter air dari titik keluar DDR-1 dan tuang ke corong pengukur Schopper-Riegler (°SR).',
      '2. Baca angka derajat giling untuk produk tisu JSM: target standar adalah 24 – 30 °SR (lebih rendah dari kertas kraft karena tisu membutuhkan kelembutan & daya serap).',
      '3. Jika nilai °SR < 23 °SR (serat masih terlalu kasar/lemah), rapatkan celah disc refiner perlahan (+5 kW bertahap) menggunakan tombol "LOAD IN".',
      '4. Jika nilai °SR > 32 °SR (over-refining menyebabkan kertas kaku & susah kering di Yankee), buka celah disc ("LOAD OUT" -5 kW).'
    ],
    acceptanceStandard: 'Nilai freeness masuk Mixing Chest konsisten 24 – 30 °SR; tensile & softness tisu memenuhi spesifikasi PM JSM.'
  },
  {
    code: 'IK-SP-05',
    title: 'Kalibrasi Consistency Regulator (CRC 1–4) & Pengendalian Dosis Kimia Mixing Chest',
    station: 'Mixing Chest, M/C Chest & Jalur CRC',
    targetRole: 'Operator Stock Prep & Instrumentasi',
    frequency: 'Verifikasi Sampel Gravimetrik 1× per Shift',
    tools: ['Gelas Ukur 500 ml', 'Kertas Saring & Oven Pengering Cepat', 'Gelas Kalibrasi Dosing Pump'],
    steps: [
      '1. Ambil sampel bubur dari kran sampling tepat di sebelah sensor blade CRC-1, CRC-2, CRC-3 & CRC-4.',
      '2. Timbang 100 gram bubur basah -> saring vakum -> keringkan di oven lab -> timbang berat kering (W_kering dalam gram) = Persentase Konsistensi Aktual (%).',
      '3. Bandingkan angka lab dengan tampilan layar digital CRC (Target M/C Chest = 3.0%): jika selisih > 0.1%, lakukan kalibrasi zero/span pada transmiter CRC.',
      '4. Ukur laju alir pompa dosing bahan kimia tisu (PAE Wet Strength, Softener, Retention) menggunakan gelas ukur selama 1 menit (ml/menit).'
    ],
    acceptanceStandard: 'Akurasi CRC 1–4 dalam rentang ± 0.05% terhadap uji lab; dosis kimia sesuai resep produk.'
  },
  {
    code: 'IK-SP-06',
    title: 'Operasi Approach System (Fan Pump 110 kW, Vortec 4-107 & Lamort H-1000) ke PM JSM',
    station: 'Approach Flow Pit & Headbox/Vat JSM',
    targetRole: 'Operator PM & Operator Wet End',
    frequency: 'Kontinu Sepanjang Shift',
    tools: ['Manometer Vakum/Tekan Vortec & Lamort', 'Inverter VFD Fan Pump', 'Panel Kontrol JSM'],
    steps: [
      '1. Pastikan katup hisap White Water dari Wire Pit/Seal Pit terbuka penuh dan level pit minimal 60% (LIA-2/LIC-3 normal).',
      '2. Setel putaran Fan Pump 110 kW (hingga Q = 13 M³/min, H = 38 M sesuai grade) sambil mengamati tekanan manifold Vortec Stage 1 (4-107×7 pcs).',
      '3. Periksa ujung reject keramik bawah seluruh 7 tabung Vortec Stage 1 dan 2 tabung Stage 2 memancarkan semburan teratur — segera tusuk bersihkan dengan kawat lunak bila ada yang mampet.',
      '4. Pantau beda tekanan (ΔP) Lamort Screen H-1000 (37 kW): jika naik >0.45 Bar, jalankan flushing reject sejenak agar suplai serat ke Vat Cylinder Mould JSM 54X11320012 tetap seragam.'
    ],
    acceptanceStandard: 'Konsistensi masuk Vat JSM stabil 0.25%–0.35%, variasi gramatur tisu di Pope Reel < ±1.0 gsm.'
  }
];

export const STOCK_PREP_SPAREPARTS: StockPrepSparepart[] = [
  // --- SPAREPART KRITIKAL (14 ITEM) ---
  {
    partCode: 'SP-CR-001',
    partName: 'Hydra Pulper Rotor Vanes & Extraction Bed Plate',
    unitSection: 'Hydra Pulper Utama & Broke 6 ft',
    spec: 'High-Chrome Cast Steel Rotor Ø 950–1200 mm + Perforated SS304 Screen Plate Ø 10–14 mm',
    criticality: 'KRITIKAL',
    minStock: '1 Rotor Cadangan + 2 Set Plate',
    leadTime: '14 – 30 Hari',
    lifeExpectancy: '18 – 24 Bulan',
    wearSymptom: 'Waktu hancur kertas melambat >35 menit, arus motor turun walau bak penuh, atau kepingan besar lolos ke PP-1.',
    actionRequired: 'LOTO pulper, las re-hardfacing sudut baling-baling rotor atau ganti extraction plate.'
  },
  {
    partCode: 'SP-CR-002',
    partName: 'Impeller & Double Mechanical Seal Pompa Stock (PP-1 s/d PP-15)',
    unitSection: 'Seluruh Pompa Sentrifugal Stock Prep',
    spec: 'Semi-Open Non-Clogging SS304 Impeller + Silicon Carbide Double Mechanical Seal (Q=1–2.5 M³/min)',
    criticality: 'KRITIKAL',
    minStock: '4 Set Mech. Seal + 2 Impeller per Ukuran',
    leadTime: '7 – 14 Hari',
    lifeExpectancy: '9 – 15 Bulan',
    wearSymptom: 'Kebocoran bubur/air deras dari poros pompa, tekanan discharge turun, atau pompa sering tersumbat serat.',
    actionRequired: 'Tutup katup isolasi, bongkar rumah pompa (LOTO), ganti mechanical seal dan setel celah impeller.'
  },
  {
    partCode: 'SP-CR-003',
    partName: 'Double Disc Refiner Segmen Pelat Cakram (Dia. 18.5")',
    unitSection: 'Double Disc Refiner #1 & #2 (110 kW)',
    spec: 'Ni-Hard / Martensitic Stainless Refining Disc Segments Dia. 18.5" (Tissue Low-Cutting Bar Pattern)',
    criticality: 'KRITIKAL',
    minStock: '2 Set Lengkap (4 Keping)',
    leadTime: '14 – 21 Hari',
    lifeExpectancy: '6 – 9 Bulan',
    wearSymptom: 'Beban kW tinggi namun °SR tidak mau naik, atau suara gerusan logam karena alur bar pelat habis rata.',
    actionRequired: 'Buka pintu casing refiner (LOTO), ganti ke-4 segmen pelat menggunakan baut torsi kalibrasi.'
  },
  {
    partCode: 'SP-CR-004',
    partName: 'Keranjang Saringan Integrated Screen ID-10 & Lamort H-1000',
    unitSection: 'Deinking Screen ID-10 (55 kW) & Approach Lamort (37 kW)',
    spec: 'Hard-Chrome Plated Wedge-Wire / Profiled Slotted Basket (Slot 0.15 – 0.25 mm) + Foil Rotor',
    criticality: 'KRITIKAL',
    minStock: '1 Basket ID-10 + 1 Basket Lamort H-1000',
    leadTime: '21 – 35 Hari',
    lifeExpectancy: '12 – 18 Bulan',
    wearSymptom: 'ΔP screen selalu tinggi (>0.6 Bar) meski sudah purging atau ditemukan gumpalan serat & plastik lolos ke tisu.',
    actionRequired: 'Angkat tutup atas screen memakai hoist (LOTO), periksa keausan celah slot & celah foil rotor (0.8–1.2 mm).'
  },
  {
    partCode: 'SP-CR-005',
    partName: 'Impeller & Mechanical Seal Fan Pump Utama (110 kW 4P)',
    unitSection: 'Approach System (Q = 13 M³/min, H = 38 M)',
    spec: 'Low-Pulsation Staggered-Vane Impeller SS316 + Heavy Duty Silicon Carbide Mechanical Seal',
    criticality: 'KRITIKAL',
    minStock: '1 Impeller Balancing + 2 Set Mech Seal',
    leadTime: '14 – 30 Hari',
    lifeExpectancy: '18 – 24 Bulan',
    wearSymptom: 'Denyutan tekanan tinggi memicu variasi gramatur MD periodik di PM JSM atau getaran poros >4.5 mm/s.',
    actionRequired: 'Bongkar housing split-case Fan Pump saat shutdown terencana, ganti bearing & seal, serta cek dynamic balance.'
  },
  {
    partCode: 'SP-CR-006',
    partName: 'Kerucut Bawah Keramik Vortec Cleaner (Stage 1 & 2, Type 4-107)',
    unitSection: 'Approach Centricleaner (7+2 PCS)',
    spec: 'High-Alumina Ceramic Lower Cone & Reject Apex Nozzle Type 4-107',
    criticality: 'KRITIKAL',
    minStock: '4 Pcs Lower Cone + 6 Pcs Apex Tip',
    leadTime: '7 – 14 Hari',
    lifeExpectancy: '12 – 24 Bulan',
    wearSymptom: 'Lubang apex bawah membesar akibat abrasi pasir sehingga banyak serat tisu bagus terbuang ke saluran reject.',
    actionRequired: 'Isolasi valve cabang Vortec atau ganti unit cone keramik yang aus saat machine stop.'
  },
  {
    partCode: 'SP-CR-007',
    partName: 'Kawat Saring Inclined Thickener (900×3200) & Deckle Thickener (1000×3000)',
    unitSection: 'Thickening Section',
    spec: 'SS316 Wire Cloth 60 Mesh Top Face + 16 Mesh Backing Wire (Width 900/1000 mm)',
    criticality: 'KRITIKAL',
    minStock: '2 Roll Face Wire 60 Mesh + 1 Roll 16 Mesh',
    leadTime: '7 – 14 Hari',
    lifeExpectancy: '6 – 12 Bulan',
    wearSymptom: 'Banyak serat bagus lolos masuk ke air White Water (konsistensi filtrat keruh) akibat kawat sobek.',
    actionRequired: 'Kuras bak thickener dan ganti hamparan kawat 60 mesh + 16 mesh dengan klem pengencang merata.'
  },
  {
    partCode: 'SP-CR-008',
    partName: 'Sensor Blade & Transmitter Consistency Regulator (CRC 1–4)',
    unitSection: 'DDR-2, Thickener & M/C Chest',
    spec: 'Shear-Force Rotating/Blade Consistency Transmitter 4–20 mA Output + Actuator Valve Air Delusen',
    criticality: 'KRITIKAL',
    minStock: '1 Unit Sensor Transmitter Cadangan',
    leadTime: '10 – 21 Hari',
    lifeExpectancy: '24 – 36 Bulan',
    wearSymptom: 'Nilai pembacaan konsistensi membeku atau melonjak acak menyebabkan gramatur tisu JSM naik-turun di luar ±1 gsm.',
    actionRequired: 'Bersihkan baling sensor dari gulungan plastik/serat; ganti unit elektronik transmiter bila rusak.'
  },
  {
    partCode: 'SP-CR-009',
    partName: 'Kawat Saring Meja Vibration Screen (Hole 3 mm & Slot 0.25–0.35 mm)',
    unitSection: 'Vibration Screen 1000×2000 mm (2 Unit)',
    spec: 'Precision Perforated SS304 Plate Ø3.0 mm & Wedge Wire Screen Plate 0.25–0.35 mm Slot',
    criticality: 'KRITIKAL',
    minStock: '1 Plate Hole 3mm + 1 Plate Slot 0.25mm',
    leadTime: '7 – 14 Hari',
    lifeExpectancy: '9 – 15 Bulan',
    wearSymptom: 'Plate retak akibat getaran eksentrik menyebabkan sampah plastik besar lolos ke tangki penyimpanan.',
    actionRequired: 'Lepas baut pengikat bingkai meja getar dan pasang plate pengganti disertai karet bantalan baru.'
  },
  {
    partCode: 'SP-CR-010',
    partName: 'Basis Weight Control Valve (V-Port Actuator Presisi)',
    unitSection: 'Stuff Box -> Fan Pump Suction',
    spec: 'Motorized / Pneumatic V-Ball Control Valve DN100/DN125 dengan Positioner Resolusi 0.1%',
    criticality: 'KRITIKAL',
    minStock: '1 Set Actuator Positioner Kit',
    leadTime: '14 – 21 Hari',
    lifeExpectancy: '24+ Bulan',
    wearSymptom: 'Bukaan valve tersendat (stick-slip/hysteresis) saat operator menaikkan/menurunkan GSM tisu.',
    actionRequired: 'Kalibrasi ulang positioner udara atau ganti seal teflon dudukan bola V-port.'
  },
  {
    partCode: 'SP-CR-011',
    partName: 'Conical Refiner Plug & Shell Liner (Broke & Trim Refiner)',
    unitSection: 'Jalur Broke Chest & Mixing -> M/C Chest',
    spec: 'Cast Alloy Conical Rotor Plug & Shell Housing (5.5 kW / 55 kW)',
    criticality: 'KRITIKAL',
    minStock: '1 Set Plug & Shell Liner',
    leadTime: '14 – 25 Hari',
    lifeExpectancy: '15 – 24 Bulan',
    wearSymptom: 'Serpihan kepingan broke kering tidak pecah halus saat masuk Machine Chest.',
    actionRequired: 'Bongkar cone housing dan pasang liner baru sesuai celah tirus standar.'
  },
  {
    partCode: 'SP-CR-012',
    partName: 'Bearing Eksentrik Vibration Screen & Gearbox Agitator Chest',
    unitSection: 'Vibration Screen & Seluruh Tangki Chest',
    spec: 'Heavy-Duty Spherical Roller Vibrator Bearing (22312–22316 EJA/VA405) + Side-Entry Agitator Bearings',
    criticality: 'KRITIKAL',
    minStock: '2 Set Bearing Vibrator + 2 Set Bearing Agitator',
    leadTime: '5 – 10 Hari',
    lifeExpectancy: '12 – 18 Bulan',
    wearSymptom: 'Suara ketukan keras dari meja getar atau rembesan bubur di poros baling pengaduk tangki Mixing/M/C Chest.',
    actionRequired: 'LOTO motor penggerak, tarik poros vibrator & ganti bearing dengan tipe C4/Vibrator spec.'
  },
  {
    partCode: 'SP-CR-013',
    partName: 'VFD Inverter / Soft-Starter Motor Besar (55 kW & 110 kW)',
    unitSection: 'Panel MCC Stock Prep & Fan Pump',
    spec: 'Industrial 3-Phase 380V Soft-Starter / VFD 55 kW (ID-10/Pulper) & 110 kW (DDR/Fan Pump)',
    criticality: 'KRITIKAL',
    minStock: '1 Unit Modul Kontrol / Spare Drive',
    leadTime: '7 – 21 Hari',
    lifeExpectancy: '36+ Bulan',
    wearSymptom: 'Motor utama gagal start, trip overvoltage/overtemperature, atau fluktuasi RPM Fan Pump.',
    actionRequired: 'Bersihkan filter kipas panel setiap minggu; ganti kipas pendingin atau modul daya bila rusak.'
  },
  {
    partCode: 'SP-CR-014',
    partName: 'Chemical Dosing Pump Diaphragm & Head Assembly',
    unitSection: 'Mixing Chest Chemical Dosing (Wet Strength / Softener / Retention)',
    spec: 'PTFE Diaphragm Metering Pump 0–60 L/jam Chemical-Resistant PVDF Head',
    criticality: 'KRITIKAL',
    minStock: '2 Set Diaphragm & Check-Valve Kit',
    leadTime: '3 – 7 Hari',
    lifeExpectancy: '6 – 12 Bulan',
    wearSymptom: 'Dosis kimia tidak terhisap atau membran sobek memicu penurunan drastis kuat basah (wet strength) tisu.',
    actionRequired: 'Bilas head pompa dengan air bersih dan ganti membran PTFE + bola check-valve.'
  },

  // --- SPAREPART NON-KRITIKAL (14 ITEM) ---
  {
    partCode: 'SP-NK-001',
    partName: 'Batang Magnet Penangkap Logam (Ferromagnetic Separator Bar)',
    unitSection: 'Jalur HDC -> Inclined Thickener',
    spec: 'Neodymium / Ferrite Stainless Tube Magnet Ø 25–32 mm',
    criticality: 'NON-KRITIKAL',
    minStock: '2 Batang',
    leadTime: '3 – 7 Hari',
    lifeExpectancy: '24+ Bulan',
    wearSymptom: 'Selongsong stainless penyok terbentur besi atau daya tarik magnet melemah akibat panas.',
    actionRequired: 'Tarik keluar rumah magnet dan tukar batang magnet baru saat bersih-bersih rutin.'
  },
  {
    partCode: 'SP-NK-002',
    partName: 'Nozzle Shower Pembilas Vibration Screen & Inclined Thickener',
    unitSection: 'Vibration Screen & Inclined Thickener',
    spec: 'Flat-Fan Brass / SS304 Spray Nozzle 65°–95° Connection 3/8"',
    criticality: 'NON-KRITIKAL',
    minStock: '20 Pcs',
    leadTime: '1 – 3 Hari',
    lifeExpectancy: '6 – 12 Bulan',
    wearSymptom: 'Aliran semprot menyempit miring atau tersumbat kerak serat.',
    actionRequired: 'Lepas pakai kunci pas dan pasang nozzle cadangan bersih.'
  },
  {
    partCode: 'SP-NK-003',
    partName: 'Karet Bantalan Pegas Meja Getar (Rubber Mount Vibration Screen)',
    unitSection: 'Vibration Screen 1000×2000 mm',
    spec: 'Natural Neoprene Anti-Vibration Coil/Block Spring',
    criticality: 'NON-KRITIKAL',
    minStock: '8 Pcs',
    leadTime: '2 – 5 Hari',
    lifeExpectancy: '12 Bulan',
    wearSymptom: 'Karet pecah getas sehingga getaran meja merambat ke struktur besi penyangga dan retak.',
    actionRequired: 'Dongkrak ringan sudut meja screen (LOTO) dan ganti blok karet peredam.'
  },
  {
    partCode: 'SP-NK-004',
    partName: 'Gland Packing Pompa Stock & Water Pump (PTFE Braided)',
    unitSection: 'Pompa Tambahan & Seal Pit / Wire Pit',
    spec: 'PTFE Aramid Interbraid Packing 10×10 mm & 12×12 mm',
    criticality: 'NON-KRITIKAL',
    minStock: '3 Kotak',
    leadTime: 'Ready / 1 – 2 Hari',
    lifeExpectancy: '3 – 6 Bulan',
    wearSymptom: 'Tetesan air dari stuffing box melebihi standar 15–20 tetes/menit.',
    actionRequired: 'Kencangkan gland follower merata atau tambah ring packing baru dengan potongan sambungan miring.'
  },
  {
    partCode: 'SP-NK-005',
    partName: 'Manometer Diafragma Bubur (Diaphragm Seal Pressure Gauge)',
    unitSection: 'HDC, Refiner, ID-10 & Lamort H-1000',
    spec: 'SS316 Flush-Diaphragm Sanitary Gauge 0–6 Bar & 0–10 Bar (Glycerine)',
    criticality: 'NON-KRITIKAL',
    minStock: '6 Pcs',
    leadTime: '2 – 5 Hari',
    lifeExpectancy: '12 – 18 Bulan',
    wearSymptom: 'Jarum macet karena membran bocor kemasukan pulp kental.',
    actionRequired: 'Tutup ball valve, bersihkan lubang flens, dan pasang gauge diafragma baru.'
  },
  {
    partCode: 'SP-NK-006',
    partName: 'V-Belt Transmisi Pulper, ID-10, Lamort & Vibration Screen',
    unitSection: 'Seluruh Penggerak V-Belt Stock Prep',
    spec: 'Matched Set V-Belt Tipe SPC / SPB / B Anti-Static',
    criticality: 'NON-KRITIKAL',
    minStock: '2 Set per Mesin',
    leadTime: '1 – 2 Hari',
    lifeExpectancy: '6 – 12 Bulan',
    wearSymptom: 'Slip saat start beban berat, retak-retak, atau bunyi mencicit.',
    actionRequired: 'Ganti satu set penuh sekaligus dan setel kelurusan puli memakai mistar lurus.'
  },
  {
    partCode: 'SP-NK-007',
    partName: 'Level Transmitter / Pelampung Saklar Tangki (LIA-2, LIA-3, LIC-1/3)',
    unitSection: 'Stuff Box, Wire Pit, Seal Pit & Save-All Pit',
    spec: 'Ultrasonic / Hydrostatic Level Sensor 4–20 mA + Float Switch SS304',
    criticality: 'NON-KRITIKAL',
    minStock: '2 Unit Sensor Level',
    leadTime: '3 – 7 Hari',
    lifeExpectancy: '18 – 24 Bulan',
    wearSymptom: 'Level aktual meluber sementara layar panel masih terbaca setengah.',
    actionRequired: 'Bersihkan permukaan transduser dari cipratan bubur kering dan cek kabel sinyal.'
  },
  {
    partCode: 'SP-NK-008',
    partName: 'Bushing & Karet Kopling Elastis Pompa PP-1..PP-15',
    unitSection: 'Kopling Motor – Pompa Stock',
    spec: 'Jaw/Pin-Bush Flexible Coupling Rubber Insert',
    criticality: 'NON-KRITIKAL',
    minStock: '12 Pcs per Ukuran',
    leadTime: '1 – 2 Hari',
    lifeExpectancy: '6 – 12 Bulan',
    wearSymptom: 'Suara benturan logam saat start-stop pompa dan serpihan hitam karet berjatuhan di bawah guard.',
    actionRequired: 'Buka tutup kopling (LOTO), ganti karet bantalan dan cek laser/dial alignment.'
  },
  {
    partCode: 'SP-NK-009',
    partName: 'Selang Reject Fleksibel & Klem Stainless Vortec / HDC',
    unitSection: 'Reject Header HDC & Vortec Cleaner',
    spec: 'Wire-Reinforced Heavy Duty PVC / Rubber Hose Ø 2" & 3" + T-Bolt Clamp',
    criticality: 'NON-KRITIKAL',
    minStock: '10 Meter + 12 Klem',
    leadTime: '1 – 2 Hari',
    lifeExpectancy: '9 – 15 Bulan',
    wearSymptom: 'Selang menggelembung retak atau bocor memercik di titik tekukan.',
    actionRequired: 'Potong dan pasang selang fleksibel baru dengan klem ganda.'
  },
  {
    partCode: 'SP-NK-010',
    partName: 'Y-Strainer & Cartridge Filter Air Seal Pompa',
    unitSection: 'Header Suplai Air Seal Mekanis',
    spec: 'Bronze/SS304 Y-Strainer 80 Mesh + Flow Rotameter 0–10 L/min',
    criticality: 'NON-KRITIKAL',
    minStock: '4 Element Filter + 2 Rotameter',
    leadTime: '1 – 3 Hari',
    lifeExpectancy: '12 Bulan',
    wearSymptom: 'Aliran air seal turun di rotameter meski tekanan suplai utama tinggi.',
    actionRequired: 'Buka tutup Y-strainer saat pergantian jalur dan cuci saringan kasa.'
  },
  {
    partCode: 'SP-NK-011',
    partName: 'Gasket Manhole Tangki Chest & Flange Pipa EPDM',
    unitSection: 'Pintu Inspeksi Chest & Flens Pipa Stock',
    spec: 'EPDM / Neoprene Flange Gasket DN80–DN300 Tebal 4–5 mm',
    criticality: 'NON-KRITIKAL',
    minStock: '10 Pcs Campuran Ukuran',
    leadTime: '1 – 2 Hari',
    lifeExpectancy: '18 – 24 Bulan',
    wearSymptom: 'Rembesan air bubur menetes pada sambungan flens atau pintu bawah tangki chest.',
    actionRequired: 'Kencangkan baut menyilang atau ganti gasket saat pengosongan chest.'
  },
  {
    partCode: 'SP-NK-012',
    partName: 'Scraper / Karet Pendorong Tepi Inclined Thickener',
    unitSection: 'Inclined Thickener & Deckle Thickener',
    spec: 'Food/Mill Grade Polyurethane Skirt Strip Tebal 8 mm',
    criticality: 'NON-KRITIKAL',
    minStock: '4 Strip',
    leadTime: '2 – 4 Hari',
    lifeExpectancy: '6 – 9 Bulan',
    wearSymptom: 'Bubur menumpuk melekat di dinding saluran samping thickener.',
    actionRequired: 'Setel ulang jarak baut bibir scraper atau ganti strip karet.'
  },
  {
    partCode: 'SP-NK-013',
    partName: 'Pneumatic Solenoid Valve Reject Purging (ID-10 & Lamort)',
    unitSection: 'Panel Pneumatik Screen Reject',
    spec: '5/2-Way Solenoid Valve 24VDC / 220VAC + Silencer Exhaust',
    criticality: 'NON-KRITIKAL',
    minStock: '3 Unit Solenoid',
    leadTime: '1 – 3 Hari',
    lifeExpectancy: '18 – 24 Bulan',
    wearSymptom: 'Katup buang reject macet terbuka atau tidak mau menembak saat timer aktif.',
    actionRequired: 'Cek kumparan koil (ohm) dan bersihkan spool katup angin atau ganti unit solenoid.'
  },
  {
    partCode: 'SP-NK-014',
    partName: 'Selang Dosing Kimia & Foot-Valve Tangki Aditif',
    unitSection: 'Area Persiapan Kimia Mixing Chest',
    spec: 'PE/PTFE Tubing 6×8 mm & PVDF Check Foot-Valve',
    criticality: 'NON-KRITIKAL',
    minStock: '2 Roll Selang + 4 Foot-Valve',
    leadTime: 'Ready / 1 – 2 Hari',
    lifeExpectancy: '6 – 12 Bulan',
    wearSymptom: 'Selang mengeras retak atau cairan kimia turun kembali ke tangki akibat foot-valve bocor.',
    actionRequired: 'Ganti jalur selang dan cuci saringan foot-valve dengan air hangat.'
  }
];

export const STOCK_PREP_TROUBLESHOOTING: StockPrepTroubleshooting[] = [
  // 1. HYDRA PULPER & BROKE PULPER
  {
    id: 'ts-sp-1',
    stageOrder: 1,
    stageName: '1. Hydra Pulper & Broke Pulper',
    severity: 'Tinggi',
    symptom: 'Serat Belum Terurai Sempurna (Banyak Flakes / Gumpalan Kertas Masuk Dump Chest)',
    rootCauses: [
      'Konsistensi dalam bak Hydra Pulper terlalu kental (>5%) sehingga pusaran vortex macet/mati.',
      'Waktu batch pulping dipercepat (<15 menit) atau bahan baku mengandung kertas tahan air (wet strength tinggi).'
    ],
    correctiveActions: [
      'Tambah air White Water bertahap hingga pusaran tengah vortex aktif berputar kencang (target C = 3.0%–4.0%).',
      'Perpanjang waktu putaran 5–10 menit dan naikkan suhu air pulper ke 45–50°C untuk kertas ber-sizing kuat.'
    ],
    prevention: 'Selalu ukur timbangan bale vs flowmeter air setiap batch; pisahkan bahan baku kertas waterproof di gudang.'
  },
  {
    id: 'ts-sp-2',
    stageOrder: 1,
    stageName: '1. Hydra Pulper & Broke Pulper',
    severity: 'Tinggi',
    symptom: 'Hisapan Pompa PP-1 / PP-1B Tersumbat & Arus Motor Pulper Melonjak Tinggi',
    rootCauses: [
      'Akumulasi plastik, tali rafia, atau lakban melilit rotor pulper dan menutup lubang extraction plate.',
      'Kawat bale ikut masuk tersangkut pada impeller PP-1.'
    ],
    correctiveActions: [
      'Hentikan pengumpanan kertas baru, lakukan backflush air bertekanan dari sisi discharge PP-1.',
      'Jika masih tersumbat, kosongkan bak, pasang LOTO MCC, dan bersihkan lilitan plastik/kawat di bawah rotor secara manual.'
    ],
    prevention: 'Pastikan helper memotong dan menarik keluar seluruh tali/kawat pengikat bale sebelum kertas naik ke konveyor.'
  },

  // 2. HDC & THICKENER
  {
    id: 'ts-sp-3',
    stageOrder: 2,
    stageName: '2. HDC Cleaner, Ferromagnetic & Thickener',
    severity: 'Tinggi',
    symptom: 'Partikel Pasir, Staples atau Serpihan Logam Lolos Merusak Pelat Refiner DDR',
    rootCauses: [
      'Tangki junk trap bawah High Density Cleaner penuh belum dikuras sehingga pusaran membawa pasir naik kembali.',
      'Tekanan masuk HDC dari PP-2 terlalu rendah (<1.0 Bar) sehingga gaya sentrifugal lemah.'
    ],
    correctiveActions: [
      'Lakukan pengurasan junk trap HDC segera dan periksa kondisi kerak pada batang magnet Ferromagnetic.',
      'Pastikan valve suction PP-2 terbuka penuh dan cek impeller pompa PP-2 tidak aus agar head 20M tercapai.'
    ],
    prevention: 'Terapkan jadwal pengurasan trap HDC wajib setiap 2 jam sekali dan catat di ceklist shift.'
  },
  {
    id: 'ts-sp-4',
    stageOrder: 2,
    stageName: '2. HDC Cleaner, Ferromagnetic & Thickener',
    severity: 'Sedang',
    symptom: 'Inclined Thickener Meluber & Konsistensi Keluar Encer (<3.5%)',
    rootCauses: [
      'Permukaan kawat 60 Mesh tersumbat lendir, lem sticky, atau endapan kalsium karbonat.',
      'Laju aliran dari HDC melebihi kapasitas drainase layar miring.'
    ],
    correctiveActions: [
      'Semprot permukaan kawat dengan air bertekanan atau hentikan sebentar untuk penyikatan ringan.',
      'Cek keutuhan kawat (jika sobek segera tambal/ganti) agar serat tidak lolos ke saluran White Water.'
    ],
    prevention: 'Aktifkan shower pembersih kawat kontinu dan jadwalkan cuci asam/soda saat shutdown bulanan.'
  },

  // 3. INTEGRATED SCREEN ID-10 & VIBRATION SCREEN
  {
    id: 'ts-sp-5',
    stageOrder: 3,
    stageName: '3. Integrated Screen ID-10 & Vibration Screen',
    severity: 'Tinggi',
    symptom: 'Integrated Screen ID-10 Mengalami Choking (ΔP > 0.6 Bar & Aliran Terhenti)',
    rootCauses: [
      'Konsistensi umpan dari PP-4 terlalu tinggi (>1.8% akibat air pengencer kurang).',
      'Katup buang reject otomatis macet tertutup sehingga kotoran plastik menumpuk menyumbat slot keranjang.'
    ],
    correctiveActions: [
      'Buka manual katup purging reject selama 2–3 menit sambil menambah air dilusi di hisapan PP-4 (target C = 1.5%).',
      'Periksa solenoid dan pasokan angin katup reject; jika ΔP tetap terkunci, matikan ID-10 (LOTO) dan cuci basket.'
    ],
    prevention: 'Jaga konsistensi feed PP-4 ketat pada 1.4%–1.5% dan cek kerja solenoid purge tiap awal shift.'
  },
  {
    id: 'ts-sp-6',
    stageOrder: 3,
    stageName: '3. Integrated Screen ID-10 & Vibration Screen',
    severity: 'Sedang',
    symptom: 'Banyak Serat Bagus Terbuang ke Reject di Meja Vibration Screen (Fiber Loss Tinggi)',
    rootCauses: [
      'Air shower pembilas di atas Vibration Screen mati atau nozzle tersumbat sehingga serat mengering menggumpal.',
      'Karet pengganjal pegas putus membuat getaran meja tidak rata atau bukaan reject ID-10 terlalu lama.'
    ],
    correctiveActions: [
      'Buka valve shower Vibration Screen & bersihkan nozzle yang buntu segera.',
      'Kurangi durasi bukaan purge reject di ID-10 secara bertahap agar komposisi sampah vs serat seimbang.'
    ],
    prevention: 'Inspeksi visual ujung talang reject setiap 1 jam; limbah padat yang jatuh harus terlihat bersih dari gumpalan bubur putih.'
  },

  // 4. DOUBLE DISC REFINER & CONICAL REFINER
  {
    id: 'ts-sp-7',
    stageOrder: 4,
    stageName: '4. Double Disc Refiner & Conical Refiner',
    severity: 'Tinggi',
    symptom: 'Kertas Tisu Hasil Akhir Kaku, Mudah Sobek Getas & Susah Kering di Yankee (°SR Terlalu Tinggi >35°)',
    rootCauses: [
      'Beban daya (kW) pada Double Disc Refiner 18.5" disetel terlalu berat untuk grade tisu.',
      'Konsistensi umpan dari CRC-2 turun terlalu encer (<2.5%) sehingga pisau pelat memotong serat menjadi debu halus (fines).'
    ],
    correctiveActions: [
      'Buka segera gap cakram refiner ("LOAD OUT") kurangi beban 10–15 kW hingga °SR kembali ke rentang ideal 24–30 °SR.',
      'Periksa pembacaan CRC-2 dan kembalikan konsistensi masuk refiner ke 3.5%–4.0%.'
    ],
    prevention: 'Bedakan standar set-point kW refiner untuk produk Tisu vs MG HVS/Kraft; jangan pernah giling di atas 32 °SR untuk tisu.'
  },
  {
    id: 'ts-sp-8',
    stageOrder: 4,
    stageName: '4. Double Disc Refiner & Conical Refiner',
    severity: 'Tinggi',
    symptom: 'Muncul Suara Benturan Logam Keras & Getaran Tinggi dari DDR 18.5"',
    rootCauses: [
      'Aliran bubur dari pompa PP-3 tiba-tiba terputus atau pelat cakram sudah aus habis.',
      'Baut segmen pelat kendor atau ada potongan besi besar lolos dari HDC.'
    ],
    correctiveActions: [
      'SEGERA tekan "LOAD OUT" penuh dan MATIKAN motor Refiner 110 kW dalam hitungan detik!',
      'Pasang LOTO, buka casing refiner untuk memeriksa keutuhan segmen pelat dan benda keras yang terjepit.'
    ],
    prevention: 'Aktifkan interlock otomatis: jika flow/tekanan inlet PP-3 drop di bawah 0.8 Bar, refiner otomatis Load Out & trip.'
  },

  // 5. MIXING CHEST, M/C CHEST & CRC 1–4
  {
    id: 'ts-sp-9',
    stageOrder: 5,
    stageName: '5. Mixing Chest, M/C Chest & CRC 1–4',
    severity: 'Tinggi',
    symptom: 'Gramatur (GSM) Tisu Berubah Naik-Turun Ekstrem (> ±1.5 gsm) di PM JSM',
    rootCauses: [
      'Sensor CRC-3 / CRC-4 pada jalur M/C Chest (PP-15) terkalibrasi meleset atau tersangkut plastik di bilahnya.',
      'Tekanan air dilusi CRC lebih rendah dari tekanan pipa pulp sehingga valve pengencer gagal mengencerkan stok.'
    ],
    correctiveActions: [
      'Pindah kontrol CRC ke mode Manual sementara di nilai aman lalu bersihkan kran bypass & bilah sensor CRC.',
      'Pastikan tekanan pompa air dilusi minimal 1.0 Bar di atas tekanan pipa M/C Chest, lalu kalibrasi ulang dengan uji lab.'
    ],
    prevention: 'Wajib lakukan pencocokan gravimetrik lab vs layar CRC 1–4 minimal 1 kali setiap shift.'
  },
  {
    id: 'ts-sp-10',
    stageOrder: 5,
    stageName: '5. Mixing Chest, M/C Chest & CRC 1–4',
    severity: 'Sedang',
    symptom: 'Kertas Tisu Mudah Hancur Saat Basah (Wet Strength Drop) atau Terlalu Kasar',
    rootCauses: [
      'Pompa dosing zat aditif PAE Wet Strength atau Softener di Mixing Chest kehabisan stok tangki atau selang masuk angin (air lock).',
      'Proporsi penambahan Broke kering terlalu tinggi (>20%) melebihi jatah serat panjang NBKP.'
    ],
    correctiveActions: [
      'Periksa level tangki kimia, bleeding udara pada pompa dosing diaphragm, dan ukur ulang debit aktual (ml/menit).',
      'Kurangi sementara bukaan valve broke ke Mixing Chest dan naikkan proporsi NBKP sesuai resep grade.'
    ],
    prevention: 'Pasang indikator level minimum dengan alarm pada seluruh tangki harian kimia tisu.'
  },

  // 6. APPROACH SYSTEM (FAN PUMP, VORTEC & LAMORT H-1000)
  {
    id: 'ts-sp-11',
    stageOrder: 6,
    stageName: '6. Approach System (Fan Pump, Vortec & Lamort H-1000)',
    severity: 'Tinggi',
    symptom: 'Banyak Lubang Jarum (Pinholes) & Bercak Busa pada Lembaran Tisu di Cylinder Mould',
    rootCauses: [
      'Udara terhisap masuk lewat gland seal/mechanical seal Fan Pump 110 kW atau level Wire Pit turun di bawah pipa hisap.',
      'Pipa jatuh White Water ke dalam Wire Pit/Seal Pit tidak tercelup sehingga memicu pusaran udara & busa.'
    ],
    correctiveActions: [
      'Naikkan level Wire Pit (>65%) dan periksa kebocoran flens hisap Fan Pump serta tekanan air seal.',
      'Tambahkan sedikit dosis Defoamer di bak Wire Pit / Stuff Box hingga busa menghilang.'
    ],
    prevention: 'Pastikan ujung pipa balik White Water selalu tenggelam di bawah permukaan cairan pit.'
  },
  {
    id: 'ts-sp-12',
    stageOrder: 6,
    stageName: '6. Approach System (Fan Pump, Vortec & Lamort H-1000)',
    severity: 'Tinggi',
    symptom: 'Bintik Hitam (Dirt Spots) & Lobang Kertas Akibat Gumpalan Serat Lolos ke Vat JSM',
    rootCauses: [
      'Salah satu atau lebih ujung bawah cone Vortec Stage 1 (4-107×7 pcs) mampet sehingga kotoran berat terdorong keluar di aliran accept.',
      'Basket slot Lamort Screen H-1000 mengalami keausan / sobek atau katup reject Lamort mampet.'
    ],
    correctiveActions: [
      'Periksa sentuhan & semburan seluruh 7 ujung apex Vortec Stage 1 + 2 Stage 2 — tusuk bersihkan yang tersumbat.',
      'Buka purging Lamort H-1000 selama 1 menit; jika tetap lolos kotoran, jadwalkan inspeksi celah slot basket.'
    ],
    prevention: 'Inspeksi visual semburan seluruh ujung apex Vortec setiap 2 jam sebagai rutinitas wajib Operator Wet End.'
  },

  // 7. PM JSM 54X11320012 (CYLINDER MOULD DOUBLE FELT -> JUMBO ROLL)
  {
    id: 'ts-sp-13',
    stageOrder: 7,
    stageName: '7. PM JSM 54X11320012 (Cylinder Mould -> Jumbo Roll Tisu)',
    severity: 'Tinggi',
    symptom: 'Kertas Hancur (Crushing) di Press Nip Double Felt atau Tertinggal di Kawat Cylinder Mould',
    rootCauses: [
      'Pori Felt Atas atau Felt Bawah kotor buntu (Blinding) atau vakum UHLE Box Atas/Bawah turun di bawah -20 kPa.',
      'Konsistensi Vat PM JSM naik kelewat kental (>0.42%) akibat Basis Weight terlalu besar terhadap debit Fan Pump.'
    ],
    correctiveActions: [
      'Pastikan kedua HP Oscillating Shower (Felt Atas & Bawah, 10–14 Bar) dan kedua UHLE Vacuum Box menyala penuh.',
      'Turunkan sementara tekanan Press Nip 0.5 Bar dan stabilkan konsistensi Vat pada 0.25%–0.35%.'
    ],
    prevention: 'Lakukan pencucian kimia Felt Atas & Felt Bawah secara rutin tiap shutdown terencana.'
  },
  {
    id: 'ts-sp-14',
    stageOrder: 7,
    stageName: '7. PM JSM 54X11320012 (Cylinder Mould -> Jumbo Roll Tisu)',
    severity: 'Tinggi',
    symptom: 'Crepe Tisu Tidak Teratur / Kertas Putus di Doctor Blade & Produksi Shift < 2.000 Kg',
    rootCauses: [
      'Bilah Creping Doctor Blade tumpul/berlekuk atau suhu permukaan Yankee tidak stabil (air kondensat terjebak / steam drop).',
      'Kadar air kertas keluar Press terlalu basah (>60% moisture) membebani pengeringan Yankee.'
    ],
    correctiveActions: [
      'Ganti bilah Creping Blade pada sudut 18°–23° (pakai sarung tangan anti-sayat Level 5) dan cek aliran kondensat di Steam Trap Yankee.',
      'Seimbangkan tekanan Press Nip Double Felt (OS vs DS < 0.1 Bar) dan jaga kecepatan jalan stabil 145–175 MPM untuk mencapai 2.000 Kg/Shift.'
    ],
    prevention: 'Koordinasikan stabilitas stok Mixing/M/C Chest Stock Prep dengan Operator PM JSM sebelum menaikkan kecepatan ke target produksi.'
  }
];

export const STOCK_PREP_MANUAL_STATS = {
  totalStandardSpecs: STOCK_PREP_STANDARD_PARAMS.length,
  totalFlowNodes: STOCK_PREP_FLOW_NODES.length,
  totalSops: STOCK_PREP_SOPS.length,
  totalIks: STOCK_PREP_IKS.length,
  totalCriticalParts: STOCK_PREP_SPAREPARTS.filter((p) => p.criticality === 'KRITIKAL').length,
  totalNonCriticalParts: STOCK_PREP_SPAREPARTS.filter((p) => p.criticality === 'NON-KRITIKAL').length,
  totalTroubleshooting: STOCK_PREP_TROUBLESHOOTING.length,
};
