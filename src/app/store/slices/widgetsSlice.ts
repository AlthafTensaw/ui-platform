import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface WidgetRuntimeState {
  instanceId: string;
  widgetId: string;
  widgetVersion?: string;
  visible: boolean;
  active: boolean;
  initialized: boolean;
  stale: boolean;
  loadingBlockedReason?: string | null;
  lastVisibleAt?: string | null;
  lastRefreshAt?: string | null;
}

export interface WidgetsState {
  byInstanceId: Record<string, WidgetRuntimeState>;
}

const initialState: WidgetsState = { byInstanceId: {} };

const widgetsSlice = createSlice({
  name: 'widgets',
  initialState,
  reducers: {
    registerWidget(state, action: PayloadAction<{ instanceId: string; widgetId: string; widgetVersion?: string }>) {
      const { instanceId, widgetId, widgetVersion } = action.payload;
      state.byInstanceId[instanceId] = {
        instanceId, widgetId, widgetVersion,
        visible: false, active: false, initialized: true, stale: false,
      };
    },
    markWidgetVisible(state, action: PayloadAction<string>) {
      const w = state.byInstanceId[action.payload];
      if (w) { w.visible = true; w.lastVisibleAt = new Date().toISOString(); }
    },
    markWidgetHidden(state, action: PayloadAction<string>) {
      const w = state.byInstanceId[action.payload];
      if (w) { w.visible = false; }
    },
    markWidgetActive(state, action: PayloadAction<string>) {
      const w = state.byInstanceId[action.payload];
      if (w) { w.active = true; }
    },
    markWidgetInactive(state, action: PayloadAction<string>) {
      const w = state.byInstanceId[action.payload];
      if (w) { w.active = false; }
    },
    markWidgetStale(state, action: PayloadAction<string>) {
      const w = state.byInstanceId[action.payload];
      if (w) { w.stale = true; }
    },
    markWidgetRefreshed(state, action: PayloadAction<string>) {
      const w = state.byInstanceId[action.payload];
      if (w) { w.stale = false; w.lastRefreshAt = new Date().toISOString(); }
    },
    disposeWidget(state, action: PayloadAction<string>) {
      delete state.byInstanceId[action.payload];
    },
  },
});

export const {
  registerWidget, markWidgetVisible, markWidgetHidden, markWidgetActive,
  markWidgetInactive, markWidgetStale, markWidgetRefreshed, disposeWidget,
} = widgetsSlice.actions;
export default widgetsSlice.reducer;
