import React, { useState } from 'react';
import styles from './ContainerRenderer.module.css';
import { WidgetHost } from './WidgetHost';
import { useAppDispatch, useAppSelector } from '../../app/store/hooks';
import { selectContainerActiveTab } from '../../app/store/selectors/index';
import { setContainerActiveTab } from '../../app/store/slices/uiSlice';
import type { ContainerInstanceDefinition } from '../pages/pageCompositionTypes';

export interface ContainerRendererProps {
  container: ContainerInstanceDefinition;
}

export function ContainerRenderer({ container }: ContainerRendererProps) {
  const dispatch = useAppDispatch();

  if (!container.visibleByDefault) return null;

  switch (container.containerType) {
    case 'tabs':
      return <TabsContainerRenderer container={container} />;
    case 'accordion':
      return <AccordionContainerRenderer container={container} />;
    case 'grid':
      return (
        <div className={styles.container} data-container-id={container.containerId}>
          {container.title && <div className={styles.containerTitle}>{container.title}</div>}
          <div className={styles.gridLayout}>
            {container.widgets.map((w) => (
              <WidgetHost key={w.instanceId} instanceId={w.instanceId} widgetId={w.widgetId}
                widgetVersion={w.widgetVersion} titleOverride={w.titleOverride}
                instanceConfig={w.props as Record<string, unknown>} />
            ))}
          </div>
        </div>
      );
    case 'split':
      return (
        <div className={styles.container} data-container-id={container.containerId}>
          <div className={styles.splitLayout}>
            {container.widgets.map((w) => (
              <WidgetHost key={w.instanceId} instanceId={w.instanceId} widgetId={w.widgetId}
                widgetVersion={w.widgetVersion} instanceConfig={w.props as Record<string, unknown>} />
            ))}
          </div>
        </div>
      );
    default: // stack, toolbar, surfaceHost
      return (
        <div className={styles.container} data-container-id={container.containerId}>
          {container.title && <div className={styles.containerTitle}>{container.title}</div>}
          <div className={styles.containerBody}>
            {container.widgets.map((w) => (
              <WidgetHost key={w.instanceId} instanceId={w.instanceId} widgetId={w.widgetId}
                widgetVersion={w.widgetVersion} titleOverride={w.titleOverride}
                instanceConfig={w.props as Record<string, unknown>} />
            ))}
          </div>
        </div>
      );
  }
}

/** Tabs container — renders tab bar and only the active widget */
function TabsContainerRenderer({ container }: { container: ContainerInstanceDefinition }) {
  const dispatch = useAppDispatch();
  const storedTab = useAppSelector(selectContainerActiveTab(container.containerId));
  const defaultTab = container.defaultActiveTab ?? container.widgets[0]?.instanceId ?? '';
  const activeTab = storedTab ?? defaultTab;

  return (
    <div className={styles.container} data-container-id={container.containerId} data-container-type="tabs">
      <div className={styles.tabBar}>
        {container.widgets.map((w) => (
          <button
            key={w.instanceId}
            type="button"
            className={`${styles.tab} ${activeTab === w.instanceId ? styles.tabActive : ''}`}
            onClick={() => dispatch(setContainerActiveTab({ containerId: container.containerId, tabId: w.instanceId }))}
          >
            {w.titleOverride ?? w.widgetId.replace(/Widget$/, '').replace(/([A-Z])/g, ' $1').trim()}
          </button>
        ))}
      </div>
      <div className={styles.containerBody}>
        {container.widgets.map((w) => (
          activeTab === w.instanceId ? (
            <WidgetHost key={w.instanceId} instanceId={w.instanceId} widgetId={w.widgetId}
              widgetVersion={w.widgetVersion} instanceConfig={w.props as Record<string, unknown>} />
          ) : null
        ))}
      </div>
    </div>
  );
}

/** Accordion container — each widget is collapsible */
function AccordionContainerRenderer({ container }: { container: ContainerInstanceDefinition }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(container.widgets.map((w, i) => [w.instanceId, i === 0]))
  );

  return (
    <div className={styles.container} data-container-id={container.containerId} data-container-type="accordion">
      {container.widgets.map((w) => (
        <div key={w.instanceId}>
          <div
            className={styles.accordionHeader}
            onClick={() => setExpanded((prev) => ({ ...prev, [w.instanceId]: !prev[w.instanceId] }))}
          >
            <span>{w.titleOverride ?? w.widgetId}</span>
            <span>{expanded[w.instanceId] ? '▾' : '▸'}</span>
          </div>
          {expanded[w.instanceId] && (
            <div className={styles.containerBody}>
              <WidgetHost instanceId={w.instanceId} widgetId={w.widgetId}
                widgetVersion={w.widgetVersion} instanceConfig={w.props as Record<string, unknown>} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
