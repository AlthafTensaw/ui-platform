import React, { useEffect } from 'react';
import { useAppDispatch } from './app/store/hooks';
import { setClinicId, setPatientId } from './app/store/slices/contextSlice';

export default function DevApp() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Populate mock context so widgets pass the useWidgetLifecycle check
    dispatch(setClinicId('clinic-123'));
    dispatch(setPatientId('patient-456'));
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
        
      </main>
    </div>
  );
}
