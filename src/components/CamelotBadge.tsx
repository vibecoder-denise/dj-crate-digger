import { getCamelotMood } from '@/lib/camelotMood';

interface Props {
  keyCamelot: string | null;
  size?: 'sm' | 'md';
  glow?: boolean;
}

export function CamelotBadge({ keyCamelot, size = 'md', glow = false }: Props) {
  const mood = getCamelotMood(keyCamelot);
  const padding = size === 'sm' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs';

  return (
    <span
      title={keyCamelot ? `${keyCamelot}: ${mood.mood} (${mood.season} vibe)` : undefined}
      className={`inline-flex items-center gap-1 rounded-md font-mono font-semibold ${padding}`}
      style={{
        backgroundColor: `${mood.color}22`,
        color: mood.color,
        border: `1px solid ${mood.color}55`,
        boxShadow: glow ? `0 0 10px ${mood.color}88` : 'none',
        transition: 'box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 12px ${mood.glowColor}`; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = glow ? `0 0 10px ${mood.color}88` : 'none'; }}
    >
      {keyCamelot ?? '—'}
      {keyCamelot && <span className="text-[0.85em]">{mood.emoji}</span>}
    </span>
  );
}
