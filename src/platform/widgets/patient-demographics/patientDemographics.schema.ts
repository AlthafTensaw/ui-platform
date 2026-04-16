/**
 * patient-demographics widget — Schema
 *
 * Consumed by <SchemaForm> from @components/schema/SchemaForm/SchemaForm.
 * Field types, validators, and formatters reference the registered maps
 * in @utils/validators and @utils/formatters.
 */
import type { SchemaFormDefinition } from '@components/schema/SchemaForm/schemaFormTypes';

// 50 US states + DC. Kept in this file so the schema is self-contained.
// If your platform exposes a shared lookup (e.g. selectStateOptions),
// swap this constant for that selector at schema-build time.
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
          validation: { required: true, maxLength: 100 },
        },
        {
          id: 'firstName',
          label: 'First Name',
          type: 'text',
          validation: { required: true, maxLength: 100 },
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
          validation: { required: true, maxLength: 200 },
          colSpan: 4,
        },
        {
          id: 'addressCity',
          label: 'City',
          type: 'text',
          validation: { required: true, maxLength: 100 },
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
          validation: { required: true, maxLength: 20 },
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
          validation: { required: true, maxLength: 200 },
        },
        {
          id: 'ecRelationship',
          label: 'Relationship',
          type: 'text',
          validation: { required: true, maxLength: 80 },
        },
        { id: 'ecPhone', label: 'Phone', type: 'phone', formatter: 'phone',
          validation: { required: true } },
        { id: 'ecEmail', label: 'Email', type: 'email' },
      ],
    },
  ],
  actions: [
    {
      id: 'save',
      label: 'Save Changes',
      variant: 'primary',
      permission: 'patient.edit',
    },
  ],
};
