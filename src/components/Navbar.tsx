import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  BarChart3, 
  History, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  Printer, 
  Factory,
  ChevronRight,
  Share2,
  Check,
  Building2,
  Users,
  Layers,
  Presentation,
  Waves
} from 'lucide-react';
import { ShiftType } from '../types';

interface NavbarProps {
  activeTab: 'form' | 'dashboard' | 'history';
  onTabChange: (tab: 'form' | 'dashboard' | 'history') => void;
  onOpenSop: () => void;
  onOpenZodeManual?: () => void;
  onOpenJsmManual?: () => void;
  onOpenStockPrepManual?: () => void;
  onOpenTraining: () => void;
  onOpenPupms?: () => void;
  onOpenPresentation?: () => void;
  onOpenOrgStructure?: () => void;
  onOpenPmProducts?: () => void;
  onOpenShare?: () => void;
  onPrintAll?: () => void;
  reportCount: number;
  isServerConnected?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  onOpenSop,
  onOpenZodeManual,
  onOpenJsmManual,
  onOpenStockPrepManual,
  onOpenTraining,
  onOpenPupms,
  onOpenPresentation,
  onOpenOrgStructure,
  onOpenPmProducts,
  onOpenShare,
  reportCount,
  isServerConnected = true
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentShift, setCurrentShift] = useState<{ shift: ShiftType; timeRange: string }>({
    shift: 'Shift 1',
    timeRange: '07:00 - 15:00 WIB'
  });

  const handleShareClick = () => {
    if (onOpenShare) {
      onOpenShare();
    } else {
      navigator.clipboard?.writeText('https://bit.ly/laporan-shift-pm-pup');
    }
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );

      const hour = now.getHours();
      if (hour >= 7 && hour < 15) {
        setCurrentShift({ shift: 'Shift 1', timeRange: '07:00 - 15:00 WIB' });
      } else if (hour >= 15 && hour < 23) {
        setCurrentShift({ shift: 'Shift 2', timeRange: '15:00 - 23:00 WIB' });
      } else {
        setCurrentShift({ shift: 'Shift 3', timeRange: '23:00 - 07:00 WIB' });
      }
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      {/* Top Banner: Company Info & Live Shift Status */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2.5 border-b border-slate-800/80 gap-2">
          {/* Logo & Company Identity */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-inner shrink-0">
              <Factory className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-wide text-white">
                  LAPORAN SHIFT PM, PT. PUP
                </span>
                <span className="hidden md:inline-block text-[11px] bg-blue-900/60 border border-blue-600/40 text-blue-300 font-semibold px-2 py-0.5 rounded">
                  PT. PANCA USAHATAMA PARAMITA
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Sistem Laporan Kinerja Shift Harian &bull; Unit Mesin: <span className="text-emerald-400 font-semibold">PM1</span>, <span className="text-cyan-400 font-semibold">PM2</span>, <span className="text-blue-400 font-semibold">PM5</span>
              </p>
            </div>
          </div>

          {/* Live Clock & Shift Badge & Share Link */}
          <div className="flex items-center justify-between sm:justify-end gap-2 text-xs">
            <button
              id="btn-copy-link-header"
              onClick={handleShareClick}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-semibold transition-all bg-emerald-950/90 hover:bg-emerald-900 border-emerald-600/60 text-emerald-200 shadow-sm"
              title="Buka menu bagikan akses tim ke WhatsApp / HP"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Bagikan Akses Tim</span>
            </button>

            <div className="hidden md:flex items-center gap-1.5 bg-slate-900/90 border border-slate-700/80 px-2 py-1.5 rounded-md text-[11px]">
              <span className={`w-2 h-2 rounded-full ${isServerConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              <span className={isServerConnected ? 'text-emerald-300 font-medium' : 'text-amber-300 font-medium'}>
                {isServerConnected ? 'Sinkronisasi Tim Aktif' : 'Mode Offline'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-800/90 px-2.5 py-1.5 rounded-md border border-slate-700/60 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-mono font-medium">{currentTime}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-700/50 px-2.5 py-1.5 rounded-md text-emerald-300">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold">Shift Berjalan: {currentShift.shift}</span>
              <span className="text-[11px] text-emerald-400/80 hidden lg:inline">({currentShift.timeRange})</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Tabs & Action Shortcuts */}
        <div className="flex flex-wrap items-center justify-between py-2 gap-2">
          {/* Main Module Tabs */}
          <nav className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
            <button
              id="nav-tab-form"
              onClick={() => onTabChange('form')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'form'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Input Laporan Shift</span>
            </button>

            <button
              id="nav-tab-dashboard"
              onClick={() => onTabChange('dashboard')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Grafik & Kinerja</span>
            </button>

            <button
              id="nav-tab-history"
              onClick={() => onTabChange('history')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'history'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Riwayat Laporan</span>
              <span className="ml-1 px-1.5 py-0.2 text-[11px] bg-slate-700 text-slate-200 rounded-full font-bold">
                {reportCount}
              </span>
            </button>
          </nav>

          {/* Quick Guidance Buttons: Always Accessible */}
          <div className="flex flex-wrap items-center gap-2">
            {onOpenPresentation && (
              <button
                id="btn-open-presentation-global"
                onClick={onOpenPresentation}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-black bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-white border border-amber-300 shadow-md shadow-orange-950/40 transition-all hover:scale-105"
                title="Buka Materi Presentasi Resmi Power Point Kepala Pabrik (Kelik Heriyono) - Lengkap Foto Mesin, Spek Produk & Unduh .PPTX"
              >
                <Presentation className="w-3.5 h-3.5 text-white animate-pulse" />
                <span>Presentasi PPT</span>
                <span className="hidden sm:inline-block bg-slate-950/80 text-amber-300 border border-amber-400/40 text-[10px] px-1.5 py-0.2 rounded font-black">
                  Kepala Pabrik
                </span>
              </button>
            )}

            {onOpenOrgStructure && (
              <button
                id="btn-open-org-structure-global"
                onClick={onOpenOrgStructure}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-indigo-900/90 hover:bg-indigo-800 text-indigo-100 border border-indigo-500/60 transition-colors shadow-sm"
                title="Bagan Struktur Organisasi, Job Description & Penugasan Helper Seluruh Mesin"
              >
                <Building2 className="w-3.5 h-3.5 text-indigo-300" />
                <span>Struktur & Job Desc</span>
                <span className="hidden sm:inline-block bg-indigo-950 text-indigo-300 border border-indigo-400/40 text-[10px] px-1.5 py-0.2 rounded font-bold">
                  PT. PUP
                </span>
              </button>
            )}

            {onOpenPmProducts && (
              <button
                id="btn-open-pm-products-global"
                onClick={onOpenPmProducts}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-amber-950/90 hover:bg-amber-900 text-amber-100 border border-amber-500/60 transition-colors shadow-sm"
                title="Buka Katalog Master Spesifikasi Produk Jumbo Roll PM1, PM2, PM5 PT. PUP"
              >
                <Layers className="w-3.5 h-3.5 text-amber-300" />
                <span>Produk PM</span>
                <span className="hidden sm:inline-block bg-amber-900/80 text-amber-300 border border-amber-400/40 text-[10px] px-1.5 py-0.2 rounded font-bold">
                  Jumbo Roll
                </span>
              </button>
            )}

            <button
              id="btn-open-sop-global"
              onClick={onOpenSop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-emerald-700/80 hover:bg-emerald-600 text-emerald-100 border border-emerald-600 transition-colors shadow-sm"
              title="Buka SOP Lengkap 4 Tahap Proses Pabrik Kertas"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-200" />
              <span>SOP Proses (4 Tahap)</span>
            </button>

            {onOpenZodeManual && (
              <button
                id="btn-open-zode-manual-global"
                onClick={onOpenZodeManual}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-sky-700 hover:bg-sky-600 text-white border border-sky-400/60 transition-colors shadow-sm whitespace-nowrap shrink-0"
                title="Buka Buku Panduan Resmi Mesin Lipat V Otomatis ZODE (Lengkap Bahasa Indonesia + Unduh PDF & PowerPoint)"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-200" />
                <span>Manual ZODE (PDF/PPT)</span>
              </button>
            )}

            {onOpenJsmManual && (
              <button
                id="btn-open-jsm-manual-global"
                onClick={onOpenJsmManual}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white border border-emerald-400/60 transition-colors shadow-sm whitespace-nowrap shrink-0"
                title="Manual Book, SOP, IK, Sparepart, Troubleshooting & Animasi Live PM JSM Type 54X11320012 1/2 (Cylinder Mould)"
              >
                <Factory className="w-3.5 h-3.5 text-emerald-200" />
                <span>Manual PM JSM (Animasi)</span>
              </button>
            )}

            {onOpenStockPrepManual && (
              <button
                id="btn-open-stock-prep-manual-global"
                onClick={onOpenStockPrepManual}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-cyan-700 hover:bg-cyan-600 text-white border border-cyan-400/60 transition-colors shadow-sm whitespace-nowrap shrink-0"
                title="Flow Stock Preparation (Cen Hun Taiwan), Parameter Standar Tisu, SOP, IK, Sparepart, Troubleshooting & Animasi Lengkap hingga PM JSM"
              >
                <Waves className="w-3.5 h-3.5 text-cyan-200" />
                <span>Manual Stock Prep (Animasi)</span>
              </button>
            )}

            <button
              id="btn-open-pupms-global"
              onClick={onOpenPupms || onOpenTraining}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white border border-amber-400/60 transition-colors shadow-sm"
              title="Materi Training Sistem Manajemen PUPMS (4 Pilar, 5C, Alat Kualitas, & Kuis)"
            >
              <Building2 className="w-3.5 h-3.5 text-amber-200" />
              <span>Sistem Manajemen PUPMS</span>
              <span className="hidden sm:inline-block bg-slate-950/70 text-amber-200 border border-amber-400/40 text-[10px] px-1.5 py-0.2 rounded font-bold">
                4 Pilar & 5C
              </span>
            </button>

            <button
              id="btn-open-training-global"
              onClick={onOpenTraining}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-emerald-700 to-amber-700 hover:from-emerald-600 hover:to-amber-600 text-white border border-emerald-500/50 transition-colors shadow-sm"
              title="Materi Pelatihan Kerja Stock Prep, PM1, PM2, PM5 & Rewinder Finishing"
            >
              <GraduationCap className="w-3.5 h-3.5 text-amber-200" />
              <span>Materi Mesin</span>
              <span className="hidden sm:inline-block bg-slate-950/70 text-emerald-200 border border-emerald-400/40 text-[10px] px-1.5 py-0.2 rounded font-bold">
                Stock Prep & PM
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
