import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import appReducer from './slices/appSlice';
import contextReducer from './slices/contextSlice';
import uiReducer from './slices/uiSlice';
import preferencesReducer from './slices/preferencesSlice';
import eventsReducer from './slices/eventsSlice';
import widgetsReducer from './slices/widgetsSlice';
import surfacesReducer from './slices/surfacesSlice';
import dirtyStateReducer from './slices/dirtyStateSlice';
import pageRuntimeReducer from './slices/pageRuntimeSlice';
import { platformApi } from '../../services/api/apiClient';

export const rootReducer = combineReducers({
  auth: authReducer,
  app: appReducer,
  context: contextReducer,
  ui: uiReducer,
  preferences: preferencesReducer,
  events: eventsReducer,
  widgets: widgetsReducer,
  surfaces: surfacesReducer,
  dirtyState: dirtyStateReducer,
  pageRuntime: pageRuntimeReducer,
  [platformApi.reducerPath]: platformApi.reducer,
});
