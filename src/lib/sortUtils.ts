import type { SortColumn, SortDirection, SortState } from '@/types/sort';
import { camelotRank } from '@/lib/camelot';
import type { Track } from '@/types';

function stringCompare(a: string | null, b: string | null): number {
  return (a ?? '').localeCompare(b ?? '', undefined, { sensitivity: 'base' });
}

function numericCompare(a: number | null, b: number | null): number {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return a - b;
}

function compareByColumn(t1: Track, t2: Track, column: SortColumn): number {
  switch (column) {
    case 'title':
      return stringCompare(t1.title, t2.title);
    case 'artist':
      return stringCompare(t1.artist, t2.artist);
    case 'bpm':
      return numericCompare(t1.bpm, t2.bpm);
    case 'key':
      return numericCompare(camelotRank(t1.keyCamelot), camelotRank(t2.keyCamelot));
    case 'genre':
      return stringCompare(t1.genre, t2.genre);
    case 'energy':
      return numericCompare(t1.energy, t2.energy);
    case 'rating':
      return numericCompare(t1.rating, t2.rating);
  }
}

export function sortTracks(tracks: Track[], sort: SortState): Track[] {
  if (sort.length === 0) return tracks;
  const sorted = [...tracks];
  sorted.sort((t1, t2) => {
    for (const entry of sort) {
      const cmp = compareByColumn(t1, t2, entry.column);
      if (cmp !== 0) return entry.direction === 'asc' ? cmp : -cmp;
    }
    return 0;
  });
  return sorted;
}

export function toggleSort(
  sort: SortState,
  column: SortColumn,
  shiftKey: boolean,
): SortState {
  const existing = sort.find((s) => s.column === column);

  if (!existing) {
    const newEntry = { column, direction: 'asc' as SortDirection };
    return shiftKey ? [...sort, newEntry] : [newEntry];
  }

  if (existing.direction === 'asc') {
    return sort.map((s) =>
      s.column === column ? { ...s, direction: 'desc' as SortDirection } : s,
    );
  }

  if (shiftKey) return sort.filter((s) => s.column !== column);
  return [];
}
