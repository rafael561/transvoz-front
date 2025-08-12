// Common API response wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  timestamp: string;
}

// Pagination response
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Error response
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
  timestamp: string;
  path: string;
  method: string;
}

// File upload progress
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

// WebSocket message types
export interface WebSocketMessage {
  type: 'transcription_status' | 'transcription_progress' | 'error';
  data: any;
  timestamp: string;
}

// Search parameters
export interface SearchParams {
  query?: string;
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

// Export options
export interface ExportOptions {
  format: 'text' | 'srt' | 'json' | 'pdf' | 'docx';
  includeSpeakers?: boolean;
  includeTimestamps?: boolean;
  includeConfidence?: boolean;
}

// Webhook payload structure
export interface WebhookPayload {
  event: string;
  data: any;
  timestamp: string;
  signature: string;
}

// Rate limiting info
export interface RateLimitInfo {
  limit: number;
  remaining: number;
  reset: number;
  retryAfter?: number;
}

// Health check response
export interface HealthCheck {
  status: 'ok' | 'error';
  version: string;
  timestamp: string;
  services: {
    database: 'ok' | 'error';
    storage: 'ok' | 'error';
    transcription: 'ok' | 'error';
  };
}
