import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { TranscriptionResponse } from '@/types/transcription';

interface TranscriptionState {
  transcriptions: TranscriptionResponse[];
  currentTranscription: TranscriptionResponse | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  filters: {
    status?: string;
    dateFrom?: string;
    dateTo?: string;
  };
  
  // Actions
  setTranscriptions: (transcriptions: TranscriptionResponse[]) => void;
  addTranscription: (transcription: TranscriptionResponse) => void;
  updateTranscription: (id: string, updates: Partial<TranscriptionResponse>) => void;
  removeTranscription: (id: string) => void;
  setCurrentTranscription: (transcription: TranscriptionResponse | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<TranscriptionState['filters']>) => void;
  clearFilters: () => void;
  
  // Computed
  getFilteredTranscriptions: () => TranscriptionResponse[];
  getTranscriptionById: (id: string) => TranscriptionResponse | undefined;
  getProcessingTranscriptions: () => TranscriptionResponse[];
  getCompletedTranscriptions: () => TranscriptionResponse[];
}

export const useTranscriptionStore = create<TranscriptionState>()(
  persist(
    (set, get) => ({
      transcriptions: [],
      currentTranscription: null,
      isLoading: false,
      error: null,
      searchQuery: '',
      filters: {},

      setTranscriptions: (transcriptions) =>
        set({ transcriptions, error: null }),

      addTranscription: (transcription) =>
        set((state) => ({
          transcriptions: [transcription, ...state.transcriptions],
        })),

      updateTranscription: (id, updates) =>
        set((state) => ({
          transcriptions: state.transcriptions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
          currentTranscription:
            state.currentTranscription?.id === id
              ? { ...state.currentTranscription, ...updates }
              : state.currentTranscription,
        })),

      removeTranscription: (id) =>
        set((state) => ({
          transcriptions: state.transcriptions.filter((t) => t.id !== id),
          currentTranscription:
            state.currentTranscription?.id === id
              ? null
              : state.currentTranscription,
        })),

      setCurrentTranscription: (transcription) =>
        set({ currentTranscription: transcription }),

      setLoading: (isLoading) =>
        set({ isLoading }),

      setError: (error) =>
        set({ error, isLoading: false }),

      setSearchQuery: (searchQuery) =>
        set({ searchQuery }),

      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      clearFilters: () =>
        set({ filters: {}, searchQuery: '' }),

      // Computed getters
      getFilteredTranscriptions: () => {
        const { transcriptions, searchQuery, filters } = get();
        
        return transcriptions.filter((transcription) => {
          // Search filter
          if (searchQuery && !transcription.fullText?.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
          }
          
          // Status filter
          if (filters.status && transcription.status !== filters.status) {
            return false;
          }
          
          // Date filters
          if (filters.dateFrom) {
            const transcriptionDate = new Date(transcription.createdAt);
            const fromDate = new Date(filters.dateFrom);
            if (transcriptionDate < fromDate) return false;
          }
          
          if (filters.dateTo) {
            const transcriptionDate = new Date(transcription.createdAt);
            const toDate = new Date(filters.dateTo);
            toDate.setHours(23, 59, 59, 999); // End of day
            if (transcriptionDate > toDate) return false;
          }
          
          return true;
        });
      },

      getTranscriptionById: (id) => {
        const { transcriptions } = get();
        return transcriptions.find((t) => t.id === id);
      },

      getProcessingTranscriptions: () => {
        const { transcriptions } = get();
        return transcriptions.filter((t) => 
          t.status === 'PROCESSING' || t.status === 'PENDING'
        );
      },

      getCompletedTranscriptions: () => {
        const { transcriptions } = get();
        return transcriptions.filter((t) => t.status === 'COMPLETED');
      },
    }),
    {
      name: 'transvoz-transcriptions',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transcriptions: state.transcriptions,
        filters: state.filters,
        searchQuery: state.searchQuery,
      }),
    }
  )
);
