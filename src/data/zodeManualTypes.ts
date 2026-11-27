export interface ManualDiagram {
  id: string;
  figureNumber: string;
  title: string;
  imageUrl: string;
  caption: string;
  annotations?: { label: string; meaning: string }[];
}

export interface ManualTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface ManualCallout {
  level: 'danger' | 'warning' | 'caution' | 'tip' | 'mandatory';
  title: string;
  items: string[];
}

export interface ManualSection {
  id: string;
  code: string;
  title: string;
  sourcePages: string;
  summary: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  callouts?: ManualCallout[];
  tables?: ManualTable[];
  diagrams?: ManualDiagram[];
}

export interface ManualChapter {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  sourcePages: string;
  sections: ManualSection[];
}

export const ZODE_MANUAL_META = {
  companyName: 'LIUZHOU ZODE MACHINERY SCI-TECH CO., LTD.',
  companyShort: 'ZODE MACHINERY',
  machineTitle: 'Mesin Lipat Tisu Wajah Otomatis Penuh ZODE (Model V-Fold)',
  machineSubtitle: 'Dilengkapi Sistem Transfer Dalam Otomatis (Auto Inner Transfer System)',
  documentTitle: 'BUKU PANDUAN RESMI PENGOPERASIAN & PERAWATAN MESIN (EDISI BAHASA INDONESIA LENGKAP)',
  sourceFilename: 'MANUAL BOOK ZODE FOLDING (120 Halaman Lengkap)',
  address: 'No. 38, Zongliu Road, Cheyuan, Yufeng District, Liuzhou City, Guangxi, China',
  telFax: '0772-6086808',
  website: 'http://www.zode.cn/',
  coverImage: '/assets/zode-manual/fig_01_cover.png',
  originalPdfUrl: '/assets/aistudio/MANUAL_BOOK_ZODE_FOLDING_7d4c303e.pdf',
  pdfViewUrl: '/api/zode-manual/view/pdf',
  pdfDownloadUrl: '/api/zode-manual/download/pdf',
  pdfStaticUrl: '/downloads/Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pdf',
  pptxDownloadUrl: '/api/zode-manual/download/pptx',
  pptxStaticUrl: '/downloads/Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pptx'
};
