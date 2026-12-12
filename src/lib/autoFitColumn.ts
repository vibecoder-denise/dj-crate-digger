import type { Track } from '@/types';
import type { SortColumn } from '@/types/sort';

const FONT = '12px Inter, system-ui, sans-serif';
const HEADER_FONT = '600 11px Inter, system-ui, sans-serif';
const PADDING = 24;

function getTextWidth(text: string, font: string): number {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return text.length * 8;
  ctx.font = font;
  return Math.ceil(ctx.measureText(text).width);
}

function getContentWidth(track: Track, column: SortColumn): number {
  switch (column) {
    case 'title':
      return getTextWidth(track.title, FONT);
    case 'artist':
      return getTextWidth(track.artist, FONT);
    case 'bpm':
      return getTextWidth(track.bpm !== null ? track.bpm.toFixed(1) : '—', FONT) + 56;
    case 'key':
      return track.keyCamelot ? 52 : 24;
    case 'genre':
      return getTextWidth(track.genre ?? '—', FONT);
    case 'energy':
      return 50;
    case 'rating':
      return 90;
    default:
      return 0;
  }
}

export function calculateAutoFitWidth(
  tracks: Track[],
  column: SortColumn,
  label: string,
  minWidth: number,
  maxWidth: number,
): number {
  const headerWidth = getTextWidth(label.toUpperCase(), HEADER_FONT) + PADDING + 20;
  let maxContent = 0;
  for (const track of tracks) {
    const w = getContentWidth(track, column) + PADDING;
    if (w > maxContent) maxContent = w;
  }
  const fit = Math.max(headerWidth, maxContent);
  return Math.max(minWidth, Math.min(maxWidth, Math.ceil(fit)));
}
