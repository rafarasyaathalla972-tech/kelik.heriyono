import React, { useState, useMemo } from 'react';
import {
  X,
  BookOpen,
  FileDown,
  Presentation,
  Search,
  ZoomIn,
  ChevronRight,
  AlertTriangle,
  ShieldAlert,
  Info,
  CheckCircle2,
  Eye,
  FileText,
  ArrowLeft,
  ArrowRight,
  Image as ImageIcon
} from 'lucide-react';
import {
  ZODE_MANUAL_CHAPTERS,
  ZODE_MANUAL_META,
  ZODE_MANUAL_STATS
} from '../data/zodeManualData';
import type { ManualCallout, ManualDiagram } from '../data/zodeManualTypes';
import { downloadZodeManualPptxClient } from '../utils/zodeManualExport';

interface ZodeManualModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ZodeManualModal: React.FC<ZodeManualModalProps> = ({ isOpen, onClose }) => {
  const [activeChapterId, setActiveChapterId] = useState<string>(ZODE_MANUAL_CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'reader' | 'pdf-preview'>('reader');
  const [zoomedDiagram, setZoomedDiagram] = useState<ManualDiagram | null>(null);
  const [isExportingPptx, setIsExportingPptx] = useState<boolean>(false);

  const activeChapterIndex = useMemo(
    () => Math.max(0, ZODE_MANUAL_CHAPTERS.findIndex((c) => c.id === activeChapterId)),
    [activeChapterId]
  );

  const activeChapter = ZODE_MANUAL_CHAPTERS[activeChapterIndex] || ZODE_MANUAL_CHAPTERS[0];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const hits: {
      chapterId: string;
      chapterLabel: string;
      sectionId: string;
      sectionCode: string;
      sectionTitle: string;
      snippet: string;
    }[] = [];

    for (const ch of ZODE_MANUAL_CHAPTERS) {
      for (const sec of ch.sections) {
        const hay = [
          sec.code,
          sec.title,
          sec.summary,
          ...(sec.paragraphs || []),
          ...(sec.bullets || []),
          ...(sec.steps || []),
          ...(sec.tables?.flatMap((t) => [t.title, ...t.headers, ...t.rows.flat()]) || []),
          ...(sec.diagrams?.flatMap((d) => [d.title, d.caption, ...(d.annotations || []).map((a) => `${a.label} ${a.meaning}`)]) || [])
        ]
          .join(' ')
          .toLowerCase();

        if (hay.includes(q)) {
          const idx = hay.indexOf(q);
          const start = Math.max(0, idx - 40);
          const snippet = hay.slice(start, start + 140);
          hits.push({
            chapterId: ch.id,
            chapterLabel: ch.numberLabel,
            sectionId: sec.id,
            sectionCode: sec.code,
            sectionTitle: sec.title,
            snippet: `...${snippet}...`
          });
        }
      }
    }
    return hits;
  }, [searchQuery]);

  if (!isOpen) return null;

  const handleSelectSearchResult = (chapterId: string, sectionId: string) => {
    setActiveChapterId(chapterId);
    setViewMode('reader');
    setSearchQuery('');
    setTimeout(() => {
      const el = document.getElementById(`manual-sec-${sectionId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleDownloadPptxFallback = async () => {
    setIsExportingPptx(true);
    try {
      await downloadZodeManualPptxClient();
    } finally {
      setIsExportingPptx(false);
    }
  };

  const renderCallout = (c: ManualCallout, idx: number) => {
    const styles =
      c.level === 'danger'
        ? {
            wrap: 'bg-red-50 border-red-200 text-red-950',
            badge: 'text-red-700',
            Icon: ShieldAlert
          }
        : c.level === 'warning'
        ? {
            wrap: 'bg-amber-50 border-amber-200 text-amber-950',
            badge: 'text-amber-800',
            Icon: AlertTriangle
          }
        : c.level === 'tip'
        ? {
            wrap: 'bg-emerald-50 border-emerald-200 text-emerald-950',
            badge: 'text-emerald-800',
            Icon: CheckCircle2
          }
        : {
            wrap: 'bg-sky-50 border-sky-200 text-slate-900',
            badge: 'text-sky-800',
            Icon: Info
          };

    const Icon = styles.Icon;
    return (
      <div key={idx} className={`rounded-lg border p-4 my-3 ${styles.wrap}`}>
        <div className={`flex items-center gap-2 font-bold text-sm mb-1.5 ${styles.badge}`}>
          <Icon className="w-4 h-4 shrink-0" />
          <span>{c.title}</span>
        </div>
        <ul className="space-y-1.5 text-sm leading-relaxed pl-5 list-disc">
          {c.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white text-slate-900 w-full max-w-[1440px] h-[94vh] rounded-xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-slate-900 text-white px-4 sm:px-6 py-3 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 shrink-0">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sky-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg leading-tight text-white">
                Buku Panduan Resmi Mesin Lipat V Otomatis ZODE (Edisi Bahasa Indonesia)
              </h2>
              <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                {ZODE_MANUAL_META.companyName} &middot; {ZODE_MANUAL_STATS.totalChapters} Bab &middot;{' '}
                {ZODE_MANUAL_STATS.totalSections} Sub-Bab &middot; {ZODE_MANUAL_STATS.totalDiagrams} Gambar Teranotasi &middot;{' '}
                {ZODE_MANUAL_STATS.sourcePages} Halaman Lengkap
              </p>
            </div>
          </div>

          {/* Action Buttons: Ready-to-Open PDF & PPTX */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'reader' ? 'pdf-preview' : 'reader')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                viewMode === 'pdf-preview'
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border-slate-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{viewMode === 'pdf-preview' ? 'Kembali ke Mode Baca Interaktif' : 'Buka Dokumen PDF'}</span>
            </button>

            <a
              href={ZODE_MANUAL_META.pdfDownloadUrl}
              download="Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pdf"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white border border-rose-500 transition-colors"
              title="Unduh file PDF Bahasa Indonesia lengkap yang langsung siap dibuka tanpa perlu edit"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Unduh PDF Lengkap</span>
            </a>

            <a
              href={ZODE_MANUAL_META.pptxDownloadUrl}
              download="Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pptx"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 border border-amber-400 transition-colors"
              title="Unduh file PowerPoint (.pptx) Bahasa Indonesia siap presentasi tanpa perlu edit"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Unduh PowerPoint (.pptx)</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadPptxFallback}
              disabled={isExportingPptx}
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors disabled:opacity-60"
              title="Bangun ulang file PowerPoint langsung di browser"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>{isExportingPptx ? 'Menyusun...' : 'Buat Ulang PPTX'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="ml-1 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              aria-label="Tutup Buku Panduan"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Body */}
        {viewMode === 'pdf-preview' ? (
          <div className="flex-1 bg-slate-200 flex flex-col overflow-hidden">
            <div className="bg-slate-100 border-b border-slate-300 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
              <span>
                Pratinjau Dokumen PDF Resmi (Bahasa Indonesia Lengkap) &mdash; Siap cetak & dibaca langsung tanpa pengeditan.
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={ZODE_MANUAL_META.pdfDownloadUrl}
                  download="Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pdf"
                  className="text-sky-700 hover:underline font-semibold"
                >
                  Simpan PDF ke Perangkat
                </a>
                <span className="text-slate-400">&middot;</span>
                <a
                  href={ZODE_MANUAL_META.originalPdfUrl}
                  download="MANUAL_BOOK_ZODE_FOLDING_ASLI.pdf"
                  className="text-slate-600 hover:underline"
                >
                  Unduh PDF Asli Pabrikan (EN/ZH)
                </a>
              </div>
            </div>
            <iframe
              src={ZODE_MANUAL_META.pdfDownloadUrl}
              title="Pratinjau Buku Panduan ZODE Bahasa Indonesia PDF"
              className="flex-1 w-full border-0"
            />
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Chapter Navigation */}
            <aside className="w-full md:w-72 lg:w-80 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col shrink-0 max-h-60 md:max-h-none overflow-hidden">
              <div className="p-3 border-b border-slate-200 bg-white">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari HMI, kode I/O, masalah, pelumas..."
                    className="w-full pl-9 pr-7 py-2 text-xs bg-slate-100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 placeholder:text-slate-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
                {searchResults ? (
                  <div>
                    <p className="px-2 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                      Hasil Pencarian ({searchResults.length})
                    </p>
                    {searchResults.length === 0 ? (
                      <p className="px-2 py-4 text-xs text-slate-500">
                        Kata kunci &ldquo;{searchQuery}&rdquo; tidak ditemukan. Coba istilah lain seperti <em>pisau</em>, <em>0X00</em>, <em>emboss</em>, atau <em>lem</em>.
                      </p>
                    ) : (
                      searchResults.map((hit) => (
                        <button
                          key={`${hit.chapterId}-${hit.sectionId}`}
                          type="button"
                          onClick={() => handleSelectSearchResult(hit.chapterId, hit.sectionId)}
                          className="w-full text-left p-2.5 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 transition-colors mb-1"
                        >
                          <div className="text-[11px] font-bold text-sky-700">
                            {hit.chapterLabel} &middot; {hit.sectionCode}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 line-clamp-1">
                            {hit.sectionTitle}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                            {hit.snippet}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                ) : (
                  ZODE_MANUAL_CHAPTERS.map((ch) => {
                    const isActive = ch.id === activeChapter.id;
                    return (
                      <div key={ch.id} className="mb-1">
                        <button
                          type="button"
                          onClick={() => setActiveChapterId(ch.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2 ${
                            isActive
                              ? 'bg-slate-900 text-white shadow-sm'
                              : 'hover:bg-slate-200/70 text-slate-800'
                          }`}
                        >
                          <div>
                            <div
                              className={`text-[11px] font-bold tracking-wide uppercase ${
                                isActive ? 'text-amber-300' : 'text-sky-700'
                              }`}
                            >
                              {ch.numberLabel} &middot; {ch.sections.length} Bagian
                            </div>
                            <div className="text-xs font-semibold leading-snug mt-0.5">
                              {ch.title}
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                              isActive ? 'rotate-90 text-amber-300' : 'text-slate-400'
                            }`}
                          />
                        </button>

                        {isActive && (
                          <div className="mt-1 ml-2 pl-2 border-l border-slate-300 space-y-0.5">
                            {ch.sections.map((sec) => (
                              <a
                                key={sec.id}
                                href={`#manual-sec-${sec.id}`}
                                className="block px-2.5 py-1.5 rounded text-xs text-slate-600 hover:text-slate-950 hover:bg-white transition-colors truncate"
                              >
                                <span className="font-mono font-semibold text-sky-700 mr-1.5">
                                  {sec.code}
                                </span>
                                {sec.title}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Main Document Reading Canvas */}
            <main className="flex-1 overflow-y-auto bg-slate-100/70 p-4 sm:p-6 lg:p-8">
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Chapter Hero Card */}
                <div className="bg-slate-900 text-white rounded-xl p-5 sm:p-6 shadow-sm border border-slate-800">
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    {activeChapter.numberLabel} &middot; Sumber {activeChapter.sourcePages}
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold mt-1 text-white">
                    {activeChapter.title}
                  </h1>
                  <p className="text-sm text-slate-300 mt-1.5">{activeChapter.subtitle}</p>
                </div>

                {/* Chapter Sections */}
                {activeChapter.sections.map((sec) => (
                  <section
                    key={sec.id}
                    id={`manual-sec-${sec.id}`}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 scroll-mt-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        <span className="font-mono text-sky-700 mr-2">{sec.code}</span>
                        {sec.title}
                      </h3>
                      <span className="text-xs text-slate-500 font-mono tabular-nums">
                        {sec.sourcePages}
                      </span>
                    </div>

                    {sec.summary && (
                      <p className="mt-3 text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-3.5 border border-slate-200/80">
                        {sec.summary}
                      </p>
                    )}

                    {sec.paragraphs && (
                      <div className="mt-3 space-y-2.5 text-sm text-slate-800 leading-relaxed">
                        {sec.paragraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                    )}

                    {sec.callouts && sec.callouts.map((c, i) => renderCallout(c, i))}

                    {sec.bullets && (
                      <ul className="mt-3 space-y-2 text-sm text-slate-800 leading-relaxed list-disc pl-5">
                        {sec.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}

                    {sec.steps && (
                      <div className="mt-3 space-y-2">
                        {sec.steps.map((step, i) => (
                          <div
                            key={i}
                            className="text-sm text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5"
                          >
                            {step}
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.tables &&
                      sec.tables.map((tbl, tIdx) => (
                        <div key={tIdx} className="mt-5">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-2">
                            {tbl.title}
                          </h4>
                          <div className="overflow-x-auto rounded-lg border border-slate-200">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                              <thead>
                                <tr className="bg-slate-900 text-white">
                                  {tbl.headers.map((h, hIdx) => (
                                    <th key={hIdx} className="py-2.5 px-3 font-semibold whitespace-nowrap">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {tbl.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`py-2 px-3 align-top text-slate-800 tabular-nums ${
                                          cIdx === 0 ? 'font-semibold text-slate-900' : ''
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          {tbl.note && (
                            <p className="mt-1.5 text-xs text-slate-500 italic">
                              Catatan: {tbl.note}
                            </p>
                          )}
                        </div>
                      ))}

                    {sec.diagrams && (
                      <div className="mt-5 grid grid-cols-1 gap-4">
                        {sec.diagrams.map((diag) => (
                          <figure
                            key={diag.id}
                            className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden"
                          >
                            <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                                <ImageIcon className="w-4 h-4 text-sky-700" />
                                <span>
                                  {diag.figureNumber}: {diag.title}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setZoomedDiagram(diag)}
                                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-sky-50 text-sky-700 border border-slate-300 text-xs font-semibold transition-colors"
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                                <span>Perbesar Gambar</span>
                              </button>
                            </div>
                            <div
                              onClick={() => setZoomedDiagram(diag)}
                              className="p-3 bg-white flex justify-center cursor-zoom-in"
                            >
                              <img
                                src={diag.imageUrl}
                                alt={diag.title}
                                className="max-h-[420px] w-auto object-contain rounded"
                                loading="lazy"
                              />
                            </div>
                            <figcaption className="p-3.5 border-t border-slate-200 space-y-2">
                              <p className="text-xs text-slate-700 font-medium">{diag.caption}</p>
                              {(diag.annotations || []).length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                                  {(diag.annotations || []).map((ann, aIdx) => (
                                    <div
                                      key={aIdx}
                                      className="text-xs bg-white border border-slate-200 rounded px-2.5 py-1.5"
                                    >
                                      <span className="font-semibold text-sky-800">{ann.label}:</span>{' '}
                                      <span className="text-slate-700">{ann.meaning}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </section>
                ))}

                {/* Chapter Prev/Next Navigation */}
                <div className="flex items-center justify-between pt-2 pb-6">
                  <button
                    type="button"
                    disabled={activeChapterIndex === 0}
                    onClick={() => {
                      if (activeChapterIndex > 0) {
                        setActiveChapterId(ZODE_MANUAL_CHAPTERS[activeChapterIndex - 1].id);
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Bab Sebelumnya</span>
                  </button>

                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {activeChapterIndex + 1} / {ZODE_MANUAL_CHAPTERS.length}
                  </span>

                  <button
                    type="button"
                    disabled={activeChapterIndex >= ZODE_MANUAL_CHAPTERS.length - 1}
                    onClick={() => {
                      if (activeChapterIndex < ZODE_MANUAL_CHAPTERS.length - 1) {
                        setActiveChapterId(ZODE_MANUAL_CHAPTERS[activeChapterIndex + 1].id);
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
                  >
                    <span>Bab Berikutnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </main>
          </div>
        )}
      </div>

      {/* Lightbox Zoomed Diagram Viewer */}
      {zoomedDiagram && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setZoomedDiagram(null)}
        >
          <div
            className="bg-white rounded-xl max-w-6xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between gap-2">
              <div className="text-sm font-bold">
                {zoomedDiagram.figureNumber} &mdash; {zoomedDiagram.title}
              </div>
              <button
                type="button"
                onClick={() => setZoomedDiagram(null)}
                className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 bg-slate-100 flex items-center justify-center">
              <img
                src={zoomedDiagram.imageUrl}
                alt={zoomedDiagram.title}
                className="max-w-full max-h-[70vh] object-contain bg-white p-2 rounded shadow"
              />
            </div>
            <div className="p-4 bg-white border-t border-slate-200 text-xs space-y-2 max-h-40 overflow-y-auto">
              <p className="font-semibold text-slate-800">{zoomedDiagram.caption}</p>
              <div className="flex flex-wrap gap-2">
                {(zoomedDiagram.annotations || []).map((ann, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1">
                    <span className="font-bold text-sky-800">{ann.label}:</span> {ann.meaning}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
