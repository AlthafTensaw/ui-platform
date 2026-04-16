/* ============================================================
   Event Catalog — SINGLE SOURCE OF TRUTH
   All inter-widget communication MUST use these events.
   No ad-hoc event names are allowed.
   ============================================================ */

export type EventCategory =
  | 'context'
  | 'ui'
  | 'workflow'
  | 'data'
  | 'surface'
  | 'assistant'
  | 'system';

export interface PlatformEventMeta {
  sourceWidgetId?: string;
  sourceInstanceId?: string;
  sourceContainerId?: string;
  sourcePageId: string;
  correlationId: string;
  requestId?: string;
  occurredAt: string;
  userId?: string;
  clinicId?: string | number;
}

export interface PlatformEvent<TPayload = Record<string, unknown>> {
  eventName: string;
  category: EventCategory;
  payload: TPayload;
  meta: PlatformEventMeta;
}

export interface EventDefinition<TPayload = unknown> {
  eventName: string;
  category: EventCategory;
  description: string;
  payloadSchema: TPayload;
  /** RTK Query cache tags to invalidate when this event fires */
  invalidatesTags?: string[];
  allowedPublishers?: string[];
  allowedSubscribers?: string[];
}

/* ── Payload Types ── */

export interface PatientSelectedPayload {
  patientId: string | number;
  previousPatientId?: string | number;
}

export interface AccountSelectedPayload {
  accountId: string | number;
  previousAccountId?: string | number;
}

export interface ClaimSelectedPayload {
  claimId: string | number;
  previousClaimId?: string | number;
}

export interface EncounterSelectedPayload {
  encounterId: string | number;
  previousEncounterId?: string | number;
}

export interface AppointmentSelectedPayload {
  appointmentId: string | number;
  previousAppointmentId?: string | number;
}

export interface RemitSelectedPayload {
  remitId: string | number;
  previousRemitId?: string | number;
}

export interface TabChangedPayload {
  nextTabId: string;
  previousTabId?: string;
}

export interface FiltersChangedPayload {
  filters: Record<string, unknown>;
}

export interface SortChangedPayload {
  sort: Record<string, unknown>;
}

export interface PanelWidthChangedPayload {
  width: number;
}

export interface ContainerTogglePayload {
  containerId: string;
}

export interface ModalRequestPayload {
  surfaceId: string;
  props?: Record<string, unknown>;
}

export interface ModalClosedPayload {
  surfaceId: string;
}

export interface ToastRequestedPayload {
  level: 'success' | 'info' | 'warning' | 'error';
  message: string;
  title?: string;
}

export interface PageFatalErrorPayload {
  message: string;
  details?: unknown;
}

export interface WorkItemSelectedPayload {
  workItemId: string | number;
  workItemType: string;
}

export interface TaskCompletedPayload {
  taskId: string | number;
}

export interface PaymentPostedPayload {
  patientId: string | number;
  accountId?: string | number;
  paymentId: string | number;
  amount: number;
  paymentMethod?: string;
}

export interface PaymentDeletedPayload {
  paymentId: string | number;
}

export interface NoteSavedPayload {
  noteId: string | number;
}

export interface FileUploadedPayload {
  fileId: string | number;
}

export interface MessageSentPayload {
  messageId: string | number;
}

export interface RefreshRequestedPayload {
  target?: string;
}

export interface WidgetDataStalePayload {
  widgetInstanceId: string;
}

export interface SurfaceTogglePayload {
  surfaceId: string;
}

export interface AssistantQueryPayload {
  query: string;
}

export interface AssistantResponsePayload {
  responseId: string;
  summary?: string;
}

export interface AssistantActionPayload {
  actionId: string;
}

export interface WidgetInstancePayload {
  widgetInstanceId: string;
}

export interface DirtyStateBlockedPayload {
  blockedEventName: string;
  reason: string;
}

export interface DirtyStateConfirmPayload {
  blockedEventName: string;
}

export interface PollingStartedPayload {
  widgetInstanceId: string;
  intervalMs: number;
}

export interface PreferenceSaveRequestedPayload {
  userId: string;
  appId: string;
  moduleId: string;
  pageId: string;
  preferenceType: 'panelWidths' | 'sortState' | 'filterState';
  preferenceValue: Record<string, unknown>;
}

export interface PreferenceSaveResultPayload {
  preferenceType: string;
  message?: string;
}

/* ── Cache Tag Invalidation Map (Recommendation #6) ── */
export const cacheInvalidationMap: Record<string, string[]> = {
  PAYMENT_POSTED:              ['Payments', 'AccountSummary', 'Transactions', 'ChargesSummary'],
  PAYMENT_DELETED:             ['Payments', 'AccountSummary', 'Transactions', 'ChargesSummary'],
  NOTE_SAVED:                  ['Notes'],
  FILE_UPLOADED:               ['Files'],
  MESSAGE_SENT:                ['Messages'],
  TASK_UPDATED:                ['Tasks', 'WorkQueue'],
  TASK_COMPLETED:              ['Tasks', 'WorkQueue'],
  APPOINTMENT_STATUS_UPDATED:  ['Appointments', 'Schedule'],
  REFRESH_REQUESTED:           [],  // handled separately by target
};

/* ── Event Catalog Registry ── */

export type EventCatalogRegistry = Record<string, EventDefinition<unknown>>;

export const eventCatalog: EventCatalogRegistry = {
  /* ── Context Events ── */
  PATIENT_SELECTED:       { eventName: 'PATIENT_SELECTED',       category: 'context', description: 'Active patient context changed.',         payloadSchema: {} as PatientSelectedPayload },
  ACCOUNT_SELECTED:       { eventName: 'ACCOUNT_SELECTED',       category: 'context', description: 'Active account context changed.',         payloadSchema: {} as AccountSelectedPayload },
  CLAIM_SELECTED:         { eventName: 'CLAIM_SELECTED',         category: 'context', description: 'Active claim context changed.',           payloadSchema: {} as ClaimSelectedPayload },
  ENCOUNTER_SELECTED:     { eventName: 'ENCOUNTER_SELECTED',     category: 'context', description: 'Active encounter context changed.',       payloadSchema: {} as EncounterSelectedPayload },
  APPOINTMENT_SELECTED:   { eventName: 'APPOINTMENT_SELECTED',   category: 'context', description: 'Active appointment context changed.',     payloadSchema: {} as AppointmentSelectedPayload },
  REMIT_SELECTED:         { eventName: 'REMIT_SELECTED',         category: 'context', description: 'Active remit context changed.',           payloadSchema: {} as RemitSelectedPayload },
  ACTIVE_TAB_CHANGED:     { eventName: 'ACTIVE_TAB_CHANGED',     category: 'context', description: 'Active page or business tab changed.',    payloadSchema: {} as TabChangedPayload },
  FILTERS_CHANGED:        { eventName: 'FILTERS_CHANGED',        category: 'context', description: 'Filters changed.',                       payloadSchema: {} as FiltersChangedPayload },
  SORT_CHANGED:           { eventName: 'SORT_CHANGED',           category: 'context', description: 'Sort state changed.',                    payloadSchema: {} as SortChangedPayload },

  /* ── UI Events ── */
  LEFT_PANEL_WIDTH_CHANGED:  { eventName: 'LEFT_PANEL_WIDTH_CHANGED',  category: 'ui', description: 'Left panel resized.',                payloadSchema: {} as PanelWidthChangedPayload },
  RIGHT_PANEL_WIDTH_CHANGED: { eventName: 'RIGHT_PANEL_WIDTH_CHANGED', category: 'ui', description: 'Right panel resized.',               payloadSchema: {} as PanelWidthChangedPayload },
  CONTAINER_EXPANDED:        { eventName: 'CONTAINER_EXPANDED',        category: 'ui', description: 'Container expanded.',                payloadSchema: {} as ContainerTogglePayload },
  CONTAINER_COLLAPSED:       { eventName: 'CONTAINER_COLLAPSED',       category: 'ui', description: 'Container collapsed.',               payloadSchema: {} as ContainerTogglePayload },
  RIGHT_PANEL_TAB_CHANGED:   { eventName: 'RIGHT_PANEL_TAB_CHANGED',   category: 'ui', description: 'Right panel tab changed.',           payloadSchema: {} as TabChangedPayload },
  MODAL_OPEN_REQUESTED:      { eventName: 'MODAL_OPEN_REQUESTED',      category: 'ui', description: 'Modal open requested.',              payloadSchema: {} as ModalRequestPayload },
  MODAL_CLOSED:              { eventName: 'MODAL_CLOSED',              category: 'ui', description: 'Modal closed.',                      payloadSchema: {} as ModalClosedPayload },
  TOAST_REQUESTED:           { eventName: 'TOAST_REQUESTED',           category: 'ui', description: 'Toast notification requested.',      payloadSchema: {} as ToastRequestedPayload },
  PAGE_FATAL_ERROR_RAISED:   { eventName: 'PAGE_FATAL_ERROR_RAISED',   category: 'ui', description: 'Page fatal error.',                 payloadSchema: {} as PageFatalErrorPayload },

  /* ── Workflow Events ── */
  WORKITEM_SELECTED:            { eventName: 'WORKITEM_SELECTED',            category: 'workflow', description: 'Work item selected from queue.',        payloadSchema: {} as WorkItemSelectedPayload },
  TASK_COMPLETED:               { eventName: 'TASK_COMPLETED',               category: 'workflow', description: 'Task completed.',                      payloadSchema: {} as TaskCompletedPayload,               invalidatesTags: ['Tasks', 'WorkQueue'] },
  APPEAL_GENERATION_REQUESTED:  { eventName: 'APPEAL_GENERATION_REQUESTED',  category: 'workflow', description: 'Appeal generation requested.',         payloadSchema: {} as { claimId: string | number } },
  PAYMENT_FLOW_STARTED:         { eventName: 'PAYMENT_FLOW_STARTED',         category: 'workflow', description: 'Payment flow started.',                payloadSchema: {} as { patientId?: string | number; accountId?: string | number } },
  PAYMENT_FLOW_CANCELLED:       { eventName: 'PAYMENT_FLOW_CANCELLED',       category: 'workflow', description: 'Payment flow cancelled.',              payloadSchema: {} as { reason?: string } },
  FAX_FLOW_STARTED:             { eventName: 'FAX_FLOW_STARTED',             category: 'workflow', description: 'Fax flow started.',                    payloadSchema: {} as { documentIds?: Array<string | number> } },
  EMAIL_FLOW_STARTED:           { eventName: 'EMAIL_FLOW_STARTED',           category: 'workflow', description: 'Email flow started.',                  payloadSchema: {} as { recipientCount?: number } },

  /* ── Data Events ── */
  PAYMENT_POSTED:               { eventName: 'PAYMENT_POSTED',               category: 'data', description: 'Payment confirmed by API.',                payloadSchema: {} as PaymentPostedPayload,               invalidatesTags: ['Payments', 'AccountSummary', 'Transactions', 'ChargesSummary'] },
  PAYMENT_DELETED:              { eventName: 'PAYMENT_DELETED',              category: 'data', description: 'Payment delete confirmed.',                payloadSchema: {} as PaymentDeletedPayload,              invalidatesTags: ['Payments', 'AccountSummary', 'Transactions', 'ChargesSummary'] },
  NOTE_SAVED:                   { eventName: 'NOTE_SAVED',                   category: 'data', description: 'Note save confirmed.',                    payloadSchema: {} as NoteSavedPayload,                   invalidatesTags: ['Notes'] },
  FILE_UPLOADED:                { eventName: 'FILE_UPLOADED',                category: 'data', description: 'File upload confirmed.',                   payloadSchema: {} as FileUploadedPayload,                invalidatesTags: ['Files'] },
  MESSAGE_SENT:                 { eventName: 'MESSAGE_SENT',                 category: 'data', description: 'Message send confirmed.',                  payloadSchema: {} as MessageSentPayload,                 invalidatesTags: ['Messages'] },
  TASK_UPDATED:                 { eventName: 'TASK_UPDATED',                 category: 'data', description: 'Task update confirmed.',                   payloadSchema: {} as { taskId: string | number },        invalidatesTags: ['Tasks', 'WorkQueue'] },
  APPOINTMENT_STATUS_UPDATED:   { eventName: 'APPOINTMENT_STATUS_UPDATED',   category: 'data', description: 'Appointment status updated.',              payloadSchema: {} as { appointmentId: string | number; status: string }, invalidatesTags: ['Appointments', 'Schedule'] },
  REFRESH_REQUESTED:            { eventName: 'REFRESH_REQUESTED',            category: 'data', description: 'Widget or page refresh requested.',        payloadSchema: {} as RefreshRequestedPayload },
  WIDGET_DATA_STALE:            { eventName: 'WIDGET_DATA_STALE',            category: 'data', description: 'Widget data marked stale.',                payloadSchema: {} as WidgetDataStalePayload },

  /* ── Surface Events ── */
  ASSISTANT_OPENED:   { eventName: 'ASSISTANT_OPENED',   category: 'surface', description: 'Assistant surface opened.',  payloadSchema: {} as SurfaceTogglePayload },
  ASSISTANT_CLOSED:   { eventName: 'ASSISTANT_CLOSED',   category: 'surface', description: 'Assistant surface closed.',  payloadSchema: {} as SurfaceTogglePayload },
  CHAT_OPENED:        { eventName: 'CHAT_OPENED',        category: 'surface', description: 'Chat surface opened.',      payloadSchema: {} as SurfaceTogglePayload },
  CHAT_CLOSED:        { eventName: 'CHAT_CLOSED',        category: 'surface', description: 'Chat surface closed.',      payloadSchema: {} as SurfaceTogglePayload },
  POPUP_OPENED:       { eventName: 'POPUP_OPENED',       category: 'surface', description: 'Popup opened.',             payloadSchema: {} as SurfaceTogglePayload },
  POPUP_CLOSED:       { eventName: 'POPUP_CLOSED',       category: 'surface', description: 'Popup closed.',             payloadSchema: {} as SurfaceTogglePayload },

  /* ── Assistant Events ── */
  ASSISTANT_QUERY_SUBMITTED:    { eventName: 'ASSISTANT_QUERY_SUBMITTED',    category: 'assistant', description: 'Prompt sent to assistant.',                payloadSchema: {} as AssistantQueryPayload },
  ASSISTANT_RESPONSE_RECEIVED:  { eventName: 'ASSISTANT_RESPONSE_RECEIVED',  category: 'assistant', description: 'Assistant response received.',             payloadSchema: {} as AssistantResponsePayload },
  ASSISTANT_ACTION_ACCEPTED:    { eventName: 'ASSISTANT_ACTION_ACCEPTED',    category: 'assistant', description: 'User accepted assistant action.',          payloadSchema: {} as AssistantActionPayload },
  ASSISTANT_ACTION_REJECTED:    { eventName: 'ASSISTANT_ACTION_REJECTED',    category: 'assistant', description: 'User rejected assistant action.',          payloadSchema: {} as AssistantActionPayload },

  /* ── System Events ── */
  WIDGET_INITIALIZED:  { eventName: 'WIDGET_INITIALIZED',  category: 'system', description: 'Widget initialized.',                   payloadSchema: {} as WidgetInstancePayload },
  WIDGET_VISIBLE:      { eventName: 'WIDGET_VISIBLE',      category: 'system', description: 'Widget became visible.',                payloadSchema: {} as WidgetInstancePayload },
  WIDGET_HIDDEN:       { eventName: 'WIDGET_HIDDEN',       category: 'system', description: 'Widget became hidden.',                 payloadSchema: {} as WidgetInstancePayload },
  WIDGET_DISPOSED:     { eventName: 'WIDGET_DISPOSED',     category: 'system', description: 'Widget disposed.',                      payloadSchema: {} as WidgetInstancePayload },

  DIRTY_STATE_DETECTED:                { eventName: 'DIRTY_STATE_DETECTED',                category: 'system', description: 'Widget entered unsaved state.',         payloadSchema: {} as WidgetInstancePayload },
  DIRTY_STATE_BLOCKED_CONTEXT_CHANGE:  { eventName: 'DIRTY_STATE_BLOCKED_CONTEXT_CHANGE',  category: 'system', description: 'Context change blocked by dirty state.', payloadSchema: {} as DirtyStateBlockedPayload },
  DIRTY_STATE_CONFIRM_CHANGE_REQUESTED:{ eventName: 'DIRTY_STATE_CONFIRM_CHANGE_REQUESTED',category: 'system', description: 'Dirty state confirmation requested.',    payloadSchema: {} as DirtyStateConfirmPayload },
  DIRTY_STATE_CONFIRMED:               { eventName: 'DIRTY_STATE_CONFIRMED',               category: 'system', description: 'User confirmed context change.',         payloadSchema: {} as DirtyStateConfirmPayload },
  DIRTY_STATE_DISCARDED:               { eventName: 'DIRTY_STATE_DISCARDED',               category: 'system', description: 'Unsaved changes discarded.',             payloadSchema: {} as { widgetInstanceId?: string } },

  POLLING_STARTED:        { eventName: 'POLLING_STARTED',        category: 'system', description: 'Widget polling started.',           payloadSchema: {} as PollingStartedPayload },
  POLLING_STOPPED:        { eventName: 'POLLING_STOPPED',        category: 'system', description: 'Widget polling stopped.',           payloadSchema: {} as WidgetInstancePayload },
  POLLING_TICK:           { eventName: 'POLLING_TICK',           category: 'system', description: 'Polling tick.',                     payloadSchema: {} as WidgetInstancePayload },
  POLLING_DATA_REFRESHED: { eventName: 'POLLING_DATA_REFRESHED', category: 'system', description: 'Polling refresh succeeded.',        payloadSchema: {} as WidgetInstancePayload },

  PREFERENCE_SAVE_REQUESTED:  { eventName: 'PREFERENCE_SAVE_REQUESTED',  category: 'system', description: 'User preference save requested.',  payloadSchema: {} as PreferenceSaveRequestedPayload },
  PREFERENCE_SAVE_SUCCEEDED:  { eventName: 'PREFERENCE_SAVE_SUCCEEDED',  category: 'system', description: 'User preference save succeeded.',  payloadSchema: {} as PreferenceSaveResultPayload },
  PREFERENCE_SAVE_FAILED:     { eventName: 'PREFERENCE_SAVE_FAILED',     category: 'system', description: 'User preference save failed.',     payloadSchema: {} as PreferenceSaveResultPayload },
};
