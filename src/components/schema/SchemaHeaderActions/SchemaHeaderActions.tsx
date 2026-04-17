import React from 'react';
import { Button } from '../../primitives/Button/Button';
import type { SchemaFormDefinition } from '../SchemaForm/schemaFormTypes';

export interface SchemaHeaderActionsProps {
  /** The full schema definition (contains action labels/variants) */
  schema: SchemaFormDefinition;
  /** True when the widget is in its editable state. */
  isEditing: boolean;
  /** Callback triggered when a button from the schema is clicked. */
  onAction: (actionId: string) => void;
  /** Callback triggered when the 'Edit' button is clicked. */
  startEdit: () => void;
  /** Optional permission check. If false, the Edit button is hidden. */
  canEdit?: boolean;
  /** Optional hydration check. If false, buttons are disabled. */
  isHydrated?: boolean;
}

/**
 * Standardized Widget Header Actions.
 * 
 * - View Mode: Shows a "ghost" Edit button (if permission allows).
 * - Edit Mode: Replaces Edit with the Save/Cancel actions from the Schema.
 * 
 * Pattern: "Lego-block" for consistent widget headers across the platform.
 */
export function SchemaHeaderActions({
  schema,
  isEditing,
  onAction,
  startEdit,
  canEdit = true,
  isHydrated = true,
}: SchemaHeaderActionsProps) {
  // 1. View mode — show Edit button
  if (!isEditing) {
    if (!canEdit) return null;
    return (
      <Button
        variant="secondary"
        size="sm"
        onClick={startEdit}
        disabled={!isHydrated}
      >
        Edit
      </Button>
    );
  }

  // 2. Edit mode — show actions from Schema
  return (
    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
      {schema.actions?.map((action) => (
        <Button
          key={action.id}
          variant={action.variant ?? 'primary'}
          size="sm"
          onClick={() => {
            if (action.confirm && !window.confirm(action.confirmMessage ?? 'Are you sure?')) return;
            onAction(action.id);
          }}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}
