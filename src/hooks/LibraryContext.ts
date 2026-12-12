import { createContext, useContext } from 'react';
import type { SavedSet, SetZone, Track, ZoneId } from '@/types';

export interface LibraryContextValue {
  tracks: Track[];
  set: SetZone[];
  savedSets: SavedSet[];
  addTracks: (tracks: Track[]) => void;
  replaceTracks: (tracks: Track[]) => void;
  updateTrack: (id: string, patch: Partial<Track>) => void;
  deleteTrack: (id: string) => void;
  clearLibrary: () => void;
  loadDemo: () => void;
  addToZone: (zoneId: ZoneId, track: Track) => void;
  removeFromZone: (zoneId: ZoneId, trackId: string) => void;
  clearSet: () => void;
  saveSet: (name: string) => SavedSet | null;
  loadSet: (setId: string) => void;
  deleteSet: (setId: string) => void;
}

export const LibraryContext = createContext<LibraryContextValue | null>(null);

export function useLibraryContext(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibraryContext must be used within LibraryProvider');
  }
  return ctx;
}
