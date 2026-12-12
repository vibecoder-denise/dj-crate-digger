import type { SetZone, Track } from '@/types';
import { CAMELOT_KEYS } from '@/lib/camelot';

const csvEscape = (v: string): string =>
  /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;


export function calculateAvgBpm(tracks: Track[]): number | null {
  const bpms = tracks.map((t) => t.bpm).filter((b): b is number => b !== null);
  if (!bpms.length) return null;
  return Math.round((bpms.reduce((a, b) => a + b, 0) / bpms.length) * 10) / 10;
}

export function calculateDuration(trackCount: number): string {
  const mins = trackCount * 5;
  if (mins < 60) return `~${mins} min`;
  return `~${Math.floor(mins / 60)}h ${Math.round(mins % 60)}m`;
}

export function getKeyRange(tracks: Track[]): string {
  const ranks = tracks
    .map((t) => t.keyCamelot)
    .filter((k): k is string => !!k)
    .map((k) => CAMELOT_KEYS.indexOf(k))
    .filter((r) => r >= 0)
    .sort((a, b) => a - b);
  if (!ranks.length) return 'N/A';
  return `${CAMELOT_KEYS[ranks[0]]} – ${CAMELOT_KEYS[ranks[ranks.length - 1]]}`;
}

export function exportSetToTxt(set: SetZone[], generatedAt: Date = new Date()): string {
  const all = set.flatMap((z) => z.tracks);
  const avgBpm = calculateAvgBpm(all);
  const date = generatedAt.toLocaleString();
  let out = `DJ SET — ${date}\n${all.length} tracks · ${calculateDuration(all.length)} · Avg BPM: ${avgBpm ?? 'N/A'} · Key Range: ${getKeyRange(all)}\n\n`;
  let pos = 1;
  for (const z of set) {
    if (!z.tracks.length) continue;
    out += `── ${z.name.toUpperCase()} ──\n`;
    for (const t of z.tracks) {
      const bpm = t.bpm !== null ? `${t.bpm.toFixed(0)}` : '---';
      out += `${String(pos++).padStart(2, '0')}. ${t.title} — ${t.artist} [${bpm} BPM · ${t.keyCamelot ?? '—'}]\n`;
    }
    out += '\n';
  }
  return out.trimEnd();
}

export function exportSetToCsv(set: SetZone[]): string {
  const rows = ['Position,Zone,Title,Artist,BPM,Key,Genre,Energy,Rating'];
  let pos = 1;
  for (const z of set) {
    for (const t of z.tracks) {
      rows.push([
        pos++, csvEscape(z.name), csvEscape(t.title), csvEscape(t.artist),
        t.bpm !== null ? t.bpm.toFixed(1) : '',
        t.keyCamelot ?? '', csvEscape(t.genre ?? ''),
        t.energy !== null ? t.energy.toFixed(1) : '', t.rating,
      ].join(','));
    }
  }
  return '\uFEFF' + rows.join('\n');
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}
