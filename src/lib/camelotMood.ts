export interface CamelotMood {
  mood: string;
  season: string;
  emoji: string;
  color: string;
  glowColor: string;
}

export function getCamelotMood(key: string | null): CamelotMood {
  if (!key) return { mood: 'Unknown', season: 'Unknown', emoji: '❓', color: '#6b7280', glowColor: 'rgba(107,114,128,0.5)' };

  const isMinor = key.endsWith('A');
  const num = parseInt(key, 10);
  if (isNaN(num)) return { mood: 'Unknown', season: 'Unknown', emoji: '❓', color: '#6b7280', glowColor: 'rgba(107,114,128,0.5)' };

  if (num <= 4) {
    return isMinor
      ? { mood: 'Deep / Dark', season: 'Winter', emoji: '❄️', color: '#22d3ee', glowColor: 'rgba(34,211,238,0.5)' }
      : { mood: 'Uplifting / Warm', season: 'Early Spring', emoji: '🌱', color: '#34d399', glowColor: 'rgba(52,211,153,0.5)' };
  }
  if (num <= 8) {
    return isMinor
      ? { mood: 'Driving / Groovy', season: 'Autumn', emoji: '🍂', color: '#fbbf24', glowColor: 'rgba(251,191,36,0.5)' }
      : { mood: 'Energetic / Bright', season: 'Summer', emoji: '☀️', color: '#facc15', glowColor: 'rgba(250,204,21,0.5)' };
  }
  return isMinor
    ? { mood: 'Intense / Peak', season: 'Late Night', emoji: '🌑', color: '#c084fc', glowColor: 'rgba(192,132,252,0.5)' }
    : { mood: 'Euphoric / Anthem', season: 'Festival Peak', emoji: '🔥', color: '#fb7185', glowColor: 'rgba(251,113,133,0.5)' };
}
