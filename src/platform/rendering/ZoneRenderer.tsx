import React from 'react';
import styles from './ZoneRenderer.module.css';
import { ContainerRenderer } from './ContainerRenderer';
import type { ContainerInstanceDefinition } from '../pages/pageCompositionTypes';

export interface ZoneRendererProps {
  zoneId: string;
  containers: ContainerInstanceDefinition[];
}

export function ZoneRenderer({ zoneId, containers }: ZoneRendererProps) {
  return (
    <section className={styles.zone} data-zone-id={zoneId}>
      {containers.map((container) => (
        <ContainerRenderer key={container.containerId} container={container} />
      ))}
    </section>
  );
}
