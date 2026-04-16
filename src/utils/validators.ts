/**
 * Shared Validators — RCM-specific field validation.
 */

export type ValidationResult = { valid: true } | { valid: false; message: string };

export function required(value: unknown, label = 'Field'): ValidationResult {
  if (value == null || (typeof value === 'string' && !value.trim())) {
    return { valid: false, message: `${label} is required.` };
  }
  return { valid: true };
}

export function minLength(value: string, min: number, label = 'Field'): ValidationResult {
  if (value.length < min) return { valid: false, message: `${label} must be at least ${min} characters.` };
  return { valid: true };
}

export function maxLength(value: string, max: number, label = 'Field'): ValidationResult {
  if (value.length > max) return { valid: false, message: `${label} must be at most ${max} characters.` };
  return { valid: true };
}

const PHONE_RE = /^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/;
export function phone(value: string): ValidationResult {
  if (!PHONE_RE.test(value.replace(/\s/g, ''))) {
    return { valid: false, message: 'Enter a valid 10-digit phone number.' };
  }
  return { valid: true };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function email(value: string): ValidationResult {
  if (!EMAIL_RE.test(value)) return { valid: false, message: 'Enter a valid email address.' };
  return { valid: true };
}

const NPI_RE = /^\d{10}$/;
export function npi(value: string): ValidationResult {
  if (!NPI_RE.test(value)) return { valid: false, message: 'NPI must be exactly 10 digits.' };
  return { valid: true };
}

const TAX_ID_RE = /^\d{2}-?\d{7}$/;
export function taxId(value: string): ValidationResult {
  if (!TAX_ID_RE.test(value)) return { valid: false, message: 'Enter a valid Tax ID (XX-XXXXXXX).' };
  return { valid: true };
}

const SSN_RE = /^\d{3}-?\d{2}-?\d{4}$/;
export function ssn(value: string): ValidationResult {
  if (!SSN_RE.test(value)) return { valid: false, message: 'Enter a valid SSN (XXX-XX-XXXX).' };
  return { valid: true };
}

const CPT_RE = /^\d{5}$/;
export function cptCode(value: string): ValidationResult {
  if (!CPT_RE.test(value)) return { valid: false, message: 'CPT code must be exactly 5 digits.' };
  return { valid: true };
}

const ICD10_RE = /^[A-Z]\d{2}(\.\d{1,4})?$/;
export function icd10Code(value: string): ValidationResult {
  if (!ICD10_RE.test(value.toUpperCase())) return { valid: false, message: 'Enter a valid ICD-10 code (e.g. A01.1).' };
  return { valid: true };
}

export function currency(value: unknown): ValidationResult {
  const n = Number(value);
  if (isNaN(n)) return { valid: false, message: 'Enter a valid dollar amount.' };
  return { valid: true };
}

const INSURANCE_MEMBER_RE = /^[A-Z0-9]{4,20}$/i;
export function insuranceMemberId(value: string): ValidationResult {
  if (!INSURANCE_MEMBER_RE.test(value)) return { valid: false, message: 'Enter a valid insurance member ID.' };
  return { valid: true };
}

/** Map field type → validator */
export const validatorMap: Record<string, (v: string) => ValidationResult> = {
  phone, email, npi, taxId, ssn, cptCode, icd10Code, insuranceMemberId,
};
