import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface AppState {
  appId: string | null;
  moduleId: string | null;
  pageId: string | null;
  initialized: boolean;
  globalFatalError: string | null;
}

const initialState: AppState = {
  appId: null, moduleId: null, pageId: null,
  initialized: false, globalFatalError: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setAppContext(state, action: PayloadAction<{ appId: string; moduleId: string; pageId: string }>) {
      Object.assign(state, action.payload);
    },
    setInitialized(state, action: PayloadAction<boolean>) { state.initialized = action.payload; },
    setGlobalFatalError(state, action: PayloadAction<string | null>) { state.globalFatalError = action.payload; },
  },
});

export const { setAppContext, setInitialized, setGlobalFatalError } = appSlice.actions;
export default appSlice.reducer;
