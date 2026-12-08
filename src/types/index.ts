export interface Track {
  id: string;
  title: string;
  artist: string;
  bpm: number | null;
  keyCamelot: string | null;
  genre: string | null;
  energy: number | null;
  rating: number;
  filePath?: string;
  dateAdded: string;
}

export type ZoneId = 'intro' | 'build' | 'peak' | 'outro';

export interface SetZone {
  id: ZoneId;
  name: string;
  tracks: Track[];
}

export interface SavedSet {
  id: string;
  name: string;
  zones: SetZone[];
  savedAt: string;
}

export interface ImportResult {
  imported: number;
  skipped: number;
  tracks: Track[];
}
