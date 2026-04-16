import React, { useState } from 'react';
import { Tabs } from '../../primitives/Tabs/Tabs';

export interface SchemaTabDefinition {
  id: string;
  label: string;
  disabled?: boolean;
  visibleWhen?: { flag: string };
}

export interface SchemaTabsSchema {
  tabsId: string;
  tabs: SchemaTabDefinition[];
  defaultTabId?: string;
}

export interface SchemaTabsProps {
  schema: SchemaTabsSchema;
  featureFlags?: Record<string, boolean>;
  renderContent: (tabId: string) => React.ReactNode;
}

export function SchemaTabs({ schema, featureFlags = {}, renderContent }: SchemaTabsProps) {
  const visibleTabs = schema.tabs.filter((t) => !t.visibleWhen || featureFlags[t.visibleWhen.flag]);
  const [active, setActive] = useState(schema.defaultTabId ?? visibleTabs[0]?.id ?? '');

  return (
    <div>
      <Tabs items={visibleTabs} activeTabId={active} onChange={setActive} />
      <div style={{ padding: 'var(--space-4) 0' }}>{renderContent(active)}</div>
    </div>
  );
}
