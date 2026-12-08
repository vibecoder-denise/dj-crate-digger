export type SortColumn =
  | 'title'
  | 'artist'
  | 'bpm'
  | 'key'
  | 'genre'
  | 'energy'
  | 'rating';

export type SortDirection = 'asc' | 'desc';

export interface SortEntry {
  column: SortColumn;
  direction: SortDirection;
}

export type SortState = SortEntry[];

export interface FilterState {
  search: string;
  bpmMin: number;
  bpmMax: number;
  keys: string[];
  genres: string[];
  energyMin: number;
  energyMax: number;
  minRating: number;
}

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  bpmMin: 60,
  bpmMax: 200,
  keys: [],
  genres: [],
  energyMin: 1,
  energyMax: 10,
  minRating: 0,
};

export const SORTABLE_COLUMNS: SortColumn[] = [
  'title', 'artist', 'bpm', 'key', 'genre', 'energy', 'rating',
];
