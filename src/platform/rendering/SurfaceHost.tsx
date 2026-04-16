import React from 'react';
import { useAppSelector } from '../../app/store/hooks';
import { selectSurfaceOpen } from '../../app/store/selectors/index';
import { WidgetHost } from './WidgetHost';
import type { SurfaceDefinition } from '../pages/pageCompositionTypes';

export interface SurfaceHostProps {
  surfaces: SurfaceDefinition[];
}

export function SurfaceHost({ surfaces }: SurfaceHostProps) {
  return (
    <>
      {surfaces.map((surface) => (
        <SurfaceInstance key={surface.surfaceId} surface={surface} />
      ))}
    </>
  );
}

function SurfaceInstance({ surface }: { surface: SurfaceDefinition }) {
  const isOpen = useAppSelector(selectSurfaceOpen(surface.surfaceId));
  const shouldShow = surface.visibleByDefault || isOpen;

  if (!shouldShow || !surface.rootWidgetId) return null;

  return (
    <div data-surface-id={surface.surfaceId} data-surface-type={surface.surfaceType}>
      <WidgetHost instanceId={`${surface.surfaceId}:root`} widgetId={surface.rootWidgetId} />
    </div>
  );
}
