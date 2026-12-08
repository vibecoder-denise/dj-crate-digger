import type { Track } from '@/types';

const artists = [
  'Charlotte de Witte', 'Adam Beyer', 'Nina Kraviz', 'Amelie Lens',
  'Carl Cox', 'Richie Hawtin', 'Dubfire', 'Maceo Plex',
  'Hot Since 82', 'Sol Ortega', 'Enrico Sangiuliano', 'Deborah De Luca',
  'Alignment', 'I Hate Models', 'Klangkuenstler', 'Lilly Palmer',
  'Nora En Pure', 'CamelPhat', 'Fisher', 'Chris Lake',
  'Patrick Topping', 'Solardo', 'Eli Brown', 'Calussa',
];

const titleWords = [
  'Midnight', 'Acid', 'Hypnotic', 'Distant', 'Reactor', 'Voltage',
  'Neon', 'Underground', 'Pulse', 'System', 'Eclipse', 'Signal',
  'Crystalline', 'Fracture', 'Oblivion', 'Catalyst', 'Resonance',
  'Velocity', 'Shadows', 'Frequencies', 'Phase', 'Dark Matter',
  'Continuum', 'Mirage', 'Ritual', 'Static', 'Analog', 'Turbulence',
];

const genres = ['Techno', 'Tech House', 'Melodic Techno', 'Deep House'];
const keys = [
  '8A', '5A', '10A', '12A', '3A', '6A', '11A', '2A',
  '9B', '1B', '7B', '4B', '11B', '6B', '2B', '10B',
];

function genId(i: number): string {
  return `demo-${i}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createDemoTracks(): Track[] {
  const tracks: Track[] = [];
  for (let i = 0; i < 30; i++) {
    const titleWord = titleWords[i % titleWords.length];
    const suffix = titleWords[(i + 7) % titleWords.length];
    const title = i % 3 === 0 ? `${titleWord} (${suffix} Mix)` : `${titleWord} ${suffix}`;
    const bpm = 120 + Math.round(Math.random() * 10 * 10) / 10;
    tracks.push({
      id: genId(i),
      title,
      artist: artists[i % artists.length],
      bpm,
      keyCamelot: keys[i % keys.length],
      genre: genres[i % genres.length],
      energy: Math.floor(Math.random() * 6) + 4,
      rating: Math.floor(Math.random() * 4) + 2,
      dateAdded: new Date(Date.now() - i * 86400000).toISOString(),
    });
  }
  return tracks;
}
