import { getCompatibilityScore } from '@/lib/camelotWheel';
import type { Track, ZoneId } from '@/types';

export interface Recommendation {
  track: Track;
  score: number;
  reason: string;
}

const ENERGY_TARGETS: Record<ZoneId, [number, number]> = {
  intro: [1, 4], build: [4, 7], peak: [7, 10], outro: [1, 4],
};

export function recommendNextTracks(
  currentTrack: Track, library: Track[], phase: ZoneId, excludeIds: string[] = [],
): Recommendation[] {
  const used = new Set(excludeIds.concat(currentTrack.id));
  const [minE, maxE] = ENERGY_TARGETS[phase];

  return library
    .filter((t) => !used.has(t.id))
    .map((track) => {
      let score = 0;
      const reasons: string[] = [];

      const keyScore = getCompatibilityScore(currentTrack.keyCamelot ?? '', track.keyCamelot ?? '');
      score += keyScore * 0.4;
      if (keyScore >= 80) reasons.push(`Harmonic: ${track.keyCamelot}`);

      if (currentTrack.bpm && track.bpm) {
        const pct = (Math.abs(currentTrack.bpm - track.bpm) / currentTrack.bpm) * 100;
        if (pct <= 3) { score += 100 * 0.3; reasons.push(`BPM: ${track.bpm}`); }
        else if (pct <= 5) score += 70 * 0.3;
        else if (pct <= 10) score += 40 * 0.3;
      }

      if (track.energy !== null && track.energy >= minE && track.energy <= maxE) {
        score += 100 * 0.3;
        reasons.push(`Energy fit: ${phase}`);
      }

      return { track, score: Math.round(score), reason: reasons.join(' • ') || 'No specific match' };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
