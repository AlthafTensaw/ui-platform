import React from 'react';
import { Button } from '../Button/Button';

export interface PaginationProps {
  page: number;
  pageSize: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
}

export function Pagination({ page, pageSize, totalRecords, onPageChange, onPageSizeChange, pageSizeOptions = [25, 50] }: PaginationProps) {
  const totalPages = Math.ceil(totalRecords / pageSize);
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalRecords);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) 0', fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>
      <span>Displaying {start}-{end} of {totalRecords}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Previous</Button>
        <span style={{ padding: '4px 12px', background: 'var(--color-primary)', color: 'var(--color-white)', borderRadius: 'var(--radius-md)', fontWeight: 600 }}>{page}</span>
        <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>▸</Button>
        {pageSizeOptions.map((s) => (
          <Button key={s} variant={s === pageSize ? 'primary' : 'ghost'} size="sm"
            onClick={() => onPageSizeChange?.(s)}>{s}</Button>
        ))}
      </div>
    </div>
  );
}
