import React from 'react';
import { formatterMap } from '../../../utils/formatters';

export interface SummaryField {
  id: string;
  label: string;
  type?: string;
  visibleWhen?: { field: string; value: unknown };
}

export interface SummarySection {
  id: string;
  title?: string;
  columns?: 1 | 2;
  fields: SummaryField[];
}

export interface SchemaSummaryCardSchema {
  cardId: string;
  sections: SummarySection[];
  actions?: Array<{ id: string; label: string; variant?: string }>;
}

export interface SchemaSummaryCardProps {
  schema: SchemaSummaryCardSchema;
  data: Record<string, unknown>;
  onAction?: (actionId: string) => void;
}

export function SchemaSummaryCard({ schema, data, onAction }: SchemaSummaryCardProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {schema.sections.map((section) => (
        <div key={section.id}>
          {section.title && (
            <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-gray-800)', marginBottom: 'var(--space-3)', borderBottom: '1px solid var(--color-border-light)', paddingBottom: 'var(--space-2)' }}>
              {section.title}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: section.columns === 1 ? '1fr' : '1fr 1fr', gap: 'var(--space-3)' }}>
            {section.fields.map((field) => {
              if (field.visibleWhen && data[field.visibleWhen.field] !== field.visibleWhen.value) return null;
              const value = data[field.id];
              const formatter = field.type ? formatterMap[field.type] : undefined;
              const display = formatter ? formatter(value) : String(value ?? '—');
              return (
                <div key={field.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                  <span style={{ color: 'var(--color-gray-500)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>{field.label}</span>
                  <span style={{ color: 'var(--color-gray-900)', fontSize: 'var(--font-size-base)', textAlign: 'right' }}>{display}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
