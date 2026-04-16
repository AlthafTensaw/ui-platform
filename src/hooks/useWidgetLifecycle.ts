/**
 * useWidgetLifecycle — eliminates per-widget boilerplate.
 * Recommendation #5: single hook for register, visibility, load gating, cleanup.
 */
import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../app/store/hooks';
import {
  registerWidget, markWidgetVisible, markWidgetActive,
  markWidgetHidden, markWidgetInactive, disposeWidget,
} from '../app/store/slices/widgetsSlice';
import {
  selectCurrentClinicId, selectPatientId, selectAccountId,
  selectClaimId, selectHasPermission, selectWidgetVisible, selectWidgetActive,
} from '../app/store/selectors/index';

export interface UseWidgetLifecycleParams {
  instanceId: string;
  widgetId: string;
  widgetVersion?: string;
  requiredContext?: string[];
  viewPermission?: string;
  editPermission?: string;
}

export interface WidgetLifecycleResult {
  shouldLoad: boolean;
  canView: boolean;
  canEdit: boolean;
  visible: boolean;
  active: boolean;
  context: {
    clinicId: string | number | null;
    patientId: string | number | null;
    accountId: string | number | null;
    claimId: string | number | null;
  };
}

// need to delete this
// const CONTEXT_SELECTORS: Record<string, (state: unknown) => unknown> = {
//   clinicId:   selectCurrentClinicId as (s: unknown) => unknown,
//   patientId:  selectPatientId as (s: unknown) => unknown,
//   accountId:  selectAccountId as (s: unknown) => unknown,
//   claimId:    selectClaimId as (s: unknown) => unknown,
// };

export function useWidgetLifecycle(params: UseWidgetLifecycleParams): WidgetLifecycleResult {
  const { instanceId, widgetId, widgetVersion, requiredContext = [], viewPermission, editPermission } = params;
  const dispatch = useAppDispatch();

  const clinicId = useAppSelector(selectCurrentClinicId);
  const patientId = useAppSelector(selectPatientId);
  const accountId = useAppSelector(selectAccountId);
  const claimId = useAppSelector(selectClaimId);
  const visible = useAppSelector(selectWidgetVisible(instanceId));
  const active = useAppSelector(selectWidgetActive(instanceId));
  const canView = useAppSelector(viewPermission ? selectHasPermission(viewPermission) : () => true);
  const canEdit = useAppSelector(editPermission ? selectHasPermission(editPermission) : () => false);

  // Register on mount, dispose on unmount
  useEffect(() => {
    dispatch(registerWidget({ instanceId, widgetId, widgetVersion }));
    dispatch(markWidgetVisible(instanceId));
    dispatch(markWidgetActive(instanceId));

    return () => {
      dispatch(markWidgetHidden(instanceId));
      dispatch(markWidgetInactive(instanceId));
      dispatch(disposeWidget(instanceId));
    };
  }, [dispatch, instanceId, widgetId, widgetVersion]);

  // Compute context availability
  const contextValues: Record<string, unknown> = { clinicId, patientId, accountId, claimId };
  const hasRequiredContext = requiredContext.every((key) => contextValues[key] != null);

  const shouldLoad = visible && active && hasRequiredContext && canView;

  return useMemo(() => ({
    shouldLoad,
    canView,
    canEdit,
    visible,
    active,
    context: { clinicId, patientId, accountId, claimId },
  }), [shouldLoad, canView, canEdit, visible, active, clinicId, patientId, accountId, claimId]);
}
