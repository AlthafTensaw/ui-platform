/**
 * patient-demographics widget — Schema
 *
 * Consumed by <SchemaForm> from @components/schema/SchemaForm/SchemaForm.
 *
 * Mandatory vs optional fields:
 *   - Fields with `validation.required: true` MUST be filled before save.
 *   - Phone fields use type `'phone'` → shared `validatorMap.phone` checks
 *     10-digit format. The `formatter: 'phone'` applies `(XXX) XXX-XXXX`.
 *   - Email fields use type `'email'` → `validatorMap.email` checks format.
 *   - ZIP uses `validation.pattern` for 5-digit or 5+4 format.
 *
 * All validation runs client-side in `validateForm()` (see hooks file)
 * BEFORE the API is called. Required-field violations produce per-field
 * error highlights + a toast — the PUT never fires.
 */
import type { SchemaFormDefinition } from '@components/schema/SchemaForm/schemaFormTypes';

const US_STATE_OPTIONS = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN',
  'IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH',
  'NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT',
  'VT','VA','WA','WV','WI','WY',
].map((s) => ({ value: s, label: s }));

export const patientDemographicsSchema: SchemaFormDefinition = {
  formId: 'patient-demographics-form',
  sections: [
    {
      id: 'identity',
      columns: 2,
      fields: [
        {
          id: 'lastName',
          label: 'Name',
          type: 'text',
          validation: { required: true, maxLength: 35 },
        },
        {
          id: 'firstName',
          label: 'First Name',
          type: 'text',
          validation: { required: true, maxLength: 35 },
        },
        {
          id: 'dob',
          label: 'DOB',
          type: 'date',
          validation: { required: true },
          colSpan: 2,
        },
      ],
    },
    {
      id: 'address',
      columns: 4,
      fields: [
        {
          id: 'addressStreet1',
          label: 'Address',
          type: 'text',
          validation: { required: true, maxLength: 50 },
          colSpan: 4,
        },
        {
          id: 'addressCity',
          label: 'City',
          type: 'text',
          validation: { required: true, maxLength: 35 },
          colSpan: 2,
        },
        {
          id: 'addressState',
          label: 'State',
          type: 'select',
          options: US_STATE_OPTIONS,
          validation: { required: true },
        },
        {
          id: 'addressZip',
          label: 'ZIP',
          type: 'text',
          validation: {
            required: true,
            pattern: '^\\d{5}(-\\d{4})?$',
            patternMessage: 'Enter a valid ZIP (5 or 5+4 digits).',
          },
        },
      ],
    },
    {
      id: 'contact',
      columns: 2,
      fields: [
        { id: 'mobilePhone', label: 'Mobile', type: 'phone', formatter: 'phone' },
        { id: 'homePhone',   label: 'Home',   type: 'phone', formatter: 'phone' },
        { id: 'workPhone',   label: 'Work',   type: 'phone', formatter: 'phone' },
        { id: 'email',       label: 'Email',  type: 'email' },
        {
          id: 'patientPin',
          label: 'Patient PIN',
          type: 'text',
          validation: { required: true, maxLength: 50 },
          colSpan: 2,
        },
      ],
    },
    {
      id: 'emergency',
      title: 'Emergency Contact',
      columns: 2,
      fields: [
        {
          id: 'ecName',
          label: 'Emergency Name',
          type: 'text',
          validation: { maxLength: 70 },
        },
        {
          id: 'ecRelationship',
          label: 'Relationship',
          type: 'text',
          validation: { maxLength: 80 },
          helperText: 'Not stored in DB — round-trips as empty.',
        },
        { id: 'ecPhone', label: 'Phone', type: 'phone', formatter: 'phone' },
        {
          id: 'ecEmail',
          label: 'Email',
          type: 'email',
          helperText: 'Not stored in DB — round-trips as empty.',
        },
      ],
    },
  ],
  actions: [
    {
      id: 'cancel',
      label: 'Cancel',
      variant: 'secondary',
    },
    {
      id: 'save',
      label: 'Save Changes',
      variant: 'primary',
      permission: 'patient.edit',
    },
  ],
};
