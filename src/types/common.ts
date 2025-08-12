// Generic API response
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  error?: ApiError;
  timestamp: string;
}

// Error structure
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

// Search and filtering
export interface SearchParams {
  query?: string;
  filters?: Record<string, any>;
}

export interface DateRange {
  from?: string;
  to?: string;
}

// File handling
export interface FileInfo {
  name: string;
  size: number;
  type: string;
  lastModified: number;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

// UI State
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface FormState<T = any> extends LoadingState {
  data: T | null;
  isDirty: boolean;
  isValid: boolean;
  errors: Record<string, string>;
}

// Theme
export type Theme = 'light' | 'dark' | 'system';

// Status types
export type Status = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';

// Export formats
export type ExportFormat = 'text' | 'srt' | 'json' | 'pdf' | 'docx';

// Sorting
export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
  label: string;
}

// Toast/Notification
export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}

// Modal/Dialog state
export interface ModalState {
  isOpen: boolean;
  data?: any;
}

// Navigation item
export interface NavItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: number;
  external?: boolean;
}

// Breadcrumb item
export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

// Generic form field
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    custom?: (value: any) => string | null;
  };
}

// Color scheme
export type ColorScheme = 
  | 'blue' 
  | 'green' 
  | 'yellow' 
  | 'red' 
  | 'purple' 
  | 'pink' 
  | 'gray';

// Size variants
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Component variants
export type Variant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
