/**
 * Schema-Driven Form — field definitions, validation, layout.
 * AI generates a schema JSON; SchemaForm renders it.
 */

export type SchemaFieldType =
  | 'text' | 'number' | 'currency' | 'date' | 'dateRange'
  | 'select' | 'multiSelect' | 'checkbox' | 'radio' | 'textarea'
  | 'phone' | 'email' | 'ssn' | 'npi' | 'taxId'
  | 'cptCode' | 'icd10Code' | 'insuranceMemberId'
  | 'hidden';

export interface SchemaFieldOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SchemaFieldValidation {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  patternMessage?: string;
  custom?: string; // name of validator from validatorMap
}

export interface SchemaFieldDefinition {
  id: string;
  label: string;
  type: SchemaFieldType;
  placeholder?: string;
  helperText?: string;
  defaultValue?: unknown;
  options?: SchemaFieldOption[];   // for select, radio, multiSelect
  validation?: SchemaFieldValidation;
  readOnly?: boolean;
  disabled?: boolean;
  visibleWhen?: { field: string; value: unknown }; // conditional visibility
  colSpan?: 1 | 2 | 3 | 4;       // grid column span
  formatter?: string;             // name from formatterMap
}

export interface SchemaFormSection {
  id: string;
  title?: string;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  columns?: 1 | 2 | 3 | 4;
  fields: SchemaFieldDefinition[];
}

export interface SchemaFormAction {
  id: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  permission?: string;
  confirm?: boolean;
  confirmMessage?: string;
}

export interface SchemaFormDefinition {
  formId: string;
  title?: string;
  sections: SchemaFormSection[];
  actions?: SchemaFormAction[];
  readOnly?: boolean;
}
