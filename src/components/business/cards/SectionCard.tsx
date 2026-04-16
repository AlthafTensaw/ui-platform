import React, { useState } from 'react';
import styles from './SectionCard.module.css';

export interface SectionCardProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  children: React.ReactNode;
}

export function SectionCard({ title, subtitle, actions, collapsible = false, defaultExpanded = true, children }: SectionCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{title}</div>
          {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        </div>
        <div className={styles.headerActions}>
          {actions}
          {collapsible && (
            <button type="button" className={styles.toggle} onClick={() => setExpanded((p) => !p)}>
              {expanded ? '▾' : '▸'}
            </button>
          )}
        </div>
      </header>
      {expanded && <div className={styles.body}>{children}</div>}
    </section>
  );
}
