import React from 'react';
import { Button } from '../../primitives/Button/Button';

export interface ErrorStateProps { title?: string; description?: string; onRetry?: () => void; compact?: boolean; }

export function ErrorState({ title = 'Something went wrong', description, onRetry, compact = false }: ErrorStateProps) {
  return (
    <div style={{ padding: compact ? 'var(--space-3)' : 'var(--space-6)', border: '1px solid var(--color-error-light)', borderRadius: 'var(--radius-lg)', background: 'var(--color-error-light)' }}>
      <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-error)' }}>{title}</div>
      {description && <div style={{ color: 'var(--color-gray-600)', marginTop: 'var(--space-1)', fontSize: 'var(--font-size-sm)' }}>{description}</div>}
      {onRetry && <div style={{ marginTop: 'var(--space-3)' }}><Button variant="secondary" size="sm" onClick={onRetry}>Retry</Button></div>}
    </div>
  );
}
