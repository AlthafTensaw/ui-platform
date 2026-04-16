import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface PageRuntimeState {
  pageId: string | null;
  pageVersion: string | null;
  layoutArchetypeId: string | null;
  ready: boolean;
  visibleZones: string[];
  registeredContainerIds: string[];
}

const initialState: PageRuntimeState = {
  pageId: null, pageVersion: null, layoutArchetypeId: null,
  ready: false, visibleZones: [], registeredContainerIds: [],
};

const pageRuntimeSlice = createSlice({
  name: 'pageRuntime',
  initialState,
  reducers: {
    setPageRuntime(state, action: PayloadAction<PageRuntimeState>) {
      return action.payload;
    },
    clearPageRuntime() { return initialState; },
  },
});

export const { setPageRuntime, clearPageRuntime } = pageRuntimeSlice.actions;
export default pageRuntimeSlice.reducer;
