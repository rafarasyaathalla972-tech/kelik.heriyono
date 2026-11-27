import React, { useState, useMemo } from 'react';
import {
  X,
  PlayCircle,
  BookOpen,
  ClipboardCheck,
  Wrench,
  AlertTriangle,
  Eye,
  FileDown,
  Presentation,
  Search,
  ZoomIn,
  Loader2,
  CheckCircle2,
  ShieldAlert,
  FileText
} from 'lucide-react';
import {
  JSM_MANUAL_META,
  JSM_FOREWORD,
  JSM_SPECIFICATIONS,
  JSM_PROCESS_STAGES,
  JSM_SOPS,
  JSM_WORK_INSTRUCTIONS,
  JSM_SPAREPARTS,
  JSM_TROUBLESHOOTING,
  JSM_MANUAL_STATS
} from '../data/jsmManualData';
import { JsmCylinderAnimation } from './JsmCylinderAnimation';
import { downloadJsmManualPptxClient } from '../utils/jsmManualExport';

interface JsmManualModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalTab = 'animation' | 'manual' | 'sop-ik' | 'sparepart' | 'troubleshooting' | 'pdf-preview';

const PDF_FILENAME = 'Manual_Book_PM_JSM_54X11320012_Cylinder_Mould.pdf';
const PPTX_FILENAME = 'Manual_Book_PM_JSM_54X11320012_Cylinder_Mould.pptx';

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.style.display = 'none';
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 60000);
}

async function fetchBinaryWithProgress(
  urls: string[],
  expectedType: 'pdf' | 'pptx',
  onProgress?: (pct: number) => void
): Promise<Blob> {
  let lastError: Error | null = null;
  for (const url of urls) {
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status} saat mengakses ${url}`);
      }
      const cType = (resp.headers.get('content-type') || '').toLowerCase();
      if (cType.includes('text/html')) {
        throw new Error(`Respons server berupa HTML, bukan file ${expectedType.toUpperCase()}`);
      }

      const contentLength = Number(resp.headers.get('content-length') || 0);
      if (resp.body && contentLength > 0 && onProgress) {
        const reader = resp.body.getReader();
        const chunks: Uint8Array[] = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.length;
            onProgress(Math.min(99, Math.round((received / contentLength) * 100)));
          }
        }
        const mime =
          expectedType === 'pdf'
            ? 'application/pdf'
            : 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
        const merged = new Uint8Array(received);
        let offset = 0;
        for (const chunk of chunks) {
          merged.set(chunk, offset);
          offset += chunk.length;
        }
        onProgress(100);
        return new Blob([merged], { type: mime });
      }

      const rawBlob = await resp.blob();
      if (rawBlob.size < 5000) {
        throw new Error('Ukuran file tidak valid');
      }
      const mime =
        expectedType === 'pdf'
          ? 'application/pdf'
          : 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
      return new Blob([rawBlob], { type: mime });
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Gagal mengunduh file');
    }
  }
  throw lastError || new Error('Gagal mengunduh dokumen');
}

export const JsmManualModal: React.FC<JsmManualModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('animation');
  const [sopSubTab, setSopSubTab] = useState<'sop' | 'ik'>('sop');
  const [partFilter, setPartFilter] = useState<'ALL' | 'KRITIKAL' | 'NON-KRITIKAL'>('ALL');
  const [partSearch, setPartSearch] = useState<string>('');
  const [tsStageFilter, setTsStageFilter] = useState<string>('ALL');
  const [tsSearch, setTsSearch] = useState<string>('');
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [downloadingType, setDownloadingType] = useState<'pdf' | 'pptx' | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const filteredSpareparts = useMemo(() => {
    const q = partSearch.trim().toLowerCase();
    return JSM_SPAREPARTS.filter((sp) => {
      if (partFilter !== 'ALL' && sp.criticality !== partFilter) return false;
      if (!q) return true;
      return `${sp.partCode} ${sp.partName} ${sp.section} ${sp.technicalSpec} ${sp.wearSymptom}`
        .toLowerCase()
        .includes(q);
    });
  }, [partFilter, partSearch]);

  const tsStages = useMemo(
    () => Array.from(new Set(JSM_TROUBLESHOOTING.map((t) => t.stageName))),
    []
  );

  const filteredTroubleshooting = useMemo(() => {
    const q = tsSearch.trim().toLowerCase();
    return JSM_TROUBLESHOOTING.filter((tr) => {
      if (tsStageFilter !== 'ALL' && tr.stageName !== tsStageFilter) return false;
      if (!q) return true;
      return `${tr.stageName} ${tr.symptom} ${tr.rootCauses.join(' ')} ${tr.immediateActions.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [tsStageFilter, tsSearch]);

  if (!isOpen) return null;

  const handleDownloadPdf = async () => {
    if (downloadingType) return;
    setDownloadingType('pdf');
    setDownloadProgress(0);
    setNotice(null);
    try {
      const blob = await fetchBinaryWithProgress(
        [`/api/jsm-manual/download/pdf`, `/downloads/${PDF_FILENAME}`],
        'pdf',
        setDownloadProgress
      );
      triggerBlobDownload(blob, PDF_FILENAME);
      setNotice({ type: 'success', text: `Berhasil mengunduh ${PDF_FILENAME}` });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal mengunduh file PDF.',
      });
    } finally {
      setDownloadingType(null);
    }
  };

  const handleDownloadPptx = async () => {
    if (downloadingType) return;
    setDownloadingType('pptx');
    setDownloadProgress(0);
    setNotice(null);
    try {
      const blob = await fetchBinaryWithProgress(
        [`/api/jsm-manual/download/pptx`, `/downloads/${PPTX_FILENAME}`],
        'pptx',
        setDownloadProgress
      );
      triggerBlobDownload(blob, PPTX_FILENAME);
      setNotice({ type: 'success', text: `Berhasil mengunduh ${PPTX_FILENAME}` });
    } catch {
      try {
        await downloadJsmManualPptxClient();
        setNotice({ type: 'success', text: `Berhasil membuat & mengunduh ${PPTX_FILENAME}` });
      } catch (err) {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'Gagal mengunduh PowerPoint.',
        });
      }
    } finally {
      setDownloadingType(null);
    }
  };

  const tabs: { id: ModalTab; label: string; icon: React.ReactNode }[] = [
    { id: 'animation', label: 'Animasi Mesin Live', icon: <PlayCircle className="w-4 h-4" /> },
    { id: 'manual', label: 'Manual Book & Spek', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'sop-ik', label: 'SOP & Instruksi Kerja', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'sparepart', label: 'Sparepart Kritikal & Non-Kritikal', icon: <Wrench className="w-4 h-4" /> },
    { id: 'troubleshooting', label: 'Troubleshooting (Awal–Akhir)', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'pdf-preview', label: 'Pratinjau PDF Resmi', icon: <Eye className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-slate-950 border border-slate-800 w-full max-w-[1400px] h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Top Modal Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-emerald-400 font-bold tracking-wide">
              {JSM_MANUAL_META.companyName} · {JSM_MANUAL_META.documentCode} · Disahkan {JSM_MANUAL_META.approvedByTitle}
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white truncate">
              Manual Book PM JSM {JSM_MANUAL_META.machineModel} — Cylinder Mould ({JSM_MANUAL_META.machineOrigin})
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={!!downloadingType}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-rose-700 hover:bg-rose-600 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0"
              title="Unduh Dokumen Resmi PDF (Siap Buka Tanpa Edit)"
            >
              {downloadingType === 'pdf' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileDown className="w-3.5 h-3.5" />
              )}
              <span>
                {downloadingType === 'pdf' ? `Mengunduh (${downloadProgress}%)` : 'Unduh PDF'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPptx}
              disabled={!!downloadingType}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0"
              title="Unduh Dokumen Presentasi PowerPoint (.pptx)"
            >
              {downloadingType === 'pptx' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Presentation className="w-3.5 h-3.5" />
              )}
              <span>
                {downloadingType === 'pptx' ? `Mengunduh (${downloadProgress}%)` : 'Unduh PPTX'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Download Notice Strip */}
        {notice && (
          <div
            className={`px-6 py-2 text-xs font-semibold flex items-center justify-between border-b shrink-0 ${
              notice.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-700 text-emerald-200'
                : 'bg-red-950/90 border-red-700 text-red-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{notice.text}</span>
            </div>
            <button type="button" onClick={() => setNotice(null)} className="text-xs underline">
              Tutup
            </button>
          </div>
        )}

        {/* Top Module Tab Bar */}
        <div className="bg-slate-900/70 border-b border-slate-800 px-4 sm:px-6 flex items-center gap-1 overflow-x-auto shrink-0">
          {tabs.map((tb) => {
            const active = activeTab === tb.id;
            return (
              <button
                key={tb.id}
                type="button"
                onClick={() => setActiveTab(tb.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-emerald-400 text-emerald-300 bg-slate-800/50'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
              >
                {tb.icon}
                <span>{tb.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: LIVE ANIMATION */}
          {activeTab === 'animation' && <JsmCylinderAnimation />}

          {/* TAB 2: MANUAL BOOK & SPEK */}
          {activeTab === 'manual' && (
            <div className="space-y-6">
              {/* Official Photos + Foreword Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div
                      onClick={() =>
                        setZoomedPhoto({
                          src: JSM_MANUAL_META.badgePhotoUrl,
                          caption: 'Foto Cor Frame Asli JSM — Type 54X11320012 1/2 (Buatan Taiwan)',
                        })
                      }
                      className="relative group cursor-zoom-in rounded-lg overflow-hidden border border-slate-700"
                    >
                      <img
                        src={JSM_MANUAL_META.badgePhotoUrl}
                        alt="Plat Cor JSM Type 54X11320012 1/2"
                        className="w-full h-44 object-cover"
                      />
                      <div className="absolute bottom-2 right-2 bg-slate-950/80 text-white px-2 py-1 rounded text-[11px] flex items-center gap-1 opacity-85 group-hover:opacity-100">
                        <ZoomIn className="w-3 h-3" /> Perbesar
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-300 mt-2">
                      Foto 1 · Identitas Cor Resmi: Merek JSM Type 54X11320012 1/2
                    </p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div
                      onClick={() =>
                        setZoomedPhoto({
                          src: JSM_MANUAL_META.machinePhotoUrl,
                          caption: 'Unit Mesin Produksi Tisu JSM Cylinder Mould & Jumbo Roll PT. PUP',
                        })
                      }
                      className="relative group cursor-zoom-in rounded-lg overflow-hidden border border-slate-700"
                    >
                      <img
                        src={JSM_MANUAL_META.machinePhotoUrl}
                        alt="Unit Mesin JSM Cylinder Mould"
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute bottom-2 right-2 bg-slate-950/80 text-white px-2 py-1 rounded text-[11px] flex items-center gap-1 opacity-85 group-hover:opacity-100">
                        <ZoomIn className="w-3 h-3" /> Perbesar
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-300 mt-2">
                      Foto 2 · Fisik Unit Mesin PM JSM Cylinder Mould & Pope Reel Jumbo Roll
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="text-xs font-mono font-bold text-emerald-400">
                      PENGESAHAN RESMI KEPALA PABRIK · {JSM_MANUAL_META.documentCode}
                    </div>
                    <h3 className="text-lg font-extrabold text-white">{JSM_FOREWORD.heading}</h3>
                    <p className="text-xs font-bold text-sky-300">{JSM_FOREWORD.salutation}</p>
                    <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {JSM_FOREWORD.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4 border-t border-slate-800 text-xs">
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                      <div className="text-slate-400">Target Shift</div>
                      <div className="font-mono font-bold text-emerald-400 tabular-nums text-sm">
                        2.000 Kg / Shift
                      </div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                      <div className="text-slate-400">Total Prosedur</div>
                      <div className="font-mono font-bold text-white tabular-nums text-sm">
                        {JSM_MANUAL_STATS.totalSops} SOP · {JSM_MANUAL_STATS.totalWorkInstructions} IK
                      </div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 col-span-2 sm:col-span-1">
                      <div className="text-slate-400">Suku Cadang & Diagnosa</div>
                      <div className="font-mono font-bold text-amber-300 tabular-nums text-sm">
                        24 Part · {JSM_MANUAL_STATS.totalTroubleshootingCases} Kasus
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Specifications Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">
                    Tabel Spesifikasi Teknis Lengkap — JSM Type 54X11320012 1/2 (Cylinder Mould)
                  </h4>
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {JSM_SPECIFICATIONS.length} Parameter Baku
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">Bagian</th>
                        <th className="py-2.5 px-3 font-semibold">Parameter Teknis</th>
                        <th className="py-2.5 px-3 font-semibold">Nilai Standar</th>
                        <th className="py-2.5 px-3 font-semibold">Toleransi</th>
                        <th className="py-2.5 px-3 font-semibold">Catatan Operasional</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {JSM_SPECIFICATIONS.map((sp, i) => (
                        <tr key={i} className="hover:bg-slate-800/40">
                          <td className="py-2.5 px-3 font-semibold text-sky-300 whitespace-nowrap">
                            {sp.category}
                          </td>
                          <td className="py-2.5 px-3 font-medium text-white">{sp.parameter}</td>
                          <td className="py-2.5 px-3 font-mono font-bold text-emerald-300 tabular-nums">
                            {sp.standardValue}
                          </td>
                          <td className="py-2.5 px-3 text-slate-300">{sp.tolerance}</td>
                          <td className="py-2.5 px-3 text-slate-400">{sp.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 7 Process Stages Detailed Breakdown */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white">
                  Arsitektur & Mekanisme Kerja 7 Stasiun (Vat hingga Pope Reel)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {JSM_PROCESS_STAGES.map((st) => (
                    <div
                      key={st.id}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
                        <div>
                          <div className="text-[11px] font-mono font-bold text-emerald-400">
                            {st.code} · {st.zone}
                          </div>
                          <h5 className="text-sm font-bold text-white">{st.name}</h5>
                        </div>
                        <span className="text-[11px] text-slate-400 shrink-0">{st.picRole}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {st.functionSummary} {st.workingMechanism}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-[11px]">
                        {st.targetParameters.map((p, idx) => (
                          <div key={idx}>
                            <span className="text-slate-400">{p.label}: </span>
                            <span className="font-mono font-bold text-sky-300 tabular-nums">
                              {p.value} {p.unit || ''}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="text-[11px] text-amber-300 bg-amber-950/40 border border-amber-800/60 rounded-lg p-2 flex items-start gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                        <span>{st.safetyWarning}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SOP & INSTRUKSI KERJA */}
          {activeTab === 'sop-ik' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSopSubTab('sop')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      sopSubTab === 'sop'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    SOP Resmi ({JSM_SOPS.length} Dokumen)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSopSubTab('ik')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      sopSubTab === 'ik'
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    Instruksi Kerja Stasiun ({JSM_WORK_INSTRUCTIONS.length} IK)
                  </button>
                </div>
                <div className="text-xs text-slate-400">
                  Pedoman kerja wajib seluruh operator & Karu PM JSM Type 54X11320012 1/2
                </div>
              </div>

              {sopSubTab === 'sop' ? (
                <div className="space-y-4">
                  {JSM_SOPS.map((sop) => (
                    <div
                      key={sop.code}
                      className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
                    >
                      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono text-emerald-400 font-bold">
                            {sop.code} · {sop.category} · Durasi: {sop.estimatedDuration}
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-white">{sop.title}</h4>
                        </div>
                        <div className="text-xs text-slate-300">
                          PIC: <strong className="text-white">{sop.picRole}</strong>
                        </div>
                      </div>

                      <div className="p-4 space-y-3 text-xs">
                        <p className="text-slate-300">
                          <strong className="text-white">Tujuan: </strong>
                          {sop.objective}
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-slate-300 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
                          <span>
                            <strong className="text-sky-300">APD Wajib: </strong>
                            {sop.ppeRequired.join(' · ')}
                          </span>
                        </div>

                        <div className="overflow-x-auto border border-slate-800 rounded-lg">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                              <tr>
                                <th className="py-2 px-3 w-12 text-center">No</th>
                                <th className="py-2 px-3">Langkah Kerja Operasional</th>
                                <th className="py-2 px-3">Standar Verifikasi / Kriteria Lolos</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/80">
                              {sop.steps.map((st) => (
                                <tr key={st.stepNo} className="hover:bg-slate-800/30">
                                  <td className="py-2 px-3 text-center font-mono font-bold text-slate-300">
                                    {st.stepNo}
                                  </td>
                                  <td
                                    className={`py-2 px-3 ${
                                      st.critical ? 'font-bold text-white' : 'text-slate-200'
                                    }`}
                                  >
                                    {st.action}
                                  </td>
                                  <td className="py-2 px-3 text-emerald-300">{st.verification}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {sop.prohibitions.length > 0 && (
                          <div className="bg-red-950/50 border border-red-800/70 rounded-lg p-3 text-red-200 flex items-start gap-2">
                            <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            <div>
                              <strong>LARANGAN KRITIS: </strong>
                              {sop.prohibitions.join(' | ')}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {JSM_WORK_INSTRUCTIONS.map((ik) => (
                    <div
                      key={ik.code}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2.5">
                        <div className="border-b border-slate-800 pb-2">
                          <div className="text-[11px] font-mono font-bold text-sky-400">
                            {ik.code} · {ik.station}
                          </div>
                          <h4 className="text-sm font-bold text-white mt-0.5">{ik.title}</h4>
                          <div className="text-[11px] text-slate-400 mt-1">
                            Pelaksana: {ik.targetRole} · Frekuensi: {ik.frequency}
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-300 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
                          <strong className="text-slate-200">Alat Bantu: </strong>
                          {ik.toolsRequired.join(', ')}
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-200 leading-relaxed">
                          {ik.steps.map((s, idx) => (
                            <p key={idx}>{s}</p>
                          ))}
                        </div>
                      </div>

                      <div className="bg-emerald-950/50 border border-emerald-700/60 rounded-lg p-2.5 text-xs text-emerald-200">
                        <strong>Standar Keberterimaan: </strong>
                        {ik.acceptanceStandard}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SPAREPART KRITIKAL & NON-KRITIKAL */}
          {activeTab === 'sparepart' && (
            <div className="space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPartFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      partFilter === 'ALL'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    Semua ({JSM_SPAREPARTS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPartFilter('KRITIKAL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      partFilter === 'KRITIKAL'
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-800 text-red-300 hover:bg-red-950/50'
                    }`}
                  >
                    Sparepart KRITIKAL ({JSM_MANUAL_STATS.totalCriticalParts})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPartFilter('NON-KRITIKAL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      partFilter === 'NON-KRITIKAL'
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-800 text-sky-300 hover:bg-sky-950/50'
                    }`}
                  >
                    Sparepart NON-KRITIKAL ({JSM_MANUAL_STATS.totalNonCriticalParts})
                  </button>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={partSearch}
                    onChange={(e) => setPartSearch(e.target.value)}
                    placeholder="Cari nama part, kode, atau bagian..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="py-2.5 px-3">Kode & Status</th>
                        <th className="py-2.5 px-3">Nama & Spesifikasi Teknis</th>
                        <th className="py-2.5 px-3">Bagian Mesin</th>
                        <th className="py-2.5 px-3">Min Stok / Lead Time</th>
                        <th className="py-2.5 px-3">Umur Pakai</th>
                        <th className="py-2.5 px-3">Gejala Aus & Tindakan Penggantian</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredSpareparts.map((sp) => (
                        <tr key={sp.partCode} className="hover:bg-slate-800/40 align-top">
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="font-mono font-bold text-white">{sp.partCode}</div>
                            <div
                              className={`text-[10px] font-bold mt-0.5 ${
                                sp.criticality === 'KRITIKAL' ? 'text-red-400' : 'text-sky-400'
                              }`}
                            >
                              ● {sp.criticality}
                            </div>
                          </td>
                          <td className="py-3 px-3 min-w-[230px]">
                            <div className="font-bold text-white">{sp.partName}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {sp.technicalSpec}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-slate-300 whitespace-nowrap">
                            {sp.section}
                          </td>
                          <td className="py-3 px-3 font-mono tabular-nums whitespace-nowrap">
                            <div className="font-bold text-emerald-300">{sp.minStock}</div>
                            <div className="text-[11px] text-slate-400">{sp.leadTime}</div>
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-300 whitespace-nowrap">
                            {sp.estimatedLife}
                          </td>
                          <td className="py-3 px-3 min-w-[260px] space-y-1">
                            <div className="text-amber-200">{sp.wearSymptom}</div>
                            <div className="text-slate-400">
                              <strong className="text-slate-200">Tindakan: </strong>
                              {sp.replacementAction}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredSpareparts.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-slate-400">
                            Tidak ada sparepart yang cocok dengan kata kunci pencarian.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TROUBLESHOOTING AWAL - AKHIR */}
          {activeTab === 'troubleshooting' && (
            <div className="space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTsStageFilter('ALL')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                      tsStageFilter === 'ALL'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    Semua Stasiun ({JSM_TROUBLESHOOTING.length})
                  </button>
                  {tsStages.map((stg) => (
                    <button
                      key={stg}
                      type="button"
                      onClick={() => setTsStageFilter(stg)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                        tsStageFilter === stg
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {stg}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={tsSearch}
                    onChange={(e) => setTsSearch(e.target.value)}
                    placeholder="Cari gejala cacat / penyebab..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {filteredTroubleshooting.map((tr) => (
                  <div
                    key={tr.id}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                      <div>
                        <div className="text-[11px] font-mono font-bold text-sky-400">
                          {tr.stageName}
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                          {tr.symptom}
                        </h4>
                      </div>
                      <span
                        className={`text-xs font-mono font-bold ${
                          tr.severity === 'Tinggi' ? 'text-red-400' : 'text-amber-300'
                        }`}
                      >
                        ▲ Prioritas {tr.severity}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1.5">
                        <div className="font-bold text-amber-300">Akar Penyebab (Root Cause)</div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {tr.rootCauses.map((rc, idx) => (
                            <li key={idx}>{rc}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-2">
                        <div>
                          <div className="font-bold text-emerald-400 mb-1">
                            Tindakan Perbaikan Instan
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-200">
                            {tr.immediateActions.map((ia, idx) => (
                              <li key={idx}>{ia}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-2 border-t border-slate-800 text-slate-400">
                          <strong className="text-sky-300">Pencegahan Berulang: </strong>
                          {tr.preventiveMeasures}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: PDF PREVIEW */}
          {activeTab === 'pdf-preview' && (
            <div className="flex flex-col h-[74vh] bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <FileText className="w-4 h-4 text-rose-400" />
                  <span>
                    Dokumen PDF Resmi Siap Cetak & Bagikan ({PDF_FILENAME})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="text-emerald-400 hover:text-emerald-300 font-bold underline"
                >
                  Klik di sini untuk Unduh PDF langsung
                </button>
              </div>
              <iframe
                src="/api/jsm-manual/view/pdf"
                title="Pratinjau Manual Book PM JSM Type 54X11320012"
                className="w-full flex-1 bg-white"
              />
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Photo Zoom */}
      {zoomedPhoto && (
        <div
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={zoomedPhoto.src}
            alt={zoomedPhoto.caption}
            className="max-w-full max-h-[82vh] rounded-xl border border-slate-700 object-contain"
          />
          <p className="text-sm font-semibold text-white mt-3 text-center">
            {zoomedPhoto.caption}
          </p>
        </div>
      )}
    </div>
  );
};
