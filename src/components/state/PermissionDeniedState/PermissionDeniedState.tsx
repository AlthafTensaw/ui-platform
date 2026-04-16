import React from 'react';

export interface PermissionDeniedStateProps { title?: string; description?: string; }

export function PermissionDeniedState({ title = 'Permission denied', description = 'You do not have permission to view this content.' }: PermissionDeniedStateProps) {
  return (
    <div style={{ padding: 'var(--space-6)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', background: 'var(--color-gray-50)', textAlign: 'center' }}>
      <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-gray-700)' }}>{title}</div>
      <div style={{ color: 'var(--color-gray-400)', marginTop: 'var(--space-1)', fontSize: 'var(--font-size-sm)' }}>{description}</div>
    </div>
  );
}
