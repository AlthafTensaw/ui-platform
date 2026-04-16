import React from 'react';
import { widgetRegistry } from '../widgets/widgetRegistry';
import { ErrorState } from '../../components/state/ErrorState/ErrorState';

export interface WidgetHostProps {
  instanceId: string;
  widgetId: string;
  widgetVersion?: string;
  titleOverride?: string;
  instanceConfig?: Record<string, unknown>;
}

export function WidgetHost({ instanceId, widgetId, widgetVersion, titleOverride, instanceConfig }: WidgetHostProps) {
  const entry = widgetRegistry[widgetId];

  if (!entry) {
    return <ErrorState title="Widget not found" description={`Unknown widgetId: ${widgetId}`} />;
  }

  const Component = entry.component;

  return (
    <div data-widget-host-id={instanceId} data-widget-id={widgetId}>
      <Component
        instanceId={instanceId}
        widgetId={widgetId}
        widgetVersion={widgetVersion}
        titleOverride={titleOverride}
        instanceConfig={instanceConfig}
      />
    </div>
  );
}
