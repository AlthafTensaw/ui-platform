/**
 * patient-demographics widget — Event helpers
 *
 * Thin builders around publishPlatformEvent. Widgets don't fabricate
 * PlatformEvent objects by hand — they call these helpers so meta is
 * always well-formed (correlationId, occurredAt, source fields).
 *
 * Requires the event catalog entry PATIENT_DEMOGRAPHICS_SAVED to be
 * registered — see the catalog patch shipped alongside this widget.
 */
import type { PlatformEvent } from '@platform/events/eventCatalog';
import { publishPlatformEvent } from '@store/middleware/eventMiddleware';
import type { AppDispatch } from '@store/index';

export interface PatientDemographicsSavedPayload {
  patientId: string | number;
  clinicId: string | number;
}

interface EventSource {
  pageId: string;
  instanceId: string;
  widgetId: string;
  userId?: string;
  clinicId?: string | number;
}

function nowIso(): string { return new Date().toISOString(); }
function cid(): string {
  // RFC4122-ish correlation id; replace with your shared helper if one exists.
  return 'cid-' + Math.random().toString(36).slice(2) + '-' + Date.now().toString(36);
}

export function emitPatientDemographicsSaved(
  dispatch: AppDispatch,
  source: EventSource,
  payload: PatientDemographicsSavedPayload,
): void {
  const event: PlatformEvent<PatientDemographicsSavedPayload> = {
    eventName: 'PATIENT_DEMOGRAPHICS_SAVED',
    category: 'data',
    payload,
    meta: {
      sourceWidgetId: source.widgetId,
      sourceInstanceId: source.instanceId,
      sourcePageId: source.pageId,
      correlationId: cid(),
      occurredAt: nowIso(),
      userId: source.userId,
      clinicId: source.clinicId ?? payload.clinicId,
    },
  };
  dispatch(publishPlatformEvent(event));
}

export function emitToast(
  dispatch: AppDispatch,
  source: EventSource,
  level: 'success' | 'info' | 'warning' | 'error',
  message: string,
  title?: string,
): void {
  dispatch(publishPlatformEvent({
    eventName: 'TOAST_REQUESTED',
    category: 'ui',
    payload: { level, message, title },
    meta: {
      sourceWidgetId: source.widgetId,
      sourceInstanceId: source.instanceId,
      sourcePageId: source.pageId,
      correlationId: cid(),
      occurredAt: nowIso(),
      userId: source.userId,
      clinicId: source.clinicId,
    },
  }));
}
