import { useEffect, useMemo, useState } from 'react';
import { useLibraryContext } from '@/hooks/LibraryContext';
import { useSorting } from '@/hooks/useSorting';
import { loadFilters, saveFilters } from '@/lib/storage';
import { DEFAULT_FILTERS, type FilterState } from '@/types/sort';
import type { Track } from '@/types';

function applyFilters(tracks: Track[], f: FilterState): Track[] {
  const search = f.search.toLowerCase().trim();
  return tracks.filter((t) => {
    if (search) {
      const hay = `${t.title} ${t.artist}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    if (t.bpm !== null && (t.bpm < f.bpmMin || t.bpm > f.bpmMax)) return false;
    if (f.keys.length > 0 && (!t.keyCamelot || !f.keys.includes(t.keyCamelot)))
      return false;
    if (f.genres.length > 0 && (!t.genre || !f.genres.includes(t.genre)))
      return false;
    if (t.energy !== null && (t.energy < f.energyMin || t.energy > f.energyMax))
      return false;
    if (t.rating < f.minRating) return false;
    return true;
  });
}

function sanitizeFilters(f: FilterState): FilterState {
  return {
    search: typeof f.search === 'string' ? f.search : '',
    bpmMin: Number.isFinite(f.bpmMin) ? f.bpmMin : DEFAULT_FILTERS.bpmMin,
    bpmMax: Number.isFinite(f.bpmMax) ? f.bpmMax : DEFAULT_FILTERS.bpmMax,
    keys: Array.isArray(f.keys) ? f.keys : [],
    genres: Array.isArray(f.genres) ? f.genres : [],
    energyMin: Number.isFinite(f.energyMin) ? f.energyMin : DEFAULT_FILTERS.energyMin,
    energyMax: Number.isFinite(f.energyMax) ? f.energyMax : DEFAULT_FILTERS.energyMax,
    minRating: Number.isFinite(f.minRating) ? f.minRating : DEFAULT_FILTERS.minRating,
  };
}

export interface UseLibraryResult {
  tracks: Track[];
  filtered: Track[];
  sorted: Track[];
  genres: string[];
  filters: FilterState;
  sort: import('@/types/sort').SortState;
  setFilters: (f: FilterState) => void;
  resetFilters: () => void;
  handleSort: (column: import('@/types/sort').SortColumn, shiftKey: boolean) => void;
  resetSort: () => void;
}

export function useLibrary(): UseLibraryResult {
  const { tracks } = useLibraryContext();
  const [filters, setFilters] = useState<FilterState>(() => sanitizeFilters(loadFilters()));

  useEffect(() => { saveFilters(filters); }, [filters]);

  const filtered = useMemo(() => applyFilters(tracks, filters), [tracks, filters]);
  const { sort, sorted, handleSort, resetSort } = useSorting(filtered);

  const genres = useMemo(() => {
    const set = new Set<string>();
    for (const t of tracks) if (t.genre) set.add(t.genre);
    return Array.from(set).sort();
  }, [tracks]);

  return {
    tracks,
    filtered,
    sorted,
    genres,
    filters,
    sort,
    setFilters,
    resetFilters: () => setFilters(DEFAULT_FILTERS),
    handleSort,
    resetSort,
  };
}
