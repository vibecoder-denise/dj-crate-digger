import { Disc3, Activity, Music2, Gauge } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: string;
}

function StatItem({ icon, label, value, accent }: StatItemProps) {
  return (
    <div className="flex min-w-[12.5rem] shrink-0 items-center gap-3 rounded-lg border border-base-border bg-base-card px-4 py-2 md:min-w-0">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${accent}1a`, color: accent }}
      >
        {icon}
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="whitespace-nowrap text-xs font-medium uppercase tracking-wide text-neutral-500">
          {label}
        </span>
        <span className="truncate text-sm font-semibold text-neutral-100">{value}</span>
      </div>
    </div>
  );
}

export interface StatsBarProps {
  total: number;
  withBpm: number;
  withKey: number;
  topGenre: string;
  bpmRange: string;
}

export function StatsBar({ total, withBpm, withKey, topGenre, bpmRange }: StatsBarProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar md:grid md:grid-cols-4 md:overflow-visible md:pb-0 lg:grid-cols-5">
      <StatItem icon={<Disc3 size={18} />} label="Total Tracks" value={String(total)} accent="#a855f7" />
      <StatItem icon={<Activity size={18} />} label="With BPM" value={`${withBpm} / ${total}`} accent="#06b6d4" />
      <StatItem icon={<Music2 size={18} />} label="With Key" value={`${withKey} / ${total}`} accent="#10b981" />
      <StatItem icon={<Gauge size={18} />} label="Top Genre" value={topGenre} accent="#eab308" />
      <StatItem icon={<Activity size={18} />} label="BPM Range" value={bpmRange} accent="#ef4444" />
    </div>
  );
}
