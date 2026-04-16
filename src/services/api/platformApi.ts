/**
 * Platform API endpoints — preferences, lookups, etc.
 */
import { platformApi } from './apiClient';
import type { ApiSuccessResponse } from './apiEnvelopeTypes';

const platformEndpoints = platformApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserPreferences: builder.query<
      ApiSuccessResponse<{
        panelWidths: Record<string, number>;
        sortState: Record<string, unknown>;
        filterState: Record<string, unknown>;
      }>,
      { appId: string; moduleId: string; pageId: string }
    >({
      query: ({ appId, moduleId, pageId }) =>
        `/user-preferences/page-state?appId=${appId}&moduleId=${moduleId}&pageId=${pageId}`,
      providesTags: ['Preferences'],
    }),

    saveUserPreferences: builder.mutation<
      ApiSuccessResponse<{ saved: true }>,
      {
        appId: string; moduleId: string; pageId: string;
        preferenceType: 'panelWidths' | 'sortState' | 'filterState';
        preferenceValue: Record<string, unknown>;
      }
    >({
      query: (body) => ({ url: '/user-preferences/page-state', method: 'PUT', body }),
      invalidatesTags: ['Preferences'],
    }),
  }),
  overrideExisting: false,
});

export const { useGetUserPreferencesQuery, useSaveUserPreferencesMutation } = platformEndpoints;
