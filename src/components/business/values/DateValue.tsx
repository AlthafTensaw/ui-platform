import React from 'react';
import { formatDate } from '../../../utils/formatters';

export interface DateValueProps {
  value: string | Date | null | undefined;
  format?: 'short' | 'long';
}

export function DateValue({ value, format = 'short' }: DateValueProps) {
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatDate(value, format)}</span>;
}
