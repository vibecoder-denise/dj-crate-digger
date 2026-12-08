import { useState } from 'react';

interface Props {
  isDragging: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
  onDoubleClick?: (e: React.MouseEvent) => void;
  widthLabel?: number;
}

export function ColumnResizeHandle({ isDragging, onMouseDown, onDoubleClick, widthLabel }: Props) {
  const [hovered, setHovered] = useState(false);
  const active = isDragging;

  const bar = active ? '#06b6d4' : hovered ? '#a855f7' : '#a855f7';

  return (
    <span
      onMouseDown={onMouseDown}
      onDoubleClick={onDoubleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => e.stopPropagation()}
      className="group absolute right-0 top-0 h-full w-1.5 cursor-col-resize"
      style={{ zIndex: 20 }}
    >
      <span
        className="absolute inset-y-0 right-0 w-0.5 transition-colors duration-150"
        style={{
          backgroundColor: bar,
          opacity: active ? 1 : hovered ? 1 : 0,
        }}
      />
      {active && widthLabel !== undefined && (
        <span
          className="pointer-events-none absolute -top-7 right-0 -translate-x-1/2 whitespace-nowrap rounded bg-[#06b6d4] px-1.5 py-0.5 text-[10px] font-semibold text-black"
        >
          {widthLabel}px
        </span>
      )}
    </span>
  );
}
