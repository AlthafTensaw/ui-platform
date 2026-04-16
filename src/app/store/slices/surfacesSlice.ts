import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface SurfaceInstanceState {
  surfaceId: string;
  surfaceType: 'modal' | 'popup' | 'assistantPane' | 'chatPane' | 'previewPane' | 'drawer';
  open: boolean;
  stackDepth: number;
  context?: Record<string, unknown>;
}

export interface SurfacesState {
  bySurfaceId: Record<string, SurfaceInstanceState>;
}

const initialState: SurfacesState = { bySurfaceId: {} };

const surfacesSlice = createSlice({
  name: 'surfaces',
  initialState,
  reducers: {
    openSurface(state, action: PayloadAction<{ surfaceId: string; surfaceType: SurfaceInstanceState['surfaceType']; context?: Record<string, unknown> }>) {
      const { surfaceId, surfaceType, context } = action.payload;
      const existing = state.bySurfaceId[surfaceId];
      state.bySurfaceId[surfaceId] = {
        surfaceId, surfaceType, open: true,
        stackDepth: existing ? existing.stackDepth + 1 : 1,
        context,
      };
    },
    closeSurface(state, action: PayloadAction<string>) {
      const s = state.bySurfaceId[action.payload];
      if (s) { s.open = false; s.stackDepth = 0; s.context = undefined; }
    },
    setSurfaceContext(state, action: PayloadAction<{ surfaceId: string; context: Record<string, unknown> }>) {
      const s = state.bySurfaceId[action.payload.surfaceId];
      if (s) { s.context = action.payload.context; }
    },
  },
});

export const { openSurface, closeSurface, setSurfaceContext } = surfacesSlice.actions;
export default surfacesSlice.reducer;
