import React from 'react';
export function UnsavedChangesBanner({ message = 'You have unsaved changes.' }: { message?: string }) {
  return (
    <div style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-info-light)', color: 'var(--color-info)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', borderRadius: 'var(--radius-md)' }}>
      {message}
    </div>
  );
}
