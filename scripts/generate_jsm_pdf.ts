import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import PDFDocument from 'pdfkit';
import {
  JSM_MANUAL_META,
  JSM_FOREWORD,
  JSM_SPECIFICATIONS,
  JSM_PROCESS_STAGES,
  JSM_SOPS,
  JSM_WORK_INSTRUCTIONS,
  JSM_SPAREPARTS,
  JSM_TROUBLESHOOTING,
  JSM_MANUAL_STATS,
} from '../src/data/jsmManualData';

const OUT_DIR = path.resolve('public/downloads');
const OUT_FILE = path.join(OUT_DIR, 'Manual_Book_PM_JSM_54X11320012_Cylinder_Mould.pdf');
const OPT_IMG_DIR = '/tmp/jsm_opt_img';

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';

// A4 Portrait (595.28 x 841.89 pt)
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_L = 42;
const MARGIN_R = 42;
const MARGIN_T = 56;
const MARGIN_B = 48;
const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R;
const MAX_Y = PAGE_H - MARGIN_B;

const COLORS = {
  navy: '#0F172A',
  navyLight: '#1E293B',
  greenDark: '#166534',
  greenAccent: '#16A34A',
  cyan: '#0284C7',
  slate: '#334155',
  muted: '#64748B',
  border: '#CBD5E1',
  rowAlt: '#F8FAFC',
  white: '#FFFFFF',
  amberBg: '#FFFBEB',
  amberBorder: '#D97706',
  amberText: '#92400E',
  redBg: '#FEF2F2',
  redBorder: '#DC2626',
  redText: '#991B1B',
  emeraldBg: '#ECFDF5',
  emeraldBorder: '#059669',
};

function cleanPdfText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/→/g, '->')
    .replace(/Δ/g, 'Delta ')
    .replace(/✓/g, 'V')
    .replace(/✗/g, 'X')
    .replace(/Ø/g, 'Dia. ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function getLocalImgPath(imageUrl: string): string | null {
  const rel = imageUrl.startsWith('/') ? imageUrl.slice(1) : imageUrl;
  const fullPath = path.resolve('public', rel);
  if (!fs.existsSync(fullPath)) return null;

  fs.mkdirSync(OPT_IMG_DIR, { recursive: true });
  const optPath = path.join(OPT_IMG_DIR, path.basename(fullPath, path.extname(fullPath)) + '.jpg');
  if (!fs.existsSync(optPath)) {
    try {
      execFileSync('convert', [
        fullPath,
        '-background', 'white',
        '-alpha', 'remove',
        '-strip',
        '-resize', '1360x1360>',
        '-quality', '84',
        optPath,
      ]);
    } catch {
      return fullPath;
    }
  }
  return fs.existsSync(optPath) ? optPath : fullPath;
}

class JsmPdfBuilder {
  doc: PDFKit.PDFDocument;

  constructor() {
    this.doc = new PDFDocument({
      size: 'A4',
      margins: { top: MARGIN_T, bottom: MARGIN_B, left: MARGIN_L, right: MARGIN_R },
      bufferPages: true,
      info: {
        Title: cleanPdfText(JSM_MANUAL_META.documentTitle),
        Author: `${JSM_MANUAL_META.approvedByName} (${JSM_MANUAL_META.approvedByTitle})`,
        Subject: `${JSM_MANUAL_META.machineBrand} ${JSM_MANUAL_META.machineModel} Cylinder Mould`,
        Keywords: 'JSM, 54X11320012, Cylinder Mould, SOP, Instruksi Kerja, Sparepart, Troubleshooting, PT PUP',
      },
    });

    this.doc.registerFont('NotoRegular', FONT_REGULAR);
    this.doc.registerFont('NotoBold', FONT_BOLD);
    this.doc.registerFont('NotoItalic', FONT_ITALIC);
  }

  ensureSpace(neededHeight: number) {
    if (this.doc.y + neededHeight > MAX_Y) {
      this.doc.addPage();
      this.doc.y = MARGIN_T;
    }
  }

  drawChapterBanner(chapterTag: string, title: string, subtitle?: string) {
    this.ensureSpace(72);
    const d = this.doc;
    const y0 = d.y;
    const boxH = subtitle ? 56 : 42;

    d.rect(MARGIN_L, y0, CONTENT_W, boxH).fill(COLORS.navy);
    d.rect(MARGIN_L, y0, 5, boxH).fill(COLORS.greenAccent);

    d.font('NotoBold').fontSize(8.5).fillColor('#86EFAC').text(cleanPdfText(chapterTag), MARGIN_L + 14, y0 + 8, {
      width: CONTENT_W - 24,
    });
    d.font('NotoBold').fontSize(13).fillColor(COLORS.white).text(cleanPdfText(title), MARGIN_L + 14, y0 + 21, {
      width: CONTENT_W - 24,
    });
    if (subtitle) {
      d.font('NotoRegular').fontSize(8.5).fillColor('#CBD5E1').text(cleanPdfText(subtitle), MARGIN_L + 14, y0 + 39, {
        width: CONTENT_W - 24,
      });
    }

    d.y = y0 + boxH + 12;
  }

  drawTable(headers: string[], colWidths: number[], rows: string[][], fontSize = 8) {
    const d = this.doc;
    const padX = 5;
    const padY = 5;

    const drawHeaderRow = () => {
      const hdrH = 22;
      this.ensureSpace(hdrH + 24);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, hdrH).fill(COLORS.navyLight);
      let cx = MARGIN_L;
      headers.forEach((h, idx) => {
        d.font('NotoBold').fontSize(fontSize).fillColor(COLORS.white).text(cleanPdfText(h), cx + padX, y0 + 6, {
          width: colWidths[idx] - padX * 2,
          align: 'left',
        });
        cx += colWidths[idx];
      });
      d.y = y0 + hdrH;
    };

    drawHeaderRow();

    rows.forEach((row, rIdx) => {
      d.font('NotoRegular').fontSize(fontSize);
      const heights = row.map((cell, cIdx) =>
        d.heightOfString(cleanPdfText(cell), { width: colWidths[cIdx] - padX * 2 })
      );
      const rowH = Math.max(18, Math.max(...heights) + padY * 2);

      if (d.y + rowH > MAX_Y) {
        d.addPage();
        d.y = MARGIN_T;
        drawHeaderRow();
      }

      const y0 = d.y;
      if (rIdx % 2 === 1) {
        d.rect(MARGIN_L, y0, CONTENT_W, rowH).fill(COLORS.rowAlt);
      } else {
        d.rect(MARGIN_L, y0, CONTENT_W, rowH).fill(COLORS.white);
      }

      // Cell borders
      d.strokeColor(COLORS.border).lineWidth(0.5);
      d.rect(MARGIN_L, y0, CONTENT_W, rowH).stroke();

      let cx = MARGIN_L;
      row.forEach((cell, cIdx) => {
        if (cIdx > 0) {
          d.moveTo(cx, y0).lineTo(cx, y0 + rowH).stroke();
        }
        d.font(cIdx === 0 ? 'NotoBold' : 'NotoRegular')
          .fontSize(fontSize)
          .fillColor(COLORS.slate)
          .text(cleanPdfText(cell), cx + padX, y0 + padY, {
            width: colWidths[cIdx] - padX * 2,
          });
        cx += colWidths[cIdx];
      });

      d.y = y0 + rowH;
    });

    d.y += 10;
  }

  drawCoverPage() {
    const d = this.doc;
    d.rect(0, 0, PAGE_W, 255).fill(COLORS.navy);
    d.rect(0, 255, PAGE_W, 5).fill(COLORS.greenAccent);

    d.font('NotoBold').fontSize(10).fillColor('#86EFAC').text(JSM_MANUAL_META.companyName, MARGIN_L, 38);
    d.font('NotoBold').fontSize(21).fillColor(COLORS.white).text(
      'MANUAL BOOK RESMI PM CYLINDER MOULD',
      MARGIN_L,
      62,
      { width: CONTENT_W }
    );
    d.font('NotoBold').fontSize(14).fillColor('#38BDF8').text(
      'MEREK JSM · TYPE 54X11320012 1/2 (BUATAN TAIWAN)',
      MARGIN_L,
      96,
      { width: CONTENT_W }
    );
    d.font('NotoRegular').fontSize(10).fillColor('#CBD5E1').text(
      'Mencakup: Spesifikasi Teknis · Prinsip Kerja Cylinder Mould · SOP (7 Prosedur) · Instruksi Kerja (6 Stasiun) · Daftar Sparepart Kritikal & Non-Kritikal (24 Item) · Panduan Troubleshooting Lengkap Awal s/d Akhir',
      MARGIN_L,
      126,
      { width: CONTENT_W, lineGap: 3 }
    );

    // Metadata stamp box inside cover banner
    d.rect(MARGIN_L, 182, CONTENT_W, 54).fill(COLORS.navyLight);
    d.strokeColor(COLORS.greenAccent).lineWidth(1).rect(MARGIN_L, 182, CONTENT_W, 54).stroke();
    d.font('NotoBold').fontSize(9).fillColor(COLORS.white).text(
      `Kode Dokumen: ${JSM_MANUAL_META.documentCode} (${JSM_MANUAL_META.revision})    |    Target Produksi: 2.000 Kg / Shift`,
      MARGIN_L + 12,
      194
    );
    d.font('NotoRegular').fontSize(9).fillColor('#CBD5E1').text(
      `Disahkan Oleh: ${JSM_MANUAL_META.approvedByTitle} — ${JSM_MANUAL_META.approvedByName}`,
      MARGIN_L + 12,
      212
    );

    // Real machine photos side by side
    const badgeImg = getLocalImgPath(JSM_MANUAL_META.badgePhotoUrl);
    const machineImg = getLocalImgPath(JSM_MANUAL_META.machinePhotoUrl);

    const imgY = 285;
    const halfW = (CONTENT_W - 14) / 2;

    if (badgeImg) {
      d.rect(MARGIN_L, imgY, halfW, 195).strokeColor(COLORS.border).lineWidth(1).stroke();
      d.image(badgeImg, MARGIN_L + 6, imgY + 6, { fit: [halfW - 12, 155], align: 'center', valign: 'center' });
      d.font('NotoBold').fontSize(8.5).fillColor(COLORS.navy).text(
        'Foto 1: Identitas Emboss JSM & Type 54X11320012 1/2',
        MARGIN_L + 8,
        imgY + 168,
        { width: halfW - 16, align: 'center' }
      );
    }

    if (machineImg) {
      const rx = MARGIN_L + halfW + 14;
      d.rect(rx, imgY, halfW, 195).strokeColor(COLORS.border).lineWidth(1).stroke();
      d.image(machineImg, rx + 6, imgY + 6, { fit: [halfW - 12, 155], align: 'center', valign: 'center' });
      d.font('NotoBold').fontSize(8.5).fillColor(COLORS.navy).text(
        'Foto 2: Unit Mesin PM JSM Cylinder Mould & Jumbo Roll',
        rx + 8,
        imgY + 168,
        { width: halfW - 16, align: 'center' }
      );
    }

    // Foreword box below images
    const fwY = 502;
    d.rect(MARGIN_L, fwY, CONTENT_W, 215).fill(COLORS.rowAlt);
    d.rect(MARGIN_L, fwY, 4, 215).fill(COLORS.greenDark);
    d.font('NotoBold').fontSize(10.5).fillColor(COLORS.greenDark).text(JSM_FOREWORD.heading, MARGIN_L + 14, fwY + 12);
    d.font('NotoBold').fontSize(8.5).fillColor(COLORS.navy).text(JSM_FOREWORD.salutation, MARGIN_L + 14, fwY + 30, {
      width: CONTENT_W - 26,
    });
    d.font('NotoRegular').fontSize(8.5).fillColor(COLORS.slate).text(
      cleanPdfText(JSM_FOREWORD.paragraphs.join('\n\n')),
      MARGIN_L + 14,
      fwY + 50,
      { width: CONTENT_W - 26, lineGap: 2.5 }
    );

    // Quick Summary Footer strip on Cover
    d.font('NotoBold').fontSize(8.5).fillColor(COLORS.navy).text(
      `Ringkasan Isi Manual:  ${JSM_MANUAL_STATS.totalSpecs} Spesifikasi  ·  ${JSM_MANUAL_STATS.totalStages} Stasiun Proses  ·  ${JSM_MANUAL_STATS.totalSops} SOP  ·  ${JSM_MANUAL_STATS.totalWorkInstructions} IK  ·  ${JSM_MANUAL_STATS.totalCriticalParts + JSM_MANUAL_STATS.totalNonCriticalParts} Sparepart  ·  ${JSM_MANUAL_STATS.totalTroubleshootingCases} Troubleshooting`,
      MARGIN_L,
      745,
      { width: CONTENT_W, align: 'center' }
    );
  }

  drawSchematicDiagram() {
    this.ensureSpace(190);
    const d = this.doc;
    const x0 = MARGIN_L;
    const y0 = d.y;
    const boxH = 168;

    d.rect(x0, y0, CONTENT_W, boxH).fill('#0F172A');
    d.font('NotoBold').fontSize(9.5).fillColor('#86EFAC').text(
      'SKEMA ALUR PROSES MESIN JSM TYPE 54X11320012 1/2 (CYLINDER MOULD DOUBLE FELT -> POPE REEL)',
      x0 + 12,
      y0 + 10
    );

    // Vat & Cylinder Mould
    d.rect(x0 + 18, y0 + 82, 74, 52).fill('#0E7490');
    d.circle(x0 + 62, y0 + 92, 24).fillAndStroke('#1E293B', '#CBD5E1');
    // Couch
    d.circle(x0 + 62, y0 + 58, 9).fillAndStroke('#64748B', '#E2E8F0');
    // Felt Atas (Top Pickup Felt) loop
    d.moveTo(x0 + 62, y0 + 49).lineTo(x0 + 195, y0 + 49).lineTo(x0 + 225, y0 + 86).lineTo(x0 + 195, y0 + 88).lineTo(x0 + 62, y0 + 67).closePath().strokeColor('#E2E8F0').lineWidth(2.2).stroke();
    d.font('NotoBold').fontSize(6.5).fillColor('#F8FAFC').text('FELT ATAS', x0 + 102, y0 + 38);
    // Felt Bawah (Bottom Press Felt) loop
    d.moveTo(x0 + 150, y0 + 91).lineTo(x0 + 195, y0 + 91).lineTo(x0 + 195, y0 + 112).lineTo(x0 + 135, y0 + 126).closePath().strokeColor('#60A5FA').lineWidth(2.2).stroke();
    d.font('NotoBold').fontSize(6.5).fillColor('#93C5FD').text('FELT BAWAH', x0 + 142, y0 + 128);
    // Top & Bottom Press Rolls + Yankee Touch Roll
    d.circle(x0 + 195, y0 + 78, 10).fillAndStroke('#475569', '#F8FAFC');
    d.circle(x0 + 195, y0 + 102, 11).fillAndStroke('#334155', '#93C5FD');
    d.circle(x0 + 232, y0 + 90, 10).fillAndStroke('#475569', '#F8FAFC');
    // Yankee Dryer
    d.circle(x0 + 295, y0 + 78, 44).fillAndStroke('#E2E8F0', '#F97316');
    d.font('NotoBold').fontSize(7.5).fillColor('#0F172A').text('YANKEE', x0 + 275, y0 + 74);
    // Doctor Blade
    d.moveTo(x0 + 338, y0 + 92).lineTo(x0 + 356, y0 + 104).strokeColor('#FACC15').lineWidth(2.5).stroke();
    // Creped web to Pope Reel
    d.moveTo(x0 + 338, y0 + 92).lineTo(x0 + 412, y0 + 82).strokeColor('#FEF08A').lineWidth(2).stroke();
    // Pope Reel Drum & Jumbo Roll
    d.circle(x0 + 420, y0 + 96, 12).fillAndStroke('#475569', '#E2E8F0');
    d.circle(x0 + 455, y0 + 84, 24).fillAndStroke('#FDE047', '#CA8A04');
    d.font('NotoBold').fontSize(7).fillColor('#0F172A').text('JUMBO\nROLL', x0 + 440, y0 + 77, { width: 32, align: 'center' });

    const captions = [
      { x: x0 + 12, t: '1. Vat & 2. Cylinder' },
      { x: x0 + 102, t: '3. Couch & Felt Atas' },
      { x: x0 + 178, t: '4. Double-Felt Press' },
      { x: x0 + 270, t: '5. Yankee Dryer' },
      { x: x0 + 338, t: '6. Doctor' },
      { x: x0 + 422, t: '7. Pope Reel' },
    ];
    d.font('NotoBold').fontSize(6.8).fillColor('#CBD5E1');
    captions.forEach((c) => d.text(c.t, c.x, y0 + 148));

    d.y = y0 + boxH + 14;
  }

  build() {
    const d = this.doc;

    // COVER
    this.drawCoverPage();

    // BAB 1: SPESIFIKASI & STASIUN CYLINDER MOULD
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 1 · MANUAL BOOK & ARSITEKTUR CYLINDER MOULD',
      'Spesifikasi Teknis & Alur Proses Mesin JSM Type 54X11320012 1/2',
      'Referensi teknis resmi unit mesin produksi kertas tisu / MG buatan Taiwan.'
    );

    this.drawSchematicDiagram();

    this.drawTable(
      ['Kategori', 'Parameter Teknis', 'Standar Operasi', 'Toleransi', 'Catatan Lapangan'],
      [75, 112, 115, 78, CONTENT_W - 380],
      JSM_SPECIFICATIONS.map((s) => [s.category, s.parameter, s.standardValue, s.tolerance, s.remarks]),
      7.5
    );

    this.drawChapterBanner(
      'BAB 1 (LANJUTAN) · FUNGSI KOMPONEN PER STASIUN',
      'Prinsip Kerja 7 Stasiun Cylinder Mould (Awal s/d Akhir)',
      'Dari Approach Flow & Vat hingga penggulungan Jumbo Roll Pope Reel.'
    );

    JSM_PROCESS_STAGES.forEach((st) => {
      this.ensureSpace(125);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, 20).fill(COLORS.navyLight);
      d.font('NotoBold').fontSize(9).fillColor(COLORS.white).text(
        cleanPdfText(`${st.code} · ${st.name}  [PIC: ${st.picRole}]`),
        MARGIN_L + 8,
        y0 + 5
      );
      d.y = y0 + 24;

      d.font('NotoBold').fontSize(8).fillColor(COLORS.navy).text('Fungsi & Mekanisme Kerja:', MARGIN_L, d.y);
      d.font('NotoRegular').fontSize(8).fillColor(COLORS.slate).text(
        cleanPdfText(`${st.functionSummary} ${st.workingMechanism}`),
        MARGIN_L,
        d.y + 2,
        { width: CONTENT_W, lineGap: 1.5 }
      );
      d.y += 4;

      d.font('NotoBold').fontSize(8).fillColor(COLORS.greenDark).text(
        cleanPdfText(`Parameter Target: ${st.targetParameters.map((p) => `${p.label}: ${p.value} ${p.unit || ''}`).join('  |  ')}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 3;

      d.font('NotoItalic').fontSize(7.8).fillColor(COLORS.amberText).text(
        cleanPdfText(`Peringatan K3: ${st.safetyWarning}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 10;
    });

    // BAB 2: SOP RESMI
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 2 · STANDAR OPERASIONAL PROSEDUR (SOP)',
      'SOP Baku Pengoperasian PM JSM Type 54X11320012 1/2',
      'Mencakup Pre-Start, Start-Up, Threading, Operasi Normal 2.000 Kg/Shift, Turn-Up, Shutdown & E-Stop.'
    );

    JSM_SOPS.forEach((sop) => {
      this.ensureSpace(130);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, 22).fill(COLORS.greenDark);
      d.font('NotoBold').fontSize(9.5).fillColor(COLORS.white).text(
        cleanPdfText(`${sop.code} — ${sop.title}`),
        MARGIN_L + 8,
        y0 + 6
      );
      d.y = y0 + 26;

      d.font('NotoRegular').fontSize(8).fillColor(COLORS.slate).text(
        cleanPdfText(`Tujuan: ${sop.objective}\nPIC: ${sop.picRole}  |  Durasi: ${sop.estimatedDuration}  |  APD: ${sop.ppeRequired.join(', ')}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W, lineGap: 1.5 }
      );
      d.y += 6;

      this.drawTable(
        ['No', 'Langkah Kerja Operasional', 'Verifikasi / Standar Lolos'],
        [26, 295, CONTENT_W - 321],
        sop.steps.map((s) => [String(s.stepNo), s.action, s.verification]),
        7.5
      );

      if (sop.prohibitions.length > 0) {
        this.ensureSpace(26);
        d.font('NotoBold').fontSize(7.8).fillColor(COLORS.redText).text(
          cleanPdfText(`LARANGAN KRITIS: ${sop.prohibitions.join(' | ')}`),
          MARGIN_L,
          d.y - 4,
          { width: CONTENT_W }
        );
        d.y += 10;
      }
    });

    // BAB 3: INSTRUKSI KERJA (IK)
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 3 · INSTRUKSI KERJA LAPANGAN (IK)',
      'Instruksi Kerja Langkah-demi-Langkah per Stasiun Mesin',
      'Panduan praktis operator untuk kalibrasi Vat, Felt, Press, Steam Yankee, Creping Blade & Pope Reel.'
    );

    JSM_WORK_INSTRUCTIONS.forEach((ik) => {
      this.ensureSpace(120);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, 20).fill(COLORS.cyan);
      d.font('NotoBold').fontSize(9).fillColor(COLORS.white).text(
        cleanPdfText(`${ik.code} · ${ik.title}`),
        MARGIN_L + 8,
        y0 + 5
      );
      d.y = y0 + 24;

      d.font('NotoBold').fontSize(7.8).fillColor(COLORS.navy).text(
        cleanPdfText(`Stasiun: ${ik.station}  |  Pelaksana: ${ik.targetRole}  |  Frekuensi: ${ik.frequency}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 3;

      d.font('NotoRegular').fontSize(7.8).fillColor(COLORS.slate).text(
        cleanPdfText(`Peralatan: ${ik.toolsRequired.join(', ')}\n${ik.steps.join('\n')}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W, lineGap: 1.8 }
      );
      d.y += 3;

      d.font('NotoBold').fontSize(7.8).fillColor(COLORS.greenDark).text(
        cleanPdfText(`Standar Keberterimaan: ${ik.acceptanceStandard}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 12;
    });

    // BAB 4: DAFTAR SPAREPART KRITIKAL & NON-KRITIKAL
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 4 · MANAJEMEN SUKU CADANG (SPAREPART)',
      'Daftar Sparepart Kritikal & Non-Kritikal PM JSM 54X11320012 1/2',
      'Acuan kontrol stok gudang teknik untuk menjaga zero unplanned breakdown.'
    );

    const critical = JSM_SPAREPARTS.filter((p) => p.criticality === 'KRITIKAL');
    const nonCritical = JSM_SPAREPARTS.filter((p) => p.criticality === 'NON-KRITIKAL');

    d.font('NotoBold').fontSize(9.5).fillColor(COLORS.redText).text('A. DAFTAR SPAREPART KRITIKAL (12 KOMPONEN UTAMA PENENTU PRODUKSI)', MARGIN_L, d.y);
    d.y += 6;
    this.drawTable(
      ['Kode', 'Nama & Spesifikasi Teknis', 'Bagian', 'Min Stok', 'Umur Pakai', 'Gejala Aus & Tindakan'],
      [54, 145, 70, 56, 54, CONTENT_W - 379],
      critical.map((p) => [
        p.partCode,
        `${p.partName}\n(${p.technicalSpec})`,
        p.section,
        `${p.minStock}\n(${p.leadTime})`,
        p.estimatedLife,
        `${p.wearSymptom} -> ${p.replacementAction}`,
      ]),
      7.2
    );

    this.ensureSpace(90);
    d.font('NotoBold').fontSize(9.5).fillColor(COLORS.cyan).text('B. DAFTAR SPAREPART NON-KRITIKAL / CONSUMABLES (12 KOMPONEN PENUNJANG)', MARGIN_L, d.y);
    d.y += 6;
    this.drawTable(
      ['Kode', 'Nama & Spesifikasi Teknis', 'Bagian', 'Min Stok', 'Umur Pakai', 'Gejala Aus & Tindakan'],
      [54, 145, 70, 56, 54, CONTENT_W - 379],
      nonCritical.map((p) => [
        p.partCode,
        `${p.partName}\n(${p.technicalSpec})`,
        p.section,
        `${p.minStock}\n(${p.leadTime})`,
        p.estimatedLife,
        `${p.wearSymptom} -> ${p.replacementAction}`,
      ]),
      7.2
    );

    // BAB 5: PANDUAN TROUBLESHOOTING AWAL S/D AKHIR
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 5 · PANDUAN TROUBLESHOOTING MENYELURUH',
      'Diagnosa & Penanganan Masalah dari Awal (Vat) s/d Produk Jadi (Jumbo Roll)',
      '18 skenario gangguan lapangan beserta akar penyebab dan langkah korektif instan.'
    );

    this.drawTable(
      ['Stasiun & Level', 'Gejala / Cacat Produk', 'Akar Penyebab', 'Tindakan Korektif & Pencegahan'],
      [88, 112, 148, CONTENT_W - 348],
      JSM_TROUBLESHOOTING.map((t) => [
        `${t.stageName}\n[${t.severity}]`,
        t.symptom,
        t.rootCauses.map((r) => `• ${r}`).join('\n'),
        `${t.immediateActions.map((a) => `-> ${a}`).join('\n')}\n[Pencegahan: ${t.preventiveMeasures}]`,
      ]),
      7.2
    );

    // Stamp running headers & footers across all pages (except cover page 0)
    const range = d.bufferedPageRange();
    const totalPages = range.count;
    for (let i = 0; i < totalPages; i++) {
      d.switchToPage(i);
      const prevBottomMargin = d.page.margins.bottom;
      d.page.margins.bottom = 0;

      if (i > 0) {
        d.font('NotoBold').fontSize(7.5).fillColor(COLORS.muted).text(
          `${JSM_MANUAL_META.companyName} · MANUAL PM JSM ${JSM_MANUAL_META.machineModel}`,
          MARGIN_L,
          22,
          { lineBreak: false }
        );
        d.moveTo(MARGIN_L, 34).lineTo(PAGE_W - MARGIN_R, 34).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      }

      d.moveTo(MARGIN_L, PAGE_H - 34).lineTo(PAGE_W - MARGIN_R, PAGE_H - 34).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      d.font('NotoRegular').fontSize(7.5).fillColor(COLORS.muted).text(
        `Dokumen Resmi ${JSM_MANUAL_META.approvedByTitle} (${JSM_MANUAL_META.approvedByName}) · ${JSM_MANUAL_META.documentCode}`,
        MARGIN_L,
        PAGE_H - 26,
        { lineBreak: false }
      );
      d.font('NotoBold').fontSize(7.5).fillColor(COLORS.slate).text(
        `Halaman ${i + 1} dari ${totalPages}`,
        PAGE_W - MARGIN_R - 90,
        PAGE_H - 26,
        { width: 90, align: 'right', lineBreak: false }
      );

      d.page.margins.bottom = prevBottomMargin;
    }

    fs.mkdirSync(OUT_DIR, { recursive: true });
    const stream = fs.createWriteStream(OUT_FILE);
    d.pipe(stream);
    d.end();

    return new Promise<void>((resolve, reject) => {
      stream.on('finish', () => resolve());
      stream.on('error', reject);
    });
  }
}

async function main() {
  console.log('Generating JSM 54X11320012 1/2 Cylinder Mould PDF...');
  const builder = new JsmPdfBuilder();
  await builder.build();
  const stats = fs.statSync(OUT_FILE);
  console.log(`Saved PDF (${(stats.size / (1024 * 1024)).toFixed(2)} MB) at ${OUT_FILE}`);
}

main().catch((err) => {
  console.error('Failed to generate JSM PDF:', err);
  process.exit(1);
});
