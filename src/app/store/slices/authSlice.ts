import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  username: string | null;
  displayName: string | null;
  currentClinicId: string | number | null;
  clinicIds: Array<string | number>;
  roles: string[];
  permissions: string[];
}

const initialState: AuthState = {
  isAuthenticated: false, userId: null, username: null, displayName: null,
  currentClinicId: null, clinicIds: [], roles: [], permissions: [],
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthenticated(state, action: PayloadAction<Omit<AuthState, 'isAuthenticated'>>) {
      Object.assign(state, action.payload);
      state.isAuthenticated = true;
    },
    setCurrentClinicId(state, action: PayloadAction<string | number | null>) {
      state.currentClinicId = action.payload;
    },
    clearAuth() { return initialState; },
  },
});

export const { setAuthenticated, setCurrentClinicId, clearAuth } = authSlice.actions;
export default authSlice.reducer;
