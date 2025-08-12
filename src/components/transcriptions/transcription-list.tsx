'use client';

import { TranscriptionCard } from './transcription-card';
import { TranscriptionResponse } from '@/types/transcription';

interface TranscriptionListProps {
  transcriptions: TranscriptionResponse[];
  onDelete?: (id: string) => void;
  onRefresh?: () => void;
}

export function TranscriptionList({ 
  transcriptions, 
  onDelete, 
  onRefresh 
}: TranscriptionListProps) {
  return (
    <div className="space-y-4">
      {transcriptions.map((transcription) => (
        <TranscriptionCard
          key={transcription.id}
          transcription={transcription}
          onDelete={onDelete}
          onRefresh={onRefresh}
        />
      ))}
    </div>
  );
}
