import { useMemo, useState } from 'react';
import { useLibraryContext } from '@/hooks/LibraryContext';
import type { Track, ZoneId } from '@/types';

function bpmDiffPct(a: number, b: number): number {
  return (Math.abs(a - b) / ((a + b) / 2)) * 100;
}

export interface UseSetBuilderResult {
  set: ReturnType<typeof useLibraryContext>['set'];
  savedSets: ReturnType<typeof useLibraryContext>['savedSets'];
  activeTrack: Track | null;
  setActiveTrack: (t: Track | null) => void;
  addToZone: (zoneId: ZoneId, track: Track) => void;
  removeFromZone: (zoneId: ZoneId, trackId: string) => void;
  clearSet: () => void;
  saveSet: (name: string) => void;
  loadSet: (setId: string) => void;
  deleteSet: (setId: string) => void;
  lastPlacedTrack: Track | null;
  hasTracksInSet: boolean;
  getBpmWarning: (zoneId: ZoneId, index: number) => boolean;
  showSaveDialog: boolean;
  setShowSaveDialog: (v: boolean) => void;
  showLoadDialog: boolean;
  setShowLoadDialog: (v: boolean) => void;
  setName: string;
  setSetName: (v: string) => void;
  handleSave: () => void;
}

export function useSetBuilder(): UseSetBuilderResult {
  const {
    set, savedSets, addToZone, removeFromZone, clearSet,
    saveSet: storeSaveSet, loadSet, deleteSet,
  } = useLibraryContext();

  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showLoadDialog, setShowLoadDialog] = useState(false);
  const [setName, setSetName] = useState('');

  const lastPlacedTrack = useMemo(() => {
    for (const z of set) {
      if (z.tracks.length > 0) return z.tracks[z.tracks.length - 1];
    }
    return null;
  }, [set]);

  const hasTracksInSet = set.some((z) => z.tracks.length > 0);

  const getBpmWarning = (zoneId: ZoneId, index: number): boolean => {
    const zone = set.find((z) => z.id === zoneId);
    if (!zone || index === 0) return false;
    const prev = zone.tracks[index - 1];
    const curr = zone.tracks[index];
    return !!(prev?.bpm && curr?.bpm && bpmDiffPct(prev.bpm, curr.bpm) > 5);
  };

  const handleSave = () => {
    if (!setName.trim()) return;
    storeSaveSet(setName);
    setSetName('');
    setShowSaveDialog(false);
  };

  return {
    set, savedSets, activeTrack, setActiveTrack,
    addToZone, removeFromZone, clearSet,
    saveSet: storeSaveSet, loadSet, deleteSet,
    lastPlacedTrack, hasTracksInSet, getBpmWarning,
    showSaveDialog, setShowSaveDialog,
    showLoadDialog, setShowLoadDialog,
    setName, setSetName, handleSave,
  };
}
