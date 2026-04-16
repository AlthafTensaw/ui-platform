import React from 'react';
import styles from './ArchetypeShell.module.css';
import type { DensityMode } from '../archetypes/layoutArchetypes';

export interface ArchetypeShellProps {
  layoutArchetypeId: string;
  panelWidths?: Partial<Record<'leftPanel' | 'rightPanel', number>>;
  density?: DensityMode;
  children: React.ReactNode;
}

function getGridTemplate(id: string, widths?: ArchetypeShellProps['panelWidths']): string {
  const left = `${widths?.leftPanel ?? 280}px`;
  const right = `${widths?.rightPanel ?? 420}px`;
  switch (id) {
    case 'threePanelWorkspace':
    case 'threePanelWorkspaceWithTabs':
      return `${left} minmax(0, 1fr) ${right}`;
    case 'masterDetailAdmin':
      return `${left} minmax(0, 1fr)`;
    default:
      return 'minmax(0, 1fr)';
  }
}

export function ArchetypeShell({ layoutArchetypeId, panelWidths, density = 'compact', children }: ArchetypeShellProps) {
  return (
    <div
      className={styles.shell}
      data-layout-archetype={layoutArchetypeId}
      data-density={density}
      style={{ gridTemplateColumns: getGridTemplate(layoutArchetypeId, panelWidths) }}
    >
      {children}
    </div>
  );
}
