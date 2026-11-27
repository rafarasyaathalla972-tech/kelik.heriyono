import {
  JsmMachineMeta,
  JsmSpecRow,
  JsmProcessStage,
  JsmSopDocument,
  JsmWorkInstruction,
  JsmSparepartItem,
  JsmTroubleshootingItem,
} from './jsmManualTypes';

export const JSM_MANUAL_META: JsmMachineMeta = {
  documentCode: 'PUP-ENG-PM-JSM-001',
  revision: 'Rev. 01 / Resmi Pabrik',
  effectiveDate: 'Berlaku Aktif — Standar Operasi PT. PUP',
  companyName: 'PT. PANCA USAHATAMA PARAMITA (PT. PUP)',
  approvedByTitle: 'Kepala Pabrik (Head of Factory)',
  approvedByName: 'Kelik Heriyono',
  machineBrand: 'JSM',
  machineOrigin: 'Taiwan (Buatan Taiwan)',
  machineModel: 'Type 54X11320012 1/2',
  machineClass: 'Cylinder Mould Double-Felt (Felt Atas & Bawah) Tissue & MG Paper Machine',
  plantUnits: 'Unit Mesin Kertas PM (Cylinder Mould Line)',
  shiftTargetKg: 2000,
  documentTitle: 'MANUAL BOOK RESMI, SOP, IK, SPAREPART & TROUBLESHOOTING MESIN PM JSM TYPE 54X11320012 1/2',
  subtitle: 'Panduan Teknis Lengkap Operasi Cylinder Mould Double Felt (Atas & Bawah) hingga Jumbo Roll Pope Reel',
  badgePhotoUrl: '/assets/jsm-manual/jsm_badge_54x11320012.jpg',
  machinePhotoUrl: '/assets/jsm-manual/jsm_machine_photo.jpg',
};

export const JSM_FOREWORD = {
  heading: 'PENGESAHAN & SAMBUTAN KEPALA PABRIK',
  salutation: 'Kepada Seluruh Kepala Unit PM, Kepala Regu (Karu), Operator PM, Helper, Tim Mekanik & QC PT. Panca Usahatama Paramita,',
  paragraphs: [
    'Dokumen teknis ini disusun dan disahkan secara resmi sebagai pedoman baku pengoperasian, perawatan preventif, dan penanganan gangguan untuk mesin Paper Machine (PM) merek JSM Type 54X11320012 1/2 buatan Taiwan bertipe Cylinder Mould Former dengan konfigurasi Double Felt (Felt Atas dan Felt Bawah).',
    'Berbeda dengan mesin tipe Fourdrinier datar, karakteristik utama mesin JSM 54X11320012 1/2 mengandalkan silinder kawat (Cylinder Mould) yang terendam di dalam bak bubur (Vat) untuk membentuk serat melalui perbedaan tinggi hidrolik (hydrostatic head) dan hisapan vakum terarah. Lembaran basah lalu diangkat oleh Couch Roll bersama Felt Atas (Top Pickup Felt), masuk ke celah Press Nip bersama Felt Bawah (Bottom Press Felt) untuk pemerasan dua arah, dan ditempelkan ke Yankee Dryer berdiameter besar hingga dikupas Creping Doctor Blade dan digulung menjadi Jumbo Roll di Pope Reel.',
    'Setiap personel wajib mematuhi batas parameter operasi (kecepatan, konsistensi vat, keseimbangan tensi Felt Atas & Felt Bawah, tekanan press nip, tekanan steam Yankee, dan sudut doctor blade) serta disiplin melaksanakan LOTO sebelum pemeliharaan guna menjamin pencapaian target produksi harian 2.000 Kg/Shift dengan kualitas Grade A konsisten dan zero accident.'
  ]
};

export const JSM_SPECIFICATIONS: JsmSpecRow[] = [
  {
    category: 'Identitas Unit',
    parameter: 'Merek / Tipe Cor Frame Resmi',
    standardValue: 'JSM — Type 54X11320012 1/2',
    tolerance: 'Asli Pabrikan Taiwan',
    remarks: 'Tertera langsung pada emboss rangka besi cor (cast iron housing) mesin'
  },
  {
    category: 'Identitas Unit',
    parameter: 'Jenis Sistem Pembentuk & Konfigurasi Felt',
    standardValue: 'Cylinder Mould (Vat Uniflow / Counterflow)',
    tolerance: 'Single Cylinder + Double Felt (Atas & Bawah)',
    remarks: 'Dilengkapi Couch Roll pneumatik, Felt Atas (Pickup) & Felt Bawah (Press)'
  },
  {
    category: 'Kapasitas & Kecepatan',
    parameter: 'Target Produksi Harian per Shift',
    standardValue: '2.000 Kg / Shift (6.000 Kg / Hari)',
    tolerance: '± 5% per grade',
    remarks: 'Sesuai sasaran operasional Kepala Unit PM PT. PUP (3 Shift @ 8 jam)'
  },
  {
    category: 'Kapasitas & Kecepatan',
    parameter: 'Kecepatan Desain / Operasi Normal',
    standardValue: 'Desain Maks. 200 MPM | Operasi 110 – 175 MPM',
    tolerance: '± 2 MPM (VFD Sync)',
    remarks: 'Sinkronisasi elektronik antara Drive Yankee, Felt, dan Pope Reel'
  },
  {
    category: 'Kualitas Lembaran',
    parameter: 'Rentang Gramatur Produk (GSM)',
    standardValue: '13 – 28 gsm (Tissue & MG HVS / Dorslag)',
    tolerance: '± 1.0 gsm',
    remarks: 'Dikendalikan lewat CRC Consistency, Fan Pump & Speed'
  },
  {
    category: 'Kualitas Lembaran',
    parameter: 'Lebar Kerja Bersih (Trim Width Pope Reel)',
    standardValue: '1.575 – 1.880 mm (Lebar Jumbo Roll)',
    tolerance: '± 5 mm (Trim Jet)',
    remarks: 'Disesuaikan posisi nozzle edge trimmer dan deckle vat'
  },
  {
    category: 'Wet End (Cylinder Mould)',
    parameter: 'Dimensi Silinder Kawat (Cylinder Mould)',
    standardValue: 'Ø 1.000 – 1.250 mm × Lebar 1.950 mm',
    tolerance: 'Run-out < 0.15 mm',
    remarks: 'Rangka spider SS304 + Backing Wire 14 mesh + Face Wire 65–80 mesh'
  },
  {
    category: 'Wet End (Cylinder Mould)',
    parameter: 'Konsistensi Bubur dalam Vat',
    standardValue: '0.25% – 0.38%',
    tolerance: '± 0.03%',
    remarks: 'Pengenceran dari CRC (2.6–2.8%) oleh Fan Pump dengan White Water'
  },
  {
    category: 'Press & Double Felt',
    parameter: 'Tekanan Linear Press Roll (Double-Felt Nip)',
    standardValue: '25 – 45 kN/m (3.0 – 5.5 Bar Pneumatik)',
    tolerance: 'Seimbang Kiri vs Kanan ± 0.1 Bar',
    remarks: 'Pemerasan 2 arah lewat Felt Atas & Felt Bawah; dryness masuk Yankee 40%–45%'
  },
  {
    category: 'Press & Double Felt',
    parameter: 'Vakum UHLE Box & HP Shower (2 Jalur Felt)',
    standardValue: '-25 s/d -45 kPa | HP Shower 10–14 Bar',
    tolerance: 'Aktif terpisah: Jalur Atas & Jalur Bawah',
    remarks: 'Menjaga permeabilitas Felt Atas & Felt Bawah tetap terbuka bersih'
  },
  {
    category: 'Dryer & Creping',
    parameter: 'Silinder Pengering Utama (Yankee Dryer)',
    standardValue: 'Ø 2.200 – 2.500 mm (High-Alloy Cast Iron)',
    tolerance: 'Permukaan Mirror-Polished',
    remarks: 'Dilengkapi Canopy Exhaust Hood, Rotary Steam Joint & Internal Syphon'
  },
  {
    category: 'Dryer & Creping',
    parameter: 'Tekanan Steam Kerja Yankee Dryer',
    standardValue: '1.5 – 3.5 Bar (Desain Maks. 5.0 Bar)',
    tolerance: '± 0.15 Bar',
    remarks: 'Delta P steam inlet vs kondensat dijaga 0.3 – 0.6 Bar'
  },
  {
    category: 'Dryer & Creping',
    parameter: 'Sudut Kontak Creping Doctor Blade',
    standardValue: '18° – 23° terhadap garis singgung Yankee',
    tolerance: 'Osilasi mekanis aktif',
    remarks: 'Menghasilkan efek crepe 12% – 18% untuk tisu / lepas bersih untuk MG'
  },
  {
    category: 'Produk Akhir',
    parameter: 'Kadar Air Akhir (Moisture) & Diameter Roll',
    standardValue: 'Moisture 6.0% – 8.0% | Max Ø Jumbo Roll 1.150 mm',
    tolerance: '± 0.5% Moisture',
    remarks: 'Digulung di Pope Reel & ditimbang langsung dalam satuan Kilogram (Kg)'
  },
  {
    category: 'Utilitas & Listrik',
    parameter: 'Daya Listrik, Udara & Air Proses',
    standardValue: '380V / 3-Phase / 50Hz | Udara Tekan 6–7 Bar',
    tolerance: 'HP Shower Felt 10–15 Bar',
    remarks: 'Dilengkapi panel kontrol lokal pneumatik + inverter VFD utama'
  }
];

export const JSM_PROCESS_STAGES: JsmProcessStage[] = [
  {
    id: 'stage-vat',
    stageNumber: 1,
    code: 'ST-01',
    name: 'Approach Flow, Stuffbox & Cylinder Vat',
    zone: 'Wet End & Vat',
    picRole: 'Operator Wet End & Helper Stock Prep',
    functionSummary: 'Mengencerkan bubur dari Chest 4 via CRC dan Fan Pump hingga konsistensi ultra-rendah (0.25–0.38%), menyaring kotoran terakhir, dan mendistribusikan suspensi serat merata ke seluruh lebar bak Cylinder Vat.',
    workingMechanism: 'Bubur kental dari Stuffbox turun melalui Basis Weight Valve bercampur dengan White Water di Fan Pump. Aliran masuk melalui distributor manifold ke ruang pendekatan (approach chamber) Vat, melimpah melewati weir pengatur level agar tinggi genangan konstan pada 65–75% tinggi silinder.',
    targetParameters: [
      { label: 'Konsistensi CRC Masuk', value: '2.60 - 2.80', unit: '%' },
      { label: 'Konsistensi Dalam Vat', value: '0.25 - 0.38', unit: '%' },
      { label: 'Level Genangan Vat', value: '65 - 75', unit: '% tinggi silinder' },
      { label: 'Tekanan Screen Approach', value: '0.8 - 1.4', unit: 'Bar' }
    ],
    routineChecks: [
      'Pastikan aliran overflow weir Vat mengalir tipis merata sepanjang lebar mesin tanpa riak berlebih.',
      'Cek tidak ada busa tebal atau gumpalan serat mengambang di sudut Vat.',
      'Verifikasi pembacaan bukaan Basis Weight Valve sesuai target GSM produk berjalan.'
    ],
    safetyWarning: 'Lantai area Wet End selalu basah; wajib sepatu safety anti-slip dan hindari memasukkan tangan ke ruang agitasi Vat saat pompa Fan Pump hidup.',
    hotspot: { x: 0.11, y: 0.66 }
  },
  {
    id: 'stage-cylinder',
    stageNumber: 2,
    code: 'ST-02',
    name: 'Cylinder Mould Former (Pembentuk Serat)',
    zone: 'Forming & Felt',
    picRole: 'Operator Wet End',
    functionSummary: 'Membentuk lembaran serat basah (wet web) secara kontinu di atas permukaan kawat mesh yang berputar di dalam genangan bubur Vat.',
    workingMechanism: 'Air dari suspensi serat menembus kawat halus (face wire) masuk ke rongga dalam silinder akibat selisih tinggi permukaan luar dan dalam (hydrostatic head) serta bantuan hisapan ringan. Serat tertahan di permukaan kawat membentuk lapisan tisu seragam, sementara air filtrat (white water) mengalir keluar dari sisi poros silinder.',
    targetParameters: [
      { label: 'Kecepatan Putar Silinder', value: '110 - 175', unit: 'MPM' },
      { label: 'Tekanan Shower Pembersih Wire', value: '4.5 - 6.0', unit: 'Bar' },
      { label: 'Dryness Web Keluar Vat', value: '12 - 15', unit: '%' },
      { label: 'Kerapatan Face Wire', value: '65 - 80', unit: 'Mesh' }
    ],
    routineChecks: [
      'Amati warna dan kehalusan permukaan kawat silinder setelah melewati shower pembersih — harus bebas tambalan serat.',
      'Periksa segel karet sisi kiri-kanan (Vat End Seal / Deckle Strap) tidak bocor deras.',
      'Dengarkan suara bearing trunnion silinder dan cek suhu housing (< 60°C).'
    ],
    safetyWarning: 'Dilarang menyentuh kawat Cylinder Mould yang berputar dengan pengikis logam keras; gunakan hanya shower air bertekanan atau sikat nilon saat shutdown LOTO.',
    hotspot: { x: 0.22, y: 0.60 }
  },
  {
    id: 'stage-couch-felt',
    stageNumber: 3,
    code: 'ST-03',
    name: 'Couch Roll & Felt Atas (Top Pickup Felt)',
    zone: 'Forming & Felt',
    picRole: 'Operator Wet End & Karu Shift',
    functionSummary: 'Memindahkan lembaran serat basah yang rapuh dari kawat Cylinder Mould ke Felt Atas (Top Pickup Felt), serta menjaga kebersihan dan kelurusan lintasan Felt Atas.',
    workingMechanism: 'Couch Roll berlapis karet lunak menekan lembut puncak silinder (pukul 12.00) dengan Felt Atas melintas di tengahnya. Lembaran basah menempel di sisi bawah Felt Atas dan terbawa menuju Press Section, sementara lintasan balik Felt Atas dicuci oleh Top HP Oscillating Shower dan disedot Top UHLE Vacuum Box.',
    targetParameters: [
      { label: 'Tekanan Silinder Couch Roll', value: '1.2 - 2.0', unit: 'Bar' },
      { label: 'Ketegangan Felt Atas (Top)', value: '2.2 - 3.2', unit: 'kN/m' },
      { label: 'Vakum UHLE Box Atas', value: '-25 s/d -40', unit: 'kPa' },
      { label: 'Tekanan HP Shower Atas', value: '10 - 14', unit: 'Bar' }
    ],
    routineChecks: [
      'Pastikan Felt Guide Atas bergerak lincah menjaga Felt Atas tetap di tengah lintasan.',
      'Cek seluruh nozzle HP Shower Atas menyemprot rata dan slot UHLE Box Atas tidak buntu serat.',
      'Periksa kontak Couch Roll agar transfer web 100% utuh dari Cylinder Mould ke Felt Atas.'
    ],
    safetyWarning: 'Titik jepit (Nip Point) antara Couch Roll dan Cylinder Mould sangat berbahaya — jaga jarak aman dan pastikan pelindung nip terpasang.',
    hotspot: { x: 0.32, y: 0.34 }
  },
  {
    id: 'stage-press',
    stageNumber: 4,
    code: 'ST-04',
    name: 'Double-Felt Press Section (Felt Atas + Felt Bawah)',
    zone: 'Press Section',
    picRole: 'Operator PM (Control Panel)',
    functionSummary: 'Memeras air bebas secara dua arah melalui apitan Double Felt (Felt Atas + Lembaran + Felt Bawah) pada Main Press Nip, lalu menempelkan web ke Yankee Dryer.',
    workingMechanism: 'Lembaran yang menempel pada Felt Atas masuk ke celah tekanan tinggi Main Press Nip yang dijepit oleh Felt Bawah (Bottom Press Felt) pada Bottom Press Roll. Air bebas terperas merata ke atas (Felt Atas) dan ke bawah (Felt Bawah) untuk disedot oleh UHLE Box Atas & UHLE Box Bawah, lalu Felt Atas membawa lembaran ber-dryness 40–45% menempel erat ke permukaan panas Yankee via Touch/Pressure Roll.',
    targetParameters: [
      { label: 'Linear Press Nip Pressure', value: '28 - 48', unit: 'kN/m' },
      { label: 'Ketegangan Felt Bawah', value: '2.4 - 3.5', unit: 'kN/m' },
      { label: 'Vakum UHLE Box Bawah', value: '-30 s/d -45', unit: 'kPa' },
      { label: 'Dryness Masuk Yankee', value: '40 - 45', unit: '%' }
    ],
    routineChecks: [
      'Bandingkan manometer tekanan Press Roll sisi OS & DS pada panel hijau JSM (selisih < 0.1 Bar).',
      'Pastikan Felt Guide Bawah & Felt Stretcher Bawah berjalan stabil tanpa selip terhadap Felt Atas.',
      'Cek HP Shower Bawah dan aliran air perasan pada talang bawah (save-all pan) mengalir lancar.'
    ],
    safetyWarning: 'Jangan menaikkan tekanan Press Nip mendadak di atas 6 Bar dan pantau keselarasan lari Felt Atas & Felt Bawah agar tidak melipat di celah nip.',
    hotspot: { x: 0.46, y: 0.62 }
  },
  {
    id: 'stage-yankee',
    stageNumber: 5,
    code: 'ST-05',
    name: 'Yankee Dryer Cylinder & Exhaust Canopy Hood',
    zone: 'Yankee & Creping',
    picRole: 'Operator PM & Kepala Regu',
    functionSummary: 'Mengeringkan lembaran kertas secara instan dari dryness ~40% hingga kadar air target 6–8% dalam kurang dari satu putaran penuh menggunakan panas konduksi steam dan udara panas hood.',
    workingMechanism: 'Steam jenuh bertekanan masuk melalui Rotary Steam Joint di poros penggerak memanaskan dinding besi cor Yankee berdiameter besar. Kondensat di dalam silinder disedot terus oleh pipa syphon berkat selisih tekanan (Delta P). Di atas silinder, Canopy Hood menghembuskan dan menghisap uap air jenuh agar pengeringan berlangsung cepat dan merata.',
    targetParameters: [
      { label: 'Tekanan Steam Masuk', value: '1.5 - 3.5', unit: 'Bar' },
      { label: 'Suhu Permukaan Shell Yankee', value: '105 - 128', unit: '°C' },
      { label: 'Differential Pressure (ΔP)', value: '0.3 - 0.6', unit: 'Bar' },
      { label: 'Kadar Air Target (Moisture)', value: '6.0 - 8.0', unit: '%' }
    ],
    routineChecks: [
      'Periksa putaran Steam Trap dan kaca intip (sight glass) aliran kondensat agar tidak terjadi genangan air (waterlogging) dalam Yankee.',
      'Dengarkan ada tidaknya kebocoran uap halus pada seal Rotary Joint.',
      'Pastikan blower Exhaust Canopy Hood menyala penuh untuk mencegah kondensasi menetes ke lembaran tisu.'
    ],
    safetyWarning: 'BAHAYA SUHU TINGGI (>120°C) & TEKANAN UAP! Jangan membuka manhole/flange Yankee sebelum tekanan = 0.0 Bar dan suhu turun < 45°C.',
    hotspot: { x: 0.63, y: 0.43 }
  },
  {
    id: 'stage-doctor',
    stageNumber: 6,
    code: 'ST-06',
    name: 'Creping Doctor Blade Assembly (Cut-off & Creping)',
    zone: 'Yankee & Creping',
    picRole: 'Operator Dry End & Karu Shift',
    functionSummary: 'Melepaskan lembaran kering dari permukaan Yankee Dryer sekaligus membentuk lipatan mikro (micro-crepe) yang memberikan kelembutan, ketebalan, dan kelenturan produk tisu.',
    workingMechanism: 'Bilah baja tipis (Doctor Blade) terpasang pada holder pneumatik berosilasi di sisi turun Yankee pada sudut serang 18°–23°. Saat lembaran kering menabrak ujung bilah tajam, lembaran terkumpul sejenak menjadi gelombang mikro teratur lalu dilepas menuju guide roll. Bilah pembersih (cleaning blade) di bawahnya menjaga permukaan silinder bebas kerak serat.',
    targetParameters: [
      { label: 'Sudut Kontak Creping Blade', value: '18 - 23', unit: 'Derajat (°)' },
      { label: 'Tekanan Pneumatik Holder', value: '1.5 - 2.4', unit: 'Bar' },
      { label: 'Rasio Crepe (Yankee vs Reel)', value: '12 - 18', unit: '%' },
      { label: 'Umur Pakai Bilah Baja', value: '8 - 24', unit: 'Jam operasi' }
    ],
    routineChecks: [
      'Amati kehalusan tekstur crepe dan cek apakah ada garis goresan atau bercak gosong pada permukaan Yankee.',
      'Pastikan osilator holder bergerak bolak-balik perlahan untuk mencegah aus beralur pada shell Yankee.',
      'Periksa ketajaman bilah setiap pergantian Jumbo Roll — segera ganti jika serat mulai menempel lolos (sheet picking).'
    ],
    safetyWarning: 'Ujung Doctor Blade SANGAT TAJAM seperti silet! Wajib kenakan sarung tangan anti-sayat (cut-resistant Level 5) dan arm-guard saat mengganti atau membersihkan bilah.',
    hotspot: { x: 0.74, y: 0.56 }
  },
  {
    id: 'stage-reel',
    stageNumber: 7,
    code: 'ST-07',
    name: 'Pope Reel & Jumbo Roll Reeler (Produk Jadi)',
    zone: 'Reeling & Finishing',
    picRole: 'Operator Dry End & Helper Packing',
    functionSummary: 'Menggulung lembaran tisu atau kertas MG yang telah kering secara rapi dan rata kekencangannya di atas spool besi menjadi Jumbo Roll berstandar berat pabrik.',
    workingMechanism: 'Drum penggerak utama Pope Reel memutar spool besi melalui kontak garis (surface winding) yang diatur tekanannya oleh lengan sekunder (Secondary Arm) pneumatik. Kecepatan drum Pope Reel sedikit lebih lambat dari Yankee sesuai rasio crepe yang diinginkan. Ketika diameter roll mencapai target (~900–1.150 mm), operator melakukan Turn-Up otomatis/manual ke spool kosong baru.',
    targetParameters: [
      { label: 'Diameter Maksimum Jumbo Roll', value: '950 - 1.150', unit: 'mm' },
      { label: 'Target Produksi Shift', value: '2.000', unit: 'Kg / Shift' },
      { label: 'Kekerasan Gulungan (Hardness)', value: '68 - 78', unit: 'Shore' },
      { label: 'Batas Toleransi Cacat Tepi', value: '< 5', unit: 'mm telescoping' }
    ],
    routineChecks: [
      'Raba sisi kiri, tengah, dan kanan Jumbo Roll yang sedang digulung — pastikan kekerasan merata tanpa tonjolan (baggy spot).',
      'Ambil sampel kertas setiap pergantian roll untuk uji Lab QC: Gramatur (GSM), Moisture (%), Tensile MD/CD, dan Tebal (Micron).',
      'Timbang setiap Jumbo Roll menggunakan timbangan gantung hoist dalam satuan Kilogram (Kg) dan catat kode grade pada label roll.'
    ],
    safetyWarning: 'Jaga jarak aman dari putaran Spool Pope Reel dan pastikan jalur Overhead Crane/Hoist bebas personel sebelum mengangkat Jumbo Roll penuh.',
    hotspot: { x: 0.87, y: 0.54 }
  }
];

export const JSM_SOPS: JsmSopDocument[] = [
  {
    code: 'SOP-JSM-01',
    title: 'Pemeriksaan & Audit Pra-Start Mesin PM JSM 54X11320012 1/2',
    category: 'Pre-Start',
    picRole: 'Kepala Unit PM & Kepala Regu (Karu)',
    estimatedDuration: '20 – 30 Menit',
    objective: 'Memastikan seluruh sistem mekanis, pelumasan, pneumatik, kelistrikan, kawat Cylinder Mould, Felt, dan Yankee aman serta siap operasi tanpa risiko kerusakan awal.',
    ppeRequired: [
      'Helm Safety & Sepatu Safety Anti-Slip',
      'Earplug (Pelindung Telinga)',
      'Sarung Tangan Kerja & Kacamata Safety'
    ],
    prerequisites: [
      'Seluruh kartu LOTO perbaikan mekanik/elektrik telah dicabut resmi sesuai prosedur.',
      'Stok bubur di Chest 4 Stock Prep tersedia minimal level 60% dan air bersih/white water cukup.',
      'Boiler telah menyuplai steam siap pada manifold utama (tekanan line 4–5 Bar).'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Periksa area bak Vat dan permukaan Cylinder Mould: pastikan bebas benda asing (baut, alat kerja, gumpalan keras) dan segel karet sisi (End Seal) terpasang rapat.',
        verification: 'Visual bersih 100%, kawat silinder tidak sobek atau penyok.',
        critical: true
      },
      {
        stepNo: 2,
        action: 'Periksa jalur Double Felt (Felt Atas & Felt Bawah): pastikan bebas benda terselip di roll guide/stretcher atas maupun bawah, tensi awal aman (~1.5 kN/m), dan kedua slot UHLE vacuum bersih.',
        verification: 'Felt Atas dan Felt Bawah rata tidak terlipat di salah satu sisi rangka.',
        critical: true
      },
      {
        stepNo: 3,
        action: 'Verifikasi level oli gearbox utama, pelumasan bearing Yankee Dryer, bearing Cylinder Mould, serta pastikan pompa sirkulasi oli Yankee aktif.',
        verification: 'Sight glass oli berada di antara garis Min-Max, aliran oli balik normal.',
        critical: true
      },
      {
        stepNo: 4,
        action: 'Periksa tekanan angin instrumen pada panel lokal JSM (min. 6.0 Bar) dan uji gerak manual Couch Roll serta Press Roll posisi "OPEN / RELEASE".',
        verification: 'Manometer supply 6.0–7.0 Bar; kedua sisi OS & DS bergerak simetris.',
      },
      {
        stepNo: 5,
        action: 'Periksa pemasangan Creping Doctor Blade & Cleaning Blade dalam holder serta cek kesiapan spool kosong di rak primer Pope Reel.',
        verification: 'Bilah baru terpasang rata tanpa celah cahaya saat kontak ringan.',
      }
    ],
    prohibitions: [
      'DILARANG menjalankan motor utama jika pompa sirkulasi oli pelumas Yankee belum menyala.',
      'DILARANG memanaskan Yankee Dryer dalam kondisi diam (tanpa putaran) untuk mencegah shell melengkung (thermal bowing).'
    ]
  },
  {
    code: 'SOP-JSM-02',
    title: 'Prosedur Start-Up Basah, Pemanasan Yankee & Pengisian Vat',
    category: 'Start-Up',
    picRole: 'Operator Wet End & Operator PM',
    estimatedDuration: '25 – 40 Menit',
    objective: 'Mengisi sirkulasi air dan bubur ke Cylinder Vat secara terkendali sekaligus memanaskan silinder Yankee secara bertahap tanpa kejutan termal (thermal shock).',
    ppeRequired: [
      'Helm Safety, Sepatu Anti-Slip, Earplug',
      'Sarung Tangan Tahan Panas (Area Steam Yankee)'
    ],
    prerequisites: [
      'SOP-JSM-01 selesai disetujui Karu Shift.',
      'Shower pembersih Wire serta HP Shower Felt Atas & Felt Bawah siap menyuplai air jernih.'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Nyalakan motor penggerak mesin pada kecepatan merayap (Crawl Speed 20–30 MPM) lalu aktifkan HP Shower Felt Atas & Bawah, Wire Cleaning Shower, dan pompa Vakum UHLE Atas/Bawah.',
        verification: 'Felt Atas, Felt Bawah, dan Cylinder Mould berputar halus tanpa gesekan logam.',
        critical: true
      },
      {
        stepNo: 2,
        action: 'Buka valve Bypass Steam dan Condensate pada Yankee Dryer secara perlahan bertahap (naik maksimal +0.5 Bar tiap 5 menit) hingga mencapai suhu permukaan ~95°C.',
        verification: 'Kondensat mengalir lancar di sight glass tanpa bunyi water-hammer.',
        critical: true
      },
      {
        stepNo: 3,
        action: 'Buka valve White Water ke Fan Pump untuk mengisi Vat hingga mencapai level operasional dan air melimpah tipis melewati pintu overflow.',
        verification: 'Level Vat stabil 70%; aliran overflow tidak meluber ke lantai.'
      },
      {
        stepNo: 4,
        action: 'Aktifkan Pompa Chest 4 & CRC (set target 2.6–2.8%), lalu buka perlahan Basis Weight Valve sesuai resep awal grade produk.',
        verification: 'Lapisan serat putih mulai menempel merata di permukaan Cylinder Mould.'
      },
      {
        stepNo: 5,
        action: 'Turunkan Couch Roll secara perlahan (1.2–1.5 Bar) agar lembaran serat basah berpindah dari kawat Cylinder Mould ke Felt Atas (Top Pickup Felt).',
        verification: 'Web menempel penuh ke Felt Atas tanpa bolong atau sobek di bagian tepi.'
      }
    ],
    prohibitions: [
      'JANGAN langsung membuka penuh valve steam utama saat Yankee masih dingin (risiko retak/deformasi shell cast iron).',
      'JANGAN mengaktifkan Press Roll sebelum Felt Atas dan Felt Bawah benar-benar basah merata.'
    ]
  },
  {
    code: 'SOP-JSM-03',
    title: 'Prosedur Penempelan Lembaran (Threading) ke Double Felt, Yankee & Pope Reel',
    category: 'Start-Up',
    picRole: 'Operator PM, Operator Dry End & Helper',
    estimatedDuration: '10 – 15 Menit',
    objective: 'Memeras lembaran di apitan Press Nip (Felt Atas + Felt Bawah), menempelkan web dari Felt Atas ke Yankee Dryer, memotong tail, dan menggulung ke Pope Reel.',
    ppeRequired: [
      'Helm Safety, Sepatu Anti-Slip',
      'Sarung Tangan Anti-Sayat (Saat area Doctor Blade)',
      'Earplug'
    ],
    prerequisites: [
      'Lembaran web sudah menempel rata di Felt Atas.',
      'Suhu shell Yankee minimal 100°C, Felt Bawah berjalan stabil, dan Creping Doctor Blade dalam posisi kontak siap.'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Tutup (Engage) Main Press Nip (apitan Felt Atas & Felt Bawah) dan Yankee Pressure Roll secara bertahap dengan tekanan awal 2.5 Bar OS & DS.',
        verification: 'Air terperas bersih oleh Double Felt dan lembaran menempel mulus di permukaan Yankee tanpa lipatan.',
        critical: true
      },
      {
        stepNo: 2,
        action: 'Pastikan Creping Doctor Blade mengupas web keluar dari Yankee menuju bak broke di bawah silinder sambil mengecek kerataan tepi kanan-kiri.',
        verification: 'Seluruh lebar web terkupas bersih, tidak ada kertas melingkar lewat blade.'
      },
      {
        stepNo: 3,
        action: 'Gunakan selang udara penuntun (air blower) / potong pita penuntun selebar ±15 cm di sisi operator, lalu arahkan melintasi guide roll menuju drum Pope Reel yang berputar.',
        verification: 'Pita penuntun (tail) tertarik mulus melingkari spool kosong di Pope Reel.',
        critical: true
      },
      {
        stepNo: 4,
        action: 'Lebarkan perlahan bukaan pemotong pita hingga seluruh lebar penuh kertas masuk dan tergulung sempurna pada spool Pope Reel.',
        verification: 'Gulungan rata, tidak ada lipatan diagonal, kecepatan naik bertahap ke target operasi (120–165 MPM).'
      }
    ],
    prohibitions: [
      'DILARANG menarik pita kertas langsung dengan tangan telanjang ke arah celah jepit (nip) drum Pope Reel — wajib gunakan hembusan udara (air hose)!'
    ]
  },
  {
    code: 'SOP-JSM-04',
    title: 'Pengoperasian Normal, Pengendalian Mutu & Pencapaian Target 2.000 Kg/Shift',
    category: 'Operasi Normal',
    picRole: 'Kepala Regu & Seluruh Operator PM',
    estimatedDuration: 'Sepanjang Shift (8 Jam)',
    objective: 'Menjaga stabilitas mesin pada kondisi optimal untuk memenuhi target output 2.000 Kg/shift (~250–280 Kg/jam) sesuai spesifikasi Grade A PT. PUP.',
    ppeRequired: [
      'Seragam Kerja Rapi (Tanpa Bagian Menjuntai)',
      'Sepatu Safety, Earplug, Helm Area Mesin'
    ],
    prerequisites: [
      'Web berjalan kontinu di Pope Reel pada kecepatan target grade berjalan.'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Pantau stabilitas kecepatan mesin, tekanan Press Roll (3.5–5.0 Bar), tekanan Steam Yankee (1.8–3.2 Bar), dan level Vat setiap 30 menit.',
        verification: 'Tidak ada alarm penyimpangan VFD, tekanan udara stabil.'
      },
      {
        stepNo: 2,
        action: 'Periksa visual lembaran tisu setelah Doctor Blade: pastikan tidak ada pinhole, kotoran hitam (dirt spots), atau garis garis basah.',
        verification: 'Formasi rata, crepe halus merata di seluruh lebar.'
      },
      {
        stepNo: 3,
        action: 'Setiap pergantian Jumbo Roll (± setiap 45–60 menit), lakukan pengambilan sampel 1x untuk pengecekan Gramatur (GSM), Moisture (6–8%), dan ketebalan.',
        verification: 'Data dicatat pada Log Sheet Shift dan diinput pada tab Input Laporan Shift.',
        critical: true
      },
      {
        stepNo: 4,
        action: 'Pantau kerataan tepi kertas di Pope Reel dan atur posisi lengan sekunder (Secondary Arm) agar kekerasan roll seragam.',
        verification: 'Tidak terjadi telescoping (>5 mm) dan permukaan roll rata kerasnya.'
      }
    ],
    prohibitions: [
      'DILARANG mengubah set-point Basis Weight atau Steam lebih dari 10% sekaligus tanpa koordinasi dengan Kepala Regu.'
    ]
  },
  {
    code: 'SOP-JSM-05',
    title: 'Prosedur Turn-Up / Pergantian Jumbo Roll di Pope Reel',
    category: 'Turn-Up',
    picRole: 'Operator Dry End & Helper Finishing',
    estimatedDuration: '3 – 5 Menit per Roll',
    objective: 'Memindahkan gulungan kertas dari Jumbo Roll yang sudah penuh ke spool baru secara cepat tanpa menghentikan laju produksi mesin.',
    ppeRequired: [
      'Helm Safety, Sepatu Safety, Sarung Tangan Kerja, Earplug'
    ],
    prerequisites: [
      'Diameter Jumbo Roll di rel sekunder mencapai target (950–1.150 mm).',
      'Spool besi kosong baru sudah terpasang di lengan primer dan diberi pita perekat tipis/olesan air.'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Turunkan spool kosong di lengan primer hingga berputar menyentuh permukaan drum Pope Reel (pre-spin) agar kecepatan kelilingnya sama dengan kecepatan kertas.',
        verification: 'Spool berputar mulus tanpa selip atau getaran.',
        critical: true
      },
      {
        stepNo: 2,
        action: 'Arahkan hembusan selang udara (turn-up air nozzle) dari bawah atau samping celah nip agar web putus rapi dan langsung melilit ke spool kosong baru.',
        verification: 'Web berpindah mulus ke spool baru tanpa menumpuk di bawah drum.',
        critical: true
      },
      {
        stepNo: 3,
        action: 'Pindahkan spool baru dari lengan primer ke rel lengan sekunder sambil mengaktifkan tekanan penahan sekunder.',
        verification: 'Roll baru tergulung rapi dengan tekanan seimbang.'
      },
      {
        stepNo: 4,
        action: 'Gunakan rem Pope Reel untuk menghentikan Jumbo Roll penuh, pasang kait Overhead Crane, angkat ke timbangan digital, catat berat (Kg), dan tempel label kode barang.',
        verification: 'Berat Netto (Kg), Nomor Roll, Tanggal, dan Shift tercatat akurat di form laporan.'
      }
    ],
    prohibitions: [
      'DILARANG menyisipkan tangan atau pisau manual di antara celah drum dan spool yang berputar!'
    ]
  },
  {
    code: 'SOP-JSM-06',
    title: 'Normal Shutdown, Pengosongan Vat & Pencucian Wire/Felt',
    category: 'Shutdown & Wash',
    picRole: 'Kepala Regu & Seluruh Tim PM',
    estimatedDuration: '30 – 45 Menit',
    objective: 'Menghentikan mesin secara aman terencana untuk pembersihan rutin atau pergantian produk tanpa meninggalkan kerak serat di Cylinder Mould dan Felt.',
    ppeRequired: [
      'Helm Safety, Sepatu Anti-Slip, Kacamata Kimia (jika mencuci soda)',
      'Sarung Tangan Karet & Masker'
    ],
    prerequisites: [
      'Produksi target grade telah selesai dan pasokan Stock Prep ke Chest 4 dihentikan.'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Tutup Basis Weight Valve bubur dari Stuffbox dan kuras sisa bubur dalam Vat ke tangki Broke/Chest melalui valve drain sambil membilas air jernih.',
        verification: 'Vat bebas genangan bubur kental.'
      },
      {
        stepNo: 2,
        action: 'Lepas tekanan (Release/Open) Creping Doctor Blade, Press Roll, dan Couch Roll secara berurutan.',
        verification: 'Seluruh celah jepit roll dalam posisi terbuka (gap aman).'
      },
      {
        stepNo: 3,
        action: 'Tutup valve utama Steam Yankee secara bertahap sambil membiarkan mesin tetap berputar pelan (30 MPM) hingga suhu Yankee turun di bawah 65°C.',
        verification: 'Tidak ada uap tersisa, tekanan manometer Yankee = 0.0 Bar.',
        critical: true
      },
      {
        stepNo: 4,
        action: 'Lakukan penyemprotan menyeluruh pada kawat Cylinder Mould dan cuci Felt Atas serta Felt Bawah dengan larutan pembersih khusus felt lalu bilas hingga pH netral (6.5–7.5).',
        verification: 'Kawat mengkilap bersih, pori-pori Felt Atas dan Felt Bawah terasa empuk terbuka.'
      },
      {
        stepNo: 5,
        action: 'Matikan drive motor utama, pompa vakum UHLE Atas/Bawah, dan matikan MCB kontrol utama jika ada jadwal perbaikan mekanis (pasang LOTO).',
        verification: 'Mesin berhenti total dan aman.'
      }
    ],
    prohibitions: [
      'JANGAN mematikan putaran Yankee Dryer sebelum suhu silinder mendingin (<65°C) karena sisa panas dapat merusak Felt Atas atau menyebabkan deformasi termal lokal.'
    ]
  },
  {
    code: 'SOP-JSM-07',
    title: 'Penanganan Darurat (Emergency Stop) & Kertas Putus (Sheet Break)',
    category: 'Emergency',
    picRole: 'Seluruh Personel Jaga PM',
    estimatedDuration: 'Segera (< 10 Detik Respon Awal)',
    objective: 'Melindungi keselamatan operator dan mencegah kerusakan komponen fatal (kawat koyak, felt sobek, benturan doctor blade) saat terjadi kondisi darurat atau web putus.',
    ppeRequired: [
      'APD Lengkap Sesuai Area Kerja'
    ],
    prerequisites: [
      'Tombol Emergency Stop (jamur merah) dan tali pengaman (pull cord) sepanjang mesin selalu bebas halangan.'
    ],
    steps: [
      {
        stepNo: 1,
        action: 'Bila terjadi bahaya fisik, lilitan kertas keras di Press/Yankee, atau felt lari miring ekstrem: SEGERA TEKAN TOMBOL EMERGENCY STOP terdekat.',
        verification: 'Seluruh motor penggerak berhenti, press & couch otomatis release.',
        critical: true
      },
      {
        stepNo: 2,
        action: 'Bila hanya terjadi Kertas Putus (Sheet Break) biasa di Dry End: segera arahkan pita rusak turun ke pulper/broke pit di bawah Yankee agar tidak menumpuk menggulung di roll.',
        verification: 'Celah Press & Yankee bersih dari gumpalan kertas.'
      },
      {
        stepNo: 3,
        action: 'Tutup segera Basis Weight Valve & kurangi tekanan Steam Yankee ke mode Standby (~1.0 Bar) agar silinder tidak kepanasan (overheating) tanpa kertas.',
        verification: 'Suhu Yankee terkendali, tidak ada asap/hangus pada felt.',
        critical: true
      },
      {
        stepNo: 4,
        action: 'Bersihkan sisa serpihan kertas menggunakan pembersih non-logam setelah drive aman/berhenti, identifikasi penyebab putus (lihat Bab Troubleshooting), lalu lakukan threading ulang sesuai SOP-JSM-03.',
        verification: 'Akar masalah teratasi sebelum mesin dijalankan kembali.'
      }
    ],
    prohibitions: [
      'DILARANG mengganjal tombol Emergency Stop atau mencoba menarik kertas yang terjepit di roll yang masih berputar!'
    ]
  }
];

export const JSM_WORK_INSTRUCTIONS: JsmWorkInstruction[] = [
  {
    code: 'IK-JSM-01',
    title: 'Pengaturan Konsistensi Vat, Overflow Gate & Pembatas Tepi (Deckle)',
    station: 'Wet End — Approach & Vat JSM',
    targetRole: 'Operator Wet End',
    frequency: 'Setiap Start-Up & Cek Setiap 2 Jam',
    toolsRequired: ['Gelas Sampel 1 Liter', 'Stop-Watch / Timbangan Lab Basah', 'Kunci Ring/Pas Deckle'],
    steps: [
      '1. Pastikan konsistensi keluar CRC terbaca stabil 2.60%–2.80% pada panel digital.',
      '2. Ambil sampel suspensi dari dalam bak Vat dan uji gravimetrik cepat: target konsistensi kerja 0.25%–0.38%.',
      '3. Jika nilai gramatur kertas terlalu tinggi, kecilkan bukaan Basis Weight Valve bertahap 1% atau tambah putaran air pengencer Fan Pump.',
      '4. Atur pintu weir overflow agar tinggi permukaan Vat berada pada 70% tinggi silinder dengan limpasan air tipis (±5–10 mm) merata.',
      '5. Setel posisi pembatas tepi (Deckle Strip / End Seal) pada kedua sisi Cylinder Mould agar lebar basah sesuai lebar produk (mis. 1.650 mm).'
    ],
    acceptanceStandard: 'Konsistensi Vat 0.25%–0.38%, variasi gramatur kiri-tengah-kanan < ±1.0 gsm.'
  },
  {
    code: 'IK-JSM-02',
    title: 'Penyetelan Couch Roll, Ketegangan & Pemandu Double Felt (Atas & Bawah)',
    station: 'Forming & Double-Felt Section',
    targetRole: 'Operator Wet End & Karu',
    frequency: 'Setiap Shift & Setelah Ganti Felt Baru',
    toolsRequired: ['Panel Kontrol Pneumatik JSM', 'Pengukur Tensi Felt', 'Senter Inspeksi'],
    steps: [
      '1. Periksa posisi garis jahitan/penanda (guide line) sepanjang Felt Atas dan Felt Bawah saat mesin merayap: pastikan kedua felt lurus sejajar poros roll.',
      '2. Setel tekanan aktuator penegang Felt Atas (2.2–3.2 kN/m) dan Felt Bawah (2.4–3.5 kN/m) agar sinkron tanpa menimbulkan kerutan di nip.',
      '3. Uji respons kedua tuas sensor tepi (Top & Bottom Felt Guide Palm): dorong lembut ke kiri/kanan dan pastikan air-bellow segera mengoreksi posisi roll pemandu.',
      '4. Turunkan Couch Roll secara seimbang OS & DS ke tekanan kerja 1.2–2.0 Bar agar web berpindah mulus ke Felt Atas.'
    ],
    acceptanceStandard: 'Felt Atas & Felt Bawah stabil di tengah lintasan (±10 mm osilasi wajar), transfer web 100% utuh ke Felt Atas.'
  },
  {
    code: 'IK-JSM-03',
    title: 'Penyetelan Double-Felt Press Nip & Vakum UHLE Box Atas/Bawah',
    station: 'Double-Felt Press Section',
    targetRole: 'Operator PM',
    frequency: 'Setiap Pergantian Grade & Pengecekan Tiap 1 Jam',
    toolsRequired: ['Manometer Panel Hijau JSM', 'Kunci L Nozzle HP Shower', 'Vacuum Gauge'],
    steps: [
      '1. Setel regulator udara sisi Operator (OS) dan sisi Drive (DS) pada Press Nip (Felt Atas + Felt Bawah) dan Yankee Pressure Roll mulai 3.0 Bar lalu naikkan seimbang ke 3.8–5.0 Bar.',
      '2. Pastikan perbedaan tekanan sisi kiri dan kanan tidak melebihi 0.1 Bar agar pemerasan di Felt Atas dan Felt Bawah simetris.',
      '3. Cek kedua manometer vakum UHLE Box (Atas -25 s/d -40 kPa & Bawah -30 s/d -45 kPa); bersihkan lubang hisap bila daya sedot menurun.',
      '4. Pastikan motor osilator kedua HP Felt Shower (Atas & Bawah, 10–14 Bar) bergerak bolak-balik mulus agar pori felt tidak bergaris.'
    ],
    acceptanceStandard: 'Dryness lembaran masuk Yankee 40%–45%; profil kadar air merata antara OS, Center, dan DS.'
  },
  {
    code: 'IK-JSM-04',
    title: 'Operasi Steam Yankee Dryer, Rotary Joint & Pembuangan Kondensat',
    station: 'Yankee Dryer & Steam Manifold',
    targetRole: 'Operator PM & Utility Boiler',
    frequency: 'Kontinu (Pantau Setiap 30 Menit)',
    toolsRequired: ['Thermometer Inframerah (Thermal Gun)', 'Sarung Tangan Tahan Panas'],
    steps: [
      '1. Pastikan pompa pelumas bearing Yankee menyala dengan suhu oli stabil 45°C–55°C.',
      '2. Buka perlahan katup steam masuk sampai tekanan ruang dalam Yankee mencapai target grade (1.8–3.2 Bar).',
      '3. Periksa perbedaan tekanan (Differential Pressure / ΔP) antara manifold masuk dan pipa kondensat keluar terjaga 0.3–0.6 Bar.',
      '4. Ukur suhu permukaan kulit (shell) Yankee di sisi OS, Tengah, dan DS menggunakan Thermal Gun: toleransi beda suhu < 4°C.',
      '5. Cek sight glass di jalur Steam Trap secara visual — pastikan air kondensat mengalir teratur tanpa kebocoran steam hidup.'
    ],
    acceptanceStandard: 'Suhu shell merata 105°C–128°C tanpa titik dingin (waterlogging), kadar air kertas keluar stabil 6.0%–8.0%.'
  },
  {
    code: 'IK-JSM-05',
    title: 'Penggantian & Kalibrasi Sudut Creping Doctor Blade',
    station: 'Doctor Blade Assembly — Yankee Dryer',
    targetRole: 'Operator Dry End & Mekanik PM',
    frequency: 'Setiap 8–16 Jam atau Saat Crepe Kasar / Sheet Picking',
    toolsRequired: ['Sarung Tangan Anti-Sayat Level 5', 'Bilah Doctor Blade Baru', 'Inclinometer / Busur Derajat', 'Feeler Gauge 0.05 mm'],
    steps: [
      '1. WAJIB posisikan holder dalam kondisi Release (bebas dari shell Yankee) dan kenakan sarung tangan anti-sayat sebelum menyentuh bilah.',
      '2. Tarik keluar bilah lama dari alur holder ke arah samping sambil memastikan tidak menggores permukaan cermin Yankee.',
      '3. Bersihkan alur dudukan holder (blade pocket) dari kerak debu serat menggunakan kuas & pengikis kuningan/plastik.',
      '4. Masukkan bilah baru berujung bevel bersih, pastikan tonjolan (stick-out) merata 12–15 mm dari bibir holder.',
      '5. Setel sudut serang (bevel/contact angle) di angka 18°–23°, tutup holder dengan tekanan udara 1.5–2.2 Bar, dan cek kerataan kontak sepanjang silinder memakai feeler gauge 0.05 mm.'
    ],
    acceptanceStandard: 'Tidak ada celah cahaya >0.05 mm sepanjang bilah, osilator berjalan halus, crepe seragam tanpa chatter mark.'
  },
  {
    code: 'IK-JSM-06',
    title: 'Penggulungan Pope Reel, Uji Mutu QC & Penimbangan Output (Kg)',
    station: 'Pope Reel & Timbangan Jumbo Roll',
    targetRole: 'Operator Dry End, Helper & QC Shift',
    frequency: 'Setiap Pergantian Roll (± 45–60 Menit)',
    toolsRequired: ['Timbangan Crane Digital (Satuan Kg)', 'Moisture Meter', 'Timbangan Gramatur (GSM) & Micrometer'],
    steps: [
      '1. Pastikan lengan sekunder menekan spool tepat sejajar drum Pope Reel sehingga sisi kiri-kanan roll padat seragam.',
      '2. Setelah Turn-Up selesai (SOP-JSM-05), ambil contoh potongan lembaran (±20×20 cm) dari lapisan luar untuk uji Lab QC.',
      '3. Ukur dan catat nilai aktual: Gramatur (gsm), Kadar Air (%), Tebal (micron), dan Kekuatan Tarik (Tensile MD/CD).',
      '4. Angkat Jumbo Roll memakai Overhead Hoist secara seimbang dan timbang pada timbangan digital dalam satuan Kilogram (Kg).',
      '5. Tempelkan kartu identifikasi Roll (Kode Barang, Berat Netto Kg, No. Roll, Shift, Operator) lalu pindahkan ke area Rewinder/Slitter.'
    ],
    acceptanceStandard: 'Produk masuk Grade A sesuai Master Kode Produk PM PT. PUP; akumulasi berat shift tercatat akurat dalam Kg menuju target 2.000 Kg/Shift.'
  }
];

export const JSM_SPAREPARTS: JsmSparepartItem[] = [
  // --- SPAREPART KRITIKAL (12 ITEM) ---
  {
    partCode: 'JSM-CR-001',
    partName: 'Cylinder Mould Face Wire & Backing Wire Mesh',
    section: 'Cylinder Mould Former',
    technicalSpec: 'SS316L / Phosphor Bronze Wire 65–80 Mesh (Face) + 14 Mesh (Backing), Lebar 2.050 mm',
    criticality: 'KRITIKAL',
    leadTime: '14 – 30 Hari',
    minStock: '2 Set',
    estimatedLife: '6 – 12 Bulan',
    wearSymptom: 'Kawat kendor, robek/bolong, atau pori tersumbat permanen sehingga formasi kertas cacat garis.',
    replacementAction: 'Shutdown terencana (LOTO), tarik silinder memakai overhead crane, solder/jahit kawat baru dengan tegangan merata.'
  },
  {
    partCode: 'JSM-CR-002',
    partName: 'Set Double Endless Felt (Felt Atas / Pickup & Felt Bawah / Bottom Press)',
    section: 'Double Felt (Atas & Bawah)',
    technicalSpec: 'Top Pickup Felt 1.050–1.150 gsm + Bottom Press Felt 1.200–1.350 gsm Synthetic Needled, Draw JSM 54X11320012 1/2',
    criticality: 'KRITIKAL',
    leadTime: '14 – 21 Hari',
    minStock: '2 Set (2 Atas + 2 Bawah)',
    estimatedLife: '25 – 45 Hari Operasi',
    wearSymptom: 'Salah satu atau kedua felt menipis keras (compacted), pori buntu (blinding), atau tepi mulai terurai sehingga air tidak terserap.',
    replacementAction: 'Ganti saat shutdown terencana dengan melepas blok spacer sisi operator untuk jalur Atas maupun Bawah secara berurutan.'
  },
  {
    partCode: 'JSM-CR-003',
    partName: 'Rotary Steam Joint & Internal Syphon Assembly',
    section: 'Yankee Dryer Steam Inlet',
    technicalSpec: 'Kadant / Johnson Type Balanced Carbon-Seal Rotary Joint DN80/DN100 + Rotary Syphon Pipe',
    criticality: 'KRITIKAL',
    leadTime: '7 – 14 Hari',
    minStock: '1 Set Lengkap + 2 Carbon Seal Kit',
    estimatedLife: '12 – 18 Bulan',
    wearSymptom: 'Kebocoran uap panas deras di poros Yankee atau ΔP jatuh yang menyebabkan silinder penuh kondensat (waterlogging).',
    replacementAction: 'Dinginkan Yankee (<45°C, 0 Bar), bongkar rumah seal karbon dan periksa celah pipa syphon terhadap shell dalam (1.5–2.5 mm).'
  },
  {
    partCode: 'JSM-CR-004',
    partName: 'Creping Doctor Blade & Cleaning Blade',
    section: 'Yankee Doctor Assembly',
    technicalSpec: 'High-Carbon Blue Steel / Ceramic Tip / Phosphor Bronze Blade 76 × 1.2 mm × Panjang 2.050 mm',
    criticality: 'KRITIKAL',
    leadTime: 'Ready / 3 – 7 Hari',
    minStock: '25 Bilah (Steel) + 10 Bilah (Bronze)',
    estimatedLife: '8 – 24 Jam (Steel) / 48–72 Jam (Ceramic)',
    wearSymptom: 'Bilah tumpul memicu picking serat menempel di Yankee, chatter mark (garis getar), atau crepe terlalu keras.',
    replacementAction: 'Lepas tekanan holder dan tarik ganti bilah dengan sarung tangan anti-sayat (lihat IK-JSM-05).'
  },
  {
    partCode: 'JSM-CR-005',
    partName: 'Doctor Blade Holder Fingers & Pneumatic Loading Tube',
    section: 'Yankee Doctor Assembly',
    technicalSpec: 'DST/K35 Stainless Flexible Fingers + Selang Udara Silikon Tahan Panas (180°C)',
    criticality: 'KRITIKAL',
    leadTime: '7 – 14 Hari',
    minStock: '1 Set Fingers + 2 Roll Loading Tube',
    estimatedLife: '6 – 12 Bulan',
    wearSymptom: 'Tekanan bilah tidak merata sepanjang lebar (satu sisi tisu tidak lepas), selang udara bocor mendesis.',
    replacementAction: 'Ganti selang loading tube & kalibrasi kerataan holder memakai feeler gauge.'
  },
  {
    partCode: 'JSM-CR-006',
    partName: 'Spherical Roller Bearing Utama Yankee Dryer & Cylinder',
    section: 'Main Journal Bearings',
    technicalSpec: 'SKF / FAG 22228 – 23244 CCK/W33 Spherical Roller Bearing (C3 Clearance High-Temp)',
    criticality: 'KRITIKAL',
    leadTime: '14 – 30 Hari',
    minStock: '2 Pcs per ukuran kritis',
    estimatedLife: '24 – 36 Bulan',
    wearSymptom: 'Suhu bearing melonjak >75°C, getaran tinggi >6 mm/s RMS, atau bunyi gemeretak logam pada poros.',
    replacementAction: 'Hentikan mesin segera, gunakan induction heater & hydraulic nut saat penggantian pada poros tirus.'
  },
  {
    partCode: 'JSM-CR-007',
    partName: 'Couch Roll & Blind-Drilled Press Roll Rubber Cover',
    section: 'Couch & Press Roll',
    technicalSpec: 'Couch Roll Soft Rubber (Shore A 28–35) | Press Roll Polyurethane / Rubber Blind-Drilled (Shore A 88–92)',
    criticality: 'KRITIKAL',
    leadTime: '14 – 25 Hari (Recover/Regrind)',
    minStock: '1 Roll Cadangan (Spare Roll)',
    estimatedLife: '6 – 12 Bulan antar Re-grinding',
    wearSymptom: 'Permukaan karet retak-retak, bergelombang (corrugated), atau mahkota (crown) hilang menyebabkan moisture basah di tengah/tepi.',
    replacementAction: 'Tukar dengan Spare Roll cadangan saat shutdown dan kirim roll aus ke bengkel re-grinding presisi.'
  },
  {
    partCode: 'JSM-CR-008',
    partName: 'UHLE Box Ceramic / UHMW-PE Wear Strip (Jalur Atas & Bawah)',
    section: 'Double-Felt Vacuum Conditioning',
    technicalSpec: 'Slotted / Herringbone UHMW-PE Virgin Grade atau High-Alumina Ceramic Strip (2 Unit: Top & Bottom UHLE)',
    criticality: 'KRITIKAL',
    leadTime: '7 – 14 Hari',
    minStock: '2 Set Atas + 2 Set Bawah',
    estimatedLife: '6 – 10 Bulan',
    wearSymptom: 'Permukaan strip tergores tajam yang merobek benang Felt Atas/Bawah dan menyebabkan kebocoran vakum (-kPa turun drastis).',
    replacementAction: 'Geser keluar strip lama dari slot aluminium UHLE Box Atas maupun Bawah dan pasang strip baru tanpa tonjolan sambungan.'
  },
  {
    partCode: 'JSM-CR-009',
    partName: 'Vat End Seal & Deckle Lip Rubber (Karet Seal Silinder)',
    section: 'Cylinder Vat',
    technicalSpec: 'EPDM / Neoprene Low-Friction Moulded Seal Strip + Stainless Backing Band',
    criticality: 'KRITIKAL',
    leadTime: '3 – 7 Hari',
    minStock: '4 Set',
    estimatedLife: '3 – 6 Bulan',
    wearSymptom: 'Bubur pulp mentah bocor deras dari sisi kiri-kanan bak Vat ke saluran white water, tepi kertas tipis/rusak.',
    replacementAction: 'Kuras Vat, setel ulang ketegangan pita baja pengikat seal atau ganti karet seal baru.'
  },
  {
    partCode: 'JSM-CR-010',
    partName: 'Main Drive VFD Inverter & Gearbox Coupling Elastic Element',
    section: 'Main Power Transmission',
    technicalSpec: 'AC Drive VFD 45–90 kW 380V + Polyurethane Spider/Tyre Coupling Heavy Duty',
    criticality: 'KRITIKAL',
    leadTime: '7 – 21 Hari',
    minStock: '1 Unit VFD Cadangan + 4 Set Karet Kopling',
    estimatedLife: '18 – 36 Bulan',
    wearSymptom: 'Motor trip overcurrent / sinkronisasi speed antara Yankee dan Pope Reel melonjak (web putus berulang).',
    replacementAction: 'Periksa keselarasan (alignment) poros motor-gearbox dan ganti elemen kopling atau modul VFD.'
  },
  {
    partCode: 'JSM-CR-011',
    partName: 'Fan Pump Impeller & Double Mechanical Seal',
    section: 'Approach Flow System',
    technicalSpec: 'Low-Pulsation Closed Impeller SS304 + Silicon Carbide Double Mechanical Seal',
    criticality: 'KRITIKAL',
    leadTime: '7 – 14 Hari',
    minStock: '2 Set Mechanical Seal',
    estimatedLife: '12 – 18 Bulan',
    wearSymptom: 'Tekanan headbox/vat berdenyut (gramatur bergelombang MD) atau kebocoran air seal deras di poros pompa.',
    replacementAction: 'Bongkar rumah pompa (LOTO), ganti mechanical seal serta periksa celah wear-ring impeller.'
  },
  {
    partCode: 'JSM-CR-012',
    partName: 'Pope Reel Pneumatic Rider Arm Cylinder & Spool Brake Pad',
    section: 'Pope Reel Reeler',
    technicalSpec: 'Pneumatic Cylinder Bore Ø100 mm + Asbestos-Free High-Friction Brake Lining',
    criticality: 'KRITIKAL',
    leadTime: '5 – 10 Hari',
    minStock: '2 Seal Kit Silinder + 2 Set Kampas Rem',
    estimatedLife: '6 – 12 Bulan',
    wearSymptom: 'Tekanan roll kiri-kanan tidak imbang (roll keriput/telescoping) atau spool gagal direm saat Turn-Up.',
    replacementAction: 'Ganti seal piston silinder pneumatik dan kampas rem Pope Reel serta kalibrasi regulator tekanan.'
  },

  // --- SPAREPART NON-KRITIKAL (12 ITEM) ---
  {
    partCode: 'JSM-NK-001',
    partName: 'Nozzle Keramik High-Pressure Oscillating Felt Shower',
    section: 'Felt Shower',
    technicalSpec: 'Needle Jet Orifice Ø 0.8 – 1.0 mm Ruby/Ceramic Tip Stainless Body',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 3 Hari',
    minStock: '30 Pcs',
    estimatedLife: '3 – 6 Bulan',
    wearSymptom: 'Pola semprotan melebar kipas tidak tajam lagi atau tersumbat kerak kapur.',
    replacementAction: 'Putar lepas nozzle dengan kunci ring saat mesin berhenti sebentar dan pasang cadangan baru.'
  },
  {
    partCode: 'JSM-NK-002',
    partName: 'Nozzle Edge Trimmer (Pemotong Tepi Kertas)',
    section: 'Wire / Wet End Edge',
    technicalSpec: 'Precision Water Jet Nozzle Ø 0.5 – 0.6 mm Ruby Orifice',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 3 Hari',
    minStock: '12 Pcs',
    estimatedLife: '4 – 8 Bulan',
    wearSymptom: 'Tepi potongan kertas berserabut (feathering) dan sering memicu kertas putus di pinggir.',
    replacementAction: 'Bersihkan saringan mikro (inline strainer) dan ganti tip nozzle ruby.'
  },
  {
    partCode: 'JSM-NK-003',
    partName: 'Felt Guide Palm Sensor & Air Bellow Actuator',
    section: 'Felt Tracking System',
    technicalSpec: 'Stainless Edge Paddle + Single/Double Convoluted Rubber Air Spring',
    criticality: 'NON-KRITIKAL',
    leadTime: '3 – 5 Hari',
    minStock: '2 Set',
    estimatedLife: '12 Bulan',
    wearSymptom: 'Respon koreksi posisi felt lambat atau air bellow retak bocor angin.',
    replacementAction: 'Lumasi engsel katup pemandu dan ganti karet bellow jika retak.'
  },
  {
    partCode: 'JSM-NK-004',
    partName: 'Steam Trap & Sight Glass Kondensat Yankee',
    section: 'Jalur Kondensat Steam',
    technicalSpec: 'Inverted Bucket / Float Steam Trap DN40 + Borosilicate Sight Glass',
    criticality: 'NON-KRITIKAL',
    leadTime: '2 – 5 Hari',
    minStock: '2 Unit Trap + 4 Kaca Intip',
    estimatedLife: '12 – 24 Bulan',
    wearSymptom: 'Kaca intip buram berkerak atau steam trap macet tertutup sehingga air tidak keluar.',
    replacementAction: 'Isolasi valve bypass trap saat perbaikan ringan, bersihkan saringan Y-strainer atau ganti cartridge.'
  },
  {
    partCode: 'JSM-NK-005',
    partName: 'Manometer Tekanan Panel Lokal (Glycerine Filled)',
    section: 'Panel Kontrol JSM (OS/DS)',
    technicalSpec: 'Dial Ø63/100 mm Range 0–10 Bar & Vacuum -100–0 kPa Bottom Mount',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 3 Hari',
    minStock: '6 Pcs Campuran Range',
    estimatedLife: '18 – 24 Bulan',
    wearSymptom: 'Jarum bergetar mati di angka nol atau minyak gliserin bocor habis.',
    replacementAction: 'Tutup ball valve manifold instrumen, lepas dengan kunci pas, beri seal tape PTFE dan pasang baru.'
  },
  {
    partCode: 'JSM-NK-006',
    partName: 'Doctor Blade Oscillator Motor / Gearbox Mini',
    section: 'Doctor Assembly',
    technicalSpec: 'Geared Motor 0.18 kW atau Pneumatic Linear Oscillator Stroke 12–18 mm',
    criticality: 'NON-KRITIKAL',
    leadTime: '3 – 7 Hari',
    minStock: '1 Unit',
    estimatedLife: '18 – 24 Bulan',
    wearSymptom: 'Holder tidak bergerak bolak-balik sehingga timbul alur keausan garis pada Yankee.',
    replacementAction: 'Periksa sambungan link rod dan ganti unit motor osilator jika kumparan terbakar.'
  },
  {
    partCode: 'JSM-NK-007',
    partName: 'V-Belt & Pulley Penggerak Pompa Vakum / Agitator Vat',
    section: 'Pompa & Agitator Bantu',
    technicalSpec: 'V-Belt Profil B / C Anti-Static Oil-Resistant Matched Set',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 2 Hari',
    minStock: '3 Set per Ukuran',
    estimatedLife: '6 – 12 Bulan',
    wearSymptom: 'Bunyi berdecit saat start, karet retak pecah, atau slip mengurangi RPM pompa vakum.',
    replacementAction: 'Matikan motor (LOTO), ganti seluruh set V-belt sekaligus (jangan dicampur lama & baru) dan setel ketegangan.'
  },
  {
    partCode: 'JSM-NK-008',
    partName: 'Oil Seal, O-Ring & Gland Packing Pompa Stock / White Water',
    section: 'Pompa Sirkulasi Wet End',
    technicalSpec: 'PTFE Aramid Braided Packing 10×10 / 12×12 mm + Viton Oil Seals',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 2 Hari',
    minStock: '2 Kotak Packing + 10 Pcs Seal',
    estimatedLife: '3 – 6 Bulan',
    wearSymptom: 'Tetesan air dari leher poros pompa melebihi 20 tetes/menit atau oli gearbox rembes.',
    replacementAction: 'Tambah ring gland packing baru dengan sambungan silang 90° saat mesin stop.'
  },
  {
    partCode: 'JSM-NK-009',
    partName: 'Sensor Photoelectric Web-Break & Limit Switch',
    section: 'Panel Proteksi & Pope Reel',
    technicalSpec: 'Diffuse IR Optical Sensor IP67 24VDC + Heavy Duty Roller Limit Switch',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 3 Hari',
    minStock: '4 Pcs Sensor + 4 Limit Switch',
    estimatedLife: '12 – 24 Bulan',
    wearSymptom: 'False alarm kertas putus palsu atau gagal memicu sinyal putus karena lensa tertutup debu tisu.',
    replacementAction: 'Bersihkan lensa optik rutin dengan kain lembut; ganti unit jika LED indikator rusak.'
  },
  {
    partCode: 'JSM-NK-010',
    partName: 'Karet Gasket Manhole Vat & Save-All Pan Lip',
    section: 'Bak Vat & Penampung Air',
    technicalSpec: 'EPDM Rubber Sheet Tebal 5 mm & Squeegee Drain Blade',
    criticality: 'NON-KRITIKAL',
    leadTime: '1 – 3 Hari',
    minStock: '2 Lembar + 2 Strip Bibir Pan',
    estimatedLife: '12 Bulan',
    wearSymptom: 'Rembesan air bubur keluar dari tutup inspeksi pintu samping bak Vat.',
    replacementAction: 'Kuras Vat dan ganti karet gasket pintu manhole dengan pengencangan baut menyilang.'
  },
  {
    partCode: 'JSM-NK-011',
    partName: 'Spool Bar & Bearing Chucks Pope Reel',
    section: 'Pope Reel',
    technicalSpec: 'Dynamic-Balanced Steel Reel Spool Ø200–250 mm + Bronze/Steel End Journals',
    criticality: 'NON-KRITIKAL',
    leadTime: '5 – 14 Hari',
    minStock: '4 Batang Spool Siap Putar',
    estimatedLife: '36+ Bulan',
    wearSymptom: 'Spool melompat bergetar saat kecepatan tinggi (unbalanced) atau ujung as aus longgar di lengan Pope Reel.',
    replacementAction: 'Kirim spool ke bubut/balancing ulang dan gunakan spool cadangan yang seimbang.'
  },
  {
    partCode: 'JSM-NK-012',
    partName: 'Grease Nipple, Selang Pelumas & Filter Udara FRL Regulator',
    section: 'Sistem Pelumasan & Pneumatik',
    technicalSpec: 'Air Filter-Regulator-Lubricator (FRL) 1/2" + High-Temp Lithium Complex Grease',
    criticality: 'NON-KRITIKAL',
    leadTime: 'Ready / 1 – 2 Hari',
    minStock: '4 Pcs FRL + 5 Pail Grease',
    estimatedLife: 'Filter 3–6 Bulan / Grease Tiap Minggu',
    wearSymptom: 'Air kondensat masuk ke silinder pneumatik Press/Couch atau bearing terdengar kering.',
    replacementAction: 'Kuras gelas penampung air FRL setiap hari dan ganti elemen filter tembaga/sintered berkala.'
  }
];

export const JSM_TROUBLESHOOTING: JsmTroubleshootingItem[] = [
  // 1. APPROACH FLOW & STOCK VAT
  {
    id: 'ts-vat-1',
    stageOrder: 1,
    stageName: '1. Approach Flow & Stock Vat',
    severity: 'Tinggi',
    symptom: 'Gramatur (GSM) Kertas Naik-Turun Tidak Stabil Sepanjang Arah Mesin (MD Variation)',
    rootCauses: [
      'Pembacaan sensor CRC meleset akibat kotoran tersangkut atau tekanan air pengencer (dilution) lebih rendah dari tekanan pipa bubur.',
      'Level tangki Chest 4 di bawah 30% atau terjadi kebocoran udara pada hisapan Fan Pump (kavitasi).',
      'Aliran overflow pada pintu weir Vat terhambat gumpalan.'
    ],
    immediateActions: [
      'Periksa tekanan air dilution (>3.0 Bar) dan bersihkan pipa bypass CRC.',
      'Pastikan level Chest 4 >40% dan keluarkan udara (bleeding) dari casing atas Fan Pump.',
      'Ambil sampel gravimetrik Vat untuk kalibrasi ulang set-point CRC.'
    ],
    preventiveMeasures: 'Lakukan verifikasi konsistensi laboratorium 1x per shift dan pasang strainer ganda pada line air dilution.'
  },
  {
    id: 'ts-vat-2',
    stageOrder: 1,
    stageName: '1. Approach Flow & Stock Vat',
    severity: 'Sedang',
    symptom: 'Banyak Busa Tebal di Vat & Timbul Bercak Lubang Jarum (Pinholes) pada Lembaran',
    rootCauses: [
      'Udara masuk terjebak pada pompa atau pipa jatuh White Water terlalu tinggi sehingga mengocok busa.',
      'Dosis bahan kimia anti-busa (Defoamer) kurang atau sisa deterjen/sabun dari pulp kertas bekas tinggi.'
    ],
    immediateActions: [
      'Aktifkan / naikkan sedikit pompa dosing Defoamer di Mixing Chest atau bak Fan Pump.',
      'Periksa dan kencangkan flange hisap Fan Pump serta pastikan pipa balik White Water tercelup di bawah permukaan cairan.'
    ],
    preventiveMeasures: 'Atur ketinggian terjunan pipa balik white water agar selalu terendam (submerged pipe).'
  },
  {
    id: 'ts-vat-3',
    stageOrder: 1,
    stageName: '1. Approach Flow & Stock Vat',
    severity: 'Sedang',
    symptom: 'Formasi Kertas Terlihat Menggumpal Kasar (Flocculation / Berawan Tebal-Tipis)',
    rootCauses: [
      'Konsistensi bubur di dalam Vat terlalu kental (>0.42%) sehingga serat saling mengikat sebelum menempel di kawat.',
      'Kecepatan aliran masuk Vat terlalu pelan atau agitator dalam Vat mati.'
    ],
    immediateActions: [
      'Turunkan konsistensi Vat ke rentang ideal 0.25%–0.35% dengan menambah air sirkulasi Fan Pump.',
      'Nyalakan kembali agitator Vat atau periksa apakah impeller agitator tersangkut plastik/tali.'
    ],
    preventiveMeasures: 'Jaga konsistensi rendah sesuai grade GSM (makin tipis tisu, makin encer Vat).'
  },

  // 2. CYLINDER MOULD & COUCH ROLL
  {
    id: 'ts-cyl-1',
    stageOrder: 2,
    stageName: '2. Cylinder Mould & Couch Roll',
    severity: 'Tinggi',
    symptom: 'Terdapat Garis Kosong Memanjang atau Bercak Tidak Tercetak Serat pada Kertas',
    rootCauses: [
      'Sebagian pori kawat halus (face wire) Cylinder Mould tersumbat lendir (slime), lem sticky, atau serpihan bubur kering.',
      'Nozzle pada Wire Cleaning Shower buntu atau tekanan air shower turun di bawah 4 Bar.'
    ],
    immediateActions: [
      'Periksa seluruh deretan nozzle shower Cylinder Mould — bersihkan atau ganti nozzle yang mampet.',
      'Naikkan tekanan pompa shower pembersih ke 5.0–6.0 Bar; bila tetap buntu, jadwalkan cuci asam/soda ringan saat stop.'
    ],
    preventiveMeasures: 'Gunakan air jernih tersaring (<100 micron) untuk shower silinder dan rutin periksa dosis Biocide di Stock Prep.'
  },
  {
    id: 'ts-cyl-2',
    stageOrder: 2,
    stageName: '2. Cylinder Mould & Couch Roll',
    severity: 'Tinggi',
    symptom: 'Lembaran Basah Tidak Mau Berpindah dari Silinder ke Felt (Tertinggal di Kawat)',
    rootCauses: [
      'Tekanan kontak Couch Roll terlalu ringan atau permukaan felt sudah jenuh/terlalu basah.',
      'Sisi karet Couch Roll mengeras atau terdapat celah tidak sejajar antara Couch dan Cylinder Mould.'
    ],
    immediateActions: [
      'Naikkan perlahan tekanan pneumatik Couch Roll (1.4–2.0 Bar) secara merata OS dan DS.',
      'Pastikan vakum UHLE Box berfungsi normal (-30 s/d -40 kPa) sehingga felt tidak terlalu basah saat menyentuh silinder.'
    ],
    preventiveMeasures: 'Periksa kondisi kelunakan karet Couch Roll tiap bulan (target Shore A 28–35).'
  },
  {
    id: 'ts-cyl-3',
    stageOrder: 2,
    stageName: '2. Cylinder Mould & Couch Roll',
    severity: 'Sedang',
    symptom: 'Tepi Kertas Basah Tipis atau Mudah Robek di Pinggir Saat Keluar Cylinder Mould',
    rootCauses: [
      'Karet segel samping (Vat End Seal / Deckle Strip) aus bocor sehingga air mentah mengencerkan pinggir bak Vat.',
      'Nozzle edge trimmer tumpul atau kotor menyemprot miring.'
    ],
    immediateActions: [
      'Sesuaikan posisi pita pengikat End Seal atau pasang deckle pembatas sementara agar tepi lebih padat.',
      'Flushing / bersihkan nozzle edge trimmer.'
    ],
    preventiveMeasures: 'Inspeksi karet End Seal setiap kali Vat dikuras pada pergantian grade.'
  },

  // 3. DOUBLE FELT (ATAS & BAWAH) & PRESS SECTION
  {
    id: 'ts-felt-1',
    stageOrder: 3,
    stageName: '3. Double Felt (Atas & Bawah) & Press',
    severity: 'Tinggi',
    symptom: 'Kertas Hancur / Remuk Memanjang (Crushing) Setelah Melewati Press Nip Double Felt',
    rootCauses: [
      'Pori-pori Felt Atas atau Felt Bawah mampet kotor (Felt Blinding) sehingga air perasan terjebak dan meledakkan lembaran serat di celah nip.',
      'Tekanan Press Roll terlalu tinggi mendadak atau salah satu pompa vakum UHLE Box (Atas/Bawah) lemah.'
    ],
    immediateActions: [
      'Turunkan sementara tekanan Press Roll 0.5–1.0 Bar agar bebas crushing.',
      'Pastikan kedua HP Oscillating Shower (Felt Atas & Felt Bawah, 10–14 Bar) dan kedua UHLE Vacuum Box menyala optimal; lakukan chemical felt conditioning bila perlu.'
    ],
    preventiveMeasures: 'Jadwalkan pencucian kimia Felt Atas & Felt Bawah secara bersamaan pada jadwal stop berkala (SOP-JSM-06).'
  },
  {
    id: 'ts-felt-2',
    stageOrder: 3,
    stageName: '3. Double Felt (Atas & Bawah) & Press',
    severity: 'Tinggi',
    symptom: 'Felt Atas atau Felt Bawah Lari Miring Terus ke Satu Sisi Rangka (Tracking Fault / Bahaya Sobek)',
    rootCauses: [
      'Tuas sensor Felt Guide Palm (jalur Atas atau Bawah) macet kotor atau selang angin menuju Air Bellow bocor.',
      'Ketegangan sisi kiri dan kanan roll Stretcher miring tidak sejajar atau ada perbedaan tarikan antara Felt Atas & Felt Bawah di celah nip.'
    ],
    immediateActions: [
      'Identifikasi segera apakah Felt Atas atau Felt Bawah yang bergeser lalu tekan tuas koreksi manual pemandu felt terkait.',
      'Jika salah satu felt sudah hampir menyentuh besi rangka dan gagal kembali, SEGERA TEKAN EMERGENCY STOP sebelum felt sobek!',
      'Periksa suplai angin regulator Felt Guide Atas & Bawah (2.5–4.0 Bar) serta bersihkan tuas sensor.'
    ],
    preventiveMeasures: 'Kalibrasi kesejajaran roll pemandu dan lakukan inspeksi sensor palm atas & bawah tiap awal shift.'
  },
  {
    id: 'ts-felt-3',
    stageOrder: 3,
    stageName: '3. Double Felt (Atas & Bawah) & Press',
    severity: 'Sedang',
    symptom: 'Kadar Air Kertas Basah Sebelah (Sisi Operator vs Sisi Drive Tidak Sama)',
    rootCauses: [
      'Tekanan udara Press Roll sisi OS dan DS pada panel lokal JSM berbeda (>0.2 Bar).',
      'Keausan karet Top/Bottom Press Roll tidak rata (crown hilang) atau salah satu lubang hisap UHLE Box Atas/Bawah tersumbat di satu sisi.'
    ],
    immediateActions: [
      'Samakan jarum manometer tekanan OS dan DS di panel pneumatik.',
      'Korek dan bersihkan slot UHLE Box Atas & Bawah di sisi yang basah serta cek semprotan HP Shower pada area yang sama.'
    ],
    preventiveMeasures: 'Catat profil moisture 3 titik (OS-Center-DS) tiap pergantian roll dan jadwalkan re-grinding karet roll tiap 6–12 bulan.'
  },

  // 4. YANKEE DRYER & SISTEM STEAM
  {
    id: 'ts-yank-1',
    stageOrder: 4,
    stageName: '4. Yankee Dryer & Sistem Steam',
    severity: 'Tinggi',
    symptom: 'Tekanan Steam Tinggi Namun Suhu Permukaan Yankee Dingin / Kertas Masih Basah',
    rootCauses: [
      'Terjadi genangan air kondensat di dalam silinder Yankee (Waterlogging) akibat pipa syphon patah/tergeser atau ΔP kurang dari 0.2 Bar.',
      'Steam Trap pada jalur pembuangan kondensat macet tertutup atau strainer trap tersumbat kerak karat.'
    ],
    immediateActions: [
      'Periksa kaca intip (sight glass) kondensat: buka katup bypass steam trap perlahan selama 2–3 menit untuk menguras air terjebak.',
      'Pastikan katup selisih tekanan (ΔP controller) membuka minimal 0.3–0.5 Bar lebih rendah dari tekanan masuk Yankee.',
      'Jika beban motor drive Yankee terasa berat mengayun (sloshing), segera shutdown dingin & periksa celah pipa syphon via manhole.'
    ],
    preventiveMeasures: 'Pantau ΔP steam-kondensat setiap 30 menit dan bersihkan Y-strainer steam trap setiap bulan.'
  },
  {
    id: 'ts-yank-2',
    stageOrder: 4,
    stageName: '4. Yankee Dryer & Sistem Steam',
    severity: 'Sedang',
    symptom: 'Permukaan Kertas Berlubang / Sobek Menempel Keras di Shell Yankee (Over-Adhesion / Picking)',
    rootCauses: [
      'Lapisan pelapis permukaan (Coating/Release Agent jika digunakan) tidak rata atau suhu shell terlalu panas sedangkan kadar air kertas terlalu rendah (<4%).',
      'Endapan resin/sticky dari kertas daur ulang mengerak di kulit silinder Yankee.'
    ],
    immediateActions: [
      'Turunkan tekanan steam Yankee sedikit (±0.2 Bar) untuk mengembalikan kadar air ke 6.5%–7.5%.',
      'Pastikan Cleaning Doctor Blade di bawah Yankee menyentuh rata membersihkan sisa kerak pada permukaan silinder.'
    ],
    preventiveMeasures: 'Jaga kebersihan proses screening Stock Prep agar kandungan lem/sticky tidak lolos masuk ke mesin.'
  },
  {
    id: 'ts-yank-3',
    stageOrder: 4,
    stageName: '4. Yankee Dryer & Sistem Steam',
    severity: 'Sedang',
    symptom: 'Uap Air Menetes dari Atap Canopy Hood Menimpa Kertas (Tetesan Air Kondensat)',
    rootCauses: [
      'Motor kipas hisap Exhaust Canopy Hood mati, V-belt slip, atau damper exhaust tertutup terlalu rapat.',
      'Suhu udara luar dingin sementara isolasi panel hood bocor.'
    ],
    immediateActions: [
      'Cek putaran exhaust fan di atas platform hijau JSM dan buka damper hisap penuh.',
      'Bersihkan talang penampung embun di pinggir dalam canopy hood.'
    ],
    preventiveMeasures: 'Cek rutin kelancaran blower exhaust dan V-belt fan canopy setiap minggu.'
  },

  // 5. CREPING DOCTOR BLADE
  {
    id: 'ts-doc-1',
    stageOrder: 5,
    stageName: '5. Creping Doctor Blade',
    severity: 'Tinggi',
    symptom: 'Timbul Garis Getar Melintang (Chatter Marks) dan Bunyi Berdecit Keras pada Blade',
    rootCauses: [
      'Bilah Doctor Blade sudah tumpul atau bergerigi tidak rata.',
      'Sudut kontak bilah terlalu tegak (>25°), tekanan loading terlalu besar, atau motor osilator blade macet berhenti.'
    ],
    immediateActions: [
      'Periksa apakah motor osilator holder bergerak bolak-balik — perbaiki bila macet.',
      'Turunkan sedikit tekanan loading tube (ke 1.6–1.8 Bar) sementara; bila tetap berbunyi, segera GANTI bilah blade baru sesuai IK-JSM-05!'
    ],
    preventiveMeasures: 'Jangan memaksakan pemakaian satu bilah baja lebih dari 24 jam agar tidak menggores permukaan cermin Yankee.'
  },
  {
    id: 'ts-doc-2',
    stageOrder: 5,
    stageName: '5. Creping Doctor Blade',
    severity: 'Tinggi',
    symptom: 'Kertas Putus Mendadak Tepat di Doctor Blade atau Melingkar Lewat di Bawah Bilah',
    rootCauses: [
      'Ujung bilah melengkung tidak rata sepanjang holder atau terdapat kotoran keras mengganjal di antara bilah dan shell Yankee.',
      'Kertas terlalu basah (>10%) pada bagian lokal sehingga menempel kuat lolos di bawah bilah.'
    ],
    immediateActions: [
      'Segera hentikan aliran web dengan membuka/mengarahkan sisa kertas ke broke pit, bersihkan alur bilah holder.',
      'Cek kerataan kontak bilah dengan feeler gauge 0.05 mm; ganti bilah baru jika ujungnya berlekuk.'
    ],
    preventiveMeasures: 'Bersihkan saku holder (blade pocket) secara menyeluruh sebelum memasukkan bilah pengganti baru.'
  },
  {
    id: 'ts-doc-3',
    stageOrder: 5,
    stageName: '5. Creping Doctor Blade',
    severity: 'Sedang',
    symptom: 'Tekstur Crepe Terlalu Kasar / Kaku Tidak Lembut Sesuai Standar Tisu',
    rootCauses: [
      'Sudut kontak Creping Blade terlalu tumpul/besar atau selisih kecepatan (draw) antara Yankee dan Pope Reel kurang.',
      'Kandungan serat panjang terlalu dominan tanpa refining memadai atau kertas terlalu kering (<5%).'
    ],
    immediateActions: [
      'Koreksi rasio draw antara Yankee dan Pope Reel ke rentang 13%–17% sesuai grade.',
      'Atur sudut serang blade ke sudut efektif lebih landai (~19°–20°) dengan bilah berujung bevel halus.'
    ],
    preventiveMeasures: 'Catat set-point rasio kecepatan dan sudut blade terbaik per masing-masing kode produk.'
  },

  // 6. POPE REEL & PRODUK AKHIR
  {
    id: 'ts-reel-1',
    stageOrder: 6,
    stageName: '6. Pope Reel & Produk Akhir Jumbo Roll',
    severity: 'Tinggi',
    symptom: 'Gulungan Jumbo Roll Bergeser Samping (Telescoping >5 mm) atau Berkerut Diagonal',
    rootCauses: [
      'Tekanan lengan sekunder (Secondary Arm) kiri dan kanan Pope Reel tidak imbang.',
      'Rasio kecepatan (draw) antara Doctor Blade dan Pope Reel terlalu kendur sehingga web bergoyang sebelum menempel drum.'
    ],
    immediateActions: [
      'Atur regulator tekanan lengan sekunder sisi OS & DS hingga rapat seimbang terhadap drum Pope Reel.',
      'Tambah sedikit tarikan (draw) ±0.5–1.0 MPM pada Pope Reel agar web masuk drum dengan tegangan lurus rata.'
    ],
    preventiveMeasures: 'Periksa paralelisme rel lengan sekunder terhadap drum Pope Reel setiap 3 bulan.'
  },
  {
    id: 'ts-reel-2',
    stageOrder: 6,
    stageName: '6. Pope Reel & Produk Akhir Jumbo Roll',
    severity: 'Sedang',
    symptom: 'Roll Terlalu Lembek (Baggy) atau Sebaliknya Terlalu Keras (Bulging / Cincin Tengah)',
    rootCauses: [
      'Profil ketebalan atau gramatur bagian tengah vs pinggir kertas berbeda (CD profile variation).',
      'Tekanan nip gulung di Pope Reel terlalu lemah (<1.5 Bar) atau terlalu tinggi (>4.0 Bar).'
    ],
    immediateActions: [
      'Sesuaikan tekanan nip sekunder Pope Reel ke kisaran ideal kekerasan gulungan 68–78 Shore.',
      'Koreksi profil ketebalan dari sisi Press Load atau lip/slice Vat bila terjadi penumpukan serat di tengah.'
    ],
    preventiveMeasures: 'Lakukan perabaan tangan (hand sounding) pada permukaan Jumbo Roll yang sedang berjalan tiap 15 menit.'
  },
  {
    id: 'ts-reel-3',
    stageOrder: 6,
    stageName: '6. Pope Reel & Produk Akhir Jumbo Roll',
    severity: 'Tinggi',
    symptom: 'Target Produksi Shift Tidak Mencapai 2.000 Kg/Shift (Output Rendah)',
    rootCauses: [
      'Downtime sering akibat kertas putus berulang (sheet break), waktu Turn-Up lambat, atau mesin dijalankan di bawah kecepatan standar tanpa alasan teknis.',
      'Lebar potong trim lebih sempit dari standar spesifikasi atau gramatur berjalan terlalu rendah di bawah toleransi.'
    ],
    immediateActions: [
      'Audit catatan downtime per shift: selesaikan sumber sheet break berulang (lihat stasiun 2–5).',
      'Optimalkan kecepatan operasi stabil di kisaran 145–170 MPM (menghasilkan ~260–285 Kg/jam × 8 jam = >2.000 Kg) dan rapatkan trim buangan tepi.'
    ],
    preventiveMeasures: 'Terapkan disiplin Turn-Up cepat (<3 menit), catat hasil tiap roll dalam Kg, dan lakukan handover terstruktur antar regu shift.'
  }
];

export const JSM_MANUAL_STATS = {
  totalSpecs: JSM_SPECIFICATIONS.length,
  totalStages: JSM_PROCESS_STAGES.length,
  totalSops: JSM_SOPS.length,
  totalWorkInstructions: JSM_WORK_INSTRUCTIONS.length,
  totalCriticalParts: JSM_SPAREPARTS.filter((p) => p.criticality === 'KRITIKAL').length,
  totalNonCriticalParts: JSM_SPAREPARTS.filter((p) => p.criticality === 'NON-KRITIKAL').length,
  totalTroubleshootingCases: JSM_TROUBLESHOOTING.length,
};
