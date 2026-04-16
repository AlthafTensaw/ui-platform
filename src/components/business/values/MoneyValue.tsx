import React from 'react';
import { formatCurrency } from '../../../utils/formatters';

export interface MoneyValueProps {
  value: number | null | undefined;
  compact?: boolean;
}

export function MoneyValue({ value, compact = false }: MoneyValueProps) {
  const display = formatCurrency(value);
  const isNegative = (value ?? 0) < 0;
  return (
    <span style={{
      color: isNegative ? 'var(--color-error)' : 'var(--color-gray-900)',
      fontWeight: compact ? 'var(--font-weight-regular)' : 'var(--font-weight-medium)',
      fontVariantNumeric: 'tabular-nums',
    }}>
      {display}
    </span>
  );
}
