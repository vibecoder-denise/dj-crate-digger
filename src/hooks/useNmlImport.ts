import { useRef, useState } from 'react';
import { useLibraryContext } from '@/hooks/LibraryContext';
import { parseNmlFile, debugParseNml } from '@/lib/nmlImport';
import type { NmlStats } from '@/lib/nmlParser';
import { createDemoTracks } from '@/data/demoTracks';
import type { ImportResult } from '@/types';

export interface UseNmlImportResult {
  fileRef: React.RefObject<HTMLInputElement>;
  importing: boolean;
  progress: string | null;
  result: ImportResult | null;
  stats: NmlStats | null;
  error: string | null;
  handleFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  triggerFileInput: () => void;
  loadDemo: () => void;
  debugParse: () => void;
  clearResult: () => void;
}

export function useNmlImport(): UseNmlImportResult {
  const fileRef = useRef<HTMLInputElement>(null);
  const { addTracks, loadDemo: storeLoadDemo } = useLibraryContext();
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [stats, setStats] = useState<NmlStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    setProgress('Parsing NML file...');
    setError(null);
    setResult(null);
    setStats(null);
    try {
      const res = await parseNmlFile(file);
      setProgress(`${res.imported} tracks found, importing...`);
      addTracks(res.tracks);
      setResult(res);
      setStats(res.stats);
      setProgress(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse NML file');
      setProgress(null);
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const loadDemo = () => {
    const demo = createDemoTracks();
    storeLoadDemo();
    setResult({ imported: demo.length, skipped: 0, tracks: demo });
    setStats(null);
    setError(null);
  };

  const debugParse = () => {
    setError(null);
    setResult(null);
    setStats(null);
    try {
      const res = debugParseNml();
      setStats(res.stats);
      setResult({ imported: res.tracks.length, skipped: 0, tracks: [] });
      alert(
        `Debug NML Parse Result:\n\n` +
        `Total tracks: ${res.stats.total}\n` +
        `With BPM: ${res.stats.withBpm}\n` +
        `With Key: ${res.stats.withKey}\n` +
        `Missing files: ${res.stats.missingFiles}\n\n` +
        `Tracks:\n` +
        res.tracks.map((t, i) => `${i + 1}. ${t.artist} - ${t.title} [BPM: ${t.bpm ?? '—'}, Key: ${t.keyCamelot ?? '—'}, Genre: ${t.genre ?? '—'}]`).join('\n')
      );
      console.log('[NML Debug] Full track list:', res.tracks);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Debug parse failed';
      setError(msg);
      alert(`Debug NML Parse Error:\n\n${msg}`);
    }
  };

  return {
    fileRef,
    importing,
    progress,
    result,
    stats,
    error,
    handleFile,
    triggerFileInput: () => fileRef.current?.click(),
    loadDemo,
    debugParse,
    clearResult: () => { setResult(null); setStats(null); setError(null); },
  };
}
