/**
 * PATCH: src/platform/events/eventCatalog.ts
 *
 * Adds PATIENT_DEMOGRAPHICS_SAVED to the platform event catalog so the
 * patient-demographics widget can emit it.
 *
 * Apply the three blocks below to eventCatalog.ts. Line numbers are
 * approximate — match by surrounding context.
 *
 * -----------------------------------------------------------------
 * BLOCK 1 — add payload interface in the "Payload Types" region
 * (alongside PaymentPostedPayload, NoteSavedPayload, etc.):
 *
 *     export interface PatientDemographicsSavedPayload {
 *       patientId: string | number;
 *       clinicId:  string | number;
 *     }
 *
 * -----------------------------------------------------------------
 * BLOCK 2 — extend cacheInvalidationMap (around line ~210).
 * Add the PATIENT_DEMOGRAPHICS_SAVED entry:
 *
 *     export const cacheInvalidationMap: Record<string, string[]> = {
 *       PAYMENT_POSTED:              ['Payments', 'AccountSummary', 'Transactions', 'ChargesSummary'],
 *       PAYMENT_DELETED:             ['Payments', 'AccountSummary', 'Transactions', 'ChargesSummary'],
 *       NOTE_SAVED:                  ['Notes'],
 *       FILE_UPLOADED:               ['Files'],
 *       MESSAGE_SENT:                ['Messages'],
 *       TASK_UPDATED:                ['Tasks', 'WorkQueue'],
 *       TASK_COMPLETED:              ['Tasks', 'WorkQueue'],
 *       APPOINTMENT_STATUS_UPDATED:  ['Appointments', 'Schedule'],
 *   +   PATIENT_DEMOGRAPHICS_SAVED:  ['Patients'],
 *       REFRESH_REQUESTED:           [],
 *     };
 *
 * -----------------------------------------------------------------
 * BLOCK 3 — register in the eventCatalog registry, under the
 * "Data Events" section:
 *
 *     PATIENT_DEMOGRAPHICS_SAVED: {
 *       eventName: 'PATIENT_DEMOGRAPHICS_SAVED',
 *       category: 'data',
 *       description: 'Patient demographics save confirmed by API.',
 *       payloadSchema: {} as PatientDemographicsSavedPayload,
 *       invalidatesTags: ['Patients'],
 *       allowedPublishers: ['patient-demographics'],
 *     },
 *
 * -----------------------------------------------------------------
 * That's it. Once merged:
 *   - eventMiddleware will auto-invalidate the 'Patients' RTK tag
 *     whenever this event is published.
 *   - The widget's emitPatientDemographicsSaved() helper will pass
 *     the catalog lookup in eventMiddleware.
 */
export {};
