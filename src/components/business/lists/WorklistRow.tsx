import React from 'react';
import { StatusChip } from '../values/StatusChip';
import { MoneyValue } from '../values/MoneyValue';

export interface WorklistRowProps {
  primaryLabel: string;
  secondaryLabel?: string;
  meta?: Array<{ label: string; value: string | number }>;
  status?: string;
  amount?: number;
  selected?: boolean;
  onClick?: () => void;
}

export function WorklistRow({ primaryLabel, secondaryLabel, meta, status, amount, selected = false, onClick }: WorklistRowProps) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: 'var(--space-3) var(--space-4)',
        cursor: 'pointer',
        borderLeft: selected ? '3px solid var(--color-primary)' : '3px solid transparent',
        background: selected ? 'var(--color-primary-light)' : 'transparent',
        borderBottom: '1px solid var(--color-border-light)',
        transition: 'background var(--transition-fast)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 'var(--font-weight-medium)', color: selected ? 'var(--color-primary-dark)' : 'var(--color-primary)', fontSize: 'var(--font-size-base)' }}>
            {primaryLabel}
          </div>
          {secondaryLabel && <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>{secondaryLabel}</div>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
          {amount != null && <MoneyValue value={amount} compact />}
          {status && <StatusChip status={status} />}
        </div>
      </div>
      {meta?.length ? (
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-400)' }}>
          {meta.map((m) => <span key={m.label}>#{String(m.value)}</span>)}
        </div>
      ) : null}
    </div>
  );
}
