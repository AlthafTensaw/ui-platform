/**
 * patient-demographics widget — Selectors
 *
 * Centralized place to resolve state the widget reads. Keeping these here
 * means the component file only imports from its own folder.
 */
import type { RootState } from '@store/index';
import {
  selectPatientId,
  selectCurrentClinicId,
  selectCurrentUserId,
  selectHasPermission,
} from '@store/selectors/index';

export const selectWidgetPatientId  = (state: RootState) => selectPatientId(state);
export const selectWidgetClinicId   = (state: RootState) => selectCurrentClinicId(state);
export const selectWidgetUserId     = (state: RootState) => selectCurrentUserId(state);

export const selectCanViewPatient = (state: RootState) =>
  selectHasPermission('patient.view')(state);

export const selectCanEditPatient = (state: RootState) =>
  selectHasPermission('patient.edit')(state);
