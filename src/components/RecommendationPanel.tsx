import { Sparkles, Plus } from 'lucide-react';
import { CamelotBadge } from '@/components/CamelotBadge';
import { BpmBar } from '@/components/BpmBar';
import { getCamelotMood } from '@/lib/camelotMood';
import type { Recommendation } from '@/lib/recommender';

interface Props {
  recommendations: Recommendation[];
  onAdd: (trackId: string) => void;
  currentKey?: string | null;
}

function scoreColor(score: number): string {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#eab308';
  return '#ef4444';
}

export function RecommendationPanel({ recommendations, onAdd, currentKey }: Props) {
  if (recommendations.length === 0) return null;

  const currentMood = getCamelotMood(currentKey ?? null);

  return (
    <div className="mt-2 mb-1 rounded-lg border border-base-border bg-base-bg/60 p-2">
      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
        <Sparkles size={11} className="text-primary" />
        Recommended Next
      </div>
      <div className="flex flex-col gap-1.5">
        {recommendations.map((rec) => {
          const color = scoreColor(rec.score);
          const recMood = getCamelotMood(rec.track.keyCamelot);
          return (
            <button
              key={rec.track.id}
              onClick={() => onAdd(rec.track.id)}
              className="group flex items-center gap-2 rounded-md border border-base-border bg-base-card p-1.5 text-left transition-all hover:border-base-border-light hover:bg-base-card/80"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-[11px] font-medium text-neutral-200">{rec.track.title}</span>
                <span className="truncate text-[9px] text-neutral-500">{rec.track.artist}</span>
                <div className="flex items-center gap-1.5">
                  <BpmBar bpm={rec.track.bpm} showValue />
                  <CamelotBadge keyCamelot={rec.track.keyCamelot} size="sm" />
                </div>
                <span className="text-[9px] text-neutral-500">
                  {rec.reason}
                  {rec.track.keyCamelot && currentKey && (
                    <span className="ml-1 opacity-80">
                      ({currentMood.emoji} {currentKey} {`\u2192`} {recMood.emoji} {rec.track.keyCamelot})
                    </span>
                  )}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="relative h-1.5 w-12 overflow-hidden rounded-full bg-base-border">
                  <div
                    className="absolute left-0 top-0 h-full rounded-full transition-all"
                    style={{ width: `${rec.score}%`, backgroundColor: color }}
                  />
                </div>
                <span className="font-mono text-[9px] font-semibold" style={{ color }}>{rec.score}%</span>
                <Plus size={12} className="text-neutral-600 transition-colors group-hover:text-neutral-300" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
