/**
 * patient-demographics widget — Barrel
 *
 * Importing this module as a side-effect registers the widget with
 * the central widgetRegistry. Typical app bootstrap:
 *
 *   import '@widgets/patient-demographics';
 */
import { registerWidget } from '@platform/widgets/widgetRegistry';
import { PatientDemographicsWidget } from './PatientDemographicsWidget';
import { patientDemographicsManifest } from './patientDemographics.manifest';

registerWidget({
  manifest: patientDemographicsManifest,
  component: PatientDemographicsWidget,
});

export { PatientDemographicsWidget } from './PatientDemographicsWidget';
export { patientDemographicsManifest } from './patientDemographics.manifest';
export { patientDemographicsSchema } from './patientDemographics.schema';
export {
  useGetPatientDemographicsQuery,
  useUpdatePatientDemographicsMutation,
  patientDemographicsApi,
} from './patientDemographics.api';
export type {
  PatientDemographicsDTO,
  PatientDemographicsUpdatePayload,
  PatientDemographicsFormValues,
  AddressDTO,
  EmergencyContactDTO,
} from './patientDemographics.types';

export default PatientDemographicsWidget;
