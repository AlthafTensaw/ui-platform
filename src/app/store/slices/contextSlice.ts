import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface PageContextState {
  clinicId: string | number | null;
  patientId: string | number | null;
  accountId: string | number | null;
  claimId: string | number | null;
  encounterId: string | number | null;
  appointmentId: string | number | null;
  remitId: string | number | null;
  activeTabId: string | null;
  filters: Record<string, unknown>;
  sort: Record<string, unknown>;
  dateRange: { from: string | null; to: string | null };
}

const initialState: PageContextState = {
  clinicId: null, patientId: null, accountId: null, claimId: null,
  encounterId: null, appointmentId: null, remitId: null, activeTabId: null,
  filters: {}, sort: {}, dateRange: { from: null, to: null },
};

const contextSlice = createSlice({
  name: 'context',
  initialState,
  reducers: {
    setClinicId(state, action: PayloadAction<string | number | null>) { state.clinicId = action.payload; },
    setPatientId(state, action: PayloadAction<string | number | null>) { state.patientId = action.payload; },
    setAccountId(state, action: PayloadAction<string | number | null>) { state.accountId = action.payload; },
    setClaimId(state, action: PayloadAction<string | number | null>) { state.claimId = action.payload; },
    setEncounterId(state, action: PayloadAction<string | number | null>) { state.encounterId = action.payload; },
    setAppointmentId(state, action: PayloadAction<string | number | null>) { state.appointmentId = action.payload; },
    setRemitId(state, action: PayloadAction<string | number | null>) { state.remitId = action.payload; },
    setActiveTabId(state, action: PayloadAction<string | null>) { state.activeTabId = action.payload; },
    setFilters(state, action: PayloadAction<Record<string, unknown>>) { state.filters = action.payload; },
    setSort(state, action: PayloadAction<Record<string, unknown>>) { state.sort = action.payload; },
    setDateRange(state, action: PayloadAction<{ from: string | null; to: string | null }>) { state.dateRange = action.payload; },
    resetContext() { return initialState; },
  },
});

export const {
  setClinicId, setPatientId, setAccountId, setClaimId, setEncounterId,
  setAppointmentId, setRemitId, setActiveTabId, setFilters, setSort,
  setDateRange, resetContext,
} = contextSlice.actions;
export default contextSlice.reducer;
