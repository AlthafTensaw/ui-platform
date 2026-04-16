import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const MAX_RECENT_EVENTS = 50;

export interface EventRecord {
  eventName: string;
  category: string;
  correlationId: string;
  occurredAt: string;
}

export interface EventsState {
  recent: EventRecord[];
}

const initialState: EventsState = { recent: [] };

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    recordEvent(state, action: PayloadAction<EventRecord>) {
      state.recent.unshift(action.payload);
      if (state.recent.length > MAX_RECENT_EVENTS) { state.recent.length = MAX_RECENT_EVENTS; }
    },
    clearOldEvents(state) { state.recent = []; },
  },
});

export const { recordEvent, clearOldEvents } = eventsSlice.actions;
export default eventsSlice.reducer;
