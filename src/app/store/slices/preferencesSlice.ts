import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface PreferencesState {
  panelWidths: Record<string, number>;
  sortState: Record<string, unknown>;
  filterState: Record<string, unknown>;
  loading: boolean;
  saving: boolean;
  loaded: boolean;
  error: string | null;
  lastSyncedAt: string | null;
}

const initialState: PreferencesState = {
  panelWidths: {}, sortState: {}, filterState: {},
  loading: false, saving: false, loaded: false, error: null, lastSyncedAt: null,
};

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    loadPreferencesRequested(state) { state.loading = true; state.error = null; },
    loadPreferencesSucceeded(state, action: PayloadAction<{ panelWidths: Record<string, number>; sortState: Record<string, unknown>; filterState: Record<string, unknown> }>) {
      state.panelWidths = action.payload.panelWidths;
      state.sortState = action.payload.sortState;
      state.filterState = action.payload.filterState;
      state.loading = false; state.loaded = true;
    },
    loadPreferencesFailed(state, action: PayloadAction<string>) { state.loading = false; state.error = action.payload; },
    savePreferencesRequested(state) { state.saving = true; state.error = null; },
    savePreferencesSucceeded(state, action: PayloadAction<string>) { state.saving = false; state.lastSyncedAt = action.payload; },
    savePreferencesFailed(state, action: PayloadAction<string>) { state.saving = false; state.error = action.payload; },
    setLocalPanelWidthPreference(state, action: PayloadAction<{ zone: string; width: number }>) {
      state.panelWidths[action.payload.zone] = action.payload.width;
    },
    setLocalSortPreference(state, action: PayloadAction<Record<string, unknown>>) { state.sortState = action.payload; },
    setLocalFilterPreference(state, action: PayloadAction<Record<string, unknown>>) { state.filterState = action.payload; },
  },
});

export const {
  loadPreferencesRequested, loadPreferencesSucceeded, loadPreferencesFailed,
  savePreferencesRequested, savePreferencesSucceeded, savePreferencesFailed,
  setLocalPanelWidthPreference, setLocalSortPreference, setLocalFilterPreference,
} = preferencesSlice.actions;
export default preferencesSlice.reducer;
