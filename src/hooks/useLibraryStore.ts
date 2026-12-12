import { useCallback, useMemo, useState } from 'react';
import { loadLibrary, loadSets, saveLibrary, saveSets, loadActiveSet, saveActiveSet } from '@/lib/storage';
import { createDemoTracks } from '@/data/demoTracks';
import type { SavedSet, SetZone, Track, ZoneId } from '@/types';

const emptyZones: SetZone[] = [
  { id: 'intro', name: 'Intro', tracks: [] },
  { id: 'build', name: 'Build-Up', tracks: [] },
  { id: 'peak', name: 'Peak Time', tracks: [] },
  { id: 'outro', name: 'Outro', tracks: [] },
];

function cloneZones(): SetZone[] {
  return emptyZones.map((z) => ({ ...z, tracks: [...z.tracks] }));
}

export function useLibraryStore() {
  const [tracks, setTracks] = useState<Track[]>(() => loadLibrary());
  const [set, setSet] = useState<SetZone[]>(() => {
    const stored = loadActiveSet();
    if (stored && stored.length === 4) return stored.map((z) => ({ ...z, tracks: [...z.tracks] }));
    return cloneZones();
  });
  const [savedSets, setSavedSets] = useState<SavedSet[]>(() => loadSets());

  const addTracks = useCallback((newTracks: Track[]) => {
    setTracks((prev) => {
      const existingPaths = new Set(prev.map((t) => t.filePath).filter(Boolean));
      const deduped = newTracks.filter((t) => !t.filePath || !existingPaths.has(t.filePath));
      const next = [...prev, ...deduped];
      saveLibrary(next);
      return next;
    });
  }, []);

  const replaceTracks = useCallback((newTracks: Track[]) => {
    saveLibrary(newTracks);
    setTracks(newTracks);
  }, []);

  const updateTrack = useCallback((id: string, patch: Partial<Track>) => {
    setTracks((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, ...patch } : t));
      saveLibrary(next);
      return next;
    });
  }, []);

  const deleteTrack = useCallback((id: string) => {
    setTracks((prev) => {
      const next = prev.filter((t) => t.id !== id);
      saveLibrary(next);
      return next;
    });
  }, []);

  const clearLibrary = useCallback(() => {
    saveLibrary([]);
    setTracks([]);
  }, []);

  const loadDemo = useCallback(() => {
    const demo = createDemoTracks();
    saveLibrary(demo);
    setTracks(demo);
  }, []);

  const addToZone = useCallback((zoneId: ZoneId, track: Track) => {
    setSet((prev) => {
      const next = prev.map((z) =>
        z.id === zoneId ? { ...z, tracks: [...z.tracks, track] } : z,
      );
      saveActiveSet(next);
      return next;
    });
  }, []);

  const removeFromZone = useCallback((zoneId: ZoneId, trackId: string) => {
    setSet((prev) => {
      const next = prev.map((z) =>
        z.id === zoneId
          ? { ...z, tracks: z.tracks.filter((t) => t.id !== trackId) }
          : z,
      );
      saveActiveSet(next);
      return next;
    });
  }, []);

  const clearSet = useCallback(() => {
    const next = cloneZones();
    saveActiveSet(next);
    setSet(next);
  }, []);

  const saveSet = useCallback((name: string): SavedSet | null => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const saved: SavedSet = {
      id: `set-${Date.now().toString(36)}`,
      name: trimmed,
      zones: set.map((z) => ({ ...z, tracks: [...z.tracks] })),
      savedAt: new Date().toISOString(),
    };
    setSavedSets((prev) => {
      const next = [saved, ...prev];
      saveSets(next);
      return next;
    });
    return saved;
  }, [set]);

  const loadSet = useCallback((setId: string) => {
    setSavedSets((prev) => {
      const found = prev.find((s) => s.id === setId);
      if (found) {
        const zones = found.zones.map((z) => ({ ...z, tracks: [...z.tracks] }));
        saveActiveSet(zones);
        setSet(zones);
      }
      return prev;
    });
  }, []);

  const deleteSet = useCallback((setId: string) => {
    setSavedSets((prev) => {
      const next = prev.filter((s) => s.id !== setId);
      saveSets(next);
      return next;
    });
  }, []);

  return useMemo(
    () => ({
      tracks,
      set,
      savedSets,
      addTracks,
      replaceTracks,
      updateTrack,
      deleteTrack,
      clearLibrary,
      loadDemo,
      addToZone,
      removeFromZone,
      clearSet,
      saveSet,
      loadSet,
      deleteSet,
    }),
    [
      tracks, set, savedSets, addTracks, replaceTracks, updateTrack,
      deleteTrack, clearLibrary, loadDemo, addToZone, removeFromZone,
      clearSet, saveSet, loadSet, deleteSet,
    ],
  );
}
