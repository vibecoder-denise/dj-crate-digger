import { useResizable } from '@/hooks/useResizable';

interface Props {
  defaultWidth: number;
  minWidth: number;
  maxWidth: number;
  storageKey?: string;
  invert?: boolean;
}

export function useResizableSidebar({ defaultWidth, minWidth, maxWidth, storageKey = 'crate_sidebar_width', invert = false }: Props) {
  return useResizable({
    storageKey,
    defaultSize: defaultWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    axis: 'x',
    invert,
  });
}
