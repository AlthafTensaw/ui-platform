import React from 'react';
import { Button } from '../../primitives/Button/Button';

export interface PageFatalErrorStateProps { title?: string; description?: string; onRetry?: () => void; }

export function PageFatalErrorState({ title = 'Page failed to load', description, onRetry }: PageFatalErrorStateProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: 'var(--space-4)' }}>
      <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-error)' }}>{title}</div>
      {description && <div style={{ color: 'var(--color-gray-500)' }}>{description}</div>}
      {onRetry && <Button variant="primary" onClick={onRetry}>Retry</Button>}
    </div>
  );
}
