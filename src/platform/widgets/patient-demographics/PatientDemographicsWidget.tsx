/**
 * PatientDemographicsWidget
 *
 * Schema-driven form widget with view/edit mode.
 *
 * Default: VIEW mode (readOnly). User clicks "Edit" button in the
 * SectionCard header → EDIT mode (fields editable, Save/Cancel appear
 * via SchemaForm actions). Cancel reverts to server data. Save runs
 * schema validation → PUT → exits back to view mode.
 *
 * Render order: permissionDenied → missing context → loading → error → ready
 */

import { useWidgetLifecycle } from '@hooks/useWidgetLifecycle';
import { SchemaForm, SchemaHeaderActions } from '@components/schema';
import { SectionCard } from '@components/business/cards/SectionCard';
import {
  LoadingState,
  ErrorState,
  PermissionDeniedState,
  UnsavedChangesBanner,
} from '@components/state';
import type { BaseWidgetProps } from '@platform/widgets/widgetTypes';

import { patientDemographicsManifest } from './patientDemographics.manifest';
import { patientDemographicsSchema } from './patientDemographics.schema';
import { usePatientDemographicsForm } from './patientDemographics.hooks';
import type { UsePatientDemographicsFormReturn } from './patientDemographics.hooks';
import styles from './PatientDemographicsWidget.module.css';

export interface PatientDemographicsWidgetProps extends BaseWidgetProps {
  /** The page hosting this instance — included in event meta. */
  pageId?: string;
}

export function PatientDemographicsWidget({
  instanceId,
  widgetId,
  widgetVersion,
  titleOverride,
  pageId = 'unknown',
}: PatientDemographicsWidgetProps) {
  const lifecycle = useWidgetLifecycle({
    instanceId,
    widgetId: widgetId ?? patientDemographicsManifest.widgetId,
    widgetVersion: widgetVersion ?? patientDemographicsManifest.widgetVersion,
    requiredContext: patientDemographicsManifest.requiredContext,
    viewPermission: patientDemographicsManifest.permissions.view[0],
    editPermission: patientDemographicsManifest.permissions.actions?.save?.[0],
  });

  const form: UsePatientDemographicsFormReturn = usePatientDemographicsForm({
    instanceId,
    widgetId: widgetId ?? patientDemographicsManifest.widgetId,
    pageId,
    shouldLoad: lifecycle.shouldLoad,
    canEdit: lifecycle.canEdit,
  });

  const title = titleOverride ?? patientDemographicsManifest.displayName;

  // ── 1. Permission denied ──
  if (!lifecycle.canView) {
    return (
      <SectionCard title={title}>
        <PermissionDeniedState description="You don't have permission to view patient demographics." />
      </SectionCard>
    );
  }

  // ── 2. Missing context ──
  if (!form.hasContext) {
    return (
      <SectionCard title={title}>
        <div className={styles.empty}>Select a patient to view demographics.</div>
      </SectionCard>
    );
  }

  // ── 3. Loading ──
  if (form.isLoading) {
    return (
      <SectionCard title={title}>
        <LoadingState title="Loading demographics…" />
      </SectionCard>
    );
  }

  // ── 4. Error ──
  if (form.isError) {
    return (
      <SectionCard title={title}>
        <ErrorState
          title="Could not load demographics"
          description="Please try again."
          onRetry={() => form.refetch()}
        />
      </SectionCard>
    );
  }

  // ── 5. Ready — view or edit ──

  // "Edit" button shown in the SectionCard header when NOT editing and user has permission.
  const headerActions = (
    <SchemaHeaderActions
      schema={patientDemographicsSchema}
      isEditing={form.isEditing}
      onAction={form.onAction}
      startEdit={form.startEdit}
      canEdit={lifecycle.canEdit}
      isHydrated={form.isHydrated}
    />
  );

  return (
    <SectionCard title={title} actions={headerActions}>
      <div
        className={styles.widget}
        aria-busy={form.isFetching || form.isSaving}
      >
        {form.dirty && form.isEditing && <UnsavedChangesBanner />}

        <SchemaForm
          schema={patientDemographicsSchema}
          values={form.values}
          errors={form.errors}
          onChange={form.onChange}
          onAction={form.onAction}
          readOnly={!form.isEditing}
          hideActions={true}
          variant={form.isEditing ? 'form' : 'summary'}
        />
      </div>
    </SectionCard>
  );
}

export default PatientDemographicsWidget;
