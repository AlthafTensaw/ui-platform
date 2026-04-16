/**
 * Standard API Envelope Types — all API responses must conform.
 */

export interface ApiPagingMetadata {
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
  sort?: Array<{ field: string; direction: 'asc' | 'desc' }>;
}

export interface ApiAuditMetadata {
  createdBy?: string;
  createdAt?: string;
  updatedBy?: string;
  updatedAt?: string;
}

export interface ApiSuccessResponse<TData> {
  success: true;
  data: TData;
  meta: {
    correlationId: string;
    requestId: string;
    timestamp: string;
    paging?: ApiPagingMetadata;
    audit?: ApiAuditMetadata;
  };
}

export interface ApiFieldError {
  field: string;
  message: string;
  rule?: string;
}

export interface ApiValidationErrorResponse {
  success: false;
  error: {
    code: 'VALIDATION_ERROR';
    message: string;
    fieldErrors: ApiFieldError[];
  };
  meta: { correlationId: string; requestId: string; timestamp: string };
}

export interface ApiErrorResponse {
  success: false;
  error: { code: string; message: string; details?: unknown };
  meta: { correlationId: string; requestId: string; timestamp: string };
}

export type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiValidationErrorResponse | ApiErrorResponse;

/** Type guard for success responses */
export function isApiSuccess<T>(resp: ApiResponse<T>): resp is ApiSuccessResponse<T> {
  return resp.success === true;
}

/** Type guard for validation errors */
export function isApiValidationError(resp: ApiResponse<unknown>): resp is ApiValidationErrorResponse {
  return !resp.success && 'fieldErrors' in (resp.error ?? {});
}
