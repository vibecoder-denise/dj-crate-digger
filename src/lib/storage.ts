import type { SavedSet, SetZone, Track } from '@/types';
import type { FilterState, SortState } from '@/types/sort';

export function saveToStorage(key: string, data: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // storage full or unavailable
  }
}

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
}

export function clearAllAppStorage(): void {
  const keys = [
    'dj_crate_tracks', 'dj_crate_sets', 'dj_crate_active_set',
    'dj_crate_filters', 'dj_crate_sort', 'dj_crate_active_tab',
    'crate_sidebar_width', 'crate_set_sidebar_width',
    'dj_crate_column_widths',
    'crate_zone_intro', 'crate_zone_build', 'crate_zone_peak', 'crate_zone_outro',
    'crate_digger_library', 'crate_digger_sets',
  ];
  for (const key of keys) localStorage.removeItem(key);
}

const LIBRARY_KEY = 'dj_crate_tracks';
const SETS_KEY = 'dj_crate_sets';
const ACTIVE_SET_KEY = 'dj_crate_active_set';
const FILTERS_KEY = 'dj_crate_filters';
const SORT_KEY = 'dj_crate_sort';

export const loadLibrary = (): Track[] => loadFromStorage<Track[]>(LIBRARY_KEY, []);
export const saveLibrary = (tracks: Track[]): void => saveToStorage(LIBRARY_KEY, tracks);
export const loadSets = (): SavedSet[] => loadFromStorage<SavedSet[]>(SETS_KEY, []);
export const saveSets = (sets: SavedSet[]): void => saveToStorage(SETS_KEY, sets);
export const loadActiveSet = (): SetZone[] | null => loadFromStorage<SetZone[] | null>(ACTIVE_SET_KEY, null);
export const saveActiveSet = (zones: SetZone[]): void => saveToStorage(ACTIVE_SET_KEY, zones);
export const loadFilters = (): FilterState => loadFromStorage<FilterState>(FILTERS_KEY, { search: '', bpmMin: 60, bpmMax: 200, keys: [], genres: [], energyMin: 1, energyMax: 10, minRating: 0 });
export const saveFilters = (filters: FilterState): void => saveToStorage(FILTERS_KEY, filters);
export const loadSort = (): SortState => loadFromStorage<SortState>(SORT_KEY, []);
export const saveSort = (sort: SortState): void => saveToStorage(SORT_KEY, sort);
