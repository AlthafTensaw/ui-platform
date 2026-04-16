/**
 * Shared Formatters — consistent display across all widgets.
 */

const USD_FORMATTER = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatCurrency(value: number | null | undefined): string {
  if (value == null) return '$0.00';
  return USD_FORMATTER.format(value);
}

export function formatDate(value: string | Date | null | undefined, format: 'short' | 'long' = 'short'): string {
  if (!value) return '';
  const d = typeof value === 'string' ? new Date(value) : value;
  if (isNaN(d.getTime())) return '';
  return format === 'long'
    ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : d.toLocaleDateString('en-US', { year: '2-digit', month: 'numeric', day: 'numeric' });
}

export function formatPhone(value: string | null | undefined): string {
  if (!value) return '';
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  return value;
}

export function formatSSN(value: string | null | undefined): string {
  if (!value) return '';
  const digits = value.replace(/\D/g, '');
  if (digits.length === 9) return `***-**-${digits.slice(5)}`;
  return '***-**-****';
}

export function formatNPI(value: string | null | undefined): string {
  return value ?? '';
}

export function formatTaxId(value: string | null | undefined): string {
  if (!value) return '';
  const digits = value.replace(/\D/g, '');
  if (digits.length === 9) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return value;
}

export const formatterMap: Record<string, (v: unknown) => string> = {
  currency: (v) => formatCurrency(v as number),
  date: (v) => formatDate(v as string),
  phone: (v) => formatPhone(v as string),
  ssn: (v) => formatSSN(v as string),
  npi: (v) => formatNPI(v as string),
  taxId: (v) => formatTaxId(v as string),
  text: (v) => String(v ?? ''),
};
