import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';
import { platformApi } from '../../services/api/apiClient';
import { eventMiddleware } from './middleware/eventMiddleware';
import { preferenceMiddleware } from './middleware/preferenceMiddleware';

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: { ignoredPaths: ['platformApi'] } })
      .concat(platformApi.middleware)
      .concat(eventMiddleware)
      .concat(preferenceMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
