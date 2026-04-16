import type { WidgetRegistry } from './widgetTypes';

/**
 * Widget Registry — central map of widgetId → { manifest, component }.
 * Populate as widgets are built. WidgetHost resolves from this.
 */
export const widgetRegistry: WidgetRegistry = {};

export function registerWidget(entry: WidgetRegistry[string]): void {
  const { widgetId } = entry.manifest;
  if (widgetRegistry[widgetId]) {
    console.warn(`Widget "${widgetId}" already registered — overwriting.`);
  }
  widgetRegistry[widgetId] = entry;
}

export function getWidgetEntry(widgetId: string): WidgetRegistry[string] | undefined {
  return widgetRegistry[widgetId];
}
