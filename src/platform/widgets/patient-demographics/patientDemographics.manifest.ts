/**
 * patient-demographics widget — Manifest
 *
 * Conforms to WidgetManifest (@platform/widgets/widgetTypes).
 * Registered into widgetRegistry via registerWidget() in the index barrel.
 */
import type { WidgetManifest } from '@platform/widgets/widgetTypes';

export const patientDemographicsManifest: WidgetManifest = {
  widgetId: 'patient-demographics',
  widgetVersion: '1.0.0',
  displayName: 'Demographics',
  family: 'form',
  implementationMode: 'schemaDriven',
  schemaType: 'SchemaForm',
  schemaVersion: '1.0.0',

  allowedArchetypes: [
    'threePanelWorkspace',
    'threePanelWorkspaceWithTabs',
    'tabbedDetailPage',
  ],
  allowedZones: ['leftPanel', 'mainPanel', 'rightPanel'],
  allowedSurfaces: ['inline', 'drawer', 'modal'],

  requiredContext: ['clinicId', 'patientId'],

  permissions: {
    view: ['patient.view'],
    actions: {
      save: ['patient.edit'],
    },
  },

  standardStates: [
    'loading',
    'error',
    'ready',
    'readOnly',
    'permissionDenied',
    'unsavedChanges',
  ],

  lifecycleEvents: [
    'initialize',
    'contextChanged',
    'visible',
    'hidden',
    'refreshRequested',
    'dispose',
  ],

  capabilities: ['view', 'edit', 'dirtyTracking'],

  eventSubscriptions: ['PATIENT_SELECTED'],
  eventPublications: [
    'PATIENT_DEMOGRAPHICS_SAVED',
    'DIRTY_STATE_DETECTED',
    'TOAST_REQUESTED',
  ],

  dataDependencies: {
    queryKeys: ['Patients'],
    mutationKeys: ['Patients'],
  },

  supportsDirtyStateProtection: true,

  uiBehavior: {
    loadOnVisible: true,
    refreshOnContextChangeWhenVisible: true,
    refreshOnHidden: false,
  },

  testing: {
    requiresUnitTests: true,
    requiresRenderTests: true,
    requiresInteractionTests: true,
    requiresEventTests: true,
  },
};
