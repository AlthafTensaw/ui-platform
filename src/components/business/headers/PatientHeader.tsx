import React from 'react';

export interface PatientHeaderProps {
  lastName: string;
  firstName: string;
  clinicName?: string;
  mrn?: string;
  dos?: string;
}

export function PatientHeader({ lastName, firstName, clinicName, mrn, dos }: PatientHeaderProps) {
  const parts = [`${lastName}, ${firstName}`];
  if (clinicName) parts.push(`Clinic: ${clinicName}`);
  if (mrn) parts.push(`MRN ${mrn}`);
  if (dos) parts.push(`DOS ${dos}`);

  return (
    <div style={{
      padding: 'var(--space-3) var(--space-4)',
      background: 'var(--color-gray-50)',
      borderBottom: '1px solid var(--color-border-light)',
      fontSize: 'var(--font-size-md)',
      fontWeight: 'var(--font-weight-semibold)',
      color: 'var(--color-gray-800)',
    }}>
      {parts.join(' | ')}
    </div>
  );
}
