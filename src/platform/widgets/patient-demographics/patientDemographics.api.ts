/**
 * patient-demographics widget — RTK Query API
 *
 * Injects endpoints into the shared platformApi. Uses:
 *   - withClinicId(params, clinicId) → merges clinicId into params object
 *   - toQueryString(params)          → "?key=val&..." with url-encoding
 *   - ApiSuccessResponse<T>          → standard envelope
 *   - tagTypes: 'Patients'           → already declared in apiClient.ts
 */
import { platformApi, withClinicId, toQueryString } from '@services/api/apiClient';
import type { ApiSuccessResponse } from '@services/api/apiEnvelopeTypes';
import type {
  PatientDemographicsDTO,
  PatientDemographicsUpdatePayload,
} from './patientDemographics.types';

export interface GetArgs {
  patientId: string | number;
  clinicId: string | number;
}
export interface UpdateArgs extends GetArgs {
  body: PatientDemographicsUpdatePayload;
}

const endpoints = platformApi.injectEndpoints({
  endpoints: (builder) => ({
    getPatientDemographics: builder.query<
      ApiSuccessResponse<PatientDemographicsDTO>,
      GetArgs
    >({
      query: ({ patientId, clinicId }) => {
        const qs = toQueryString(withClinicId({}, clinicId));
        return `/patients/${encodeURIComponent(String(patientId))}/demographics${qs}`;
      },
      providesTags: (_res, _err, arg) => [
        { type: 'Patients', id: String(arg.patientId) },
        'Patients',
      ],
    }),

    updatePatientDemographics: builder.mutation<
      ApiSuccessResponse<PatientDemographicsDTO>,
      UpdateArgs
    >({
      query: ({ patientId, clinicId, body }) => ({
        url:
          `/patients/${encodeURIComponent(String(patientId))}/demographics` +
          toQueryString(withClinicId({}, clinicId)),
        method: 'PUT',
        body,
      }),
      invalidatesTags: (_res, _err, arg) => [
        { type: 'Patients', id: String(arg.patientId) },
        'Patients',
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPatientDemographicsQuery,
  useUpdatePatientDemographicsMutation,
} = endpoints;

export const patientDemographicsApi = endpoints;
