import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import PDFDocument from 'pdfkit';
import {
  STOCK_PREP_MANUAL_META,
  STOCK_PREP_FOREWORD,
  STOCK_PREP_STANDARD_PARAMS,
  STOCK_PREP_FLOW_NODES,
  STOCK_PREP_SOPS,
  STOCK_PREP_IKS,
  STOCK_PREP_SPAREPARTS,
  STOCK_PREP_TROUBLESHOOTING,
  STOCK_PREP_MANUAL_STATS,
} from '../src/data/stockPrepManualData';

const OUT_DIR = path.resolve('public/downloads');
const OUT_FILE = path.join(OUT_DIR, 'Manual_Book_Stock_Prep_CenHun_PM_JSM_54X11320012.pdf');
const OPT_IMG_DIR = '/tmp/sp_opt_img';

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
  cyanDark: '#0369A1',
  cyanAccent: '#0284C7',
  greenDark: '#166534',
  greenAccent: '#16A34A',
  slate: '#334155',
  muted: '#64748B',
  border: '#CBD5E1',
  rowAlt: '#F8FAFC',
  white: '#FFFFFF',
  amberText: '#92400E',
  redText: '#991B1B',
};

function cleanPdfText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/→/g, '->')
    .replace(/Δ/g, 'Delta ')
    .replace(/✓/g, 'V')
    .replace(/✗/g, 'X')
    .replace(/Ø/g, 'Dia. ')
    .replace(/³/g, '3')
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
        '-resize', '1400x1400>',
        '-quality', '84',
        optPath,
      ]);
    } catch {
      return fullPath;
    }
  }
  return fs.existsSync(optPath) ? optPath : fullPath;
}

class StockPrepPdfBuilder {
  doc: PDFKit.PDFDocument;

  constructor() {
    this.doc = new PDFDocument({
      size: 'A4',
      margins: { top: MARGIN_T, bottom: MARGIN_B, left: MARGIN_L, right: MARGIN_R },
      bufferPages: true,
      info: {
        Title: cleanPdfText(STOCK_PREP_MANUAL_META.documentTitle),
        Author: `${STOCK_PREP_MANUAL_META.approvedByName} (${STOCK_PREP_MANUAL_META.approvedByTitle})`,
        Subject: 'Stock Preparation Cen Hun Enterprise Taiwan & Standar Proses Tisu PM JSM 54X11320012',
        Keywords: 'Stock Preparation, Cen Hun, JSM 54X11320012, Cylinder Mould Double Felt, Tissue Paper, SOP, IK, Sparepart, Troubleshooting',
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
    d.rect(MARGIN_L, y0, 5, boxH).fill(COLORS.cyanAccent);

    d.font('NotoBold').fontSize(8.5).fillColor('#7DD3FC').text(cleanPdfText(chapterTag), MARGIN_L + 14, y0 + 8, {
      width: CONTENT_W - 24,
    });
    d.font('NotoBold').fontSize(12.5).fillColor(COLORS.white).text(cleanPdfText(title), MARGIN_L + 14, y0 + 21, {
      width: CONTENT_W - 24,
    });
    if (subtitle) {
      d.font('NotoRegular').fontSize(8.3).fillColor('#CBD5E1').text(cleanPdfText(subtitle), MARGIN_L + 14, y0 + 39, {
        width: CONTENT_W - 24,
      });
    }

    d.y = y0 + boxH + 12;
  }

  drawTable(headers: string[], colWidths: number[], rows: string[][], fontSize = 7.6) {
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
    d.rect(0, 0, PAGE_W, 248).fill(COLORS.navy);
    d.rect(0, 248, PAGE_W, 5).fill(COLORS.cyanAccent);

    d.font('NotoBold').fontSize(10).fillColor('#7DD3FC').text(STOCK_PREP_MANUAL_META.companyName, MARGIN_L, 34);
    d.font('NotoBold').fontSize(19).fillColor(COLORS.white).text(
      'MANUAL BOOK STOCK PREPARATION & STANDAR PROSES TISU',
      MARGIN_L,
      56,
      { width: CONTENT_W }
    );
    d.font('NotoBold').fontSize(11.5).fillColor('#86EFAC').text(
      'FLOW CEN HUN ENTERPRISE (TAIWAN) -> PM JSM TYPE 54X11320012 1/2 (CYLINDER MOULD DOUBLE FELT)',
      MARGIN_L,
      102,
      { width: CONTENT_W }
    );
    d.font('NotoRegular').fontSize(9.5).fillColor('#CBD5E1').text(
      'Mencakup: Cetak Biru Flow Stock Prep · Parameter Acuan Proses Tisu (13-22 gsm) · 7 SOP Resmi · 6 Instruksi Kerja · 28 Sparepart (14 Kritikal & 14 Non-Kritikal) · 14 Troubleshooting Awal s/d Akhir',
      MARGIN_L,
      138,
      { width: CONTENT_W, lineGap: 2.5 }
    );

    d.rect(MARGIN_L, 184, CONTENT_W, 50).fill(COLORS.navyLight);
    d.strokeColor(COLORS.cyanAccent).lineWidth(1).rect(MARGIN_L, 184, CONTENT_W, 50).stroke();
    d.font('NotoBold').fontSize(8.8).fillColor(COLORS.white).text(
      `Kode Dokumen: ${STOCK_PREP_MANUAL_META.documentCode} (${STOCK_PREP_MANUAL_META.revision})   |   Target Shift: 2.000 Kg / Shift`,
      MARGIN_L + 12,
      194
    );
    d.font('NotoRegular').fontSize(8.8).fillColor('#CBD5E1').text(
      `Disahkan Oleh: ${STOCK_PREP_MANUAL_META.approvedByTitle} — ${STOCK_PREP_MANUAL_META.approvedByName}`,
      MARGIN_L + 12,
      212
    );

    const bpImg = getLocalImgPath(STOCK_PREP_MANUAL_META.blueprintPhotoUrl);
    const badgeImg = getLocalImgPath(STOCK_PREP_MANUAL_META.jsmBadgePhotoUrl);
    const machImg = getLocalImgPath(STOCK_PREP_MANUAL_META.jsmMachinePhotoUrl);

    // Top blueprint card + side JSM machine strip
    const imgY = 272;
    if (bpImg) {
      d.rect(MARGIN_L, imgY, CONTENT_W, 212).strokeColor(COLORS.border).lineWidth(1).stroke();
      d.image(bpImg, MARGIN_L + 6, imgY + 6, { fit: [CONTENT_W - 12, 182], align: 'center', valign: 'center' });
      d.font('NotoBold').fontSize(8).fillColor(COLORS.navy).text(
        'Lampiran Cetak Biru Asli: Flow Stock Preparation — CEN HUN ENTERPRISE CO., LTD (Taiwan R.O.C.)',
        MARGIN_L + 8,
        imgY + 193,
        { width: CONTENT_W - 16, align: 'center' }
      );
    }

    const row2Y = 496;
    const halfW = (CONTENT_W - 12) / 2;
    if (badgeImg) {
      d.rect(MARGIN_L, row2Y, halfW, 118).strokeColor(COLORS.border).lineWidth(0.8).stroke();
      d.image(badgeImg, MARGIN_L + 5, row2Y + 5, { fit: [halfW - 10, 92], align: 'center', valign: 'center' });
      d.font('NotoBold').fontSize(7.5).fillColor(COLORS.navy).text(
        'Identitas PM JSM Type 54X11320012 1/2',
        MARGIN_L + 5,
        row2Y + 102,
        { width: halfW - 10, align: 'center' }
      );
    }
    if (machImg) {
      const rx = MARGIN_L + halfW + 12;
      d.rect(rx, row2Y, halfW, 118).strokeColor(COLORS.border).lineWidth(0.8).stroke();
      d.image(machImg, rx + 5, row2Y + 5, { fit: [halfW - 10, 92], align: 'center', valign: 'center' });
      d.font('NotoBold').fontSize(7.5).fillColor(COLORS.navy).text(
        'Unit Mesin Cylinder Mould Double Felt -> Pope Reel',
        rx + 5,
        row2Y + 102,
        { width: halfW - 10, align: 'center' }
      );
    }

    const fwY = 626;
    d.rect(MARGIN_L, fwY, CONTENT_W, 152).fill(COLORS.rowAlt);
    d.rect(MARGIN_L, fwY, 4, 152).fill(COLORS.cyanDark);
    d.font('NotoBold').fontSize(9.5).fillColor(COLORS.cyanDark).text(STOCK_PREP_FOREWORD.heading, MARGIN_L + 12, fwY + 8);
    d.font('NotoBold').fontSize(8).fillColor(COLORS.navy).text(STOCK_PREP_FOREWORD.salutation, MARGIN_L + 12, fwY + 23, {
      width: CONTENT_W - 22,
    });
    d.font('NotoRegular').fontSize(7.8).fillColor(COLORS.slate).text(
      cleanPdfText(STOCK_PREP_FOREWORD.paragraphs.join('\n\n')),
      MARGIN_L + 12,
      fwY + 38,
      { width: CONTENT_W - 22, lineGap: 1.8 }
    );
  }

  drawFlowVectorSchematic() {
    this.ensureSpace(190);
    const d = this.doc;
    const x0 = MARGIN_L;
    const y0 = d.y;
    const boxH = 165;

    d.rect(x0, y0, CONTENT_W, boxH).fill('#0F172A');
    d.font('NotoBold').fontSize(9).fillColor('#7DD3FC').text(
      'DIAGRAM INTEGRASI ALUR STOCK PREPARATION (CEN HUN) -> PM JSM CYLINDER MOULD DOUBLE FELT',
      x0 + 12,
      y0 + 10
    );

    // Top row: 5 Stock Prep stages
    const topBoxes = [
      { x: x0 + 14, t: '1. Hydra Pulper\nC=3-4% · PP-1/2' },
      { x: x0 + 114, t: '2. HDC + Thick.\n900x3200 (5%)' },
      { x: x0 + 214, t: '3. DDR 18.5"\n110kW · 24-30°SR' },
      { x: x0 + 314, t: '4. ID-10 & Vib.\nDeckle Thickener' },
      { x: x0 + 414, t: '5. Mixing/MC\nCRC 1-4 (3%)' },
    ];
    d.moveTo(x0 + 50, y0 + 54).lineTo(x0 + 470, y0 + 54).lineTo(x0 + 470, y0 + 98).lineTo(x0 + 55, y0 + 98).lineTo(x0 + 55, y0 + 118).strokeColor('#38BDF8').lineWidth(2).stroke();

    topBoxes.forEach((b) => {
      d.rect(b.x, y0 + 34, 86, 40).fillAndStroke('#1E293B', '#38BDF8');
      d.font('NotoBold').fontSize(7).fillColor('#FFFFFF').text(b.t, b.x + 4, y0 + 44, { width: 78, align: 'center' });
    });

    // Bottom row: Approach -> PM JSM Double Felt
    d.rect(x0 + 14, y0 + 112, 118, 38).fillAndStroke('#083344', '#22D3EE');
    d.font('NotoBold').fontSize(6.8).fillColor('#CFFAFE').text(
      '6. Approach: Stuff Box\nFan Pump 13M3/m (110kW)',
      x0 + 18,
      y0 + 120,
      { width: 110, align: 'center' }
    );

    d.rect(x0 + 144, y0 + 112, 122, 38).fillAndStroke('#083344', '#22D3EE');
    d.font('NotoBold').fontSize(6.8).fillColor('#CFFAFE').text(
      'Vortec 4-107 (7+2 pcs)\n& Lamort H-1000 (37kW)',
      x0 + 148,
      y0 + 120,
      { width: 114, align: 'center' }
    );

    d.moveTo(x0 + 132, y0 + 131).lineTo(x0 + 144, y0 + 131).strokeColor('#4ADE80').lineWidth(2).stroke();
    d.moveTo(x0 + 266, y0 + 131).lineTo(x0 + 280, y0 + 131).strokeColor('#4ADE80').lineWidth(2).stroke();

    d.rect(x0 + 280, y0 + 112, 218, 38).fillAndStroke('#166534', '#4ADE80');
    d.font('NotoBold').fontSize(7).fillColor('#FFFFFF').text(
      '7. PM JSM 54X11320012: Cylinder Mould -> Double Felt Atas & Bawah -> Yankee -> Crepe -> Jumbo Roll Tisu',
      x0 + 286,
      y0 + 119,
      { width: 206, align: 'center' }
    );

    d.y = y0 + boxH + 12;
  }

  build() {
    const d = this.doc;

    // COVER
    this.drawCoverPage();

    // BAB 1: FLOW INTEGRASI & PARAMETER PROSES TISU
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 1 · FLOW STOCK PREPARATION & PARAMETER STANDAR PROSES TISU',
      'Acuan Resmi Parameter Operasi (Cen Hun Taiwan -> PM JSM 54X11320012 1/2)',
      'Standar baku konsistensi, flow pompa PP-1 s/d PP-15, daya motor & kontrol kualitas pembuatan kertas tisu.'
    );

    this.drawFlowVectorSchematic();

    this.drawTable(
      ['Kode & Unit', 'Zona', 'Konsistensi', 'Kapasitas / Flow', 'Head / Tekanan', 'Motor', 'Standar Tisu JSM'],
      [78, 56, 56, 84, 72, 58, CONTENT_W - 404],
      STOCK_PREP_STANDARD_PARAMS.map((p) => [
        `${p.equipmentCode}\n${p.unitName}`,
        p.zone,
        p.consistencyPct,
        p.flowOrCapacity,
        p.headOrPressure,
        p.motorPower,
        p.tissueStandardNote,
      ]),
      6.9
    );

    // BAB 2: URAIAN 7 TAHAP PROSES AWAL S/D AKHIR
    this.drawChapterBanner(
      'BAB 2 · PRINSIP KERJA 7 TAHAP PROSES (PULPER S/D JUMBO ROLL)',
      'Uraian Fungsi, Aliran Pipa & Pemeriksaan Wajib Operator per Stasiun',
      'Dari Hydra Pulper Utama & Broke Line menuju Approach System dan Cylinder Mould Double Felt.'
    );

    STOCK_PREP_FLOW_NODES.forEach((nd) => {
      this.ensureSpace(125);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, 20).fill(COLORS.navyLight);
      d.font('NotoBold').fontSize(8.8).fillColor(COLORS.white).text(
        cleanPdfText(`${nd.code} · Tahap ${nd.stepNo}: ${nd.title}  [PIC: ${nd.picRole}]`),
        MARGIN_L + 8,
        y0 + 5
      );
      d.y = y0 + 24;

      d.font('NotoBold').fontSize(7.8).fillColor(COLORS.cyanDark).text(
        cleanPdfText(`Jalur: ${nd.feedFrom} -> ${nd.dischargeTo}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 2;

      d.font('NotoRegular').fontSize(7.8).fillColor(COLORS.slate).text(
        cleanPdfText(`${nd.functionSummary} ${nd.workingPrinciple}`),
        MARGIN_L,
        d.y + 2,
        { width: CONTENT_W, lineGap: 1.4 }
      );
      d.y += 3;

      d.font('NotoBold').fontSize(7.6).fillColor(COLORS.greenDark).text(
        cleanPdfText(`Parameter Baku: ${nd.standardParams.map((p) => `${p.label}: ${p.value}`).join('  |  ')}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 2;

      d.font('NotoItalic').fontSize(7.5).fillColor(COLORS.amberText).text(
        cleanPdfText(`Peringatan K3: ${nd.safetyWarning}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 10;
    });

    // BAB 3: SOP RESMI (7 DOKUMEN)
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 3 · STANDAR OPERASIONAL PROSEDUR (SOP)',
      '7 SOP Resmi Stock Preparation, Approach System & Broke Line',
      'Wajib dipatuhi seluruh operator, helper, mekanik & Karu untuk mencapai target 2.000 Kg/Shift.'
    );

    STOCK_PREP_SOPS.forEach((sop) => {
      this.ensureSpace(125);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, 22).fill(COLORS.cyanDark);
      d.font('NotoBold').fontSize(9.2).fillColor(COLORS.white).text(
        cleanPdfText(`${sop.code} — ${sop.title}`),
        MARGIN_L + 8,
        y0 + 6
      );
      d.y = y0 + 26;

      d.font('NotoRegular').fontSize(7.8).fillColor(COLORS.slate).text(
        cleanPdfText(`Tujuan: ${sop.objective}\nPIC: ${sop.picRole}  |  Durasi: ${sop.duration}  |  APD: ${sop.ppeRequired.join(', ')}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W, lineGap: 1.4 }
      );
      d.y += 6;

      this.drawTable(
        ['No', 'Langkah Kerja Operasional', 'Verifikasi / Kriteria Lolos'],
        [26, 295, CONTENT_W - 321],
        sop.steps.map((s) => [String(s.no), s.action, s.verification]),
        7.4
      );

      if (sop.prohibitions.length > 0) {
        this.ensureSpace(26);
        d.font('NotoBold').fontSize(7.6).fillColor(COLORS.redText).text(
          cleanPdfText(`LARANGAN KRITIS: ${sop.prohibitions.join(' | ')}`),
          MARGIN_L,
          d.y - 4,
          { width: CONTENT_W }
        );
        d.y += 10;
      }
    });

    // BAB 4: INSTRUKSI KERJA (6 IK)
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 4 · INSTRUKSI KERJA LAPANGAN (IK)',
      '6 Instruksi Kerja Teknis Stasiun Stock Prep hingga Approach System',
      'Panduan langkah-demi-langkah Pulper, HDC, Screen ID-10, DDR 18.5", Kalibrasi CRC 1-4 & Fan Pump.'
    );

    STOCK_PREP_IKS.forEach((ik) => {
      this.ensureSpace(120);
      const y0 = d.y;
      d.rect(MARGIN_L, y0, CONTENT_W, 20).fill(COLORS.greenDark);
      d.font('NotoBold').fontSize(8.8).fillColor(COLORS.white).text(
        cleanPdfText(`${ik.code} · ${ik.title}`),
        MARGIN_L + 8,
        y0 + 5
      );
      d.y = y0 + 24;

      d.font('NotoBold').fontSize(7.6).fillColor(COLORS.navy).text(
        cleanPdfText(`Stasiun: ${ik.station}  |  Pelaksana: ${ik.targetRole}  |  Frekuensi: ${ik.frequency}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 2;

      d.font('NotoRegular').fontSize(7.6).fillColor(COLORS.slate).text(
        cleanPdfText(`Alat Bantu: ${ik.tools.join(', ')}\n${ik.steps.join('\n')}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W, lineGap: 1.6 }
      );
      d.y += 3;

      d.font('NotoBold').fontSize(7.6).fillColor(COLORS.greenDark).text(
        cleanPdfText(`Standar Keberterimaan: ${ik.acceptanceStandard}`),
        MARGIN_L,
        d.y,
        { width: CONTENT_W }
      );
      d.y += 11;
    });

    // BAB 5: SPAREPART KRITIKAL (14) & NON-KRITIKAL (14)
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 5 · DAFTAR SPAREPART KRITIKAL & NON-KRITIKAL',
      '28 Komponen Suku Cadang Stock Preparation & Approach System',
      'Acuan kontrol min-stok gudang teknik untuk menjaga kelancaran suplai bubur ke PM JSM.'
    );

    const critical = STOCK_PREP_SPAREPARTS.filter((p) => p.criticality === 'KRITIKAL');
    const nonCritical = STOCK_PREP_SPAREPARTS.filter((p) => p.criticality === 'NON-KRITIKAL');

    d.font('NotoBold').fontSize(9.2).fillColor(COLORS.redText).text(
      `A. DAFTAR SPAREPART KRITIKAL (${critical.length} ITEM PENENTU KONTINUITAS PRODUKSI)`,
      MARGIN_L,
      d.y
    );
    d.y += 6;
    this.drawTable(
      ['Kode', 'Nama & Spesifikasi Teknis', 'Bagian', 'Min Stok', 'Umur', 'Gejala Aus & Tindakan'],
      [54, 145, 70, 58, 50, CONTENT_W - 377],
      critical.map((p) => [
        p.partCode,
        `${p.partName}\n(${p.spec})`,
        p.unitSection,
        `${p.minStock}\n(${p.leadTime})`,
        p.lifeExpectancy,
        `${p.wearSymptom} -> ${p.actionRequired}`,
      ]),
      7.0
    );

    this.ensureSpace(90);
    d.font('NotoBold').fontSize(9.2).fillColor(COLORS.cyanDark).text(
      `B. DAFTAR SPAREPART NON-KRITIKAL / CONSUMABLES (${nonCritical.length} ITEM PENUNJANG)`,
      MARGIN_L,
      d.y
    );
    d.y += 6;
    this.drawTable(
      ['Kode', 'Nama & Spesifikasi Teknis', 'Bagian', 'Min Stok', 'Umur', 'Gejala Aus & Tindakan'],
      [54, 145, 70, 58, 50, CONTENT_W - 377],
      nonCritical.map((p) => [
        p.partCode,
        `${p.partName}\n(${p.spec})`,
        p.unitSection,
        `${p.minStock}\n(${p.leadTime})`,
        p.lifeExpectancy,
        `${p.wearSymptom} -> ${p.actionRequired}`,
      ]),
      7.0
    );

    // BAB 6: TROUBLESHOOTING MENYELURUH (14 KASUS AWAL S/D AKHIR)
    d.addPage();
    d.y = MARGIN_T;
    this.drawChapterBanner(
      'BAB 6 · PANDUAN TROUBLESHOOTING MENYELURUH',
      '14 Skenario Diagnosa dari Hydra Pulper Awal hingga Jumbo Roll Tisu PM JSM',
      'Identifikasi akar penyebab dan tindakan perbaikan cepat di seluruh tahapan.'
    );

    this.drawTable(
      ['Tahap & Prioritas', 'Gejala / Cacat Produk', 'Akar Penyebab (Root Cause)', 'Tindakan Korektif & Pencegahan'],
      [90, 112, 145, CONTENT_W - 347],
      STOCK_PREP_TROUBLESHOOTING.map((t) => [
        `${t.stageName}\n[${t.severity}]`,
        t.symptom,
        t.rootCauses.map((r) => `• ${r}`).join('\n'),
        `${t.correctiveActions.map((a) => `-> ${a}`).join('\n')}\n[Cegah: ${t.prevention}]`,
      ]),
      7.0
    );

    // Stamp running headers & footers cleanly
    const range = d.bufferedPageRange();
    const totalPages = range.count;
    for (let i = 0; i < totalPages; i++) {
      d.switchToPage(i);
      const prevBottomMargin = d.page.margins.bottom;
      d.page.margins.bottom = 0;

      if (i > 0) {
        d.font('NotoBold').fontSize(7.3).fillColor(COLORS.muted).text(
          `${STOCK_PREP_MANUAL_META.companyName} · STOCK PREP (CEN HUN) -> PM JSM 54X11320012`,
          MARGIN_L,
          22,
          { lineBreak: false }
        );
        d.moveTo(MARGIN_L, 34).lineTo(PAGE_W - MARGIN_R, 34).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      }

      d.moveTo(MARGIN_L, PAGE_H - 34).lineTo(PAGE_W - MARGIN_R, PAGE_H - 34).strokeColor(COLORS.border).lineWidth(0.5).stroke();
      d.font('NotoRegular').fontSize(7.3).fillColor(COLORS.muted).text(
        `Dokumen Resmi ${STOCK_PREP_MANUAL_META.approvedByTitle} (${STOCK_PREP_MANUAL_META.approvedByName}) · ${STOCK_PREP_MANUAL_META.documentCode}`,
        MARGIN_L,
        PAGE_H - 26,
        { lineBreak: false }
      );
      d.font('NotoBold').fontSize(7.3).fillColor(COLORS.slate).text(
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
  console.log('Generating Stock Preparation Cen Hun & PM JSM Tissue PDF...');
  const builder = new StockPrepPdfBuilder();
  await builder.build();
  const stats = fs.statSync(OUT_FILE);
  console.log(
    `Saved PDF (${(stats.size / (1024 * 1024)).toFixed(2)} MB) at ${OUT_FILE} [${STOCK_PREP_MANUAL_STATS.totalSops} SOP, ${STOCK_PREP_MANUAL_STATS.totalIks} IK, ${STOCK_PREP_SPAREPARTS.length} Sparepart, ${STOCK_PREP_MANUAL_STATS.totalTroubleshooting} Troubleshooting]`
  );
}

main().catch((err) => {
  console.error('Failed to generate Stock Prep PDF:', err);
  process.exit(1);
});
