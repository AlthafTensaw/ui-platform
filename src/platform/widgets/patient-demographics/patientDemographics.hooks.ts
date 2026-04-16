/**
 * patient-demographics widget — Hooks
 *
 * usePatientDemographicsForm composes:
 *   - RTK Query (get + update)
 *   - Flat<->nested mapping (SchemaForm uses flat keys)
 *   - Schema validation (validatorMap + field rules)
 *   - Dirty state dispatch (dirtyStateSlice)
 *   - Event emission on save (PATIENT_DEMOGRAPHICS_SAVED)
 *
 * Keeps the component file focused on rendering only.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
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

const EMPTY_FORM: PatientDemographicsFormValues = {
  firstName: '', lastName: '', dob: '',
  addressStreet1: '', addressCity: '', addressState: '', addressZip: '',
  mobilePhone: '', homePhone: '', workPhone: '', email: '',
  patientPin: '',
  ecName: '', ecRelationship: '', ecPhone: '', ecEmail: '',
};

/** DTO -> flat form values. */
function dtoToForm(dto: PatientDemographicsDTO): PatientDemographicsFormValues {
  const ec = dto.emergencyContact ?? { name: '', relationship: '', phone: '', email: null };
  return {
    firstName: dto.firstName ?? '',
    lastName: dto.lastName ?? '',
    dob: dto.dob ?? '',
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

/** Flat form values -> PUT payload. */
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

/** Validate flat values against the schema. Returns {fieldId: message}. */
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
      // Field-type driven validators from the shared map.
      const typeValidator = validatorMap[field.type];
      if (typeValidator) {
        const r = typeValidator(str);
        if (!r.valid) { errors[field.id] = r.message; continue; }
      }
      // Custom named validator override.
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

export interface UsePatientDemographicsFormArgs {
  instanceId: string;
  widgetId: string;
  pageId: string;
  shouldLoad: boolean;
  canEdit: boolean;
}

export function usePatientDemographicsForm(args: UsePatientDemographicsFormArgs) {
  const { instanceId, widgetId, pageId, shouldLoad, canEdit } = args;
  const dispatch = useAppDispatch();

  const patientId = useAppSelector(selectWidgetPatientId);
  const clinicId  = useAppSelector(selectWidgetClinicId);
  const userId    = useAppSelector(selectWidgetUserId);

  const queryArgs = patientId != null && clinicId != null
    ? { patientId, clinicId }
    : undefined;

  const getResult = useGetPatientDemographicsQuery(queryArgs ?? { patientId: '', clinicId: '' }, {
    skip: !shouldLoad || !queryArgs,
  });

  const [updateMutation, updateState] = useUpdatePatientDemographicsMutation();

  const [values, setValues] = useState<PatientDemographicsFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dirty, setDirty]   = useState(false);

  // Hydrate when server data arrives.
  useEffect(() => {
    if (getResult.data?.data) {
      setValues(dtoToForm(getResult.data.data));
      setErrors({});
      setDirty(false);
      dispatch(clearWidgetDirty(instanceId));
    }
  }, [getResult.data, dispatch, instanceId]);

  // Dirty state in Redux follows local dirty flag.
  useEffect(() => {
    if (dirty) dispatch(setWidgetDirty({ instanceId, reason: 'unsaved demographics' }));
    else       dispatch(clearWidgetDirty(instanceId));
  }, [dirty, dispatch, instanceId]);

  const onChange = useCallback((fieldId: string, value: unknown) => {
    setValues((prev) => ({ ...prev, [fieldId]: value as string }));
    setErrors((prev) => {
      if (!prev[fieldId]) return prev;
      const next = { ...prev }; delete next[fieldId]; return next;
    });
    setDirty(true);
  }, []);

  const onAction = useCallback(async (actionId: string) => {
    if (actionId !== 'save') return;
    if (!canEdit) return;
    if (patientId == null || clinicId == null) return;

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      emitToast(dispatch, { pageId, instanceId, widgetId, userId: userId ?? undefined, clinicId },
        'error', 'Please fix the highlighted fields.');
      return;
    }

    try {
      await updateMutation({
        patientId, clinicId, body: formToPayload(values),
      }).unwrap();

      setDirty(false);
      dispatch(clearWidgetDirty(instanceId));

      emitPatientDemographicsSaved(
        dispatch,
        { pageId, instanceId, widgetId, userId: userId ?? undefined, clinicId },
        { patientId, clinicId },
      );
      emitToast(dispatch, { pageId, instanceId, widgetId, userId: userId ?? undefined, clinicId },
        'success', 'Demographics saved.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Save failed.';
      emitToast(dispatch, { pageId, instanceId, widgetId, userId: userId ?? undefined, clinicId },
        'error', message);
    }
  }, [canEdit, patientId, clinicId, values, dispatch, updateMutation, instanceId, widgetId, pageId, userId]);

  return useMemo(() => ({
    values,
    errors,
    dirty,
    isLoading: getResult.isLoading,
    isFetching: getResult.isFetching,
    isError: !!getResult.error,
    isSaving: updateState.isLoading,
    hasContext: patientId != null && clinicId != null,
    onChange,
    onAction,
    refetch: getResult.refetch,
  }), [values, errors, dirty, getResult.isLoading, getResult.isFetching, getResult.error,
       getResult.refetch, updateState.isLoading, patientId, clinicId, onChange, onAction]);
}
