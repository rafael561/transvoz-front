import { create } from 'zustand';
import { AudioUploadResponse } from '@/types/audio';

interface UploadState {
  isUploading: boolean;
  progress: number;
  currentFile: File | null;
  uploadedFile: AudioUploadResponse | null;
  error: string | null;
  
  // Actions
  startUpload: (file: File) => void;
  updateProgress: (progress: number) => void;
  completeUpload: (uploadedFile: AudioUploadResponse) => void;
  failUpload: (error: string) => void;
  cancelUpload: () => void;
  resetUpload: () => void;
}

export const useUploadStore = create<UploadState>((set) => ({
  isUploading: false,
  progress: 0,
  currentFile: null,
  uploadedFile: null,
  error: null,

  startUpload: (file) =>
    set({
      isUploading: true,
      progress: 0,
      currentFile: file,
      uploadedFile: null,
      error: null,
    }),

  updateProgress: (progress) =>
    set({ progress }),

  completeUpload: (uploadedFile) =>
    set({
      isUploading: false,
      progress: 100,
      uploadedFile,
      error: null,
    }),

  failUpload: (error) =>
    set({
      isUploading: false,
      error,
      progress: 0,
    }),

  cancelUpload: () =>
    set({
      isUploading: false,
      progress: 0,
      currentFile: null,
      error: null,
    }),

  resetUpload: () =>
    set({
      isUploading: false,
      progress: 0,
      currentFile: null,
      uploadedFile: null,
      error: null,
    }),
}));
