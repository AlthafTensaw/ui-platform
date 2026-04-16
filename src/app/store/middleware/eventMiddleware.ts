import type { Middleware } from '@reduxjs/toolkit';
import { eventCatalog, cacheInvalidationMap, type PlatformEvent } from '../../../platform/events/eventCatalog';
import { recordEvent } from '../slices/eventsSlice';
import { setPatientId, setAccountId, setClaimId, setEncounterId, setAppointmentId, setRemitId, setActiveTabId, setFilters, setSort } from '../slices/contextSlice';
import { setPanelWidth, setContainerActiveTab } from '../slices/uiSlice';
import { setPendingTransition } from '../slices/dirtyStateSlice';
import { platformApi } from '../../../services/api/apiClient';

export const PLATFORM_EVENT_ACTION = 'platform/publishEvent' as const;

export const publishPlatformEvent = <T>(event: PlatformEvent<T>) => ({
  type: PLATFORM_EVENT_ACTION,
  payload: event,
});

const CONTEXT_CHANGING_EVENTS = new Set([
  'PATIENT_SELECTED', 'ACCOUNT_SELECTED', 'CLAIM_SELECTED',
  'ENCOUNTER_SELECTED', 'APPOINTMENT_SELECTED', 'REMIT_SELECTED',
]);

export const eventMiddleware: Middleware = (storeApi) => (next) => (action: unknown) => {
  const act = action as { type?: string; payload?: PlatformEvent };
  if (act.type !== PLATFORM_EVENT_ACTION || !act.payload) {
    return next(action);
  }

  const event = act.payload;
  const definition = eventCatalog[event.eventName];
  if (!definition) {
    console.error(`Unknown platform event: ${event.eventName}`);
    return;
  }

  // Record event
  storeApi.dispatch(recordEvent({
    eventName: event.eventName,
    category: event.category,
    correlationId: event.meta.correlationId,
    occurredAt: event.meta.occurredAt,
  }));

  // Dirty-state blocking for context-changing events
  const state = storeApi.getState() as { dirtyState: { dirtyByInstanceId: Record<string, { dirty: boolean }> } };
  const dirtyIds = Object.entries(state.dirtyState.dirtyByInstanceId)
    .filter(([, v]) => v.dirty)
    .map(([k]) => k);

  if (CONTEXT_CHANGING_EVENTS.has(event.eventName) && dirtyIds.length > 0) {
    storeApi.dispatch(setPendingTransition({
      targetEventName: event.eventName,
      targetPayload: event.payload as Record<string, unknown>,
      blockedByInstanceIds: dirtyIds,
    }));
    return;
  }

  // Route context events to context slice
  const p = event.payload as Record<string, unknown>;
  switch (event.eventName) {
    case 'PATIENT_SELECTED':     storeApi.dispatch(setPatientId(p.patientId as string | number | null)); break;
    case 'ACCOUNT_SELECTED':     storeApi.dispatch(setAccountId(p.accountId as string | number | null)); break;
    case 'CLAIM_SELECTED':       storeApi.dispatch(setClaimId(p.claimId as string | number | null)); break;
    case 'ENCOUNTER_SELECTED':   storeApi.dispatch(setEncounterId(p.encounterId as string | number | null)); break;
    case 'APPOINTMENT_SELECTED': storeApi.dispatch(setAppointmentId(p.appointmentId as string | number | null)); break;
    case 'REMIT_SELECTED':       storeApi.dispatch(setRemitId(p.remitId as string | number | null)); break;
    case 'ACTIVE_TAB_CHANGED':   storeApi.dispatch(setActiveTabId(p.nextTabId as string | null)); break;
    case 'FILTERS_CHANGED':      storeApi.dispatch(setFilters(p.filters as Record<string, unknown>)); break;
    case 'SORT_CHANGED':         storeApi.dispatch(setSort(p.sort as Record<string, unknown>)); break;
    case 'LEFT_PANEL_WIDTH_CHANGED':  storeApi.dispatch(setPanelWidth({ zone: 'leftPanel', width: Number(p.width) })); break;
    case 'RIGHT_PANEL_WIDTH_CHANGED': storeApi.dispatch(setPanelWidth({ zone: 'rightPanel', width: Number(p.width) })); break;
    case 'RIGHT_PANEL_TAB_CHANGED':   storeApi.dispatch(setContainerActiveTab({ containerId: 'rightPanel', tabId: p.nextTabId as string })); break;
    default: break;
  }

  // Auto-invalidate RTK Query cache tags (Recommendation #6)
  const tagsToInvalidate = definition.invalidatesTags ?? cacheInvalidationMap[event.eventName];
  if (tagsToInvalidate?.length) {
    storeApi.dispatch(platformApi.util.invalidateTags(
      tagsToInvalidate.map((tag) => ({ type: tag as never }))
    ));
  }

  return next(action);
};
