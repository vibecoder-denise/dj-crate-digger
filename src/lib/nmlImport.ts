import { parseNmlContent, type NmlStats, type NmlParseResult } from '@/lib/nmlParser';
import type { ImportResult, Track } from '@/types';

export interface NmlFileResult extends ImportResult {
  stats: NmlStats;
}

function genId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function parseNmlFile(file: File): Promise<NmlFileResult> {
  if (file.size > 50 * 1024 * 1024) throw new Error('File too large (max 50MB)');
  const text = await file.text();
  if (!text.trim()) throw new Error('No tracks found in file');

  let parsed: NmlParseResult;
  try {
    parsed = parseNmlContent(text);
  } catch {
    throw new Error('Invalid NML file format');
  }
  if (parsed.tracks.length === 0) throw new Error('No tracks found in file');

  const tracks: Track[] = parsed.tracks.map((t) => ({
    id: genId(),
    title: t.title,
    artist: t.artist,
    bpm: t.bpm,
    keyCamelot: t.keyCamelot,
    genre: t.genre,
    energy: null,
    rating: t.rating,
    filePath: t.filePath || undefined,
    dateAdded: new Date().toISOString(),
  }));

  return { imported: tracks.length, skipped: 0, tracks, stats: parsed.stats };
}

const DEBUG_XML = `<?xml version="1.0" encoding="UTF-8"?>
<NML VERSION="19">
  <COLLECTION ENTRIES="3">
    <ENTRY TITLE="Test Track 1" ARTIST="Test Artist 1" GENRE="Techno" RATING="5">
      <LOCATION VOLUME="HD" DIR=":Music:" FILE="test1.mp3" TYPE="0"/>
      <TEMPO BPM="126.5" BPM_QUALITY="1.0"/>
      <MUSICAL_KEY VALUE="16"/>
      <INFO GENRE="Techno" RANKING="100" RATING="5"/>
    </ENTRY>
    <ENTRY TITLE="Test Track 2" ARTIST="Test Artist 2" GENRE="House" RATING="3">
      <LOCATION VOLUME="HD" DIR=":Music:" FILE="test2.mp3" TYPE="0"/>
      <TEMPO BPM="124.0" BPM_QUALITY="1.0"/>
      <MUSICAL_KEY VALUE="4"/>
      <INFO GENRE="House" RANKING="60" RATING="3"/>
    </ENTRY>
    <ENTRY TITLE="Test Track 3" ARTIST="Test Artist 3" GENRE="Tech House" RATING="4">
      <LOCATION VOLUME="HD" DIR=":Music:" FILE="test3.mp3" TYPE="0"/>
      <TEMPO BPM="128.0" BPM_QUALITY="1.0"/>
      <MUSICAL_KEY VALUE="14"/>
      <INFO GENRE="Tech House" RANKING="80" RATING="4"/>
    </ENTRY>
  </COLLECTION>
</NML>`;

export function debugParseNml(): NmlParseResult {
  console.log('[NML Debug] Running debug parse with hardcoded XML');
  const result = parseNmlContent(DEBUG_XML);
  console.log('[NML Debug] Result:', JSON.stringify(result, null, 2));
  console.log('[NML Debug] Stats:', result.stats);
  console.log('[NML Debug] Tracks:', result.tracks.map((t, i) => `  ${i + 1}. ${t.artist} - ${t.title} [BPM: ${t.bpm ?? '—'}, Key: ${t.keyCamelot ?? '—'}, Genre: ${t.genre ?? '—'}, Rating: ${t.rating}]`));
  return result;
}
