import PptxGenJS from 'pptxgenjs';
import {
  STOCK_PREP_MANUAL_META,
  STOCK_PREP_FOREWORD,
  STOCK_PREP_STANDARD_PARAMS,
  STOCK_PREP_FLOW_NODES,
  STOCK_PREP_SOPS,
  STOCK_PREP_IKS,
  STOCK_PREP_SPAREPARTS,
  STOCK_PREP_TROUBLESHOOTING,
} from '../data/stockPrepManualData';

export type StockPrepImageResolver = (imageUrl: string) => Promise<string | null> | string | null;

const C = {
  navy: '0F172A',
  navyMid: '1E293B',
  cyanDark: '0369A1',
  cyanAccent: '0284C7',
  greenDark: '166534',
  greenAccent: '16A34A',
  amber: 'D97706',
  red: 'DC2626',
  white: 'FFFFFF',
  bgLight: 'F8FAFC',
  slate: '334155',
  muted: '64748B',
  border: 'CBD5E1',
};

function addSlideHeader(
  slide: PptxGenJS.Slide,
  sectionTag: string,
  title: string,
  slideNum: number
) {
  slide.background = { color: C.bgLight };
  slide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.78, fill: { color: C.navy } });
  slide.addShape('rect', { x: 0, y: 0.78, w: 13.333, h: 0.05, fill: { color: C.cyanAccent } });

  slide.addText(sectionTag, {
    x: 0.45,
    y: 0.1,
    w: 7.8,
    h: 0.22,
    fontFace: 'Calibri',
    fontSize: 9.5,
    bold: true,
    color: '7DD3FC',
  });

  slide.addText(title, {
    x: 0.45,
    y: 0.31,
    w: 9.5,
    h: 0.4,
    fontFace: 'Calibri',
    fontSize: 15.5,
    bold: true,
    color: C.white,
  });

  slide.addText(`CEN HUN · PM ${STOCK_PREP_MANUAL_META.pmBrand} 54X11320012`, {
    x: 9.7,
    y: 0.12,
    w: 3.18,
    h: 0.25,
    align: 'right',
    fontFace: 'Calibri',
    fontSize: 9,
    bold: true,
    color: '94A3B8',
  });

  slide.addShape('line', {
    x: 0.45,
    y: 7.12,
    w: 12.43,
    h: 0,
    line: { color: C.border, width: 0.75 },
  });
  slide.addText(
    `${STOCK_PREP_MANUAL_META.companyName} · ${STOCK_PREP_MANUAL_META.documentCode} (${STOCK_PREP_MANUAL_META.approvedByTitle})`,
    {
      x: 0.45,
      y: 7.17,
      w: 10.5,
      h: 0.25,
      fontFace: 'Calibri',
      fontSize: 8.5,
      color: C.muted,
    }
  );
  slide.addText(`Hal. ${slideNum}`, {
    x: 11.5,
    y: 7.17,
    w: 1.38,
    h: 0.25,
    align: 'right',
    fontFace: 'Calibri',
    fontSize: 8.5,
    bold: true,
    color: C.slate,
  });
}

export async function buildStockPrepManualPptx(
  resolveImage: StockPrepImageResolver
): Promise<PptxGenJS> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = `${STOCK_PREP_MANUAL_META.approvedByName} (${STOCK_PREP_MANUAL_META.approvedByTitle})`;
  pptx.company = STOCK_PREP_MANUAL_META.companyName;
  pptx.subject = STOCK_PREP_MANUAL_META.documentTitle;
  pptx.title = STOCK_PREP_MANUAL_META.documentTitle;

  const blueprintData = await resolveImage(STOCK_PREP_MANUAL_META.blueprintPhotoUrl);
  const badgeData = await resolveImage(STOCK_PREP_MANUAL_META.jsmBadgePhotoUrl);
  const machineData = await resolveImage(STOCK_PREP_MANUAL_META.jsmMachinePhotoUrl);

  let slideNo = 0;

  // =========================================================================
  // SLIDE 1: COVER RESMI KEPALA PABRIK
  // =========================================================================
  {
    slideNo++;
    const s = pptx.addSlide();
    s.background = { color: C.navy };
    s.addShape('rect', { x: 0, y: 0, w: 0.32, h: 7.5, fill: { color: C.cyanAccent } });

    s.addText(STOCK_PREP_MANUAL_META.companyName, {
      x: 0.7,
      y: 0.5,
      w: 7.2,
      h: 0.35,
      fontFace: 'Calibri',
      fontSize: 12,
      bold: true,
      color: '7DD3FC',
    });

    s.addText('MANUAL BOOK\nSTOCK PREPARATION &\nSTANDAR PROSES TISU', {
      x: 0.7,
      y: 0.95,
      w: 6.4,
      h: 2.05,
      fontFace: 'Calibri',
      fontSize: 27,
      bold: true,
      color: C.white,
    });

    s.addShape('rect', {
      x: 0.7,
      y: 3.15,
      w: 6.2,
      h: 1.85,
      fill: { color: C.navyMid },
      line: { color: C.cyanAccent, width: 1.2 },
    });
    s.addText(
      `Flow Blueprint : ${STOCK_PREP_MANUAL_META.stockPrepBrand} (${STOCK_PREP_MANUAL_META.stockPrepOrigin})\n` +
        `Mesin Tujuan   : PM ${STOCK_PREP_MANUAL_META.pmBrand} ${STOCK_PREP_MANUAL_META.pmModel}\n` +
        `Konfigurasi    : ${STOCK_PREP_MANUAL_META.pmClass}\n` +
        `Produk Acuan   : ${STOCK_PREP_MANUAL_META.targetProduct}\n` +
        `Target Shift   : ${STOCK_PREP_MANUAL_META.shiftTargetKg.toLocaleString('id-ID')} Kg / Shift`,
      {
        x: 0.88,
        y: 3.25,
        w: 5.85,
        h: 1.65,
        fontFace: 'Calibri',
        fontSize: 11.5,
        bold: true,
        color: 'E2E8F0',
        lineSpacingMultiple: 1.28,
      }
    );

    s.addText(
      `Disahkan Oleh:\n${STOCK_PREP_MANUAL_META.approvedByTitle} — ${STOCK_PREP_MANUAL_META.approvedByName}\nKode Dokumen: ${STOCK_PREP_MANUAL_META.documentCode} (${STOCK_PREP_MANUAL_META.revision})`,
      {
        x: 0.7,
        y: 5.55,
        w: 6.2,
        h: 1.0,
        fontFace: 'Calibri',
        fontSize: 10.5,
        color: '94A3B8',
        lineSpacingMultiple: 1.3,
      }
    );

    if (blueprintData) {
      s.addImage({
        data: blueprintData,
        x: 7.2,
        y: 0.55,
        w: 5.7,
        h: 3.65,
        sizing: { type: 'contain', w: 5.7, h: 3.65 },
      });
      s.addText('Cetak Biru Flow Stock Preparation — CEN HUN ENTERPRISE (Taiwan)', {
        x: 7.2,
        y: 4.24,
        w: 5.7,
        h: 0.24,
        align: 'center',
        fontSize: 8.5,
        color: 'CBD5E1',
      });
    }

    if (badgeData) {
      s.addImage({
        data: badgeData,
        x: 7.2,
        y: 4.62,
        w: 2.75,
        h: 1.9,
        sizing: { type: 'contain', w: 2.75, h: 1.9 },
      });
    }
    if (machineData) {
      s.addImage({
        data: machineData,
        x: 10.12,
        y: 4.62,
        w: 2.78,
        h: 1.9,
        sizing: { type: 'contain', w: 2.78, h: 1.9 },
      });
    }
    s.addText('Mesin PM JSM 54X11320012 1/2 (Cylinder Mould Double Felt)', {
      x: 7.2,
      y: 6.58,
      w: 5.7,
      h: 0.24,
      align: 'center',
      fontSize: 8.5,
      color: '86EFAC',
    });
  }

  // =========================================================================
  // SLIDE 2: PENGESAHAN KEPALA PABRIK & PETA ALUR 7 TAHAP
  // =========================================================================
  {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(s, 'BAB 1 · PENGESAHAN & ARSITEKTUR FLOW', STOCK_PREP_FOREWORD.heading, slideNo);

    s.addShape('rect', {
      x: 0.45,
      y: 0.98,
      w: 12.43,
      h: 2.38,
      fill: { color: C.white },
      line: { color: C.border, width: 1 },
    });
    s.addText(STOCK_PREP_FOREWORD.salutation, {
      x: 0.65,
      y: 1.08,
      w: 12.0,
      h: 0.25,
      fontSize: 10.5,
      bold: true,
      color: C.cyanDark,
    });
    s.addText(STOCK_PREP_FOREWORD.paragraphs.join('\n\n'), {
      x: 0.65,
      y: 1.38,
      w: 12.0,
      h: 1.88,
      fontSize: 10,
      color: C.slate,
      lineSpacingMultiple: 1.16,
    });

    s.addText('ALUR PROSES BAKU: STOCK PREPARATION (CEN HUN) -> PM JSM CYLINDER MOULD DOUBLE FELT', {
      x: 0.45,
      y: 3.52,
      w: 12.43,
      h: 0.28,
      fontSize: 11,
      bold: true,
      color: C.navy,
    });

    const boxW = 1.63;
    const gap = 0.17;
    STOCK_PREP_FLOW_NODES.forEach((nd, idx) => {
      const bx = 0.45 + idx * (boxW + gap);
      const by = 3.92;
      s.addShape('rect', {
        x: bx,
        y: by,
        w: boxW,
        h: 2.95,
        fill: { color: C.white },
        line: { color: idx >= 5 ? C.greenAccent : C.cyanAccent, width: 1.2 },
      });
      s.addShape('rect', {
        x: bx,
        y: by,
        w: boxW,
        h: 0.36,
        fill: { color: idx >= 5 ? C.greenDark : C.navyMid },
      });
      s.addText(`${nd.code} · Tahap ${nd.stepNo}`, {
        x: bx + 0.06,
        y: by + 0.06,
        w: boxW - 0.12,
        h: 0.24,
        fontSize: 8.2,
        bold: true,
        color: C.white,
        align: 'center',
      });
      s.addText(nd.title, {
        x: bx + 0.08,
        y: by + 0.42,
        w: boxW - 0.16,
        h: 0.68,
        fontSize: 8.5,
        bold: true,
        color: C.navy,
      });
      s.addText(
        nd.standardParams
          .slice(0, 3)
          .map((p) => `${p.label}: ${p.value}`)
          .join('\n'),
        {
          x: bx + 0.08,
          y: by + 1.16,
          w: boxW - 0.16,
          h: 1.68,
          fontSize: 7.8,
          color: C.slate,
          lineSpacingMultiple: 1.18,
        }
      );
    });
  }

  // =========================================================================
  // SLIDE 3: CETAK BIRU RESMI STOCK PREP CEN HUN (FULL HIGH-RES)
  // =========================================================================
  if (blueprintData) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 1 · CETAK BIRU RESMI PABRIKAN',
      'Flow Sheet Stock Preparation — CEN HUN ENTERPRISE CO., LTD (PT. Panca Usahatama Paramita)',
      slideNo
    );
    s.addShape('rect', {
      x: 0.45,
      y: 0.96,
      w: 12.43,
      h: 5.5,
      fill: { color: C.white },
      line: { color: C.border, width: 1 },
    });
    s.addImage({
      data: blueprintData,
      x: 0.55,
      y: 1.04,
      w: 12.23,
      h: 5.34,
      sizing: { type: 'contain', w: 12.23, h: 5.34 },
    });
    s.addText(
      'Catatan Teknis Blueprint: Jalur Utama (Hydra Pulper -> HDC -> Inclined Thickener 900x3200 -> DDR 18.5" -> ID-10 & Vibration Screen -> Deckle Thickener -> Mixing/M/C Chest) + Jalur Broke (6ft Pulper -> Conical Refiner) -> Approach (Fan Pump 13M³/m H=38M 110kW -> Vortec 4-107 -> Lamort H-1000) -> PM JSM Double Felt.',
      {
        x: 0.45,
        y: 6.54,
        w: 12.43,
        h: 0.48,
        fontSize: 8.8,
        bold: true,
        color: C.navy,
      }
    );
  }

  // =========================================================================
  // SLIDES 4–5: PARAMETER PROSES STANDAR PEMBUATAN TISU (12 UNIT)
  // =========================================================================
  const paramChunks = [STOCK_PREP_STANDARD_PARAMS.slice(0, 6), STOCK_PREP_STANDARD_PARAMS.slice(6)];
  paramChunks.forEach((chunk, cIdx) => {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 2 · PARAMETER ACUAN PROSES TISU',
      `Parameter Standar Pompa, Konsistensi & Peralatan Stock Prep -> PM JSM (Bagian ${cIdx + 1}/2)`,
      slideNo
    );

    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Kode & Unit Mesin', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Konsistensi', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Kapasitas / Flow', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Head / Tekanan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Motor / Daya', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Acuan Standar Tisu JSM', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...chunk.map((pm, rIdx): PptxGenJS.TableRow => [
        {
          text: `${pm.equipmentCode}\n${pm.unitName}`,
          options: { bold: true, fill: { color: rIdx % 2 ? C.bgLight : C.white } },
        },
        {
          text: pm.consistencyPct,
          options: { bold: true, color: C.cyanDark, fill: { color: rIdx % 2 ? C.bgLight : C.white } },
        },
        { text: pm.flowOrCapacity, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: pm.headOrPressure, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: pm.motorPower, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: pm.tissueStandardNote, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
      ]),
    ];

    s.addTable(rows, {
      x: 0.45,
      y: 0.98,
      w: 12.43,
      colW: [2.25, 1.55, 2.25, 1.85, 1.58, 2.95],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 8.6,
      margin: [5, 5, 5, 5],
      valign: 'middle',
    });
  });

  // =========================================================================
  // SLIDES 6–9: DETAIL 7 TAHAP FLOW PROSES (2 PER SLIDE)
  // =========================================================================
  for (let i = 0; i < STOCK_PREP_FLOW_NODES.length; i += 2) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 2 · PRINSIP KERJA TIAP STASIUN',
      `Detail Fungsi & Prinsip Kerja Tahap ${i + 1}${i + 1 < STOCK_PREP_FLOW_NODES.length ? ` – ${i + 2}` : ''}`,
      slideNo
    );

    const pair = STOCK_PREP_FLOW_NODES.slice(i, i + 2);
    pair.forEach((nd, idx) => {
      const yBase = 0.98 + idx * 3.02;
      s.addShape('rect', {
        x: 0.45,
        y: yBase,
        w: 12.43,
        h: 2.86,
        fill: { color: C.white },
        line: { color: C.border, width: 1 },
      });
      s.addShape('rect', { x: 0.45, y: yBase, w: 12.43, h: 0.36, fill: { color: C.navyMid } });
      s.addText(`${nd.code} · Tahap ${nd.stepNo}: ${nd.title}  (PIC: ${nd.picRole})`, {
        x: 0.6,
        y: yBase + 0.06,
        w: 12.1,
        h: 0.24,
        fontSize: 10.5,
        bold: true,
        color: C.white,
      });

      s.addText(
        `Aliran: ${nd.feedFrom} -> ${nd.dischargeTo}\n\nFungsi: ${nd.functionSummary}\nPrinsip Kerja: ${nd.workingPrinciple}`,
        {
          x: 0.6,
          y: yBase + 0.44,
          w: 7.45,
          h: 1.64,
          fontSize: 9,
          color: C.slate,
          lineSpacingMultiple: 1.15,
        }
      );

      s.addShape('rect', {
        x: 0.6,
        y: yBase + 2.16,
        w: 7.45,
        h: 0.58,
        fill: { color: 'FFFBEB' },
        line: { color: C.amber, width: 0.75 },
      });
      s.addText(`K3: ${nd.safetyWarning}`, {
        x: 0.72,
        y: yBase + 2.21,
        w: 7.2,
        h: 0.48,
        fontSize: 8.3,
        bold: true,
        color: '92400E',
      });

      s.addShape('rect', {
        x: 8.2,
        y: yBase + 0.44,
        w: 4.5,
        h: 2.3,
        fill: { color: C.bgLight },
        line: { color: C.border, width: 0.75 },
      });
      s.addText(
        'PARAMETER STANDAR:\n' +
          nd.standardParams.map((p) => `• ${p.label}: ${p.value}`).join('\n') +
          '\n\nCEK OPERATOR:\n' +
          nd.operatorChecks.map((c) => `• ${c}`).join('\n'),
        {
          x: 8.32,
          y: yBase + 0.5,
          w: 4.26,
          h: 2.18,
          fontSize: 8.1,
          color: C.slate,
          lineSpacingMultiple: 1.14,
        }
      );
    });
  }

  // =========================================================================
  // BAB 3: SOP RESMI STOCK PREP (1 SOP per Slide)
  // =========================================================================
  STOCK_PREP_SOPS.forEach((sop) => {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      `BAB 3 · STANDAR OPERASIONAL PROSEDUR (${sop.category})`,
      `${sop.code} — ${sop.title}`,
      slideNo
    );

    s.addShape('rect', {
      x: 0.45,
      y: 0.96,
      w: 12.43,
      h: 0.7,
      fill: { color: C.white },
      line: { color: C.border, width: 0.8 },
    });
    s.addText(
      `Tujuan: ${sop.objective}\nPIC: ${sop.picRole}  |  Durasi: ${sop.duration}  |  APD Wajib: ${sop.ppeRequired.join(', ')}`,
      {
        x: 0.6,
        y: 1.02,
        w: 12.1,
        h: 0.58,
        fontSize: 9,
        color: C.slate,
        lineSpacingMultiple: 1.18,
      }
    );

    const stepRows: PptxGenJS.TableRow[] = [
      [
        { text: 'No', options: { bold: true, fill: { color: C.navy }, color: C.white, align: 'center' as const } },
        { text: 'Langkah Kerja Operasional', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Standar Verifikasi / Kriteria Lolos', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...sop.steps.map((st, idx): PptxGenJS.TableRow => [
        {
          text: String(st.no),
          options: { bold: true, align: 'center' as const, fill: { color: idx % 2 ? C.bgLight : C.white } },
        },
        { text: st.action, options: { bold: !!st.critical, fill: { color: idx % 2 ? C.bgLight : C.white } } },
        { text: st.verification, options: { color: C.greenDark, fill: { color: idx % 2 ? C.bgLight : C.white } } },
      ]),
    ];

    s.addTable(stepRows, {
      x: 0.45,
      y: 1.78,
      w: 12.43,
      colW: [0.55, 7.28, 4.6],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 9.2,
      margin: [5, 6, 5, 6],
      valign: 'middle',
    });

    if (sop.prohibitions.length > 0) {
      s.addShape('rect', {
        x: 0.45,
        y: 6.26,
        w: 12.43,
        h: 0.72,
        fill: { color: 'FEF2F2' },
        line: { color: C.red, width: 1 },
      });
      s.addText(`LARANGAN KRITIS: ${sop.prohibitions.join(' | ')}`, {
        x: 0.6,
        y: 6.33,
        w: 12.1,
        h: 0.58,
        fontSize: 9,
        bold: true,
        color: '991B1B',
      });
    }
  });

  // =========================================================================
  // BAB 4: INSTRUKSI KERJA (IK) — 2 IK per Slide
  // =========================================================================
  for (let i = 0; i < STOCK_PREP_IKS.length; i += 2) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 4 · INSTRUKSI KERJA LAPANGAN (IK)',
      `Instruksi Kerja (${STOCK_PREP_IKS[i].code}${STOCK_PREP_IKS[i + 1] ? ` & ${STOCK_PREP_IKS[i + 1].code}` : ''})`,
      slideNo
    );

    const pair = STOCK_PREP_IKS.slice(i, i + 2);
    pair.forEach((ik, idx) => {
      const bx = 0.45 + idx * 6.32;
      s.addShape('rect', {
        x: bx,
        y: 0.98,
        w: 6.1,
        h: 5.95,
        fill: { color: C.white },
        line: { color: C.border, width: 1 },
      });
      s.addShape('rect', { x: bx, y: 0.98, w: 6.1, h: 0.55, fill: { color: C.cyanDark } });
      s.addText(`${ik.code} · ${ik.title}`, {
        x: bx + 0.14,
        y: 1.03,
        w: 5.82,
        h: 0.45,
        fontSize: 10.2,
        bold: true,
        color: C.white,
      });

      s.addText(
        `Stasiun: ${ik.station}\nPelaksana: ${ik.targetRole} | Frekuensi: ${ik.frequency}\nAlat Bantu: ${ik.tools.join(', ')}`,
        {
          x: bx + 0.14,
          y: 1.62,
          w: 5.82,
          h: 0.78,
          fontSize: 8.6,
          bold: true,
          color: C.slate,
          lineSpacingMultiple: 1.18,
        }
      );

      s.addText(ik.steps.join('\n\n'), {
        x: bx + 0.14,
        y: 2.48,
        w: 5.82,
        h: 3.45,
        fontSize: 8.9,
        color: C.slate,
        lineSpacingMultiple: 1.15,
      });

      s.addShape('rect', {
        x: bx + 0.14,
        y: 6.08,
        w: 5.82,
        h: 0.72,
        fill: { color: 'ECFDF5' },
        line: { color: C.greenAccent, width: 0.8 },
      });
      s.addText(`Standar Keberterimaan: ${ik.acceptanceStandard}`, {
        x: bx + 0.24,
        y: 6.14,
        w: 5.62,
        h: 0.6,
        fontSize: 8.7,
        bold: true,
        color: C.greenDark,
      });
    });
  }

  // =========================================================================
  // BAB 5: DAFTAR SPAREPART KRITIKAL (14) & NON-KRITIKAL (14)
  // =========================================================================
  const criticalParts = STOCK_PREP_SPAREPARTS.filter((p) => p.criticality === 'KRITIKAL');
  const nonCriticalParts = STOCK_PREP_SPAREPARTS.filter((p) => p.criticality === 'NON-KRITIKAL');

  const partPages = [
    { title: 'Daftar Sparepart KRITIKAL Stock Prep (Bagian 1/2)', tier: 'KRITIKAL', list: criticalParts.slice(0, 7) },
    { title: 'Daftar Sparepart KRITIKAL Stock Prep (Bagian 2/2)', tier: 'KRITIKAL', list: criticalParts.slice(7) },
    { title: 'Daftar Sparepart NON-KRITIKAL / Consumables (Bagian 1/2)', tier: 'NON-KRITIKAL', list: nonCriticalParts.slice(0, 7) },
    { title: 'Daftar Sparepart NON-KRITIKAL / Consumables (Bagian 2/2)', tier: 'NON-KRITIKAL', list: nonCriticalParts.slice(7) },
  ];

  partPages.forEach((pg) => {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(s, `BAB 5 · MANAJEMEN SPAREPART (${pg.tier})`, pg.title, slideNo);

    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Kode Part', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Nama & Spesifikasi Teknis', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Area / Mesin', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Min Stok', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Umur Pakai', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Gejala Aus & Tindakan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...pg.list.map((sp, rIdx): PptxGenJS.TableRow => [
        {
          text: `${sp.partCode}\n[${sp.criticality}]`,
          options: {
            bold: true,
            color: sp.criticality === 'KRITIKAL' ? C.red : C.cyanAccent,
            fill: { color: rIdx % 2 ? C.bgLight : C.white },
          },
        },
        { text: `${sp.partName}\n(${sp.spec})`, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.unitSection, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: `${sp.minStock}\n(${sp.leadTime})`, options: { bold: true, fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.lifeExpectancy, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: `${sp.wearSymptom}\n-> ${sp.actionRequired}`, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
      ]),
    ];

    s.addTable(rows, {
      x: 0.45,
      y: 0.96,
      w: 12.43,
      colW: [1.3, 3.25, 1.55, 1.38, 1.15, 3.8],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 8.2,
      margin: [4, 5, 4, 5],
      valign: 'middle',
    });
  });

  // =========================================================================
  // BAB 6: PANDUAN TROUBLESHOOTING AWAL S/D AKHIR (14 KASUS)
  // =========================================================================
  for (let i = 0; i < STOCK_PREP_TROUBLESHOOTING.length; i += 3) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 6 · TROUBLESHOOTING AWAL S/D AKHIR',
      `Diagnosa Gangguan Stock Prep s/d PM JSM (${i + 1} – ${Math.min(i + 3, STOCK_PREP_TROUBLESHOOTING.length)} dari ${STOCK_PREP_TROUBLESHOOTING.length})`,
      slideNo
    );

    const chunk = STOCK_PREP_TROUBLESHOOTING.slice(i, i + 3);
    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Tahap & Prioritas', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Gejala / Masalah Lapangan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Akar Penyebab (Root Cause)', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Tindakan Korektif & Pencegahan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...chunk.map((tr, rIdx): PptxGenJS.TableRow => [
        {
          text: `${tr.stageName}\n[${tr.severity.toUpperCase()}]`,
          options: {
            bold: true,
            color: tr.severity === 'Tinggi' ? C.red : C.amber,
            fill: { color: rIdx % 2 ? C.bgLight : C.white },
          },
        },
        { text: tr.symptom, options: { bold: true, fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: tr.rootCauses.map((rc) => `• ${rc}`).join('\n'), options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        {
          text:
            tr.correctiveActions.map((ca) => `-> ${ca}`).join('\n') +
            `\n[Cegah: ${tr.prevention}]`,
          options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } },
        },
      ]),
    ];

    s.addTable(rows, {
      x: 0.45,
      y: 0.96,
      w: 12.43,
      colW: [2.2, 2.5, 3.55, 4.18],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 8.5,
      margin: [5, 6, 5, 6],
      valign: 'top',
    });
  }

  return pptx;
}

export async function downloadStockPrepManualPptxClient(): Promise<void> {
  const browserResolver: StockPrepImageResolver = async (url: string) => {
    try {
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const blob = await resp.blob();
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  };

  const pptx = await buildStockPrepManualPptx(browserResolver);
  await pptx.writeFile({
    fileName: 'Manual_Book_Stock_Prep_CenHun_PM_JSM_54X11320012.pptx',
  });
}
