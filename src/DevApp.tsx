import { useEffect } from 'react';
import { useAppDispatch } from './app/store/hooks';
import { setClinicId, setPatientId } from './app/store/slices/contextSlice';
import { setAuthenticated } from './app/store/slices/authSlice';
import PatientDemographicsWidget from './platform/widgets/patient-demographics/PatientDemographicsWidget';

export default function DevApp() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // 1) Mock an authenticated user with permissions so we don't get 'Permission Denied'
    dispatch(
      setAuthenticated({
        userId: 'dev123',
        username: 'dev@dev.com',
        displayName: 'Dev User',
        currentClinicId: '83622',
        clinicIds: ['83622'],
        roles: ['admin'],
        permissions: [
          'patient.view',
          'patient.edit',
        ],
      })
    );

    // 2) Populate mock context so widgets pass the useWidgetLifecycle context check
    dispatch(setClinicId('83622'));
    dispatch(setPatientId('2'));
  }, [dispatch]);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1>Widget Dev Host Area</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Import and drop your widgets here to preview them.
        </p>
      </header>
      
      <main style={{ border: '1px dashed var(--color-border)', padding: '1rem', minHeight: '400px' }}>
        {/* Drop your Widget components here! */}
        <PatientDemographicsWidget
          instanceId="dev-instance-1"
          widgetId="patient-demographics"
          widgetVersion="1.0.0"
          pageId="dev-preview-page"
          // titleOverride="Patient Information (Preview)"
          // instanceConfig={{ layout: 'standard', showExtendedFields: true }}
        />
      </main>
    </div>
  );
}
