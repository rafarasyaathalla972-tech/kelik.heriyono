import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { ZODE_MANUAL_CHAPTERS, ZODE_MANUAL_META, ZODE_MANUAL_STATS } from '../src/data/zodeManualData';
import type { ManualCallout, ManualDiagram, ManualTable } from '../src/data/zodeManualTypes';

const OUT_DIR = path.resolve('public/downloads');
const OUT_FILE = path.join(OUT_DIR, 'Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pdf');

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';

// Page geometry (A4 Portrait in PDF points: 595.28 x 841.89)
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_L = 44;
const MARGIN_R = 44;
const MARGIN_T = 58;
const MARGIN_B = 52;
const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R;
const MAX_Y = PAGE_H - MARGIN_B;

const COLORS = {
  navy: '#0F172A',
  navyLight: '#1E293B',
  blue: '#1D4ED8',
  cyan: '#0284C7',
  slate: '#334155',
  muted: '#64748B',
  border: '#CBD5E1',
  rowAlt: '#F8FAFC',
  white: '#FFFFFF',
  amber: '#D97706',
  gold: '#F59E0B',
  dangerBg: '#FEF2F2',
  dangerBorder: '#DC2626',
  warningBg: '#FFFBEB',
  warningBorder: '#D97706',
  cautionBg: '#FEFCE8',
  cautionBorder: '#CA8A04',
  tipBg: '#ECFDF5',
  tipBorder: '#059669',
  mandatoryBg: '#EFF6FF',
  mandatoryBorder: '#1D4ED8'
};

/**
 * Normalizes glyphs unsupported by NotoSans Latin TTF (CJK & geometric symbols)
 * so the PDF renders 100% crisp vector text with zero tofu/square boxes.
 */
function pdfText(raw: string): string {
  if (!raw) return '';
  let s = raw
    .replace(/▲/g, 'Panah Atas')
    .replace(/▼/g, 'Panah Bawah')
    .replace(/↵/g, 'Enter')
    .replace(/⊗/g, 'Tutup')
    .replace(/□/g, '[ ]')
    .replace(/✓/g, 'V')
    .replace(/✗/g, 'X')
    .replace(/→/g, '->')
    .replace(/[\u4E00-\u9FFF\u3400-\u4DBF\u3000-\u303F\uFF00-\uFFEF]+/g, '')
    .replace(/\(\s*\/\s*\)/g, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\[\s*\]/g, '[ ]')
    .replace(/\/\s*\//g, '/')
    .replace(/\s*—\s*—\s*/g, ' — ')
    .replace(/^\s*[—–\-:|·/]+\s*/g, '')
    .replace(/\s*[—–\-:|/]+\s*$/g, '')
    .replace(/:\s*([—–\-])/g, ':')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return s || '[Tombol HMI]';
}

import { execFileSync } from 'child_process';

const OPT_IMG_DIR = '/tmp/zode_opt_img';

function getLocalImgPath(imageUrl: string): string | null {
  const rel = imageUrl.startsWith('/') ? imageUrl.slice(1) : imageUrl;
  const fullPath = path.resolve('public', rel);
  if (!fs.existsSync(fullPath)) return null;

  fs.mkdirSync(OPT_IMG_DIR, { recursive: true });
  const baseName = path.basename(fullPath, path.extname(fullPath)) + '.jpg';
  const optPath = path.join(OPT_IMG_DIR, baseName);
  if (!fs.existsSync(optPath)) {
    try {
      execFileSync('convert', [
        fullPath,
        '-background', 'white',
        '-alpha', 'remove',
        '-strip',
        '-resize', '1400x1400>',
        '-quality', '84',
        optPath
      ]);
    } catch {
      return fullPath;
    }
  }
  return fs.existsSync(optPath) ? optPath : fullPath;
}

class ZodePdfBuilder {
  doc: PDFKit.PDFDocument;

  constructor() {
    this.doc = new PDFDocument({
      size: 'A4',
      margins: { top: MARGIN_T, bottom: MARGIN_B, left: MARGIN_L, right: MARGIN_R },
      bufferPages: true,
      info: {
        Title: ZODE_MANUAL_META.documentTitle,
        Author: ZODE_MANUAL_META.companyName,
        Subject: ZODE_MANUAL_META.machineTitle,
        Keywords: 'ZODE, V-Fold, Facial Tissue, Manual Book, Bahasa Indonesia, PT PUP'
      }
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

  drawCoverPage() {
    const d = this.doc;
    d.rect(0, 0, PAGE_W, 250).fill(COLORS.navy);
    d.rect(0, 250, PAGE_W, 6).fill(COLORS.gold);

    d.font('NotoBold').fontSize(10).fillColor(COLORS.gold);
    d.text('BUKU PANDUAN RESMI PENGOPERASIAN & PERAWATAN MESIN', MARGIN_L, 46, {
      width: CONTENT_W
    });

    d.font('NotoBold').fontSize(21).fillColor(COLORS.white);
    d.text(ZODE_MANUAL_META.machineTitle, MARGIN_L, 72, {
      width: CONTENT_W,
      lineGap: 4
    });

    d.font('NotoRegular').fontSize(10.5).fillColor('#CBD5E1');
    d.text(
      `${ZODE_MANUAL_META.machineSubtitle}\nEdisi Lengkap Bahasa Indonesia — Terjemahan Akurat Teks, Diagram Mekanik, Layar HMI & Diagnosa PLC (120 Halaman Sumber)`,
      MARGIN_L,
      145,
      { width: CONTENT_W, lineGap: 3 }
    );

    const coverImg = getLocalImgPath(ZODE_MANUAL_META.coverImage);
    if (coverImg) {
      d.roundedRect(MARGIN_L, 280, CONTENT_W, 300, 8)
        .fillAndStroke('#FFFFFF', COLORS.border);
      d.image(coverImg, MARGIN_L + 16, 294, {
        fit: [CONTENT_W - 32, 272],
        align: 'center',
        valign: 'center'
      });
    }

    d.roundedRect(MARGIN_L, 602, CONTENT_W, 180, 8)
      .fillAndStroke('#F8FAFC', COLORS.border);

    d.font('NotoBold').fontSize(11).fillColor(COLORS.navy);
    d.text(ZODE_MANUAL_META.companyName, MARGIN_L + 18, 618, { width: CONTENT_W - 36 });

    d.font('NotoRegular').fontSize(9.5).fillColor(COLORS.slate);
    d.text(
      `Alamat Pabrikan : ${ZODE_MANUAL_META.address}\n` +
        `Telp / Fax          : ${ZODE_MANUAL_META.telFax}   |   Situs Web: ${ZODE_MANUAL_META.website}\n` +
        `Cakupan Dokumen   : ${ZODE_MANUAL_STATS.totalChapters} Bab  ·  ${ZODE_MANUAL_STATS.totalSections} Sub-Bab  ·  ${ZODE_MANUAL_STATS.totalDiagrams} Gambar Teknis & HMI  ·  ${ZODE_MANUAL_STATS.totalTables} Tabel Data\n` +
        `Standar Kelistrikan : 380V 50Hz 3-Fase 4-Kawat  |  Tekanan Udara Kerja: 0.5 – 0.6 MPa`,
      MARGIN_L + 18,
      642,
      { width: CONTENT_W - 36, lineGap: 5 }
    );

    d.font('NotoItalic').fontSize(8.5).fillColor(COLORS.muted);
    d.text(
      'Catatan: Baca seluruh Bab 1 (Keselamatan Kerja) dan Bab 3 (Prosedur Operasi) sebelum menghidupkan mesin.',
      MARGIN_L + 18,
      746,
      { width: CONTENT_W - 36 }
    );
  }

  drawTableOfContents() {
    const d = this.doc;
    d.addPage();
    d.y = MARGIN_T;

    d.font('NotoBold').fontSize(16).fillColor(COLORS.navy);
    d.text('DAFTAR ISI BUKU PANDUAN LENGKAP', MARGIN_L, d.y);
    d.font('NotoRegular').fontSize(9).fillColor(COLORS.muted);
    d.text(
      'Panduan terstruktur untuk operator produksi, teknisi maintenance, listrik/PLC, serta supervisor lini.',
      MARGIN_L,
      d.y + 4
    );
    d.y += 22;

    for (const ch of ZODE_MANUAL_CHAPTERS) {
      const chBarText = `${ch.numberLabel}  —  ${pdfText(ch.title)}`;
      const chBarW = CONTENT_W - 185;
      d.font('NotoBold').fontSize(9.2);
      const chBarTextH = d.heightOfString(chBarText, { width: chBarW });
      const chBarH = Math.max(24, chBarTextH + 12);

      this.ensureSpace(chBarH + 28);
      const barY = d.y;
      d.roundedRect(MARGIN_L, barY, CONTENT_W, chBarH, 4).fill(COLORS.navy);
      d.font('NotoBold').fontSize(9.2).fillColor(COLORS.gold);
      d.text(chBarText, MARGIN_L + 10, barY + 6, {
        width: chBarW
      });
      d.font('NotoRegular').fontSize(7.6).fillColor('#CBD5E1');
      d.text(ch.sourcePages, MARGIN_L + CONTENT_W - 170, barY + 7, {
        width: 160,
        align: 'right',
        lineBreak: false
      });
      d.y = barY + chBarH + 5;

      for (const sec of ch.sections) {
        d.font('NotoRegular').fontSize(8.5);
        const titleW = CONTENT_W - 165;
        const secH = Math.max(14, d.heightOfString(pdfText(sec.title), { width: titleW }));
        this.ensureSpace(secH + 4);

        const rowY = d.y;
        d.font('NotoBold').fontSize(8.5).fillColor(COLORS.cyan);
        d.text(sec.code, MARGIN_L + 10, rowY, { width: 58, lineBreak: false });

        d.font('NotoRegular').fontSize(8.5).fillColor(COLORS.slate);
        d.text(pdfText(sec.title), MARGIN_L + 70, rowY, { width: titleW });

        d.font('NotoRegular').fontSize(7.5).fillColor(COLORS.muted);
        d.text(sec.sourcePages, MARGIN_L + CONTENT_W - 92, rowY + 1, {
          width: 86,
          align: 'right',
          lineBreak: false
        });

        d.y = rowY + secH + 4;
      }
      d.y += 6;
    }
  }

  drawCallout(callout: ManualCallout) {
    const d = this.doc;
    const palette =
      callout.level === 'danger'
        ? { bg: COLORS.dangerBg, border: COLORS.dangerBorder, label: 'BAHAYA' }
        : callout.level === 'warning'
        ? { bg: COLORS.warningBg, border: COLORS.warningBorder, label: 'PERINGATAN' }
        : callout.level === 'caution'
        ? { bg: COLORS.cautionBg, border: COLORS.cautionBorder, label: 'PERHATIAN' }
        : callout.level === 'tip'
        ? { bg: COLORS.tipBg, border: COLORS.tipBorder, label: 'PENTING' }
        : { bg: COLORS.mandatoryBg, border: COLORS.mandatoryBorder, label: 'WAJIB' };

    const textW = CONTENT_W - 24;
    const bodyText = callout.items.map((it) => `• ${pdfText(it)}`).join('\n');

    d.font('NotoBold').fontSize(9.5);
    const titleH = d.heightOfString(`${palette.label}: ${pdfText(callout.title)}`, { width: textW });
    d.font('NotoRegular').fontSize(8.6);
    const bodyH = d.heightOfString(bodyText, { width: textW, lineGap: 2 });
    const boxH = titleH + bodyH + 20;

    this.ensureSpace(boxH + 8);
    const topY = d.y;

    d.roundedRect(MARGIN_L, topY, CONTENT_W, boxH, 5)
      .fillAndStroke(palette.bg, palette.border);
    d.rect(MARGIN_L, topY, 4, boxH).fill(palette.border);

    d.font('NotoBold').fontSize(9.5).fillColor(palette.border);
    d.text(`${palette.label}: ${pdfText(callout.title)}`, MARGIN_L + 12, topY + 8, {
      width: textW
    });

    d.font('NotoRegular').fontSize(8.6).fillColor(COLORS.navy);
    d.text(bodyText, MARGIN_L + 12, topY + 12 + titleH, {
      width: textW,
      lineGap: 2
    });

    d.y = topY + boxH + 8;
  }

  drawTable(table: ManualTable) {
    const d = this.doc;
    const colCount = table.headers.length;
    const colWidths =
      colCount === 2
        ? [CONTENT_W * 0.28, CONTENT_W * 0.72]
        : colCount === 3
        ? [CONTENT_W * 0.26, CONTENT_W * 0.34, CONTENT_W * 0.40]
        : colCount === 4
        ? [CONTENT_W * 0.10, CONTENT_W * 0.25, CONTENT_W * 0.30, CONTENT_W * 0.35]
        : colCount === 6
        ? table.headers[0] === 'Alamat'
          ? [
              CONTENT_W * 0.09,
              CONTENT_W * 0.24,
              CONTENT_W * 0.09,
              CONTENT_W * 0.24,
              CONTENT_W * 0.09,
              CONTENT_W * 0.25
            ]
          : [
              CONTENT_W * 0.22,
              CONTENT_W * 0.22,
              CONTENT_W * 0.13,
              CONTENT_W * 0.13,
              CONTENT_W * 0.12,
              CONTENT_W * 0.18
            ]
        : Array(colCount).fill(CONTENT_W / colCount);

    const drawHeaderRow = () => {
      let maxH = 18;
      d.font('NotoBold').fontSize(7.8);
      table.headers.forEach((h, idx) => {
        const hh = d.heightOfString(pdfText(h), { width: colWidths[idx] - 8 });
        if (hh + 10 > maxH) maxH = hh + 10;
      });
      this.ensureSpace(maxH + 22);
      const ry = d.y;
      d.rect(MARGIN_L, ry, CONTENT_W, maxH).fill(COLORS.navy);
      let cx = MARGIN_L;
      table.headers.forEach((h, idx) => {
        d.font('NotoBold').fontSize(7.8).fillColor(COLORS.white);
        d.text(pdfText(h), cx + 4, ry + 5, { width: colWidths[idx] - 8 });
        cx += colWidths[idx];
      });
      d.y = ry + maxH;
    };

    this.ensureSpace(44);
    const titleStr = pdfText(table.title);
    d.font('NotoBold').fontSize(9.2).fillColor(COLORS.navy);
    const titleH = d.heightOfString(titleStr, { width: CONTENT_W });
    const titleY = d.y;
    d.text(titleStr, MARGIN_L, titleY, { width: CONTENT_W });
    d.y = titleY + titleH + 4;

    drawHeaderRow();

    table.rows.forEach((row, rIdx) => {
      let rowH = 16;
      d.font('NotoRegular').fontSize(7.6);
      row.forEach((cell, idx) => {
        const ch = d.heightOfString(pdfText(cell), { width: colWidths[idx] - 8, lineGap: 1 });
        if (ch + 8 > rowH) rowH = ch + 8;
      });

      if (d.y + rowH > MAX_Y) {
        d.addPage();
        d.y = MARGIN_T;
        drawHeaderRow();
      }

      const ry = d.y;
      d.rect(MARGIN_L, ry, CONTENT_W, rowH)
        .fillAndStroke(rIdx % 2 === 0 ? COLORS.white : COLORS.rowAlt, '#E2E8F0');

      let cx = MARGIN_L;
      row.forEach((cell, idx) => {
        d.font(idx === 0 ? 'NotoBold' : 'NotoRegular')
          .fontSize(7.6)
          .fillColor(COLORS.slate);
        d.text(pdfText(cell), cx + 4, ry + 4, { width: colWidths[idx] - 8, lineGap: 1 });
        cx += colWidths[idx];
      });
      d.y = ry + rowH;
    });

    if (table.note) {
      const noteStr = `Catatan: ${pdfText(table.note)}`;
      d.font('NotoItalic').fontSize(7.8);
      const nh = d.heightOfString(noteStr, { width: CONTENT_W });
      this.ensureSpace(nh + 6);
      const ny = d.y + 4;
      d.fillColor(COLORS.muted);
      d.text(noteStr, MARGIN_L, ny, { width: CONTENT_W });
      d.y = ny + nh;
    }
    d.y += 10;
  }

  drawDiagram(diag: ManualDiagram) {
    const d = this.doc;
    const imgPath = getLocalImgPath(diag.imageUrl);
    if (!imgPath) return;

    const legendStr = (diag.annotations || [])
      .map((a) => `• ${pdfText(a.label)}: ${pdfText(a.meaning)}`)
      .join('\n');

    d.font('NotoBold').fontSize(8.8);
    const titleStr = `${diag.figureNumber} — ${pdfText(diag.title)}`;
    const titleH = d.heightOfString(titleStr, { width: CONTENT_W - 16 });

    d.font('NotoItalic').fontSize(7.8);
    const capStr = pdfText(diag.caption);
    const captionH = d.heightOfString(capStr, { width: CONTENT_W - 16 });

    d.font('NotoRegular').fontSize(7.6);
    const legendH = legendStr
      ? d.heightOfString(legendStr, { width: CONTENT_W - 16, lineGap: 1 }) + 6
      : 0;

    const imgBoxH = 210;
    const totalH = titleH + imgBoxH + captionH + legendH + 28;

    this.ensureSpace(Math.min(totalH, 360));
    const topY = d.y;

    d.roundedRect(MARGIN_L, topY, CONTENT_W, totalH, 6)
      .fillAndStroke('#FFFFFF', COLORS.border);

    d.rect(MARGIN_L, topY, CONTENT_W, titleH + 10).fill('#F1F5F9');
    d.font('NotoBold').fontSize(8.8).fillColor(COLORS.blue);
    d.text(titleStr, MARGIN_L + 8, topY + 5, { width: CONTENT_W - 16 });

    d.image(imgPath, MARGIN_L + 10, topY + titleH + 14, {
      fit: [CONTENT_W - 20, imgBoxH],
      align: 'center',
      valign: 'center'
    });

    let curY = topY + titleH + imgBoxH + 18;
    d.font('NotoItalic').fontSize(7.8).fillColor(COLORS.slate);
    d.text(capStr, MARGIN_L + 8, curY, { width: CONTENT_W - 16 });
    curY += captionH + 4;

    if (legendStr) {
      d.font('NotoRegular').fontSize(7.6).fillColor(COLORS.navy);
      d.text(legendStr, MARGIN_L + 8, curY, { width: CONTENT_W - 16, lineGap: 1 });
    }

    d.y = topY + totalH + 10;
  }

  build() {
    this.drawCoverPage();
    this.drawTableOfContents();

    const d = this.doc;

    for (const chapter of ZODE_MANUAL_CHAPTERS) {
      d.addPage();
      d.y = MARGIN_T;

      // Dynamic height chapter hero banner so multi-line titles never clip
      const bannerTextW = CONTENT_W - 28;
      const cleanChTitle = pdfText(chapter.title);
      const cleanChSub = pdfText(chapter.subtitle);

      d.font('NotoBold').fontSize(14.5);
      const chTitleH = d.heightOfString(cleanChTitle, { width: bannerTextW });
      d.font('NotoRegular').fontSize(8.8);
      const chSubH = d.heightOfString(cleanChSub, { width: bannerTextW });
      const bannerH = chTitleH + chSubH + 34;

      const bannerY = d.y;
      d.roundedRect(MARGIN_L, bannerY, CONTENT_W, bannerH, 6).fill(COLORS.navy);
      d.rect(MARGIN_L, bannerY, 6, bannerH).fill(COLORS.gold);

      d.font('NotoBold').fontSize(9.5).fillColor(COLORS.gold);
      d.text(`${chapter.numberLabel}  ·  ${chapter.sourcePages}`, MARGIN_L + 16, bannerY + 9, {
        width: bannerTextW
      });

      d.font('NotoBold').fontSize(14.5).fillColor(COLORS.white);
      d.text(cleanChTitle, MARGIN_L + 16, bannerY + 23, { width: bannerTextW });

      d.font('NotoRegular').fontSize(8.8).fillColor('#CBD5E1');
      d.text(cleanChSub, MARGIN_L + 16, bannerY + 27 + chTitleH, { width: bannerTextW });

      d.y = bannerY + bannerH + 14;

      for (const sec of chapter.sections) {
        const secHeadingStr = `${sec.code}  ${pdfText(sec.title)}`;
        d.font('NotoBold').fontSize(10);
        const headingH = d.heightOfString(secHeadingStr, { width: CONTENT_W - 125 });
        const barH = Math.max(22, headingH + 10);

        this.ensureSpace(barH + 24);
        const barY = d.y;

        d.rect(MARGIN_L, barY, CONTENT_W, barH).fill('#E0F2FE');
        d.font('NotoBold').fontSize(10).fillColor(COLORS.navy);
        d.text(secHeadingStr, MARGIN_L + 8, barY + 5, { width: CONTENT_W - 125 });

        d.font('NotoRegular').fontSize(7.5).fillColor(COLORS.cyan);
        d.text(sec.sourcePages, MARGIN_L + CONTENT_W - 115, barY + 6, {
          width: 108,
          align: 'right',
          lineBreak: false
        });
        d.y = barY + barH + 6;

        if (sec.summary) {
          const cleanSum = pdfText(sec.summary);
          d.font('NotoItalic').fontSize(8.8);
          const sh = d.heightOfString(cleanSum, { width: CONTENT_W, lineGap: 2 });
          this.ensureSpace(sh + 6);
          const sy = d.y;
          d.fillColor(COLORS.slate);
          d.text(cleanSum, MARGIN_L, sy, { width: CONTENT_W, lineGap: 2 });
          d.y = sy + sh + 6;
        }

        if (sec.paragraphs) {
          for (const p of sec.paragraphs) {
            const clean = pdfText(p);
            d.font('NotoRegular').fontSize(8.8);
            const h = d.heightOfString(clean, { width: CONTENT_W, lineGap: 2 });
            this.ensureSpace(h + 6);
            const py = d.y;
            d.fillColor(COLORS.navy);
            d.text(clean, MARGIN_L, py, { width: CONTENT_W, lineGap: 2 });
            d.y = py + h + 5;
          }
        }

        if (sec.callouts) {
          for (const c of sec.callouts) {
            this.drawCallout(c);
          }
        }

        if (sec.bullets) {
          for (const b of sec.bullets) {
            const clean = `•  ${pdfText(b)}`;
            d.font('NotoRegular').fontSize(8.6);
            const h = d.heightOfString(clean, { width: CONTENT_W - 10, lineGap: 2 });
            this.ensureSpace(h + 5);
            const by = d.y;
            d.fillColor(COLORS.navy);
            d.text(clean, MARGIN_L + 8, by, { width: CONTENT_W - 10, lineGap: 2 });
            d.y = by + h + 4;
          }
          d.y += 4;
        }

        if (sec.steps) {
          for (const st of sec.steps) {
            const clean = pdfText(st);
            d.font('NotoRegular').fontSize(8.6);
            const h = d.heightOfString(clean, { width: CONTENT_W - 12, lineGap: 2 });
            this.ensureSpace(h + 6);
            const sy = d.y;
            d.fillColor(COLORS.navy);
            d.text(clean, MARGIN_L + 10, sy, { width: CONTENT_W - 12, lineGap: 2 });
            d.y = sy + h + 4;
          }
          d.y += 4;
        }

        if (sec.tables) {
          for (const tbl of sec.tables) {
            this.drawTable(tbl);
          }
        }

        if (sec.diagrams) {
          for (const diag of sec.diagrams) {
            this.drawDiagram(diag);
          }
        }

        d.y += 6;
      }
    }

    // Stamp running headers & footers with lineBreak: false so no overflow pages trigger!
    const range = d.bufferedPageRange();
    const total = range.count;
    for (let i = 1; i < total; i++) {
      d.switchToPage(i);
      const origBottom = d.page.margins.bottom;
      d.page.margins.bottom = 0;

      d.font('NotoBold').fontSize(7.5).fillColor(COLORS.muted);
      d.text('ZODE V-FOLD MANUAL BOOK  |  EDISI BAHASA INDONESIA LENGKAP', MARGIN_L, 22, {
        width: CONTENT_W * 0.65,
        lineBreak: false
      });
      d.font('NotoRegular').fontSize(7.5).fillColor(COLORS.cyan);
      d.text('LIUZHOU ZODE MACHINERY · PT. PUP', MARGIN_L + CONTENT_W * 0.65, 22, {
        width: CONTENT_W * 0.35,
        align: 'right',
        lineBreak: false
      });
      d.moveTo(MARGIN_L, 36).lineTo(PAGE_W - MARGIN_R, 36).strokeColor(COLORS.border).lineWidth(0.6).stroke();

      d.moveTo(MARGIN_L, PAGE_H - 36).lineTo(PAGE_W - MARGIN_R, PAGE_H - 36).strokeColor(COLORS.border).lineWidth(0.6).stroke();
      d.font('NotoRegular').fontSize(7.5).fillColor(COLORS.muted);
      d.text('Panduan Resmi Pengoperasian, HMI/PLC & Perawatan Mesin Lipat Tisu V-Fold', MARGIN_L, PAGE_H - 28, {
        width: CONTENT_W * 0.75,
        lineBreak: false
      });
      d.font('NotoBold').fontSize(8).fillColor(COLORS.navy);
      d.text(`Halaman ${i + 1} / ${total}`, MARGIN_L + CONTENT_W * 0.75, PAGE_H - 28, {
        width: CONTENT_W * 0.25,
        align: 'right',
        lineBreak: false
      });
      d.page.margins.bottom = origBottom;
    }
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log('Generating ready-to-open Indonesian Manual Book PDF...');

  const builder = new ZodePdfBuilder();
  const stream = fs.createWriteStream(OUT_FILE);
  builder.doc.pipe(stream);
  builder.build();
  builder.doc.end();

  await new Promise<void>((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stats = fs.statSync(OUT_FILE);
  console.log(`Done! Saved PDF (${(stats.size / (1024 * 1024)).toFixed(2)} MB) at ${OUT_FILE}`);
}

main().catch((err) => {
  console.error('Failed to generate PDF:', err);
  process.exit(1);
});
