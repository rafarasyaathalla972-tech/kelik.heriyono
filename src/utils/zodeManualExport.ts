import PptxGenJS from 'pptxgenjs';
import { ZODE_MANUAL_CHAPTERS, ZODE_MANUAL_META, ZODE_MANUAL_STATS } from '../data/zodeManualData';
import type { ManualChapter, ManualSection, ManualDiagram, ManualTable } from '../data/zodeManualTypes';

const THEME = {
  navy: '0F172A',
  navyMid: '1E293B',
  blue: '1D4ED8',
  cyan: '0284C7',
  amber: 'D97706',
  gold: 'F59E0B',
  red: 'DC2626',
  emerald: '059669',
  slateDark: '334155',
  slate: '64748B',
  slateLight: 'CBD5E1',
  bgLight: 'F8FAFC',
  white: 'FFFFFF'
};

export type ImageResolver = (imageUrl: string) => Promise<string | null> | string | null;

function cleanText(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function addChromeFooter(
  slide: PptxGenJS.Slide,
  chapterLabel: string,
  pageNum: number
) {
  slide.addShape('rect', {
    x: 0,
    y: 7.12,
    w: 13.333,
    h: 0.38,
    fill: { color: THEME.navy }
  });
  slide.addText(
    `ZODE V-FOLD MANUAL (EDISI BAHASA INDONESIA)  |  ${chapterLabel}`,
    {
      x: 0.45,
      y: 7.16,
      w: 10.2,
      h: 0.28,
      fontSize: 9,
      color: 'CBD5E1',
      fontFace: 'Arial'
    }
  );
  slide.addText(`Hal. ${pageNum}`, {
    x: 11.4,
    y: 7.16,
    w: 1.48,
    h: 0.28,
    fontSize: 9,
    bold: true,
    color: THEME.gold,
    align: 'right',
    fontFace: 'Arial'
  });
}

function addSlideHeader(
  slide: PptxGenJS.Slide,
  badge: string,
  title: string,
  subtitle: string
) {
  slide.background = { color: THEME.bgLight };
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.92,
    fill: { color: THEME.navy }
  });
  slide.addShape('rect', {
    x: 0,
    y: 0.92,
    w: 13.333,
    h: 0.05,
    fill: { color: THEME.cyan }
  });

  // Section badge
  slide.addShape('roundRect', {
    x: 0.45,
    y: 0.16,
    w: 1.55,
    h: 0.32,
    fill: { color: THEME.cyan },
    rectRadius: 0.05
  });
  slide.addText(badge, {
    x: 0.45,
    y: 0.18,
    w: 1.55,
    h: 0.28,
    fontSize: 10,
    bold: true,
    color: THEME.white,
    align: 'center',
    fontFace: 'Arial'
  });

  slide.addText(title, {
    x: 2.15,
    y: 0.12,
    w: 10.7,
    h: 0.42,
    fontSize: 17,
    bold: true,
    color: THEME.white,
    fontFace: 'Arial'
  });

  slide.addText(subtitle, {
    x: 0.45,
    y: 0.56,
    w: 12.4,
    h: 0.3,
    fontSize: 10,
    color: '94A3B8',
    fontFace: 'Arial'
  });
}

export async function buildZodeManualPptx(resolveImage: ImageResolver): Promise<PptxGenJS> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.title = ZODE_MANUAL_META.documentTitle;
  pptx.subject = ZODE_MANUAL_META.machineTitle;
  pptx.author = ZODE_MANUAL_META.companyName;
  pptx.company = 'PT. Panca Usahatama Paramita & Liuzhou Zode Machinery';

  let pageNum = 1;

  // 1. COVER SLIDE
  const cover = pptx.addSlide();
  cover.background = { color: THEME.navy };
  cover.addShape('rect', { x: 0, y: 0, w: 0.28, h: 7.5, fill: { color: THEME.cyan } });
  cover.addShape('rect', { x: 0.28, y: 0, w: 0.08, h: 7.5, fill: { color: THEME.gold } });

  cover.addText('BUKU PANDUAN RESMI PENGOPERASIAN & PERAWATAN', {
    x: 0.75,
    y: 0.55,
    w: 7.2,
    h: 0.35,
    fontSize: 12,
    bold: true,
    color: THEME.gold,
    fontFace: 'Arial'
  });

  cover.addText(ZODE_MANUAL_META.machineTitle, {
    x: 0.75,
    y: 0.95,
    w: 7.1,
    h: 1.55,
    fontSize: 27,
    bold: true,
    color: THEME.white,
    fontFace: 'Arial'
  });

  cover.addText(
    `${ZODE_MANUAL_META.machineSubtitle}\nEdisi Lengkap Bahasa Indonesia — Terjemahan Menyeluruh 120 Halaman (Teks, Tabel HMI, I/O PLC, Diagnostik & Gambar Teknis)`,
    {
      x: 0.75,
      y: 2.55,
      w: 7.0,
      h: 1.05,
      fontSize: 13,
      color: 'CBD5E1',
      fontFace: 'Arial'
    }
  );

  // Metrics strip
  cover.addShape('roundRect', {
    x: 0.75,
    y: 3.9,
    w: 6.9,
    h: 1.05,
    fill: { color: THEME.navyMid },
    line: { color: '334155', width: 1 },
    rectRadius: 0.08
  });
  cover.addText(
    `${ZODE_MANUAL_STATS.totalChapters} Bab Utama   |   ${ZODE_MANUAL_STATS.totalSections} Sub-Bab & Prosedur   |   34 Gambar & Diagram Teranotasi\nSumber Asli: 120 Halaman Manual Pabrikan ZODE Machinery`,
    {
      x: 0.95,
      y: 4.08,
      w: 6.5,
      h: 0.72,
      fontSize: 11.5,
      bold: true,
      color: 'E2E8F0',
      fontFace: 'Arial'
    }
  );

  cover.addText(
    `${ZODE_MANUAL_META.companyName}\n${ZODE_MANUAL_META.address}\nTel/Fax: ${ZODE_MANUAL_META.telFax}  |  Web: ${ZODE_MANUAL_META.website}`,
    {
      x: 0.75,
      y: 5.55,
      w: 7.2,
      h: 1.15,
      fontSize: 10.5,
      color: '94A3B8',
      fontFace: 'Arial'
    }
  );

  const coverImgData = await resolveImage(ZODE_MANUAL_META.coverImage);
  if (coverImgData) {
    cover.addShape('roundRect', {
      x: 8.0,
      y: 0.85,
      w: 4.9,
      h: 5.75,
      fill: { color: THEME.white },
      rectRadius: 0.12
    });
    cover.addImage({
      data: coverImgData,
      x: 8.12,
      y: 1.1,
      w: 4.66,
      h: 4.65,
      sizing: { type: 'contain', w: 4.66, h: 4.65 }
    });
    cover.addText('Tampak 3D Unit Mesin Lipat Tisu V-Fold ZODE', {
      x: 8.1,
      y: 5.95,
      w: 4.7,
      h: 0.45,
      fontSize: 10,
      bold: true,
      color: THEME.navy,
      align: 'center',
      fontFace: 'Arial'
    });
  }

  // 2. DAFTAR ISI SLIDE
  pageNum++;
  const toc = pptx.addSlide();
  addSlideHeader(
    toc,
    'DAFTAR ISI',
    'Struktur Lengkap Buku Panduan ZODE V-Fold',
    'Seluruh bab diterjemahkan lengkap & mudah dipahami oleh operator, mekanik, dan kepala unit'
  );

  ZODE_MANUAL_CHAPTERS.forEach((ch, idx) => {
    const col = idx < 4 ? 0 : 1;
    const row = idx < 4 ? idx : idx - 4;
    const bx = col === 0 ? 0.45 : 6.78;
    const by = 1.2 + row * 1.42;

    toc.addShape('roundRect', {
      x: bx,
      y: by,
      w: 6.1,
      h: 1.25,
      fill: { color: THEME.white },
      line: { color: THEME.slateLight, width: 1 },
      rectRadius: 0.08
    });
    toc.addShape('rect', {
      x: bx,
      y: by,
      w: 0.12,
      h: 1.25,
      fill: { color: col === 0 ? THEME.cyan : THEME.amber }
    });
    toc.addText(`${ch.numberLabel}: ${ch.title}`, {
      x: bx + 0.25,
      y: by + 0.1,
      w: 5.7,
      h: 0.42,
      fontSize: 12,
      bold: true,
      color: THEME.navy,
      fontFace: 'Arial'
    });
    toc.addText(
      `${ch.subtitle}\nCakupan: ${ch.sections.length} Bagian  |  Sumber: ${ch.sourcePages}`,
      {
        x: bx + 0.25,
        y: by + 0.56,
        w: 5.7,
        h: 0.58,
        fontSize: 9.5,
        color: THEME.slate,
        fontFace: 'Arial'
      }
    );
  });
  addChromeFooter(toc, 'Daftar Isi Lengkap', pageNum);

  // 3. CHAPTER & SECTION SLIDES
  for (const chapter of ZODE_MANUAL_CHAPTERS) {
    // Chapter Divider Slide
    pageNum++;
    const divSlide = pptx.addSlide();
    divSlide.background = { color: THEME.navy };
    divSlide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.16, fill: { color: THEME.gold } });

    divSlide.addText(chapter.numberLabel, {
      x: 0.85,
      y: 1.35,
      w: 4.0,
      h: 0.5,
      fontSize: 18,
      bold: true,
      color: THEME.gold,
      fontFace: 'Arial'
    });
    divSlide.addText(chapter.title, {
      x: 0.85,
      y: 1.9,
      w: 11.5,
      h: 1.25,
      fontSize: 32,
      bold: true,
      color: THEME.white,
      fontFace: 'Arial'
    });
    divSlide.addText(`${chapter.subtitle}\nReferensi Halaman Asli: ${chapter.sourcePages}`, {
      x: 0.85,
      y: 3.3,
      w: 11.5,
      h: 0.85,
      fontSize: 14,
      color: 'CBD5E1',
      fontFace: 'Arial'
    });

    const secSummary = chapter.sections.map((s) => `${s.code}  ${s.title}`).join('\n');
    divSlide.addShape('roundRect', {
      x: 0.85,
      y: 4.35,
      w: 11.5,
      h: 2.35,
      fill: { color: THEME.navyMid },
      line: { color: '334155', width: 1 },
      rectRadius: 0.1
    });
    divSlide.addText(secSummary, {
      x: 1.15,
      y: 4.5,
      w: 10.9,
      h: 2.05,
      fontSize: 10.5,
      color: 'E2E8F0',
      fontFace: 'Arial',
      valign: 'top'
    });
    addChromeFooter(divSlide, `${chapter.numberLabel} — ${chapter.title}`, pageNum);

    // Render Each Section
    for (const section of chapter.sections) {
      await renderSectionSlides(pptx, chapter, section, resolveImage, () => {
        pageNum++;
        return pageNum;
      });
    }
  }

  return pptx;
}

async function renderSectionSlides(
  pptx: PptxGenJS,
  chapter: ManualChapter,
  section: ManualSection,
  resolveImage: ImageResolver,
  nextPage: () => number
) {
  const chLabel = `${chapter.numberLabel} (${section.code})`;
  const textPoints: string[] = [];

  if (section.summary) textPoints.push(section.summary);
  section.paragraphs?.forEach((p) => textPoints.push(cleanText(p)));
  section.bullets?.forEach((b) => textPoints.push(`• ${cleanText(b)}`));
  section.steps?.forEach((s) => textPoints.push(`▸ ${cleanText(s)}`));

  if (section.callouts) {
    for (const c of section.callouts) {
      textPoints.push(`[${c.level.toUpperCase()}: ${c.title}]`);
      c.items.forEach((it) => textPoints.push(`  ! ${cleanText(it)}`));
    }
  }

  // Pair primary diagram with first text chunk if available
  const diagrams = section.diagrams || [];
  const primaryDiagram: ManualDiagram | undefined = diagrams[0];
  const extraDiagrams = diagrams.slice(1);

  const chunks = chunkArray(textPoints, primaryDiagram ? 6 : 8);
  if (chunks.length === 0) chunks.push([section.title]);

  for (let ci = 0; ci < chunks.length; ci++) {
    const pNum = nextPage();
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      `PASAL ${section.code}`,
      `${section.title}${chunks.length > 1 ? ` (Bagian ${ci + 1}/${chunks.length})` : ''}`,
      `${chapter.numberLabel}: ${chapter.title}  |  Sumber: ${section.sourcePages}`
    );

    const hasPrimaryImageOnThisSlide = ci === 0 && primaryDiagram;
    const textW = hasPrimaryImageOnThisSlide ? 6.45 : 12.4;

    slide.addShape('roundRect', {
      x: 0.45,
      y: 1.15,
      w: textW,
      h: 5.75,
      fill: { color: THEME.white },
      line: { color: THEME.slateLight, width: 1 },
      rectRadius: 0.08
    });

    slide.addText(chunks[ci].join('\n\n'), {
      x: 0.68,
      y: 1.32,
      w: textW - 0.45,
      h: 5.4,
      fontSize: 11,
      color: THEME.navy,
      fontFace: 'Arial',
      valign: 'top',
      paraSpaceAfter: 6
    });

    if (hasPrimaryImageOnThisSlide && primaryDiagram) {
      await placeDiagramBox(slide, primaryDiagram, 7.12, 1.15, 5.75, 5.75, resolveImage);
    }

    addChromeFooter(slide, chLabel, pNum);
  }

  // Render additional diagrams (up to 2 per slide or 1 large per slide)
  for (const diag of extraDiagrams) {
    const pNum = nextPage();
    const dSlide = pptx.addSlide();
    addSlideHeader(
      dSlide,
      diag.figureNumber.toUpperCase(),
      diag.title,
      `Lampiran Gambar & Terjemahan Bagian ${section.code}: ${section.title}`
    );

    await placeDiagramBox(dSlide, diag, 0.45, 1.15, 8.35, 5.75, resolveImage);

    // Annotations legend box on right
    dSlide.addShape('roundRect', {
      x: 9.0,
      y: 1.15,
      w: 3.88,
      h: 5.75,
      fill: { color: THEME.white },
      line: { color: THEME.slateLight, width: 1 },
      rectRadius: 0.08
    });
    dSlide.addText('Keterangan Label & Legenda Gambar', {
      x: 9.2,
      y: 1.3,
      w: 3.48,
      h: 0.35,
      fontSize: 12,
      bold: true,
      color: THEME.blue,
      fontFace: 'Arial'
    });
    const legendText = (diag.annotations || [])
      .map((a) => `• ${a.label}:\n   ${a.meaning}`)
      .join('\n\n');
    dSlide.addText(legendText || diag.caption, {
      x: 9.2,
      y: 1.72,
      w: 3.48,
      h: 5.0,
      fontSize: 10.5,
      color: THEME.navy,
      fontFace: 'Arial',
      valign: 'top'
    });

    addChromeFooter(dSlide, `${chLabel} — ${diag.figureNumber}`, pNum);
  }

  // Render Tables (auto-chunked every 8 data rows per slide)
  if (section.tables) {
    for (const tbl of section.tables) {
      await renderTableSlides(pptx, tbl, chapter, section, chLabel, nextPage);
    }
  }
}

async function placeDiagramBox(
  slide: PptxGenJS.Slide,
  diag: ManualDiagram,
  x: number,
  y: number,
  w: number,
  h: number,
  resolveImage: ImageResolver
) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    fill: { color: THEME.white },
    line: { color: THEME.slateLight, width: 1 },
    rectRadius: 0.08
  });

  const imgData = await resolveImage(diag.imageUrl);
  if (imgData) {
    slide.addImage({
      data: imgData,
      x: x + 0.14,
      y: y + 0.14,
      w: w - 0.28,
      h: h - 1.15,
      sizing: { type: 'contain', w: w - 0.28, h: h - 1.15 }
    });
  } else {
    slide.addText(`[Gambar: ${diag.title}]`, {
      x: x + 0.2,
      y: y + h * 0.4,
      w: w - 0.4,
      h: 0.5,
      align: 'center',
      color: THEME.slate
    });
  }

  slide.addShape('rect', {
    x: x + 0.1,
    y: y + h - 0.92,
    w: w - 0.2,
    h: 0.82,
    fill: { color: THEME.bgLight }
  });
  slide.addText(`${diag.figureNumber} — ${diag.title}\n${diag.caption}`, {
    x: x + 0.2,
    y: y + h - 0.88,
    w: w - 0.4,
    h: 0.74,
    fontSize: 9,
    color: THEME.slateDark,
    fontFace: 'Arial',
    valign: 'top'
  });
}

async function renderTableSlides(
  pptx: PptxGenJS,
  tbl: ManualTable,
  chapter: ManualChapter,
  section: ManualSection,
  chLabel: string,
  nextPage: () => number
) {
  const rowChunks = chunkArray(tbl.rows, 8);
  const colCount = tbl.headers.length;
  const totalW = 12.43;
  const colWidths =
    colCount === 2
      ? [3.4, 9.03]
      : colCount === 3
      ? [3.4, 4.1, 4.93]
      : colCount === 4
      ? [1.15, 3.1, 3.6, 4.58]
      : Array(colCount).fill(totalW / colCount);

  for (let i = 0; i < rowChunks.length; i++) {
    const pNum = nextPage();
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      `TABEL ${section.code}`,
      `${tbl.title}${rowChunks.length > 1 ? ` (${i + 1}/${rowChunks.length})` : ''}`,
      `${chapter.numberLabel}: ${section.title}`
    );

    const pptxRows: PptxGenJS.TableRow[] = [
      tbl.headers.map((h) => ({
        text: h,
        options: {
          bold: true,
          fontSize: 9.5,
          color: THEME.white,
          fill: { color: THEME.navy },
          valign: 'middle' as const
        }
      })),
      ...rowChunks[i].map((r, rIdx) =>
        r.map((cell) => ({
          text: cell,
          options: {
            fontSize: 8.8,
            color: THEME.navy,
            fill: { color: rIdx % 2 === 0 ? THEME.white : 'F1F5F9' },
            valign: 'middle' as const
          }
        }))
      )
    ];

    slide.addTable(pptxRows, {
      x: 0.45,
      y: 1.15,
      w: totalW,
      colW: colWidths,
      border: { type: 'solid', color: THEME.slateLight, pt: 0.75 },
      margin: [5, 7, 5, 7],
      autoPage: false
    });

    if (tbl.note && i === rowChunks.length - 1) {
      slide.addText(`Catatan: ${tbl.note}`, {
        x: 0.45,
        y: 6.62,
        w: 12.43,
        h: 0.4,
        fontSize: 8.8,
        italic: true,
        color: THEME.slateDark,
        fontFace: 'Arial'
      });
    }

    addChromeFooter(slide, chLabel, pNum);
  }
}

export async function downloadZodeManualPptxClient(): Promise<void> {
  const resolveBrowserImage: ImageResolver = async (url) => {
    try {
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const blob = await resp.blob();
      return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  };
  const pptx = await buildZodeManualPptx(resolveBrowserImage);
  await pptx.writeFile({
    fileName: 'Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pptx'
  });
}
