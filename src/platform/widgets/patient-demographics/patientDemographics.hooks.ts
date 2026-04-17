/**
 * patient-demographics widget — Hooks
 *
 * usePatientDemographicsForm composes:
 *   - View / Edit mode toggle (default view; explicit Edit → Save/Cancel)
 *   - RTK Query (get + update)
 *   - Flat<->nested mapping (SchemaForm uses flat keys)
 *   - Schema validation (validatorMap + field rules from schema)
 *   - Hydration guard (PUT is blocked until GET succeeds at least once)
 *   - Dirty state dispatch (dirtyStateSlice)
 *   - Event emission on save (PATIENT_DEMOGRAPHICS_SAVED)
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { setWidgetDirty, clearWidgetDirty } from '@store/slices/dirtyStateSlice';
import { validatorMap, required as requiredValidator } from '@utils/validators';

import {
  useGetPatientDemographicsQuery,
  useUpdatePatientDemographicsMutation,
} from './patientDemographics.api';
import { patientDemographicsSchema } from './patientDemographics.schema';
import {
  selectWidgetClinicId,
  selectWidgetPatientId,
  selectWidgetUserId,
} from './patientDemographics.selectors';
import {
  emitPatientDemographicsSaved,
  emitToast,
} from './patientDemographics.events';
import type {
  PatientDemographicsDTO,
  PatientDemographicsFormValues,
  PatientDemographicsUpdatePayload,
} from './patientDemographics.types';

// ── Empty form defaults ──────────────────────────────────────────────────
const EMPTY_FORM: PatientDemographicsFormValues = {
  firstName: '', lastName: '', dob: '',
  addressStreet1: '', addressCity: '', addressState: '', addressZip: '',
  mobilePhone: '', homePhone: '', workPhone: '', email: '',
  patientPin: '',
  ecName: '', ecRelationship: '', ecPhone: '', ecEmail: '',
};

// ── DTO <-> flat form helpers ────────────────────────────────────────────

/** Server DTO → flat form values (keys match schema field ids). */
function dtoToForm(dto: PatientDemographicsDTO): PatientDemographicsFormValues {
  const ec = dto.emergencyContact ?? { name: '', relationship: '', phone: '', email: null };
  return {
    firstName: dto.firstName ?? '',
    lastName:  dto.lastName ?? '',
    dob:       dto.dob ?? '',
    addressStreet1: dto.address?.street1 ?? '',
    addressCity:    dto.address?.city ?? '',
    addressState:   dto.address?.state ?? '',
    addressZip:     dto.address?.zip ?? '',
    mobilePhone: dto.mobilePhone ?? '',
    homePhone:   dto.homePhone ?? '',
    workPhone:   dto.workPhone ?? '',
    email:       dto.email ?? '',
    patientPin:  dto.patientPin ?? '',
    ecName:         ec.name ?? '',
    ecRelationship: ec.relationship ?? '',
    ecPhone:        ec.phone ?? '',
    ecEmail:        ec.email ?? '',
  };
}

/** Flat form values → PUT payload (nested DTO shape). */
function formToPayload(v: PatientDemographicsFormValues): PatientDemographicsUpdatePayload {
  return {
    firstName: v.firstName.trim(),
    lastName:  v.lastName.trim(),
    dob:       v.dob,
    address: {
      street1: v.addressStreet1.trim(),
      city:    v.addressCity.trim(),
      state:   v.addressState.toUpperCase(),
      zip:     v.addressZip.trim(),
    },
    mobilePhone: v.mobilePhone || null,
    homePhone:   v.homePhone || null,
    workPhone:   v.workPhone || null,
    email:       v.email || null,
    patientPin:  v.patientPin.trim(),
    emergencyContact: v.ecName || v.ecPhone
      ? {
          name:         v.ecName.trim(),
          relationship: v.ecRelationship.trim(),
          phone:        v.ecPhone,
          email:        v.ecEmail || null,
        }
      : null,
  };
}

// ── Validation ───────────────────────────────────────────────────────────

/**
 * Validate flat values against the SchemaFormDefinition.
 *
 * Runs client-side before the API is ever called:
 *   1. `required` — mandatory fields cannot be empty
 *   2. `minLength` / `maxLength`
 *   3. `pattern` + `patternMessage` (e.g. ZIP regex)
 *   4. Field-type validator from shared `validatorMap` (phone, email)
 *   5. Named `custom` validator override
 *
 * Answer to feedback #9: yes, the schema encodes mandatory vs optional
 * per field via `validation.required`. Phone fields use type `'phone'`
 * so `validatorMap.phone` applies 10-digit format checking. Email uses
 * type `'email'` for format. ZIP uses `pattern` for 5/9 digit.
 * All validation runs before the API call — empty required fields are
 * blocked by the toast + error highlights.
 */
function validateForm(values: PatientDemographicsFormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const section of patientDemographicsSchema.sections) {
    for (const field of section.fields) {
      const raw = values[field.id];
      const str = raw == null ? '' : String(raw);
      const v = field.validation;

      if (v?.required) {
        const r = requiredValidator(raw, field.label);
        if (!r.valid) { errors[field.id] = r.message; continue; }
      }
      if (!str) continue;

      if (v?.maxLength && str.length > v.maxLength) {
        errors[field.id] = `${field.label} must be at most ${v.maxLength} characters.`;
        continue;
      }
      if (v?.minLength && str.length < v.minLength) {
        errors[field.id] = `${field.label} must be at least ${v.minLength} characters.`;
        continue;
      }
      if (v?.pattern) {
        const re = new RegExp(v.pattern);
        if (!re.test(str)) {
          errors[field.id] = v.patternMessage ?? `${field.label} is invalid.`;
          continue;
        }
      }
      const typeValidator = validatorMap[field.type];
      if (typeValidator) {
        const r = typeValidator(str);
        if (!r.valid) { errors[field.id] = r.message; continue; }
      }
      if (v?.custom) {
        const cv = validatorMap[v.custom];
        if (cv) {
          const r = cv(str);
          if (!r.valid) { errors[field.id] = r.message; }
        }
      }
    }
  }
  return errors;
}

// ── Exported types ───────────────────────────────────────────────────────

export interface UsePatientDemographicsFormArgs {
  instanceId: string;
  widgetId: string;
  pageId: string;
  shouldLoad: boolean;
  canEdit: boolean;
}

export interface UsePatientDemographicsFormReturn {
  values: PatientDemographicsFormValues;
  errors: Record<string, string>;
  dirty: boolean;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  isSaving: boolean;
  hasContext: boolean;
  /** True when the widget is in edit mode. Default is false (view mode). */
  isEditing: boolean;
  /** True once GET has succeeded at least once — blocks save until data is loaded. */
  isHydrated: boolean;
  onChange: (fieldId: string, value: unknown) => void;
  onAction: (actionId: string) => void;
  /** Enter edit mode. No-op if canEdit is false or data hasn't loaded. */
  startEdit: () => void;
  /** Discard edits and return to view mode. */
  cancelEdit: () => void;
  refetch: () => void;
}

// ── Hook ─────────────────────────────────────────────────────────────────

export function usePatientDemographicsForm(
  args: UsePatientDemographicsFormArgs,
): UsePatientDemographicsFormReturn {
  const { instanceId, widgetId, pageId, shouldLoad, canEdit } = args;
  const dispatch = useAppDispatch();

  const patientId = useAppSelector(selectWidgetPatientId);
  const clinicId  = useAppSelector(selectWidgetClinicId);
  const userId    = useAppSelector(selectWidgetUserId);

  const queryArgs = patientId != null && clinicId != null
    ? { patientId, clinicId }
    : undefined;

  const getResult = useGetPatientDemographicsQuery(
    queryArgs ?? { patientId: '', clinicId: '' },
    { skip: !shouldLoad || !queryArgs },
  );

  const [updateMutation, updateState] = useUpdatePatientDemographicsMutation();

  const [values, setValues]           = useState<PatientDemographicsFormValues>(EMPTY_FORM);
  const [errors, setErrors]           = useState<Record<string, string>>({});
  const [dirty, setDirty]             = useState(false);
  const [isEditing, setIsEditing]     = useState(false);
  const [isHydrated, setIsHydrated]   = useState(false);

  // Snapshot of server values — cancelEdit reverts to this.
  const serverSnapshot = useRef<PatientDemographicsFormValues>(EMPTY_FORM);

  // ── Hydrate from server ──
  useEffect(() => {
    if (getResult.data?.data) {
      const formValues = dtoToForm(getResult.data.data);
      setValues(formValues);
      serverSnapshot.current = formValues;
      setErrors({});
      setDirty(false);
      setIsHydrated(true);
      // Exit edit mode when fresh server data arrives (e.g. after cache
      // invalidation by another widget). User can click Edit again.
      setIsEditing(false);
      dispatch(clearWidgetDirty(instanceId));
    }
  }, [getResult.data, dispatch, instanceId]);

  // ── Dirty flag → Redux ──
  useEffect(() => {
    if (dirty) dispatch(setWidgetDirty({ instanceId, reason: 'unsaved demographics' }));
    else       dispatch(clearWidgetDirty(instanceId));
  }, [dirty, dispatch, instanceId]);

  // ── Edit mode transitions ──
  const startEdit = useCallback(() => {
    if (!canEdit || !isHydrated) return;
    setIsEditing(true);
  }, [canEdit, isHydrated]);

  const cancelEdit = useCallback(() => {
    setValues(serverSnapshot.current);
    setErrors({});
    setDirty(false);
    setIsEditing(false);
    dispatch(clearWidgetDirty(instanceId));
  }, [dispatch, instanceId]);

  // ── Field change (gated to edit mode) ──
  const onChange = useCallback((fieldId: string, value: unknown) => {
    if (!isEditing) return;
    setValues((prev) => ({ ...prev, [fieldId]: value as string }));
    setErrors((prev) => {
      if (!prev[fieldId]) return prev;
      const next = { ...prev }; delete next[fieldId]; return next;
    });
    setDirty(true);
  }, [isEditing]);

  // ── Action handler ──
  const eventSource = useMemo(() => ({
    pageId, instanceId, widgetId,
    userId: userId ?? undefined, clinicId: clinicId ?? undefined,
  }), [pageId, instanceId, widgetId, userId, clinicId]);

  const onAction = useCallback(async (actionId: string) => {
    // Cancel action — revert and exit edit mode.
    if (actionId === 'cancel') {
      cancelEdit();
      return;
    }
    if (actionId !== 'save') return;
    if (!canEdit || !isEditing) return;
    if (patientId == null || clinicId == null) return;

    // Hydration guard: never PUT unless GET has succeeded.
    if (!isHydrated) {
      emitToast(dispatch, eventSource,
        'warning', 'Data has not loaded yet. Please wait.');
      return;
    }

    // Schema-driven validation (required, format, pattern).
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      emitToast(dispatch, eventSource,
        'error', 'Please fix the highlighted fields.');
      return;
    }

    try {
      await updateMutation({
        patientId, clinicId, body: formToPayload(values),
      }).unwrap();

      serverSnapshot.current = { ...values };
      setDirty(false);
      setIsEditing(false);
      dispatch(clearWidgetDirty(instanceId));

      emitPatientDemographicsSaved(dispatch, eventSource, { patientId, clinicId });
      emitToast(dispatch, eventSource, 'success', 'Demographics saved.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Save failed.';
      emitToast(dispatch, eventSource, 'error', message);
    }
  }, [canEdit, isEditing, isHydrated, patientId, clinicId, values, dispatch,
      updateMutation, instanceId, cancelEdit, eventSource]);

  return useMemo(() => ({
    values,
    errors,
    dirty,
    isLoading:  getResult.isLoading,
    isFetching: getResult.isFetching,
    isError:    !!getResult.error,
    isSaving:   updateState.isLoading,
    hasContext:  patientId != null && clinicId != null,
    isEditing,
    isHydrated,
    onChange,
    onAction,
    startEdit,
    cancelEdit,
    refetch: getResult.refetch,
  }), [values, errors, dirty, getResult.isLoading, getResult.isFetching,
       getResult.error, getResult.refetch, updateState.isLoading, patientId,
       clinicId, isEditing, isHydrated, onChange, onAction, startEdit, cancelEdit]);
}
