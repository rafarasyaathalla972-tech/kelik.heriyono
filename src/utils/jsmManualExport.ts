import PptxGenJS from 'pptxgenjs';
import {
  JSM_MANUAL_META,
  JSM_FOREWORD,
  JSM_SPECIFICATIONS,
  JSM_PROCESS_STAGES,
  JSM_SOPS,
  JSM_WORK_INSTRUCTIONS,
  JSM_SPAREPARTS,
  JSM_TROUBLESHOOTING,
} from '../data/jsmManualData';

export type JsmImageResolver = (imageUrl: string) => Promise<string | null> | string | null;

const C = {
  navy: '0F172A',
  navyMid: '1E293B',
  greenDark: '166534',
  greenAccent: '16A34A',
  cyan: '0284C7',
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
  slide.addShape('rect', { x: 0, y: 0.78, w: 13.333, h: 0.05, fill: { color: C.greenAccent } });

  slide.addText(sectionTag, {
    x: 0.45,
    y: 0.1,
    w: 7.5,
    h: 0.22,
    fontFace: 'Calibri',
    fontSize: 9.5,
    bold: true,
    color: '86EFAC',
  });

  slide.addText(title, {
    x: 0.45,
    y: 0.31,
    w: 11.2,
    h: 0.4,
    fontFace: 'Calibri',
    fontSize: 16,
    bold: true,
    color: C.white,
  });

  slide.addText(`${JSM_MANUAL_META.machineBrand} ${JSM_MANUAL_META.machineModel}`, {
    x: 9.8,
    y: 0.12,
    w: 3.1,
    h: 0.25,
    align: 'right',
    fontFace: 'Calibri',
    fontSize: 9,
    bold: true,
    color: '94A3B8',
  });

  // Clean Footer
  slide.addShape('line', {
    x: 0.45,
    y: 7.12,
    w: 12.43,
    h: 0,
    line: { color: C.border, width: 0.75 },
  });
  slide.addText(
    `${JSM_MANUAL_META.companyName} · ${JSM_MANUAL_META.documentCode} (${JSM_MANUAL_META.approvedByTitle})`,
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

export async function buildJsmManualPptx(resolveImage: JsmImageResolver): Promise<PptxGenJS> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = `${JSM_MANUAL_META.approvedByName} (${JSM_MANUAL_META.approvedByTitle})`;
  pptx.company = JSM_MANUAL_META.companyName;
  pptx.subject = JSM_MANUAL_META.documentTitle;
  pptx.title = JSM_MANUAL_META.documentTitle;

  const badgeData = await resolveImage(JSM_MANUAL_META.badgePhotoUrl);
  const machineData = await resolveImage(JSM_MANUAL_META.machinePhotoUrl);

  let slideNo = 0;

  // =========================================================================
  // SLIDE 1: COVER RESMI KEPALA PABRIK
  // =========================================================================
  {
    slideNo++;
    const s = pptx.addSlide();
    s.background = { color: C.navy };
    s.addShape('rect', { x: 0, y: 0, w: 0.32, h: 7.5, fill: { color: C.greenAccent } });

    s.addText(JSM_MANUAL_META.companyName, {
      x: 0.7,
      y: 0.55,
      w: 7.5,
      h: 0.35,
      fontFace: 'Calibri',
      fontSize: 12,
      bold: true,
      color: '86EFAC',
    });

    s.addText('MANUAL BOOK RESMI,\nSOP, IK, SPAREPART &\nTROUBLESHOOTING PM', {
      x: 0.7,
      y: 1.05,
      w: 6.8,
      h: 2.1,
      fontFace: 'Calibri',
      fontSize: 28,
      bold: true,
      color: C.white,
    });

    s.addShape('rect', { x: 0.7, y: 3.3, w: 6.4, h: 1.45, fill: { color: C.navyMid }, line: { color: C.greenAccent, width: 1.2 } });
    s.addText(
      `Merek Mesin   : ${JSM_MANUAL_META.machineBrand} (${JSM_MANUAL_META.machineOrigin})\n` +
      `Model / Type  : ${JSM_MANUAL_META.machineModel}\n` +
      `Jenis Mesin   : Cylinder Mould (Double Felt Atas & Bawah)\n` +
      `Target Shift  : ${JSM_MANUAL_META.shiftTargetKg.toLocaleString('id-ID')} Kg / Shift`,
      {
        x: 0.9,
        y: 3.42,
        w: 6.0,
        h: 1.22,
        fontFace: 'Calibri',
        fontSize: 12.5,
        bold: true,
        color: 'E2E8F0',
        lineSpacingMultiple: 1.32,
      }
    );

    s.addText(
      `Disahkan Oleh:\n${JSM_MANUAL_META.approvedByTitle} — ${JSM_MANUAL_META.approvedByName}\nKode Dokumen: ${JSM_MANUAL_META.documentCode} (${JSM_MANUAL_META.revision})`,
      {
        x: 0.7,
        y: 5.55,
        w: 6.6,
        h: 1.0,
        fontFace: 'Calibri',
        fontSize: 11,
        color: '94A3B8',
        lineSpacingMultiple: 1.3,
      }
    );

    if (badgeData) {
      s.addImage({ data: badgeData, x: 7.65, y: 0.75, w: 5.1, h: 2.8, sizing: { type: 'contain', w: 5.1, h: 2.8 } });
      s.addText('Foto Cor Asli Frame JSM — Type 54X11320012 1/2', {
        x: 7.65,
        y: 3.58,
        w: 5.1,
        h: 0.25,
        align: 'center',
        fontSize: 9,
        color: 'CBD5E1',
      });
    }
    if (machineData) {
      s.addImage({ data: machineData, x: 7.65, y: 3.95, w: 5.1, h: 2.8, sizing: { type: 'contain', w: 5.1, h: 2.8 } });
      s.addText('Foto Unit Mesin PM JSM Cylinder Mould di Area Produksi', {
        x: 7.65,
        y: 6.8,
        w: 5.1,
        h: 0.25,
        align: 'center',
        fontSize: 9,
        color: 'CBD5E1',
      });
    }
  }

  // =========================================================================
  // SLIDE 2: PENGESAHAN KEPALA PABRIK & SKEMA ALUR CYLINDER MOULD
  // =========================================================================
  {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(s, 'BAB 1 · IDENTITAS & ARSITEKTUR MESIN', JSM_FOREWORD.heading, slideNo);

    s.addShape('rect', { x: 0.45, y: 1.0, w: 12.43, h: 2.45, fill: { color: C.white }, line: { color: C.border, width: 1 } });
    s.addText(JSM_FOREWORD.salutation, {
      x: 0.65,
      y: 1.12,
      w: 12.0,
      h: 0.28,
      fontSize: 11,
      bold: true,
      color: C.greenDark,
    });
    s.addText(JSM_FOREWORD.paragraphs.join('\n\n'), {
      x: 0.65,
      y: 1.45,
      w: 12.0,
      h: 1.88,
      fontSize: 10.5,
      color: C.slate,
      lineSpacingMultiple: 1.18,
    });

    // Flow diagram boxes (Stages 1 to 7)
    s.addText('DIAGRAM ALUR PROSES MESIN JSM TYPE 54X11320012 1/2 (CYLINDER MOULD)', {
      x: 0.45,
      y: 3.62,
      w: 12.43,
      h: 0.3,
      fontSize: 11.5,
      bold: true,
      color: C.navy,
    });

    const boxW = 1.63;
    const gap = 0.17;
    JSM_PROCESS_STAGES.forEach((st, idx) => {
      const bx = 0.45 + idx * (boxW + gap);
      const by = 4.05;
      s.addShape('rect', {
        x: bx,
        y: by,
        w: boxW,
        h: 2.75,
        fill: { color: C.white },
        line: { color: idx === 1 || idx === 4 ? C.greenAccent : C.cyan, width: 1.2 },
      });
      s.addShape('rect', {
        x: bx,
        y: by,
        w: boxW,
        h: 0.38,
        fill: { color: idx === 1 || idx === 4 ? C.greenDark : C.navyMid },
      });
      s.addText(`${st.code} · Stasiun ${st.stageNumber}`, {
        x: bx + 0.06,
        y: by + 0.07,
        w: boxW - 0.12,
        h: 0.24,
        fontSize: 8.5,
        bold: true,
        color: C.white,
        align: 'center',
      });
      s.addText(st.name, {
        x: bx + 0.08,
        y: by + 0.46,
        w: boxW - 0.16,
        h: 0.56,
        fontSize: 9,
        bold: true,
        color: C.navy,
      });
      s.addText(st.targetParameters.slice(0, 3).map((p) => `${p.label}: ${p.value} ${p.unit || ''}`).join('\n'), {
        x: bx + 0.08,
        y: by + 1.08,
        w: boxW - 0.16,
        h: 1.55,
        fontSize: 8,
        color: C.slate,
        lineSpacingMultiple: 1.2,
      });
    });
  }

  // =========================================================================
  // SLIDE 3 & 4: SPESIFIKASI TEKNIS RESMI MESIN JSM
  // =========================================================================
  const specChunks = [JSM_SPECIFICATIONS.slice(0, 8), JSM_SPECIFICATIONS.slice(8)];
  specChunks.forEach((chunk, cIdx) => {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 1 · SPESIFIKASI TEKNIS',
      `Spesifikasi Teknis JSM Type 54X11320012 1/2 (Bagian ${cIdx + 1}/2)`,
      slideNo
    );

    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Kategori', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Parameter Teknis', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Standar Operasi Resmi', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Toleransi', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Keterangan Lapangan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...chunk.map((sp, rIdx) => [
        { text: sp.category, options: { bold: true, fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.parameter, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.standardValue, options: { bold: true, color: C.greenDark, fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.tolerance, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.remarks, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
      ]),
    ];

    s.addTable(rows, {
      x: 0.45,
      y: 1.0,
      w: 12.43,
      colW: [1.65, 2.75, 2.85, 1.85, 3.33],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 9.5,
      margin: [5, 6, 5, 6],
      valign: 'middle',
    });
  });

  // =========================================================================
  // SLIDES 5–6: DETAIL 7 STASIUN PROSES CYLINDER MOULD
  // =========================================================================
  for (let i = 0; i < JSM_PROCESS_STAGES.length; i += 2) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 1 · PRINSIP KERJA & STASIUN',
      `Detail Fungsi & Parameter Stasiun ${i + 1}${i + 1 < JSM_PROCESS_STAGES.length ? ` – ${i + 2}` : ''}`,
      slideNo
    );

    const pair = JSM_PROCESS_STAGES.slice(i, i + 2);
    pair.forEach((st, idx) => {
      const yBase = 1.0 + idx * 3.0;
      s.addShape('rect', { x: 0.45, y: yBase, w: 12.43, h: 2.82, fill: { color: C.white }, line: { color: C.border, width: 1 } });
      s.addShape('rect', { x: 0.45, y: yBase, w: 12.43, h: 0.38, fill: { color: C.navyMid } });
      s.addText(`${st.code} · ${st.name}  (PIC: ${st.picRole})`, {
        x: 0.6,
        y: yBase + 0.06,
        w: 12.1,
        h: 0.26,
        fontSize: 11,
        bold: true,
        color: C.white,
      });

      s.addText(
        `Fungsi: ${st.functionSummary}\nMekanisme: ${st.workingMechanism}`,
        {
          x: 0.6,
          y: yBase + 0.45,
          w: 7.45,
          h: 1.55,
          fontSize: 9.5,
          color: C.slate,
          lineSpacingMultiple: 1.15,
        }
      );

      s.addShape('rect', { x: 0.6, y: yBase + 2.08, w: 7.45, h: 0.62, fill: { color: 'FFFBEB' }, line: { color: C.amber, width: 0.75 } });
      s.addText(`K3: ${st.safetyWarning}`, {
        x: 0.72,
        y: yBase + 2.13,
        w: 7.2,
        h: 0.52,
        fontSize: 8.5,
        bold: true,
        color: '92400E',
      });

      s.addShape('rect', { x: 8.2, y: yBase + 0.46, w: 4.5, h: 2.24, fill: { color: C.bgLight }, line: { color: C.border, width: 0.75 } });
      s.addText(
        'PARAMETER STANDAR:\n' +
          st.targetParameters.map((p) => `• ${p.label}: ${p.value} ${p.unit || ''}`).join('\n') +
          '\n\nCEK RUTIN:\n' +
          st.routineChecks.slice(0, 2).map((c) => `• ${c}`).join('\n'),
        {
          x: 8.32,
          y: yBase + 0.54,
          w: 4.26,
          h: 2.08,
          fontSize: 8.3,
          color: C.slate,
          lineSpacingMultiple: 1.15,
        }
      );
    });
  }

  // =========================================================================
  // BAB 2: SOP RESMI (1 SOP per Slide for crisp legibility)
  // =========================================================================
  JSM_SOPS.forEach((sop) => {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(s, `BAB 2 · STANDAR OPERASIONAL PROSEDUR (${sop.category})`, `${sop.code} — ${sop.title}`, slideNo);

    s.addShape('rect', { x: 0.45, y: 0.98, w: 12.43, h: 0.72, fill: { color: C.white }, line: { color: C.border, width: 0.8 } });
    s.addText(
      `Tujuan: ${sop.objective}\nPenanggung Jawab: ${sop.picRole}  |  Durasi: ${sop.estimatedDuration}  |  APD Wajib: ${sop.ppeRequired.join(', ')}`,
      {
        x: 0.6,
        y: 1.04,
        w: 12.1,
        h: 0.6,
        fontSize: 9,
        color: C.slate,
        lineSpacingMultiple: 1.2,
      }
    );

    const stepRows: PptxGenJS.TableRow[] = [
      [
        { text: 'No', options: { bold: true, fill: { color: C.navy }, color: C.white, align: 'center' } },
        { text: 'Langkah Kerja Operasional', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Standar Verifikasi / Kriteria Lolos', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...sop.steps.map((st, idx): PptxGenJS.TableRow => [
        { text: String(st.stepNo), options: { bold: true, align: 'center' as const, fill: { color: idx % 2 ? C.bgLight : C.white } } },
        { text: st.action, options: { bold: !!st.critical, fill: { color: idx % 2 ? C.bgLight : C.white } } },
        { text: st.verification, options: { color: C.greenDark, fill: { color: idx % 2 ? C.bgLight : C.white } } },
      ]),
    ];

    s.addTable(stepRows, {
      x: 0.45,
      y: 1.82,
      w: 12.43,
      colW: [0.55, 7.28, 4.6],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 9.2,
      margin: [5, 6, 5, 6],
      valign: 'middle',
    });

    if (sop.prohibitions.length > 0) {
      s.addShape('rect', { x: 0.45, y: 6.28, w: 12.43, h: 0.72, fill: { color: 'FEF2F2' }, line: { color: C.red, width: 1 } });
      s.addText(`LARANGAN KRITIS: ${sop.prohibitions.join(' | ')}`, {
        x: 0.6,
        y: 6.35,
        w: 12.1,
        h: 0.58,
        fontSize: 9,
        bold: true,
        color: '991B1B',
      });
    }
  });

  // =========================================================================
  // BAB 3: INSTRUKSI KERJA (IK) — 2 IKs per Slide
  // =========================================================================
  for (let i = 0; i < JSM_WORK_INSTRUCTIONS.length; i += 2) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 3 · INSTRUKSI KERJA LAPANGAN (IK)',
      `Instruksi Kerja Stasiun (${JSM_WORK_INSTRUCTIONS[i].code}${JSM_WORK_INSTRUCTIONS[i + 1] ? ` & ${JSM_WORK_INSTRUCTIONS[i + 1].code}` : ''})`,
      slideNo
    );

    const pair = JSM_WORK_INSTRUCTIONS.slice(i, i + 2);
    pair.forEach((ik, idx) => {
      const bx = 0.45 + idx * 6.32;
      s.addShape('rect', { x: bx, y: 0.98, w: 6.1, h: 5.95, fill: { color: C.white }, line: { color: C.border, width: 1 } });
      s.addShape('rect', { x: bx, y: 0.98, w: 6.1, h: 0.55, fill: { color: C.greenDark } });
      s.addText(`${ik.code} · ${ik.title}`, {
        x: bx + 0.14,
        y: 1.03,
        w: 5.82,
        h: 0.45,
        fontSize: 10.5,
        bold: true,
        color: C.white,
      });

      s.addText(
        `Stasiun: ${ik.station}\nPelaksana: ${ik.targetRole} | Frekuensi: ${ik.frequency}\nPeralatan: ${ik.toolsRequired.join(', ')}`,
        {
          x: bx + 0.14,
          y: 1.62,
          w: 5.82,
          h: 0.78,
          fontSize: 8.8,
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
        fontSize: 9,
        color: C.slate,
        lineSpacingMultiple: 1.15,
      });

      s.addShape('rect', { x: bx + 0.14, y: 6.08, w: 5.82, h: 0.72, fill: { color: 'ECFDF5' }, line: { color: C.greenAccent, width: 0.8 } });
      s.addText(`Standar Keberterimaan: ${ik.acceptanceStandard}`, {
        x: bx + 0.24,
        y: 6.14,
        w: 5.62,
        h: 0.6,
        fontSize: 8.8,
        bold: true,
        color: C.greenDark,
      });
    });
  }

  // =========================================================================
  // BAB 4: DAFTAR SPAREPART KRITIKAL & NON-KRITIKAL
  // =========================================================================
  const criticalParts = JSM_SPAREPARTS.filter((p) => p.criticality === 'KRITIKAL');
  const nonCriticalParts = JSM_SPAREPARTS.filter((p) => p.criticality === 'NON-KRITIKAL');

  const partPages = [
    { title: 'Daftar Sparepart KRITIKAL (Bagian 1/2)', tier: 'KRITIKAL', list: criticalParts.slice(0, 6) },
    { title: 'Daftar Sparepart KRITIKAL (Bagian 2/2)', tier: 'KRITIKAL', list: criticalParts.slice(6) },
    { title: 'Daftar Sparepart NON-KRITIKAL (Bagian 1/2)', tier: 'NON-KRITIKAL', list: nonCriticalParts.slice(0, 6) },
    { title: 'Daftar Sparepart NON-KRITIKAL (Bagian 2/2)', tier: 'NON-KRITIKAL', list: nonCriticalParts.slice(6) },
  ];

  partPages.forEach((pg) => {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(s, `BAB 4 · MANAJEMEN SPAREPART (${pg.tier})`, pg.title, slideNo);

    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Kode Part', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Nama & Spesifikasi Komponen', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Bagian', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Min Stok', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Umur Pakai', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Gejala Aus & Tindakan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...pg.list.map((sp, rIdx) => [
        {
          text: `${sp.partCode}\n[${sp.criticality}]`,
          options: {
            bold: true,
            color: sp.criticality === 'KRITIKAL' ? C.red : C.cyan,
            fill: { color: rIdx % 2 ? C.bgLight : C.white },
          },
        },
        { text: `${sp.partName}\n(${sp.technicalSpec})`, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.section, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: `${sp.minStock}\n(${sp.leadTime})`, options: { bold: true, fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: sp.estimatedLife, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
        { text: `${sp.wearSymptom}\n-> ${sp.replacementAction}`, options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } } },
      ]),
    ];

    s.addTable(rows, {
      x: 0.45,
      y: 0.98,
      w: 12.43,
      colW: [1.35, 3.25, 1.55, 1.35, 1.25, 3.68],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 8.5,
      margin: [4, 5, 4, 5],
      valign: 'middle',
    });
  });

  // =========================================================================
  // BAB 5: PANDUAN TROUBLESHOOTING AWAL S/D AKHIR (3 Kasus per Slide)
  // =========================================================================
  for (let i = 0; i < JSM_TROUBLESHOOTING.length; i += 3) {
    slideNo++;
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'BAB 5 · PANDUAN TROUBLESHOOTING (AWAL S/D PRODUK JADI)',
      `Penanganan Gangguan Proses Cylinder Mould (${i + 1} – ${Math.min(i + 3, JSM_TROUBLESHOOTING.length)} dari ${JSM_TROUBLESHOOTING.length})`,
      slideNo
    );

    const chunk = JSM_TROUBLESHOOTING.slice(i, i + 3);
    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Stasiun & Level', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Gejala / Masalah Lapangan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Akar Penyebab (Root Cause)', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: 'Tindakan Korektif & Pencegahan', options: { bold: true, fill: { color: C.navy }, color: C.white } },
      ],
      ...chunk.map((tr, rIdx) => [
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
            tr.immediateActions.map((ia) => `-> ${ia}`).join('\n') +
            `\n[Cegah: ${tr.preventiveMeasures}]`,
          options: { fill: { color: rIdx % 2 ? C.bgLight : C.white } },
        },
      ]),
    ];

    s.addTable(rows, {
      x: 0.45,
      y: 0.98,
      w: 12.43,
      colW: [2.1, 2.55, 3.65, 4.13],
      border: { pt: 0.75, color: C.border },
      fontFace: 'Calibri',
      fontSize: 8.6,
      margin: [5, 6, 5, 6],
      valign: 'top',
    });
  }

  return pptx;
}

export async function downloadJsmManualPptxClient(): Promise<void> {
  const browserResolver: JsmImageResolver = async (url: string) => {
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

  const pptx = await buildJsmManualPptx(browserResolver);
  await pptx.writeFile({
    fileName: 'Manual_Book_PM_JSM_54X11320012_Cylinder_Mould.pptx',
  });
}
