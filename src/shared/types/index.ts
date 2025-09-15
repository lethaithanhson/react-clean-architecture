export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ErrorResponse {
  message: string;
  code?: string;
  details?: unknown;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AppState {
  loading: LoadingState;
  error: string | null;
} 