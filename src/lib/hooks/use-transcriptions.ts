'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { transcriptionsApi, TranscriptionFilters } from '@/lib/api/transcriptions';
import { TranscriptionResponse } from '@/types/transcription';

export function useTranscriptions(filters: TranscriptionFilters = {}) {
  return useQuery({
    queryKey: ['transcriptions', filters],
    queryFn: () => transcriptionsApi.list(filters),
    staleTime: 30000, // 30 seconds
  });
}

export function useTranscription(id: string) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['transcription', id],
    queryFn: () => transcriptionsApi.getById(id),
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: () => transcriptionsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transcriptions'] });
      queryClient.removeQueries({ queryKey: ['transcription', id] });
    },
  });

  const exportTextMutation = useMutation({
    mutationFn: () => transcriptionsApi.exportText(id),
  });

  const exportSrtMutation = useMutation({
    mutationFn: () => transcriptionsApi.exportSrt(id),
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    deleteTranscription: () => deleteMutation.mutateAsync(),
    exportText: () => exportTextMutation.mutateAsync(),
    exportSrt: () => exportSrtMutation.mutateAsync(),
    isDeleting: deleteMutation.isPending,
    isExporting: exportTextMutation.isPending || exportSrtMutation.isPending,
  };
}

export function useTranscriptionSearch() {
  return useMutation({
    mutationFn: ({ query, filters }: { query: string; filters?: TranscriptionFilters }) =>
      transcriptionsApi.search(query, filters),
  });
}
