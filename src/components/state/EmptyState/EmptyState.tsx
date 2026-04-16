import React from 'react';

export interface EmptyStateProps { title?: string; description?: string; action?: React.ReactNode; compact?: boolean; }

export function EmptyState({ title = 'No data', description, action, compact = false }: EmptyStateProps) {
  return (
    <div style={{ padding: compact ? 'var(--space-3)' : 'var(--space-8)', textAlign: 'center', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-gray-700)' }}>{title}</div>
      {description && <div style={{ color: 'var(--color-gray-400)', marginTop: 'var(--space-1)', fontSize: 'var(--font-size-sm)' }}>{description}</div>}
      {action && <div style={{ marginTop: 'var(--space-4)' }}>{action}</div>}
    </div>
  );
}
