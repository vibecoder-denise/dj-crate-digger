export const CAMELOT_KEYS: string[] = [
  '1A', '2A', '3A', '4A', '5A', '6A', '7A', '8A', '9A', '10A', '11A', '12A',
  '1B', '2B', '3B', '4B', '5B', '6B', '7B', '8B', '9B', '10B', '11B', '12B',
];

export const MUSICAL_KEY_MAP: Record<number, string> = {
  0: '11B', 1: '6B', 2: '1B', 3: '7B', 4: '8B', 5: '9B', 6: '10B', 7: '11B',
  8: '12B', 9: '1B', 10: '2B', 11: '3B',
  12: '11A', 13: '6A', 14: '1A', 15: '8A', 16: '3A', 17: '10A', 18: '5A',
  19: '12A', 20: '7A', 21: '2A', 22: '9A', 23: '4A',
};

function parseCamelot(key: string): { num: number; letter: 'A' | 'B' } | null {
  const match = key.match(/^(\d{1,2})([AB])$/);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  if (num < 1 || num > 12) return null;
  return { num, letter: match[2] as 'A' | 'B' };
}

function wrap12(n: number): number {
  if (n < 1) return 12;
  if (n > 12) return 1;
  return n;
}

export function musicalKeyToCamelot(value: number): string | null {
  return MUSICAL_KEY_MAP[value] ?? null;
}

export function getCompatibleKeys(key: string): string[] {
  const parsed = parseCamelot(key);
  if (!parsed) return [];
  const { num, letter } = parsed;
  return [
    `${num}${letter}`,
    `${num}${letter === 'A' ? 'B' : 'A'}`,
    `${wrap12(num - 1)}${letter}`,
    `${wrap12(num + 1)}${letter}`,
  ];
}

export function areKeysCompatible(keyA: string, keyB: string): boolean {
  return getCompatibleKeys(keyA).includes(keyB);
}

export function camelotRank(key: string | null): number {
  if (!key) return CAMELOT_KEYS.length;
  const idx = CAMELOT_KEYS.indexOf(key);
  return idx === -1 ? CAMELOT_KEYS.length : idx;
}

export function getKeyColor(key: string): string {
  const parsed = parseCamelot(key);
  if (!parsed) return '#26262f';
  const palette = [
    '#3b82f6', '#06b6d4', '#10b981', '#84cc16', '#eab308', '#f59e0b',
    '#ef4444', '#ec4899', '#a855f7', '#8b5cf6', '#6366f1', '#0ea5e9',
  ];
  return palette[(parsed.num - 1) % palette.length];
}
