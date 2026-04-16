import React from 'react';
export function ReadOnlyBanner({ message = 'This content is read-only.' }: { message?: string }) {
  return (
    <div style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-warning-light)', color: 'var(--color-warning)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', borderRadius: 'var(--radius-md)' }}>
      {message}
    </div>
  );
}
