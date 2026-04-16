import React from 'react';

export interface WorklistField { id: string; label?: string; type?: string; }

export interface SchemaWorklistSchema {
  worklistId: string;
  rowKey: string;
  primaryField: string;
  secondaryField?: string;
  metaFields?: WorklistField[];
  statusField?: string;
}

export interface SchemaWorklistProps<R extends Record<string, unknown> = Record<string, unknown>> {
  schema: SchemaWorklistSchema;
  rows: R[];
  selectedId?: string | number;
  onSelect: (row: R) => void;
}

export function SchemaWorklist<R extends Record<string, unknown>>({ schema, rows, selectedId, onSelect }: SchemaWorklistProps<R>) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {rows.map((row, idx) => {
        const id = row[schema.rowKey] ?? idx;
        const isSelected = String(id) === String(selectedId);
        return (
          <div
            key={String(id)}
            onClick={() => onSelect(row)}
            style={{
              padding: 'var(--space-3) var(--space-4)',
              cursor: 'pointer',
              borderLeft: isSelected ? '3px solid var(--color-primary)' : '3px solid transparent',
              background: isSelected ? 'var(--color-primary-light)' : 'transparent',
              borderBottom: '1px solid var(--color-border-light)',
              transition: 'background var(--transition-fast)',
            }}
          >
            <div style={{ fontWeight: 'var(--font-weight-medium)', color: isSelected ? 'var(--color-primary-dark)' : 'var(--color-gray-900)', fontSize: 'var(--font-size-base)' }}>
              {String(row[schema.primaryField] ?? '')}
            </div>
            {schema.secondaryField && (
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)', marginTop: 2 }}>
                {String(row[schema.secondaryField] ?? '')}
              </div>
            )}
            {schema.metaFields?.length ? (
              <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-400)' }}>
                {schema.metaFields.map((f) => <span key={f.id}>{String(row[f.id] ?? '')}</span>)}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
