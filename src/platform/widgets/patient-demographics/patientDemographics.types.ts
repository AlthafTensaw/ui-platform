/**
 * patient-demographics widget — Types
 *
 * DTOs are server-shape. Form values are flat to match SchemaForm's
 * `values: Record<string, unknown>` contract (SchemaForm indexes by
 * field.id string). We flatten address / emergencyContact into prefixed
 * keys and re-nest them on save.
 */

export interface AddressDTO {
  street1: string;
  street2?: string | null;
  city: string;
  state: string;      // 2-letter USPS
  zip: string;        // 5 or 5+4
  latitude?: number | null;
  longitude?: number | null;
}

export interface EmergencyContactDTO {
  name: string;
  relationship: string;
  phone: string;
  email?: string | null;
}

export interface PatientDemographicsDTO {
  patientId: string | number;
  firstName: string;
  lastName: string;
  dob: string;          // ISO 'YYYY-MM-DD'
  address: AddressDTO;
  mobilePhone?: string | null;
  homePhone?: string | null;
  workPhone?: string | null;
  email?: string | null;
  patientPin: string;
  emergencyContact?: EmergencyContactDTO | null;
}

/** PUT body — same shape, patientId comes from the URL. */
export type PatientDemographicsUpdatePayload = Omit<PatientDemographicsDTO, 'patientId'>;

/** Flat form shape consumed by SchemaForm (keys = schema field ids). */
export interface PatientDemographicsFormValues extends Record<string, unknown> {
  firstName: string;
  lastName: string;
  dob: string;
  addressStreet1: string;
  addressCity: string;
  addressState: string;
  addressZip: string;
  mobilePhone: string;
  homePhone: string;
  workPhone: string;
  email: string;
  patientPin: string;
  ecName: string;
  ecRelationship: string;
  ecPhone: string;
  ecEmail: string;
}
