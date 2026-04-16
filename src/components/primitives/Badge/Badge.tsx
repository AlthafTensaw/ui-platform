import React from 'react';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

const VARIANT_STYLES: Record<BadgeVariant, React.CSSProperties> = {
  success: { background: 'var(--color-success-light)', color: 'var(--color-success)' },
  warning: { background: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  error:   { background: 'var(--color-error-light)',   color: 'var(--color-error)' },
  info:    { background: 'var(--color-info-light)',    color: 'var(--color-info)' },
  neutral: { background: 'var(--color-gray-100)',      color: 'var(--color-gray-600)' },
};

export interface BadgeProps { variant?: BadgeVariant; children: React.ReactNode; }

export function Badge({ variant = 'neutral', children }: BadgeProps) {
  return (
    <span style={{
      ...VARIANT_STYLES[variant],
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 8px', borderRadius: 'var(--radius-full)',
      fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
      lineHeight: 1.5,
    }}>
      {children}
    </span>
  );
}
