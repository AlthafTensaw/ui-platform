import React from 'react';
import { Spinner } from '../../primitives/Spinner/Spinner';

export interface LoadingStateProps { title?: string; description?: string; compact?: boolean; }

export function LoadingState({ title = 'Loading', description, compact = false }: LoadingStateProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: compact ? 'var(--space-2)' : 'var(--space-6)', justifyContent: 'center' }}>
      <Spinner size={compact ? 16 : 24} />
      <div>
        <div style={{ fontWeight: 'var(--font-weight-medium)', color: 'var(--color-gray-700)' }}>{title}</div>
        {description && <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-400)', marginTop: 2 }}>{description}</div>}
      </div>
    </div>
  );
}
