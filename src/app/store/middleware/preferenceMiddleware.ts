import type { Middleware } from '@reduxjs/toolkit';
import { savePreferencesRequested, savePreferencesSucceeded, savePreferencesFailed } from '../slices/preferencesSlice';

const DEBOUNCE_MS = 1000;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const PREFERENCE_TRIGGER_ACTIONS = new Set([
  'ui/setPanelWidth',
  'preferences/setLocalPanelWidthPreference',
  'preferences/setLocalSortPreference',
  'preferences/setLocalFilterPreference',
]);

export const preferenceMiddleware: Middleware = (storeApi) => (next) => (action: unknown) => {
  const result = next(action);
  const act = action as { type?: string };

  if (act.type && PREFERENCE_TRIGGER_ACTIONS.has(act.type)) {
    if (debounceTimer) clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      storeApi.dispatch(savePreferencesRequested());
      // TODO: Replace with real API call:
      // platformApi.endpoints.saveUserPreferences.initiate(...)
      try {
        const now = new Date().toISOString();
        storeApi.dispatch(savePreferencesSucceeded(now));
      } catch {
        storeApi.dispatch(savePreferencesFailed('Unable to save preferences'));
      }
    }, DEBOUNCE_MS);
  }

  return result;
};
