/**
 * Central API Client — RTK Query base with JWT injection + clinicId scoping.
 * Recommendations #10 (JWT) and #12 (clinicId as query param).
 */
import { createApi, fetchBaseQuery, type BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { getAccessToken } from '../auth/cognitoAuth';

// Environment config — replace with your .env / config system
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL ?? 'https://sensually-explicit-phobia.ngrok-free.dev/api';

const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: async (headers) => {
    const token = await getAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    headers.set('Content-Type', 'application/json');
    headers.set('ngrok-skip-browser-warning', 'true');
    return headers;
  },
});

/**
 * Wrapper that handles 401 → token refresh → retry.
 */
const baseQueryWithReauth: BaseQueryFn = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Attempt token refresh
    const newToken = await getAccessToken();
    if (newToken) {
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Dispatch logout / redirect to login
      api.dispatch({ type: 'auth/clearAuth' });
    }
  }

  return result;
};

/**
 * Helper: append clinicId as query parameter to all requests.
 * Widgets call this when building query params.
 */
export function withClinicId(
  params: Record<string, unknown>,
  clinicId: string | number | null | undefined
): Record<string, unknown> {
  if (clinicId != null) {
    return { ...params, clinicId: String(clinicId) };
  }
  return params;
}

/**
 * Build query string from params object (clinicId included).
 */
export function toQueryString(params: Record<string, unknown>): string {
  const entries = Object.entries(params).filter(([, v]) => v != null);
  if (!entries.length) return '';
  return '?' + entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join('&');
}

/**
 * Platform API — shared RTK Query instance.
 * Domain-specific API slices inject endpoints into this.
 */
export const platformApi = createApi({
  reducerPath: 'platformApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'Preferences',
    'Patients', 'Accounts', 'Claims', 'Appointments',
    'Payments', 'Transactions', 'ChargesSummary', 'AccountSummary',
    'Notes', 'Files', 'Messages', 'Tasks', 'WorkQueue',
    'Schedule', 'Reports', 'Remits',
  ],
  endpoints: () => ({}),
});
