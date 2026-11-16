import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const OUT = path.resolve('public/assets/zode-manual');
fs.mkdirSync(OUT, { recursive: true });

const FONT_B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';
const FONT_R = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';

function run(cmd) {
  execSync(cmd, { stdio: 'inherit' });
}

function crop(page, w, h, x, y, outName, extraArgs = '') {
  const src = `/tmp/zode_hi/page_${String(page).padStart(3, '0')}.png`;
  const dst = path.join(OUT, outName);
  run(`convert "${src}" -crop ${w}x${h}+${x}+${y} +repage ${extraArgs} "${dst}"`);
}

console.log('Extracting and translating figures from 220-DPI PDF renders (2572x1819)...');

// 1. Cover 3D Machine Overview (p.1)
crop(1, 1520, 960, 520, 440, 'fig_01_cover.png', `-background white -alpha remove`);

// 2. Fig 2-1 Partial Disassembly (p.33) + Indonesian labels replacing bottom Chinese/English text strip
crop(33, 1800, 1080, 440, 210, 'fig_02_disassembly.png',
  `-fill white -draw "rectangle 0,920 1800,1080" ` +
  `-font "${FONT_B}" -pointsize 24 -fill "#0F172A" ` +
  `-annotate +60+962 "Rak Belakang Derek Listrik" ` +
  `-annotate +485+962 "Unit Emboss" ` +
  `-annotate +700+962 "Lem & Laminasi Belakang" ` +
  `-annotate +1040+962 "Lem & Laminasi Depan" ` +
  `-annotate +1380+962 "Mesin Utama Lipat V Otomatis" ` +
  `-font "${FONT_R}" -pointsize 21 -fill "#B91C1C" ` +
  `-annotate +680+1025 "Panjang Total Terpasang: 14.512 mm (Skala mm)"`
);

// 3. Fig 2-2 Base Paper Rack Hoisting (p.34)
crop(34, 720, 840, 890, 620, 'fig_03_rack_hoist.png',
  `-gravity South -background "#F8FAFC" -splice 0x64 -font "${FONT_B}" -pointsize 22 -fill "#0F172A" -annotate +0+18 "Pasang Shackle Φ30 & Sling Baja di Titik Angkat"`);

// 4. Fig 2-3 Main Unit Hoisting (p.35)
crop(35, 640, 840, 990, 620, 'fig_04_main_hoist.png',
  `-gravity South -background "#F8FAFC" -splice 0x64 -font "${FONT_B}" -pointsize 22 -fill "#0F172A" -annotate +0+18 "Pasang Shackle Φ30 & Sling Seimbang (Mesin Utama)"`);

// 5. Fig 3.1 Machine Overview & 7-Step Flow (p.42) — clean header strip + bottom flow bar
crop(42, 1600, 920, 490, 580, 'fig_05_overview_flow.png',
  `-fill white -draw "rectangle 280,0 1590,120" ` +
  `-fill white -draw "rectangle 0,775 1600,920" ` +
  `-fill white -draw "roundrectangle 545,428 915,468 4,4" ` +
  `-fill white -draw "roundrectangle 1020,210 1445,258 4,4" ` +
  `-fill white -draw "roundrectangle 35,690 285,735 4,4" ` +
  `-fill "#F8FAFC" -stroke "#CBD5E1" -strokewidth 2 ` +
  `-draw "roundrectangle 340,12 630,68 8,8" ` +
  `-draw "roundrectangle 740,12 1030,68 8,8" ` +
  `-draw "roundrectangle 1080,12 1390,68 8,8" ` +
  `-stroke none -font "${FONT_B}" -pointsize 23 -fill "#0F172A" ` +
  `-annotate +385+48 "1. Rak Belakang" ` +
  `-annotate +795+48 "2. Mesin Utama" ` +
  `-annotate +1120+48 "3. Keluaran Kertas" ` +
  `-font "${FONT_B}" -pointsize 19 -fill "#1E40AF" ` +
  `-annotate +50+718 "Lengan Pengangkat" ` +
  `-annotate +590+104 "Emboss Depan & Belakang" ` +
  `-annotate +560+455 "Pelipatan & Penumpukan" ` +
  `-annotate +1035+240 "Press & Pembalik" ` +
  `-annotate +1275+240 "Pendorong" ` +
  `-fill "#0F172A" -draw "roundrectangle 20,810 1580,895 10,10" ` +
  `-font "${FONT_B}" -pointsize 20 -fill "#FCD34D" ` +
  `-annotate +42+861 "ALUR: 1. Muat Kertas → 2. Penguraian → 3. Embossing → 4. Penumpukan → 5. Press → 6. Balik → 7. Keluar"`
);

// 6. Inspection p.44 (1: Blower pressure gauge, 2: Embossing felt)
crop(44, 1550, 500, 500, 400, 'fig_06_insp_blower_felt.png');

// 7. Inspection p.45 (3: Folding roller felt, 4: Folding & bed knife air intake)
crop(45, 1600, 520, 480, 420, 'fig_07_insp_fold_air.png');

// 8. Inspection p.46 (Air Filter Regulator + Oil Level Diagram translated into Indonesian)
crop(46, 1340, 740, 250, 640, 'fig_08_insp_air_oil.png',
  `-fill "#1E3A8A" -draw "rectangle 545,270 705,315" -draw "rectangle 805,270 965,315" -draw "rectangle 1065,270 1225,315" ` +
  `-font "${FONT_B}" -pointsize 21 -fill white ` +
  `-annotate +558+300 "Oli Tepat ✓" -annotate +812+300 "Terlalu Penuh ✗" -annotate +1072+300 "Terlalu Sedikit ✗" ` +
  `-fill "#F8FAFC" -draw "rectangle 530,680 1330,738" ` +
  `-font "${FONT_B}" -pointsize 19 -fill "#0F172A" ` +
  `-annotate +18+716 "Regulator Utama (0.5-0.6 MPa)      |   Batas Atas & Bawah Oli Pelumas Pneumatik (Gelas Ukur)"`
);

// 9. Inspection p.47 (7: Dropped paper on fingers/table, 8: Sensors & safety switches)
crop(47, 1650, 850, 480, 260, 'fig_09_insp_sensors.png');

// 10. Inspection p.48 (9: Spiral blade shaft, 10: Main unit & turning gear lubrication)
crop(48, 1650, 880, 480, 250, 'fig_10_insp_knives_gears.png');

// 11. Structure Tree Diagram (p.51) — clean crisp Indonesian diagram built cleanly via ImageMagick
run(`convert -size 1600x760 xc:"#F8FAFC" ` +
  `-stroke "#334155" -strokewidth 3 -fill "#0F172A" ` +
  `-draw "roundrectangle 40,330 290,430 12,12" ` +
  `-draw "roundrectangle 600,330 850,430 12,12" ` +
  `-draw "roundrectangle 1140,330 1370,430 12,12" ` +
  `-fill "#FFFFFF" -stroke "#0284C7" -strokewidth 2 ` +
  `-draw "roundrectangle 350,80 570,165 10,10" -draw "roundrectangle 350,240 570,325 10,10" -draw "roundrectangle 350,415 570,500 10,10" -draw "roundrectangle 350,575 570,660 10,10" ` +
  `-draw "roundrectangle 900,80 1110,165 10,10" -draw "roundrectangle 900,240 1110,325 10,10" -draw "roundrectangle 900,415 1110,500 10,10" -draw "roundrectangle 900,575 1110,660 10,10" ` +
  `-draw "roundrectangle 1410,150 1580,245 10,10" -draw "roundrectangle 1410,330 1580,430 10,10" -draw "roundrectangle 1410,515 1580,610 10,10" ` +
  `-fill none -stroke "#64748B" -strokewidth 3 ` +
  `-draw "line 290,380 320,380" -draw "line 320,122 320,618" -draw "line 320,122 350,122" -draw "line 320,282 350,282" -draw "line 320,457 350,457" -draw "line 320,618 350,618" ` +
  `-draw "line 850,380 875,380" -draw "line 875,122 875,618" -draw "line 875,122 900,122" -draw "line 875,282 900,282" -draw "line 875,457 900,457" -draw "line 875,618 900,618" ` +
  `-draw "line 1370,380 1390,380" -draw "line 1390,197 1390,562" -draw "line 1390,197 1410,197" -draw "line 1390,380 1410,380" -draw "line 1390,562 1410,562" ` +
  `-stroke none -font "${FONT_B}" -pointsize 24 -fill white ` +
  `-annotate +65+388 "1. Rak Belakang" -annotate +625+388 "2. Mesin Utama" -annotate +1155+375 "3. Pengeluaran" -annotate +1210+408 "Kertas" ` +
  `-font "${FONT_B}" -pointsize 19 -fill "#0F172A" ` +
  `-annotate +365+118 "Lengan Pengangkat" -annotate +365+145 "Kertas Atas" ` +
  `-annotate +365+278 "Konveyor Pengurai" -annotate +365+305 "(Unwinding)" ` +
  `-annotate +365+453 "Penyetelan Tengah" -annotate +365+480 "Kiri-Kanan Kertas" ` +
  `-annotate +365+613 "Unit Penyemprot" -annotate +365+640 "Kabut Air (Opsional)" ` +
  `-annotate +915+118 "Embossing &" -annotate +915+145 "Pemakanan Kertas" ` +
  `-annotate +915+278 "Unit Pemotong" -annotate +915+305 "Kertas (Pisau Spiral)" ` +
  `-annotate +915+453 "Unit Pelipatan" -annotate +915+480 "Kertas V-Fold" ` +
  `-annotate +915+613 "Unit Penumpukan" -annotate +915+640 "& Pemisahan (Stack)" ` +
  `-annotate +1425+195 "Pengepresan" -annotate +1425+222 "Kertas" ` +
  `-annotate +1425+375 "Pembalikan" -annotate +1425+402 "Tumpukan" ` +
  `-annotate +1425+558 "Pengeluaran" -annotate +1425+585 "ke Konveyor" ` +
  `"${OUT}/fig_11_structure_tree.png"`);

// 12. Rear frame crane & upper arm schematic (p.52)
crop(52, 1180, 560, 1180, 260, 'fig_12_crane_upper_arm.png',
  `-fill white -draw "rectangle 760,465 1180,560" -font "${FONT_B}" -pointsize 24 -fill "#0F172A" -annotate +780+515 "Skema Lengan Pengangkat Atas"`);

// 13. Conveyor belt unwinding photos + schematic (p.54)
crop(54, 1280, 880, 1020, 260, 'fig_13_unwinding_belt.png',
  `-fill white -draw "rectangle 680,670 1250,875" -font "${FONT_B}" -pointsize 23 -fill "#0F172A" -annotate +700+735 "Diagram Prinsip Penguraian" -annotate +700+772 "Sabuk Konveyor (Friksi)"`);

// 14. Belt lift cylinder + manual valve (p.55)
crop(55, 1140, 820, 1180, 610, 'fig_14_belt_lift_valve.png',
  `-fill "#DC2626" -draw "roundrectangle 490,20 820,66 6,6" -draw "roundrectangle 50,550 530,605 6,6" -draw "roundrectangle 620,550 1100,605 6,6" ` +
  `-font "${FONT_B}" -pointsize 21 -fill white -annotate +510+50 "Pastikan di Posisi Tengah" -annotate +68+585 "Katup Manual Naik-Turun Sabuk" -annotate +638+585 "Katup Manual Naik-Turun Sabuk"`);

// 15. Centering 50mm reserve (p.56)
crop(56, 780, 540, 1520, 960, 'fig_15_centering_50mm.png',
  `-fill "#DC2626" -draw "roundrectangle 210,12 520,58 6,6" -font "${FONT_B}" -pointsize 22 -fill white -annotate +230+43 "Sisakan Ruang 50 mm"`);

// 16. Sprayer diagram & photo (p.57)
crop(57, 1060, 1280, 1270, 250, 'fig_16_sprayer_pvc.png',
  `-fill "#DC2626" -draw "roundrectangle 20,765 280,820 6,6" -draw "roundrectangle 510,750 1040,805 6,6" ` +
  `-font "${FONT_B}" -pointsize 22 -fill white -annotate +38+800 "Kertas Dasar" -annotate +528+785 "Pipa PVC Berada di Tengah"`);

// 17. Embossing & Paper Feeding 4-photo grid (p.58)
crop(58, 1020, 620, 1250, 260, 'fig_17_embossing_feed.png');

// 18. Cutting blades & HMI button (p.60 + p.61)
crop(60, 740, 1040, 1480, 260, 'fig_18a_tmp.png');
crop(61, 860, 760, 1450, 280, 'fig_18b_tmp.png');
run(`convert "${OUT}/fig_18a_tmp.png" "${OUT}/fig_18b_tmp.png" +append -background white "${OUT}/fig_18_cutting_blades.png" && rm -f "${OUT}/fig_18a_tmp.png" "${OUT}/fig_18b_tmp.png"`);

// 19. Folding rollers gap & air cover (p.62 + p.63)
crop(62, 620, 760, 1340, 390, 'fig_19a_tmp.png');
crop(63, 980, 640, 1350, 440, 'fig_19b_tmp.png');
run(`convert "${OUT}/fig_19a_tmp.png" "${OUT}/fig_19b_tmp.png" +append -background white "${OUT}/fig_19_folding_rollers.png" && rm -f "${OUT}/fig_19a_tmp.png" "${OUT}/fig_19b_tmp.png"`);

// 20. Fork & Baffle schematics H/L/Eccentric + photos (p.64 + p.65)
crop(64, 1080, 960, 1210, 440, 'fig_20a_tmp.png');
crop(65, 980, 650, 1320, 820, 'fig_20b_tmp.png');
run(`convert "${OUT}/fig_20a_tmp.png" "${OUT}/fig_20b_tmp.png" +append -background white "${OUT}/fig_20_fork_baffle.png" && rm -f "${OUT}/fig_20a_tmp.png" "${OUT}/fig_20b_tmp.png"`);

// 21. Stacking 3-claw photo + sequence + adjustment photos (p.67)
crop(67, 1980, 940, 280, 450, 'fig_21_stacking_claws.png',
  `-fill white -draw "rectangle 1240,0 1980,60" -draw "rectangle 680,290 990,460" -draw "rectangle 1360,810 1980,940" ` +
  `-fill "#0F172A" -draw "roundrectangle 1260,8 1710,55 6,6" -draw "roundrectangle 690,305 975,385 6,6" -draw "roundrectangle 1370,825 1960,910 6,6" ` +
  `-font "${FONT_B}" -pointsize 22 -fill "#FCD34D" ` +
  `-annotate +1280+40 "Cakar Panjat Depan" -annotate +710+352 "Cakar Penyangga" -annotate +1390+862 "Cakar Panjat Belakang" -annotate +1390+894 "(Cakar Penerima Kertas)"`
);

// 22. Paper output photos (p.69)
crop(69, 1060, 390, 1270, 260, 'fig_22_paper_output.png');

// 23. Gluing unit photos (p.70)
crop(70, 1180, 740, 680, 300, 'fig_23_gluing_unit.png');

// 24. Gluing Mechanism Structure dual blueprints (p.73) — annotate 7 roller specs cleanly
crop(73, 2180, 960, 210, 340, 'fig_24_gluing_structure.png',
  `-gravity South -background "#0F172A" -splice 0x95 -font "${FONT_B}" -pointsize 21 -fill "#FCD34D" ` +
  `-annotate +30+36 "LEGENDA ROL (Atas-Bawah): Rol Karet Emboss Atas (Φ270) | Rol Baja Emboss Atas (Φ294) | Rol Laminasi (Φ243) | Rol Baja Emboss Bawah (Φ294)" ` +
  `-annotate +30+72 "Rol Karet Emboss Bawah (Φ270) | Rol Karet Oles Lem (Φ236) | Rol Anilox Pengambil Lem (Φ237)  •  Sekrup Penyetel Celah: A, B, C, D, E, F"`
);

// 25. Axial & Circular Embossing Alignment (p.82 + p.83)
crop(82, 650, 700, 1690, 420, 'fig_25a_tmp.png');
crop(83, 660, 740, 1490, 460, 'fig_25b_tmp.png');
run(`convert "${OUT}/fig_25a_tmp.png" "${OUT}/fig_25b_tmp.png" +append -background white "${OUT}/fig_25_emboss_align.png" && rm -f "${OUT}/fig_25a_tmp.png" "${OUT}/fig_25b_tmp.png"`);

// 26. Embossing Assembly Photo + 1.5.3-1 Diagram (p.84 + p.85)
crop(84, 780, 640, 240, 380, 'fig_26a_tmp.png');
crop(85, 760, 680, 860, 480, 'fig_26b_tmp.png');
run(`convert "${OUT}/fig_26a_tmp.png" "${OUT}/fig_26b_tmp.png" +append -background white ` +
  `-gravity South -background "#F8FAFC" -splice 0x55 -font "${FONT_B}" -pointsize 21 -fill "#0F172A" ` +
  `-annotate +0+16 "Skema 1.5.3-1:  1. Pelindung Emboss  |  2. Transmisi Emboss  |  3. Batang Lengkung  |  4. Unit Rol Emboss  |  5. Rol Pemandu" ` +
  `"${OUT}/fig_26_emboss_assembly.png" && rm -f "${OUT}/fig_26a_tmp.png" "${OUT}/fig_26b_tmp.png"`);

// 27. Four-Side Embossing Photo with 7 Indonesian Red Callouts replacing Chinese labels (p.86)
crop(86, 1340, 960, 1080, 270, 'fig_27_four_side_emboss.png',
  `-fill white -draw "rectangle 0,0 538,960" ` +
  `-fill "rgba(255,255,255,0.92)" ` +
  `-draw "roundrectangle 536,15 760,108 6,6" ` +
  `-draw "roundrectangle 536,130 672,222 6,6" ` +
  `-draw "roundrectangle 536,262 742,348 6,6" ` +
  `-draw "roundrectangle 536,422 590,515 6,6" ` +
  `-draw "roundrectangle 536,578 588,665 6,6" ` +
  `-draw "roundrectangle 536,728 698,815 6,6" ` +
  `-draw "roundrectangle 536,860 595,948 6,6" ` +
  `-fill "#DC2626" -stroke none ` +
  `-draw "roundrectangle 14,32 522,92 8,8" ` +
  `-draw "roundrectangle 14,146 522,206 8,8" ` +
  `-draw "roundrectangle 14,274 522,334 8,8" ` +
  `-draw "roundrectangle 14,436 522,496 8,8" ` +
  `-draw "roundrectangle 14,588 522,648 8,8" ` +
  `-draw "roundrectangle 14,738 522,798 8,8" ` +
  `-draw "roundrectangle 14,872 522,932 8,8" ` +
  `-font "${FONT_B}" -pointsize 22 -fill "#FFFFFF" ` +
  `-annotate +28+69 "1. Unit Pisau Potong Tepi (Opsional)" ` +
  `-annotate +28+183 "2. Rol Karet Lengkung (2 Unit)" ` +
  `-annotate +28+311 "3. Silinder Hidraulik / Pneumatik (4)" ` +
  `-annotate +28+473 "4. Rol Halus / Smooth (2 Unit)" ` +
  `-annotate +28+625 "5. Rol Sikat Debu (2 Unit)" ` +
  `-annotate +28+775 "6. Rol Pemandu Aluminium (2 Unit)" ` +
  `-annotate +28+909 "7. Rol Embossing (2 Unit)"`
);

// 28-33. HMI Screenshots (p.90, 94, 95, 96, 97, 98)
crop(90, 940, 1030, 1460, 380, 'fig_28_hmi_main_keypad.png');
crop(94, 1020, 940, 1180, 340, 'fig_29_hmi_servo_manual.png');
crop(95, 1040, 960, 1420, 230, 'fig_30_hmi_aux_timers.png');
crop(96, 1040, 980, 1360, 240, 'fig_31_hmi_stacking.png');
crop(97, 2120, 1080, 240, 310, 'fig_32_hmi_coord_speed.png');
crop(98, 2240, 1060, 200, 290, 'fig_33_hmi_alarm_io.png');

// 34. Equipment cleaning felt gap photos (p.116)
crop(116, 1740, 740, 320, 620, 'fig_34_cleaning_felt_gap.png',
  `-fill "#1E293B" -draw "roundrectangle 18,75 510,190 8,8" -font "${FONT_B}" -pointsize 21 -fill "#FCD34D" ` +
  `-annotate +34+115 "Setiap celah kain flanel (felt)" -annotate +34+145 "dan roda baja WAJIB ditiup" -annotate +34+175 "bersih setiap 4 jam!"`
);

console.log('Done! Generated figures:');
console.log(fs.readdirSync(OUT).sort().join('\n'));
