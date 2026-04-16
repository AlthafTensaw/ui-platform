import React from 'react';
import { Badge, type BadgeVariant } from '../../primitives/Badge/Badge';

const STATUS_VARIANT_MAP: Record<string, BadgeVariant> = {
  active: 'success', approved: 'success', paid: 'success', completed: 'success',
  pending: 'warning', submitted: 'warning', inProgress: 'warning', review: 'warning',
  denied: 'error', rejected: 'error', failed: 'error', void: 'error',
  inactive: 'neutral', draft: 'neutral', cancelled: 'neutral',
};

export interface StatusChipProps {
  status: string;
  variant?: BadgeVariant;
}

export function StatusChip({ status, variant }: StatusChipProps) {
  const v = variant ?? STATUS_VARIANT_MAP[status.toLowerCase()] ?? 'neutral';
  return <Badge variant={v}>{status}</Badge>;
}
