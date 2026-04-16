import React from 'react';
import styles from './SchemaDataGrid.module.css';
import { EmptyState } from '../../state/EmptyState/EmptyState';
import { Button } from '../../primitives/Button/Button';
import { formatterMap } from '../../../utils/formatters';

export interface SchemaGridColumn {
  id: string;
  label: string;
  align?: 'left' | 'center' | 'right';
  type?: 'text' | 'date' | 'currency' | 'number' | 'status' | 'phone';
  sortable?: boolean;
  width?: string;
}

export interface SchemaGridRowAction {
  id: string;
  label: string;
  permission?: string;
  confirm?: boolean;
  variant?: 'secondary' | 'danger' | 'ghost';
}

export interface SchemaDataGridSchema {
  gridId: string;
  rowKey: string;
  defaultSort?: Array<{ field: string; direction: 'asc' | 'desc' }>;
  columns: SchemaGridColumn[];
  rowActions?: SchemaGridRowAction[];
  emptyState?: { title: string; description?: string };
  showTotals?: boolean;
  totalColumns?: string[];
}

export interface SchemaDataGridProps<R extends Record<string, unknown> = Record<string, unknown>> {
  schema: SchemaDataGridSchema;
  rows: R[];
  title?: string;
  onRowAction?: (actionId: string, row: R) => void;
  onSort?: (field: string, direction: 'asc' | 'desc') => void;
}

function formatCell(type: string | undefined, value: unknown): string {
  if (value == null) return '';
  const formatter = type ? formatterMap[type] : undefined;
  if (formatter) return formatter(value);
  return String(value);
}

export function SchemaDataGrid<R extends Record<string, unknown>>({ schema, rows, title, onRowAction, onSort }: SchemaDataGridProps<R>) {
  if (!rows.length) {
    return <EmptyState title={schema.emptyState?.title ?? 'No rows'} description={schema.emptyState?.description} />;
  }

  return (
    <div className={styles.wrapper}>
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {schema.columns.map((col) => (
                <th key={col.id}
                  className={`${styles.th} ${col.align === 'right' ? styles.alignRight : ''} ${col.align === 'center' ? styles.alignCenter : ''} ${col.sortable ? styles.thSortable : ''}`}
                  style={col.width ? { width: col.width } : undefined}
                  onClick={col.sortable ? () => onSort?.(col.id, 'asc') : undefined}
                >
                  {col.label}
                </th>
              ))}
              {schema.rowActions?.length ? <th className={styles.th}>Actions</th> : null}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const key = String(row[schema.rowKey] ?? idx);
              return (
                <tr key={key} className={styles.tr}>
                  {schema.columns.map((col) => (
                    <td key={col.id} className={`${styles.td} ${col.align === 'right' ? styles.alignRight : ''} ${col.align === 'center' ? styles.alignCenter : ''}`}>
                      {formatCell(col.type, row[col.id])}
                    </td>
                  ))}
                  {schema.rowActions?.length ? (
                    <td className={styles.td}>
                      <div className={styles.actions}>
                        {schema.rowActions.map((action) => (
                          <Button key={action.id} variant={action.variant ?? 'ghost'} size="sm"
                            onClick={() => {
                              if (action.confirm && !window.confirm(`Confirm ${action.label}?`)) return;
                              onRowAction?.(action.id, row);
                            }}>{action.label}</Button>
                        ))}
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
            {schema.showTotals && schema.totalColumns?.length ? (
              <tr className={styles.totalsRow}>
                {schema.columns.map((col) => (
                  <td key={col.id} className={`${styles.td} ${col.align === 'right' ? styles.alignRight : ''}`}>
                    {schema.totalColumns?.includes(col.id)
                      ? formatCell(col.type, rows.reduce((sum, r) => sum + (Number(r[col.id]) || 0), 0))
                      : col === schema.columns[0] ? 'Totals' : ''}
                  </td>
                ))}
                {schema.rowActions?.length ? <td className={styles.td} /> : null}
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
