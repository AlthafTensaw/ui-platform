import React, { useState, useCallback } from 'react';
import styles from './SchemaForm.module.css';
import type { SchemaFormDefinition, SchemaFieldDefinition, SchemaFormSection } from './schemaFormTypes';
import { Input } from '../../primitives/Input/Input';
import { Select } from '../../primitives/Select/Select';
import { Button } from '../../primitives/Button/Button';
import { validatorMap } from '../../../utils/validators';
import { formatterMap } from '../../../utils/formatters';

export interface SchemaFormProps {
  schema: SchemaFormDefinition;
  values: Record<string, unknown>;
  errors?: Record<string, string>;
  onChange: (fieldId: string, value: unknown) => void;
  onAction?: (actionId: string) => void;
  readOnly?: boolean;
  /** If true, the default footer actions are not rendered. Use when moving actions to the header. */
  hideActions?: boolean;
  /** 'form' (default) shows inputs. 'summary' shows clean labels and values. */
  variant?: 'form' | 'summary';
}

export function SchemaForm({
  schema, values, errors = {}, onChange, onAction, readOnly, hideActions, variant = 'form',
}: SchemaFormProps) {
  const isReadOnly = readOnly ?? schema.readOnly ?? false;

  return (
    <div className={styles.form}>
      {schema.title && <div className={styles.sectionTitle}>{schema.title}</div>}
      {schema.sections.map((section) => (
        <SchemaFormSectionRenderer
          key={section.id} section={section} values={values}
          errors={errors} onChange={onChange} readOnly={isReadOnly}
          variant={variant}
        />
      ))}
      {schema.actions?.length && !isReadOnly && !hideActions ? (
        <div className={styles.actions}>
          {schema.actions.map((action) => (
            <Button
              key={action.id}
              variant={action.variant ?? 'primary'}
              onClick={() => {
                if (action.confirm && !window.confirm(action.confirmMessage ?? 'Are you sure?')) return;
                onAction?.(action.id);
              }}
            >
              {action.label}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function SchemaFormSectionRenderer({
  section, values, errors, onChange, readOnly, variant,
}: {
  section: SchemaFormSection; values: Record<string, unknown>;
  errors: Record<string, string>; onChange: (id: string, v: unknown) => void;
  readOnly: boolean; variant: 'form' | 'summary';
}) {
  const [expanded, setExpanded] = useState(section.defaultExpanded !== false);
  const cols = section.columns ?? 2;

  return (
    <div>
      {section.title && (
        <div className={styles.sectionTitle} style={section.collapsible ? { cursor: 'pointer' } : undefined}
          onClick={section.collapsible ? () => setExpanded((p) => !p) : undefined}>
          {section.title} {section.collapsible && (expanded ? '▾' : '▸')}
        </div>
      )}
      {expanded && (
        <div className={`${styles.fieldGrid} ${styles[`cols${cols}`]}`}>
          {section.fields.map((field) => {
            // Conditional visibility
            if (field.visibleWhen) {
              if (values[field.visibleWhen.field] !== field.visibleWhen.value) return null;
            }
            const spanClass = field.colSpan && field.colSpan > 1 ? styles[`span${field.colSpan}`] : '';
            return (
              <div key={field.id} className={spanClass}>
                <SchemaFieldRenderer
                  field={field}
                  value={values[field.id]}
                  error={errors[field.id]}
                  onChange={(v) => onChange(field.id, v)}
                  readOnly={readOnly || field.readOnly}
                  variant={variant}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SchemaFieldRenderer({
  field, value, error, onChange, readOnly, variant,
}: {
  field: SchemaFieldDefinition; value: unknown; error?: string;
  onChange: (v: unknown) => void; readOnly?: boolean; variant: 'form' | 'summary';
}) {
  const strVal = value != null ? String(value) : '';

  if (variant === 'summary') {
    const formatter = field.type ? formatterMap[field.type] : undefined;
    let displayValue = formatter ? formatter(value) : strVal;

    // Handle select labels specifically
    if (field.type === 'select' && field.options && value != null) {
      const opt = field.options.find(o => String(o.value) === String(value));
      if (opt) displayValue = opt.label;
    }

    return (
      <div className={styles.summaryField}>
        <div className={styles.summaryLabel}>{field.label}</div>
        <div className={styles.summaryValue}>{displayValue || '—'}</div>
      </div>
    );
  }

  switch (field.type) {
    case 'select':
      return (
        <Select label={field.label} value={strVal} options={field.options ?? []}
          placeholder={field.placeholder} error={error} disabled={readOnly || field.disabled}
          onChange={onChange} />
      );
    case 'checkbox':
      return (
        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-base)' }}>
          <input type="checkbox" checked={!!value} disabled={readOnly || field.disabled}
            onChange={(e) => onChange(e.target.checked)} />
          {field.label}
        </label>
      );
    case 'textarea':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
          <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-gray-500)' }}>{field.label}</label>
          <textarea rows={3} value={strVal} placeholder={field.placeholder}
            readOnly={readOnly} disabled={field.disabled}
            onChange={(e) => onChange(e.target.value)}
            style={{ padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', resize: 'vertical', fontFamily: 'inherit', fontSize: 'var(--font-size-base)' }} />
          {error && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-error)' }}>{error}</span>}
        </div>
      );
    case 'currency':
      return (
        <Input label={field.label} type="text" inputMode="decimal" value={strVal}
          placeholder={field.placeholder ?? '$0.00'} error={error}
          readOnly={readOnly} disabled={field.disabled} helperText={field.helperText}
          onChange={(v) => onChange(v)} />
      );
    case 'hidden':
      return <input type="hidden" value={strVal} />;
    default:
      return (
        <Input
          label={field.label}
          type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : field.type === 'email' ? 'email' : 'text'}
          value={strVal} placeholder={field.placeholder} error={error}
          readOnly={readOnly} disabled={field.disabled} helperText={field.helperText}
          onChange={(v) => onChange(v)}
        />
      );
  }
}
