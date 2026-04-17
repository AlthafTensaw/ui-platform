/**
 * Centralized Selectors — all widgets and pages import from here.
 */
import type { RootState } from "../index";

/* ── Auth ── */
export const selectCurrentUserId = (state: RootState) => state.auth.userId;
export const selectCurrentClinicId = (state: RootState) =>
  state.auth.currentClinicId ?? state.context.clinicId ?? null;
export const selectPermissions = (state: RootState) => state.auth.permissions;
export const selectHasPermission = (permission: string) => (state: RootState) =>
  state.auth.permissions.includes(permission);
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;

/* ── Context ── */
export const selectPageContext = (state: RootState) => state.context;
export const selectPatientId = (state: RootState) => state.context.patientId;
export const selectAccountId = (state: RootState) => state.context.accountId;
export const selectClaimId = (state: RootState) => state.context.claimId;
export const selectEncounterId = (state: RootState) =>
  state.context.encounterId;
export const selectAppointmentId = (state: RootState) =>
  state.context.appointmentId;
export const selectRemitId = (state: RootState) => state.context.remitId;
export const selectActiveTabId = (state: RootState) =>
  state.context.activeTabId;
export const selectSharedFilters = (state: RootState) => state.context.filters;
export const selectSharedSort = (state: RootState) => state.context.sort;
export const selectDateRange = (state: RootState) => state.context.dateRange;

/* ── UI ── */
export const selectPanelWidth =
  (zone: "leftPanel" | "rightPanel") => (state: RootState) =>
    state.ui.panelWidths[zone];
export const selectContainerExpanded =
  (containerId: string) => (state: RootState) =>
    state.ui.expandedContainers[containerId] !== false;
export const selectContainerActiveTab =
  (containerId: string) => (state: RootState) =>
    state.ui.activeContainerTabs[containerId] ?? null;

/* ── Widgets ── */
export const selectWidgetRuntime = (instanceId: string) => (state: RootState) =>
  state.widgets.byInstanceId[instanceId];
export const selectWidgetVisible = (instanceId: string) => (state: RootState) =>
  !!state.widgets.byInstanceId[instanceId]?.visible;
export const selectWidgetActive = (instanceId: string) => (state: RootState) =>
  !!state.widgets.byInstanceId[instanceId]?.active;
export const selectWidgetShouldLoad =
  (instanceId: string) => (state: RootState) => {
    const w = state.widgets.byInstanceId[instanceId];
    return !!w?.visible && !!w?.active && !!w?.initialized;
  };

/* ── Surfaces ── */
export const selectSurfaceOpen = (surfaceId: string) => (state: RootState) =>
  !!state.surfaces.bySurfaceId[surfaceId]?.open;
export const selectSurfaceContext = (surfaceId: string) => (state: RootState) =>
  state.surfaces.bySurfaceId[surfaceId]?.context ?? null;

/* ── Dirty State ── */
export const selectDirtyWidgets = (state: RootState) =>
  state.dirtyState.dirtyByInstanceId;
export const selectIsAnyDirty = (state: RootState) =>
  Object.values(state.dirtyState.dirtyByInstanceId).some((item) => item.dirty);
export const selectPendingTransition = (state: RootState) =>
  state.dirtyState.pendingTransition;

/* ── Preferences ── */
export const selectPagePreferences = (state: RootState) => state.preferences;
export const selectPreferenceSaveState = (state: RootState) => ({
  loading: state.preferences.loading,
  saving: state.preferences.saving,
  error: state.preferences.error,
  lastSyncedAt: state.preferences.lastSyncedAt,
});

/* ── Page Runtime ── */
export const selectPageRuntime = (state: RootState) => state.pageRuntime;
export const selectPageReady = (state: RootState) => state.pageRuntime.ready;
