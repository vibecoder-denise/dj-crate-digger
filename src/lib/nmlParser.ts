import { musicalKeyToCamelot } from '@/lib/camelot';

export interface NmlTrack {
  title: string; artist: string; bpm: number | null;
  keyCamelot: string | null; genre: string | null; rating: number; filePath: string;
}
export interface NmlStats { total: number; withBpm: number; withKey: number; missingFiles: number; }
export interface NmlParseResult { tracks: NmlTrack[]; stats: NmlStats; }

function numAttr(el: Element | null, attr: string): number | null {
  const v = el?.getAttribute(attr);
  if (v === null || v === undefined || v === '') return null;
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
}

export function parseNmlContent(xmlContent: string): NmlParseResult {
  console.log('[NML Parser] Starting parse, XML length:', xmlContent.length);
  console.log('[NML Parser] Raw XML preview:', xmlContent.substring(0, 300));

  const doc = new DOMParser().parseFromString(xmlContent, 'text/xml');

  const parseError = doc.querySelector('parsererror');
  if (parseError) throw new Error(`XML parse error: ${parseError.textContent}`);

  const collection = doc.querySelector('COLLECTION');
  if (!collection) throw new Error('No COLLECTION element found');

  const entries = collection.querySelectorAll('ENTRY');
  console.log('[NML Parser] Found entries:', entries.length);
  if (entries.length === 0) throw new Error('No ENTRY elements found in COLLECTION');

  const tracks: NmlTrack[] = [];
  let withBpm = 0, withKey = 0, missingFiles = 0;

  entries.forEach((entry, i) => {
    try {
      const title = entry.getAttribute('TITLE') || 'Unknown';
      const artist = entry.getAttribute('ARTIST') || 'Unknown Artist';

      const bpm = numAttr(entry.querySelector('TEMPO'), 'BPM');
      if (bpm !== null) withBpm++;

      const keyVal = numAttr(entry.querySelector('MUSICAL_KEY'), 'VALUE');
      const keyCamelot = keyVal !== null ? musicalKeyToCamelot(keyVal) : null;
      if (keyCamelot) withKey++;

      const info = entry.querySelector('INFO');
      const genre = info?.getAttribute('GENRE') || entry.getAttribute('GENRE') || null;

      const ranking = numAttr(info, 'RANKING');
      const ratingAttr = numAttr(entry, 'RATING');
      const rating = ranking && ranking > 0 ? Math.min(5, Math.round((ranking / 100) * 5)) : ratingAttr != null ? Math.min(5, ratingAttr) : 0;

      const location = entry.querySelector('LOCATION');
      const file = location?.getAttribute('FILE') || '';
      if (!file) missingFiles++;
      const filePath = file ? `${location?.getAttribute('VOLUME') ?? ''}${location?.getAttribute('DIR') ?? ''}${file}` : '';

      tracks.push({ title, artist, bpm: bpm != null ? Math.round(bpm * 10) / 10 : null, keyCamelot, genre, rating, filePath });
      console.log(`[NML Parser] Track ${i}: ${artist} - ${title}, BPM: ${bpm}, Key: ${keyCamelot}`);
    } catch (err) {
      console.error(`[NML Parser] Error parsing entry ${i}:`, err);
    }
  });

  console.log('[NML Parser] Total tracks:', tracks.length, 'withBpm:', withBpm, 'withKey:', withKey, 'missingFiles:', missingFiles);
  return { tracks, stats: { total: tracks.length, withBpm, withKey, missingFiles } };
}
