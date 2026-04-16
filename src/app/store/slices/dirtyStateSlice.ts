import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface PendingContextTransition {
  targetEventName: string;
  targetPayload: Record<string, unknown>;
  blockedByInstanceIds: string[];
}

export interface DirtyStateState {
  dirtyByInstanceId: Record<string, { dirty: boolean; reason?: string | null }>;
  pendingTransition: PendingContextTransition | null;
}

const initialState: DirtyStateState = { dirtyByInstanceId: {}, pendingTransition: null };

const dirtyStateSlice = createSlice({
  name: 'dirtyState',
  initialState,
  reducers: {
    setWidgetDirty(state, action: PayloadAction<{ instanceId: string; reason?: string }>) {
      state.dirtyByInstanceId[action.payload.instanceId] = { dirty: true, reason: action.payload.reason ?? null };
    },
    clearWidgetDirty(state, action: PayloadAction<string>) {
      delete state.dirtyByInstanceId[action.payload];
    },
    setPendingTransition(state, action: PayloadAction<PendingContextTransition>) {
      state.pendingTransition = action.payload;
    },
    clearPendingTransition(state) { state.pendingTransition = null; },
  },
});

export const { setWidgetDirty, clearWidgetDirty, setPendingTransition, clearPendingTransition } = dirtyStateSlice.actions;
export default dirtyStateSlice.reducer;
