import { useResizable } from '@/hooks/useResizable';

interface Props {
  zoneId: string;
  defaultHeight: number;
  minHeight: number;
}

export function useResizableZone({ zoneId, defaultHeight, minHeight }: Props) {
  return useResizable({
    storageKey: `crate_zone_${zoneId}`,
    defaultSize: defaultHeight,
    minSize: minHeight,
    maxSize: 800,
    axis: 'y',
  });
}
