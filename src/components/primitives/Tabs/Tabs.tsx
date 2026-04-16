import React from 'react';
import styles from './Tabs.module.css';

export interface TabItem { id: string; label: string; disabled?: boolean; }

export interface TabsProps {
  items: TabItem[];
  activeTabId: string;
  onChange: (tabId: string) => void;
}

export function Tabs({ items, activeTabId, onChange }: TabsProps) {
  return (
    <div className={styles.tabList} role="tablist">
      {items.map((item) => (
        <button
          key={item.id} type="button" role="tab"
          className={`${styles.tab} ${activeTabId === item.id ? styles.tabActive : ''}`}
          disabled={item.disabled}
          aria-selected={activeTabId === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
