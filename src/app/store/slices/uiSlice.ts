import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface UiState {
  panelWidths: Partial<Record<'leftPanel' | 'rightPanel', number>>;
  expandedContainers: Record<string, boolean>;
  activeContainerTabs: Record<string, string>;
}

const initialState: UiState = {
  panelWidths: {}, expandedContainers: {}, activeContainerTabs: {},
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setPanelWidth(state, action: PayloadAction<{ zone: 'leftPanel' | 'rightPanel'; width: number }>) {
      state.panelWidths[action.payload.zone] = action.payload.width;
    },
    setContainerExpanded(state, action: PayloadAction<string>) { state.expandedContainers[action.payload] = true; },
    setContainerCollapsed(state, action: PayloadAction<string>) { state.expandedContainers[action.payload] = false; },
    setContainerActiveTab(state, action: PayloadAction<{ containerId: string; tabId: string }>) {
      state.activeContainerTabs[action.payload.containerId] = action.payload.tabId;
    },
  },
});

export const { setPanelWidth, setContainerExpanded, setContainerCollapsed, setContainerActiveTab } = uiSlice.actions;
export default uiSlice.reducer;
