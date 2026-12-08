import { getCompatibleKeys } from '@/lib/camelot';
import { CAMELOT_KEYS } from '@/lib/camelot';

interface Props {
  currentKey: string | null;
  size?: number;
}

export function CamelotWheel({ currentKey, size = 160 }: Props) {
  const center = size / 2;
  const radius = size / 2 - 14;
  const compatible = currentKey ? new Set(getCompatibleKeys(currentKey)) : new Set<string>();

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} className="shrink-0">
        {CAMELOT_KEYS.map((key) => {
          const idx = CAMELOT_KEYS.indexOf(key);
          const isA = key.endsWith('A');
          const ringIdx = isA ? idx : idx - 12;
          const angle = (ringIdx / 12) * Math.PI * 2 - Math.PI / 2;
          const r = isA ? radius : radius - 18;
          const x = center + Math.cos(angle) * r;
          const y = center + Math.sin(angle) * r;

          const isCurrent = key === currentKey;
          const isCompatible = compatible.has(key);

          let fill = '#1a1a22';
          let stroke = '#26262f';
          let textColor = '#6b6b76';
          if (isCurrent) { fill = '#06b6d4'; stroke = '#06b6d4'; textColor = '#fff'; }
          else if (isCompatible) { fill = '#10b98122'; stroke = '#10b98188'; textColor = '#10b981'; }

          return (
            <g key={key}>
              <circle
                cx={x} cy={y} r={isCurrent ? 10 : 8}
                fill={fill} stroke={stroke} strokeWidth={1.5}
                style={{ transition: 'all 0.3s ease' }}
              />
              <text
                x={x} y={y + 3}
                textAnchor="middle"
                fontSize={isCurrent ? 8 : 7}
                fill={textColor}
                fontFamily="monospace"
                fontWeight={isCurrent ? 700 : 500}
                style={{ transition: 'all 0.3s ease' }}
              >
                {key}
              </text>
            </g>
          );
        })}
        {currentKey && (
          <circle cx={center} cy={center} r={radius + 10} fill="none" stroke="#06b6d422" strokeWidth={1} strokeDasharray="2 4" />
        )}
      </svg>
      <span className="text-[10px] font-medium text-neutral-500">
        {currentKey ? `Key: ${currentKey}` : 'No track selected'}
      </span>
    </div>
  );
}
