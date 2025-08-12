import { apiClient } from './client';
import { AudioUploadResponse } from '@/types/audio';

export const audioApi = {
  // Upload audio file
  upload: (file: File, onProgress?: (progress: number) => void) => {
    return apiClient.uploadFile<AudioUploadResponse>(
      '/api/v1/audio/upload',
      file,
      onProgress
    );
  },

  // Get user's audio files
  list: () => {
    return apiClient.get<AudioUploadResponse[]>('/api/v1/audio');
  },

  // Get specific audio file
  getById: (id: string) => {
    return apiClient.get<AudioUploadResponse>(`/api/v1/audio/${id}`);
  },

  // Get audio file URL for playback
  getUrl: (id: string) => {
    return apiClient.get<{ url: string }>(`/api/v1/audio/${id}/url`);
  },

  // Delete audio file
  delete: (id: string) => {
    return apiClient.delete(`/api/v1/audio/${id}`);
  },

  // Get audio metadata
  getMetadata: (id: string) => {
    return apiClient.get<{
      duration: number;
      sampleRate: number;
      channels: number;
      bitrate: number;
      format: string;
    }>(`/api/v1/audio/${id}/metadata`);
  },
};
