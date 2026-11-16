export * from './zodeManualTypes';
import { ZODE_MANUAL_CHAPTERS_PART1 } from './zodeManualDataPart1';
import { ZODE_MANUAL_CHAPTERS_PART2 } from './zodeManualDataPart2';
import type { ManualChapter } from './zodeManualTypes';

export const ZODE_MANUAL_CHAPTERS: ManualChapter[] = [
  ...ZODE_MANUAL_CHAPTERS_PART1,
  ...ZODE_MANUAL_CHAPTERS_PART2
];

export const ZODE_MANUAL_STATS = {
  totalChapters: ZODE_MANUAL_CHAPTERS.length,
  totalSections: ZODE_MANUAL_CHAPTERS.reduce((acc, ch) => acc + ch.sections.length, 0),
  totalDiagrams: ZODE_MANUAL_CHAPTERS.reduce(
    (acc, ch) => acc + ch.sections.reduce((sAcc, s) => sAcc + (s.diagrams?.length || 0), 0),
    0
  ),
  totalTables: ZODE_MANUAL_CHAPTERS.reduce(
    (acc, ch) => acc + ch.sections.reduce((sAcc, s) => sAcc + (s.tables?.length || 0), 0),
    0
  ),
  sourcePages: 120
};
