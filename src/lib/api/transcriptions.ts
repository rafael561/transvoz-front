import { apiClient, PaginatedResponse } from './client';
import { TranscriptionResponse, TranscriptionRequest } from '@/types/transcription';

export interface TranscriptionFilters {
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export const transcriptionsApi = {
  // List transcriptions with filters
  list: (filters: TranscriptionFilters = {}) => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, value.toString());
      }
    });

    return apiClient.get<PaginatedResponse<TranscriptionResponse>>(
      `/api/v1/transcriptions?${params.toString()}`
    );
  },

  // Get single transcription
  getById: (id: string) => {
    return apiClient.get<TranscriptionResponse>(`/api/v1/transcriptions/${id}`);
  },

  // Create new transcription
  create: (request: TranscriptionRequest) => {
    return apiClient.post<TranscriptionResponse>('/api/v1/transcriptions', request);
  },

  // Delete transcription
  delete: (id: string) => {
    return apiClient.delete(`/api/v1/transcriptions/${id}`);
  },

  // Search transcriptions
  search: (query: string, filters: Omit<TranscriptionFilters, 'search'> = {}) => {
    return apiClient.post<PaginatedResponse<TranscriptionResponse>>(
      '/api/v1/transcriptions/search',
      { query, ...filters }
    );
  },

  // Export transcription
  exportText: (id: string) => {
    return apiClient.get<string>(`/api/v1/transcriptions/${id}/export/text`);
  },

  exportSrt: (id: string) => {
    return apiClient.get<string>(`/api/v1/transcriptions/${id}/export/srt`);
  },

  exportJson: (id: string) => {
    return apiClient.get<any>(`/api/v1/transcriptions/${id}/export/json`);
  },

  // Real-time status updates
  getStatus: (id: string) => {
    return apiClient.get<{ status: string; progress?: number }>(
      `/api/v1/transcriptions/${id}/status`
    );
  },
};
