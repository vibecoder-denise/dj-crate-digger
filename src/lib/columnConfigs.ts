import type { SortColumn } from '@/types/sort';

export interface ColumnConfig {
  id: SortColumn;
  label: string;
  minWidth: number;
  maxWidth: number;
  defaultWidth: number;
}

export const COLUMN_CONFIGS: ColumnConfig[] = [
  { id: 'title', label: 'Title', minWidth: 150, maxWidth: 500, defaultWidth: 250 },
  { id: 'artist', label: 'Artist', minWidth: 100, maxWidth: 400, defaultWidth: 200 },
  { id: 'bpm', label: 'BPM', minWidth: 80, maxWidth: 150, defaultWidth: 100 },
  { id: 'key', label: 'Key', minWidth: 60, maxWidth: 120, defaultWidth: 80 },
  { id: 'genre', label: 'Genre', minWidth: 100, maxWidth: 250, defaultWidth: 150 },
  { id: 'energy', label: 'Energy', minWidth: 80, maxWidth: 150, defaultWidth: 100 },
  { id: 'rating', label: 'Rating', minWidth: 80, maxWidth: 150, defaultWidth: 100 },
];
