export function getCompatibilityScore(key1: string, key2: string): number {
  if (!key1 || !key2) return 0;
  if (key1 === key2) return 100;

  const m1 = key1.match(/^(\d+)([AB])$/);
  const m2 = key2.match(/^(\d+)([AB])$/);
  if (!m1 || !m2) return 0;

  const n1 = parseInt(m1[1], 10), n2 = parseInt(m2[1], 10);
  const l1 = m1[2], l2 = m2[2];
  const diff = Math.abs(n1 - n2);

  if (n1 === n2 && l1 !== l2) return 90;
  if (diff === 1 || diff === 11) {
    return l1 === l2 ? 80 : 0;
  }
  if (diff === 2 || diff === 10) return 60;
  return 0;
}
