'use client';

import { useCallback } from 'react';
import { useUploadStore } from '@/stores/upload-store';
import { apiClient } from '@/lib/api/client';
import { AudioUploadResponse, TranscriptionRequest, TranscriptionResponse } from '@/types/audio';

export function useUpload() {
  const {
    isUploading,
    progress,
    currentFile,
    uploadedFile,
    error,
    startUpload,
    updateProgress,
    completeUpload,
    failUpload,
    cancelUpload,
    resetUpload,
  } = useUploadStore();

  const uploadFile = useCallback(async (file: File) => {
    try {
      startUpload(file);

      const response = await apiClient.uploadFile<AudioUploadResponse>(
        '/api/v1/audio/upload',
        file,
        updateProgress
      );

      completeUpload(response);
      return { success: true, data: response };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro no upload';
      failUpload(message);
      return { success: false, error: message };
    }
  }, [startUpload, updateProgress, completeUpload, failUpload]);

  const startTranscription = useCallback(async (audioId: string, options?: {
    language?: string;
    enableDiarization?: boolean;
    maxSpeakers?: number;
  }) => {
    try {
      const request: TranscriptionRequest = {
        audioId,
        language: options?.language,
        enableDiarization: options?.enableDiarization ?? true,
        maxSpeakers: options?.maxSpeakers ?? 6,
      };

      const response = await apiClient.post<TranscriptionResponse>(
        '/api/v1/transcriptions',
        request
      );

      return { success: true, transcriptionId: response.id };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao iniciar transcrição';
      return { success: false, error: message };
    }
  }, []);

  return {
    uploadState: {
      isUploading,
      progress,
      currentFile,
      uploadedFile,
      error,
    },
    uploadFile,
    startTranscription,
    cancelUpload,
    resetUpload,
  };
}
